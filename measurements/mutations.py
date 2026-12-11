"""Mutation study: every annotation of the 14 examples mutated by fixed operators, and the marks the generator gives.

usage: python measurements/mutations.py --out DIR [--python PY] [--limit S] [--jobs N] [--no-wait] [--keep-copy] [example ...]
       python measurements/mutations.py --summarize DIR
       python measurements/mutations.py --out DIR --rerun OPERATORS [--python PY] [--limit S] [--no-wait]

The annotations are those counted in Table 1: loop invariants, bound functions and intermediate assertions (`assert`
statements) of the main derivation of each script, 70 in all. mutations_runner.py builds the mutants of each annotation
with the operators below, in a fixed order and without randomness, and runs each in a fresh process on a temporary copy
of the project (the scripts and the generator run unmodified).

Operators. v is the loop counter: the first variable of the bound function, read from left to right, that the loop
body assigns.
  loop invariant (phi, A)
    inv-drop-conjunct-k          phi without its k-th conjunct (one mutant per conjunct)
    inv-weaken-conjunct-k        the k-th conjunct one step weaker: < to <=, > to >=, a constant bound moved out by one
                                 (0 <= c to -1 <= c, c <= 3 to c <= 4), = to <=
    inv-shift-counter-classical  v replaced by v + 1 in phi
    inv-classical-true           phi replaced by true
    inv-quantum-I                A replaced by I
    inv-shift-counter-quantum+1  v replaced by v + 1 in the arguments of A
    inv-shift-counter-quantum-1  v replaced by v - 1 in the arguments of A
    inv-quantum-swap             A replaced by the quantum part of the next loop's invariant (program order, cyclic), or
                                 by the quantum part of the precondition when the program has one loop
    inv-missing                  no loop invariant (the bound function stays)
  bound function t
    bound-constant-0             t replaced by 0
    bound-counter                t replaced by v, which grows instead of shrinking
    bound-minus-1                t replaced by t - 1
    bound-missing                no bound function: a hole, since derivations are for total correctness (before the
                                 generator change of run2 an outermost loop got Rule-Loop-par, partial correctness)
  intermediate assertion `assert P`, in the outline: precondition, assertions in program order, postcondition
    assert-next                  P replaced by the next assertion of the outline (P written one statement too early)
    assert-previous              P replaced by the previous assertion of the outline (written one statement too late)
    assert-shift-argument+1      the first variable among the arguments of P's predicate replaced by itself + 1
    assert-true-I                P replaced by (true, I)
    assert-missing               the assert statement and its entry removed
A mutant is not run when its operator does not apply (no conjunct, no counter or variable argument in the formula),
when it leaves the annotation unchanged, or when it repeats an earlier mutant of the same annotation; each reason is
counted. The mutants are syntax trees, so no parser can reject one.

Outcome of a run, from the marks of the whole derivation:
  fails          at least one verification condition fails, with a counterexample
  hole only      no condition fails, and at least one condition or rule application is a hole
  passes all checks  every condition checked (in the numeric examples trotter, hubbardlcu, hubbardqsp: checked or
                 tested). A mutant that passes all checks is a finished proof only when no condition is tested.
                 drive.log is the raw log; its run1 part printed this outcome as 'still a proof', and all.json was
                 relabeled.
  tested only    an exact example with no fails and no holes, but a condition only tested on samples
  error          the generator stops with an exception (class and message recorded)
  timeout        the process is killed after --limit seconds (default 120)
For a mutated invariant the record also says how its classical part relates to the original under the declared
ranges, by Z3: equivalent, weaker, stronger or incomparable.

Sanity checks: the unmutated annotations ('base') must give the marks of Table 1 (measurements/results/table1/
summary.json). The broken versions that rus.py, qft.py and qftloop.py write are run as the scripts derive them
(table1_runner.py) and compared with their known marks, and with the mutants that coincide with them.

Results go to DIR: all.json (every mutant, run or not), summary.json, tables.txt, run-info.json, drive.log. Paths in
them are relative to the repository, and the copy of the project is written <copy>. With example names only those
run. --summarize DIR recomputes summary.json and tables.txt from DIR/all.json.

Runs. --rerun OPERATORS (comma-separated) reruns, in DIR, the mutants of these operators only, together with the base
derivations and the broken versions, and keeps every other record of DIR/all.json. Each record carries the run that
produced it ('run' in all.json), and run-info.json lists the runs with their commit, uncommitted changes and the
SHA-256 of the generator sources. run1 (2026-12-10) ran all mutants; run2 reran bound-missing after the generator made
a loop without a bound function a hole (code before run2: an outermost loop got Rule-Loop-par); run3 reran
inv-drop-conjunct-k, inv-weaken-conjunct-k, inv-shift-counter-quantum-1 and inv-classical-true, the operators of the 14
errors of run1, after a qubit that does not exist in a compared classical state became a QubitRangeError that names the
qubit, the formula or predicate, the classical values and the verification condition (before run3: a HoleError
without these, or a ValueError from list.index in the numeric code and in the example script hubbardlcu.py).
"""
import argparse
import collections
import concurrent.futures
import hashlib
import json
import os
import statistics
import subprocess
import sys
import time

sys.dont_write_bytecode = True  # this driver writes nothing into measurements/
import common  # noqa: E402

HERE = os.path.dirname(os.path.abspath(__file__))
RUNNER = os.path.join(HERE, 'mutations_runner.py')
ORDER = ['qft', 'rus', 'bell', 'parh', 'cluster', 'qftq', 'iqft', 'qpe', 'trotter', 'bk', 'hubbardlcu', 'hubbardqsp', 'tgate', 'qftloop']
NUMERIC = {'trotter', 'hubbardlcu', 'hubbardqsp'}
OUTCOMES = ['fails', 'hole only', 'passes all checks', 'tested only', 'error', 'timeout']
KINDS = ['loop invariant', 'bound function', 'intermediate assertion']
TABLE1 = os.path.join(HERE, 'results', 'table1', 'summary.json')
# the broken versions the scripts write: (script, position of the derivation) -> known status counts, and the mutant
# that coincides with it (kind, annotation index, operator), if any
BROKEN = {
    'rus-noinv': ('rus', 1, {'hole': 1}, ('loop invariant', 0, 'inv-missing')),
    'rus-wronginv': ('rus', 2, {'fails': 2, 'checked': 2}, ('loop invariant', 0, 'inv-quantum-swap')),
    'qft-wrongassert': ('qft', 1, {'checked': 4, 'fails': 2}, ('intermediate assertion', 2, 'assert-next')),
    'qftloop-loose': ('qftloop', 1, {'checked': 5, 'fails': 2}, None),  # also narrows the declared range of l: no operator
}


def scrub(x, proj):
    """Paths in a result made relative to the repository; the copy of the project becomes <copy>."""
    if isinstance(x, str):
        for a, b in ((proj, '<copy>'), (os.path.realpath(proj), '<copy>'), (common.REPO, '.'), (os.path.expanduser('~'), '~')):
            if a:
                x = x.replace(a, b)
        return x
    if isinstance(x, list):
        return [scrub(v, proj) for v in x]
    if isinstance(x, dict):
        return {k: scrub(v, proj) for k, v in x.items()}
    return x


def run(python, proj, name, mode, limit, env):
    """One runner process; its record, or a timeout or crash record."""
    path = os.path.join(proj, f'mut-{name}-{mode}.json')
    if os.path.exists(path):
        os.remove(path)
    t0 = time.perf_counter()
    try:
        r = subprocess.run([python, RUNNER, proj, name, mode, path], capture_output=True, text=True, env=env, cwd=proj,
                           timeout=limit)
    except subprocess.TimeoutExpired:
        return {'outcome': 'timeout', 'process_wall': time.perf_counter() - t0}
    wall = time.perf_counter() - t0
    if r.returncode != 0 or not os.path.exists(path):
        return {'outcome': 'error', 'error_class': 'runner exited without a result', 'error_message': r.stderr[-600:],
                'process_wall': wall}
    rec = json.load(open(path))
    if isinstance(rec, dict):
        rec['process_wall'] = wall
    return rec


def drive(names, proj, python, limit, jobs, out, log):
    env = common.run_env()
    path = os.path.join(out, 'all.json')
    res = json.load(open(path)) if os.path.exists(path) else {'limit_s': limit, 'examples': {}}
    for name in names:
        listing = run(python, proj, name, 'list', limit, env)
        if not isinstance(listing, list):
            log(name, 'listing failed', listing)
            raise SystemExit(1)
        base = run(python, proj, name, 'base', limit, env)
        log(name, 'base', base.get('outcome'), base.get('vc_status'), round(base.get('wall', 0), 2))
        todo = [n for n, m in enumerate(listing) if m['skip'] is None]
        recs = [dict(m, outcome='skipped') for m in listing]
        with concurrent.futures.ThreadPoolExecutor(max_workers=jobs) as pool:
            futs = {pool.submit(run, python, proj, name, str(n), limit, env): n for n in todo}
            for fut in concurrent.futures.as_completed(futs):
                n = futs[fut]
                r = fut.result()
                if r.get('outcome') in ('timeout', 'error') and 'id' not in r:
                    r = dict(listing[n], **r)
                r['skip'] = None
                recs[n] = r
                log(name, n, listing[n]['operator'], listing[n]['target'], r['outcome'], r.get('vc_status', ''),
                    r.get('error_class', ''), round(r.get('wall', r.get('process_wall', 0)), 2))
        res['examples'][name] = scrub({'base': base, 'mutants': recs}, proj)
        json.dump(res, open(path, 'w'), indent=1, ensure_ascii=False)
    return res


GEN_SOURCES = ('generator/qhlgen.py', 'generator/sessions.py', 'generator/simulate.py')


def source_hashes(root):
    """SHA-256 of the generator sources under root."""
    return {p: hashlib.sha256(open(os.path.join(root, p), 'rb').read()).hexdigest() for p in GEN_SOURCES}


def table_operator(op):
    """The operator as the tables and --rerun name it: inv-drop-conjunct-2 is inv-drop-conjunct-k."""
    return op.split('-conjunct-')[0] + '-conjunct-k' if '-conjunct-' in op else op


def drive_rerun(names, ops, run_id, proj, python, limit, out, log):
    """Rerun the mutants whose operator (table_operator) is in ops; keep every other record of all.json."""
    env = common.run_env()
    path = os.path.join(out, 'all.json')
    res = json.load(open(path))
    for name in names:
        listing = run(python, proj, name, 'list', limit, env)
        old = res['examples'][name]
        if [m['id'] for m in listing] != [m['id'] for m in old['mutants']]:
            log(name, 'the mutants differ from the earlier run')
            raise SystemExit(1)
        base = run(python, proj, name, 'base', limit, env)
        same = all(base.get(k) == old['base'].get(k) for k in ('outcome', 'rule_applications', 'vc', 'vc_status'))
        log(name, 'base', base.get('outcome'), base.get('vc_status'), 'same as before:', same)
        if not same:
            raise SystemExit(1)
        recs = [dict(m, run=m.get('run', 'run1')) for m in old['mutants']]
        for n, m in enumerate(listing):
            if m['skip'] is not None or table_operator(m['operator']) not in ops:
                continue
            r = run(python, proj, name, str(n), limit, env)
            if r.get('outcome') in ('timeout', 'error') and 'id' not in r:
                r = dict(m, **r)
            r['skip'], r['run'] = None, run_id
            recs[n] = scrub(r, proj)
            log(name, n, m['operator'], m['target'], 'was', old['mutants'][n]['outcome'], 'now', r['outcome'],
                r.get('vc_status', ''), r.get('error_class', ''), round(r.get('wall', r.get('process_wall', 0)), 2))
        res['examples'][name] = scrub({'base': dict(base, run=run_id), 'mutants': recs}, proj)
        json.dump(res, open(path, 'w'), indent=1, ensure_ascii=False)
    return res


def broken_versions(names, proj, python, out, log):
    """The broken versions as rus.py, qft.py and qftloop.py derive them, with table1_runner.py."""
    env = common.run_env()
    got = {}
    for script in sorted({v[0] for v in BROKEN.values()} & set(names)):
        path = os.path.join(proj, f'broken-{script}.json')
        subprocess.run([python, os.path.join(HERE, 'table1_runner.py'), proj, script, path], capture_output=True, text=True,
                       env=env, cwd=proj, timeout=common.LIMIT)
        recs = json.load(open(path)) if os.path.exists(path) else []
        for key, (s, pos, _, _) in BROKEN.items():
            if s == script and pos < len(recs):
                got[key] = {k: recs[pos][k] for k in ('rule_applications', 'vc', 'vc_status')}
        log('broken versions of', script, [r['vc_status'] for r in recs])
    path = os.path.join(out, 'all.json')
    res = json.load(open(path))
    res['broken_versions'] = got
    json.dump(res, open(path, 'w'), indent=1, ensure_ascii=False)


def count(recs):
    c = collections.Counter(r['outcome'] for r in recs)
    return {o: c.get(o, 0) for o in OUTCOMES}


def row(label, recs, width=34):
    c = count(recs)
    return (f"{label:{width}}{len(recs):>5}{c['fails']:>7}{c['hole only']:>6}{c['passes all checks']:>7}"
            f"{c['tested only']:>7}{c['error']:>6}{c['timeout']:>6}")


HEAD = f"{'':34}{'run':>5}{'fails':>7}{'hole':>6}{'pass':>7}{'tested':>7}{'error':>6}{'t/o':>6}"


def summarize(out):
    res = json.load(open(os.path.join(out, 'all.json')))
    exs = [n for n in ORDER if n in res['examples']]
    allm = [m for n in exs for m in res['examples'][n]['mutants']]
    ran = [m for m in allm if m['outcome'] != 'skipped']
    skipped = collections.Counter(m['skip'] for m in allm if m['outcome'] == 'skipped')
    annotations = sorted({(m['example'] if 'example' in m else m['id'].split(':')[0], m['kind'], m['index']) for m in allm})
    lines = []
    p = lines.append

    # sanity: base against Table 1
    t1 = json.load(open(TABLE1))
    base_ok, tot = {}, collections.Counter()
    for n in exs:
        b = res['examples'][n]['base']
        want = t1[n]
        base_ok[n] = (b.get('outcome') == 'passes all checks' and b['rule_applications'] == want['rule_applications']
                      and b['vc'] == want['vc'] and b['vc_status'] == want['vc_status'])
        tot.update({'rule_applications': b['rule_applications'], 'vc': b['vc'], 'checked': b['checked'], 'tested': b['tested']})
    want_tot = {'rule_applications': sum(t1[n]['rule_applications'] for n in exs), 'vc': sum(t1[n]['vc'] for n in exs),
                'checked': sum(t1[n]['vc_status'].get('checked', 0) for n in exs),
                'tested': sum(t1[n]['vc_status'].get('tested', 0) for n in exs)}

    # sanity: the broken versions of the scripts, and the coinciding mutants
    broken = {}
    for key, (script, _, known, op) in BROKEN.items():
        if script not in exs:
            continue
        got = res.get('broken_versions', {}).get(key)
        entry = {'known': known, 'script': got, 'script_matches_known': bool(got) and got['vc_status'] == known}
        if op:
            m = next((m for m in res['examples'][script]['mutants']
                      if (m['kind'], m['index'], m['operator']) == op), None)
            entry['mutant'] = m['id'] if m else None
            entry['mutant_marks'] = {k: m.get(k) for k in ('rule_applications', 'vc', 'vc_status')} if m else None
            entry['mutant_matches_script'] = bool(m and got) and all(m.get(k) == got[k] for k in ('rule_applications', 'vc', 'vc_status'))
        else:
            entry['mutant'] = None
        broken[key] = entry

    def group(key):
        out_ = collections.OrderedDict()
        for m in ran:
            out_.setdefault(key(m), []).append(m)
        return out_

    by_kind = {k: [m for m in ran if m['kind'] == k] for k in KINDS}
    by_op = group(lambda m: table_operator(m['operator']))
    by_ex = {n: [m for m in ran if m['id'].split(':')[0] == n] for n in exs}
    nonpassing = [m for m in ran if m['outcome'] != 'passes all checks']
    fails = [m for m in ran if m['outcome'] == 'fails']
    passing = [m for m in ran if m['outcome'] == 'passes all checks']
    walls = [m['wall'] for m in ran if 'wall' in m]
    summary = {
        'annotations': len(annotations), 'mutants_generated': len(allm), 'mutants_run': len(ran),
        'skipped': dict(skipped), 'outcomes': count(ran),
        'passes_all_checks_partial_correctness': sum(1 for m in passing if m.get('partial_correctness')),
        'records_by_run': dict(collections.Counter(m.get('run', 'run1') for m in allm)),
        'mutants_run_by_run': dict(collections.Counter(m.get('run', 'run1') for m in ran)),
        'does_not_pass': len(nonpassing), 'with_counterexample': len(fails),
        'by_kind': {k: count(v) for k, v in by_kind.items()},
        'by_operator': {k: count(v) for k, v in by_op.items()},
        'by_example': {k: count(v) for k, v in by_ex.items()},
        'classical_relation_of_passing': dict(collections.Counter(m['classical_relation'] for m in passing
                                                                  if m.get('classical_relation'))),
        'error_classes': dict(collections.Counter(
            f"{m.get('error_class')}, raised {'in the example script' if m.get('in_example_code') else 'by the generator'}"
            for m in ran if m['outcome'] == 'error')),
        'hole_causes': dict(collections.Counter(m['hole_causes'][0] for m in ran if m['outcome'] == 'hole only')),
        'passes_all_checks': [{'id': m['id'], 'before': m['before'], 'after': m['after'],
                           'classical_relation': m.get('classical_relation'), 'partial_correctness': m.get('partial_correctness'),
                           'vc_status': m['vc_status']} for m in passing],
        'hole_only': [{'id': m['id'], 'after': m['after'], 'vc_status': m['vc_status'], 'rule_holes': m['rule_holes'],
                       'hole_causes': m['hole_causes']} for m in ran if m['outcome'] == 'hole only'],
        'errors': [{'id': m['id'], 'after': m['after'], 'error_class': m.get('error_class'), 'raised_in': m.get('raised_in'),
                    'last_project_frame': m.get('last_project_frame'), 'message': m.get('error_message')}
                   for m in ran if m['outcome'] == 'error'],
        'timeouts': [{'id': m['id'], 'after': m['after']} for m in ran if m['outcome'] == 'timeout'],
        'tested_only': [{'id': m['id'], 'after': m['after'], 'vc_status': m['vc_status']} for m in ran if m['outcome'] == 'tested only'],
        'time': {'generate_total_s': sum(walls), 'generate_median_s': statistics.median(walls) if walls else None,
                 'generate_max_s': max(walls) if walls else None,
                 'process_total_s': sum(m.get('process_wall', 0) for m in ran)},
        'sanity': {'base_equals_table1': base_ok, 'base_totals': dict(tot), 'table1_totals': want_tot,
                   'base_totals_equal': dict(tot) == want_tot, 'broken_versions': broken},
        'limit_s': res.get('limit_s'),
    }
    json.dump(summary, open(os.path.join(out, 'summary.json'), 'w'), indent=1, ensure_ascii=False)

    p(f"annotations {summary['annotations']}, mutants generated {len(allm)}, run {len(ran)}, not run {sum(skipped.values())} "
      f"({', '.join(f'{k} {v}' for k, v in sorted(skipped.items()))}); time limit {res.get('limit_s')} s per mutant")
    p('')
    p('columns: run = mutants run; hole = hole only; pass = passes all checks; tested = tested only (exact example); '
      't/o = timeout')
    p('records by run: ' + ', '.join(f'{k} {v} ({summary["mutants_run_by_run"].get(k, 0)} run)'
                                     for k, v in sorted(summary['records_by_run'].items()))
      + ' (run-info.json lists the code of each run)')
    p(HEAD)
    p(row('all', ran))
    p('')
    p('by annotation kind')
    for k in KINDS:
        p(row(k, by_kind[k]))
    p('')
    p('by operator')
    for k, v in by_op.items():
        p(row(k, v))
    p('')
    p('by example')
    for k, v in by_ex.items():
        p(row(k + (' (numeric)' if k in NUMERIC else ''), v))
    p('')
    p(f"does not pass: {len(nonpassing)}, of which with a counterexample (fails): {len(fails)} "
      f"({100 * len(fails) / len(nonpassing):.1f} %)" if nonpassing else 'does not pass: 0')
    p('')
    p(f"passes all checks: {len(passing)}")
    why = collections.Counter()
    for m in passing:
        if m.get('partial_correctness'):
            why['bound function removed from an outermost loop: Rule-Loop-par, partial correctness'] += 1
        elif m.get('classical_relation'):
            why[f"classical part of an invariant changed, {m['classical_relation']} than the original under the declared "
                f"ranges (Z3)".replace('equivalent than', 'equivalent to')] += 1
        else:
            why[f"{m['operator']}"] += 1
    for k, v in why.most_common():
        p(f"  {v:4}  {k}")
    for m in passing:
        if not m.get('partial_correctness') and m.get('classical_relation') != 'equivalent':
            p(f"        {m['id']}: {m['before']} -> {m['after']}")
    p(f"hole only: {count(ran)['hole only']}")
    for k, v in collections.Counter(m['hole_causes'][0] for m in ran if m['outcome'] == 'hole only').most_common():
        p(f"  {v:4}  {k[:110]}")
    odd = [m for m in ran if m['operator'] in ('inv-missing', 'bound-missing') and m['outcome'] == 'fails']
    if odd:
        p(f"removed annotation with a failing condition besides the hole: {len(odd)}")
        for m in odd:
            p(f"        {m['id']}: {m['vc_status']}; {m['first_counterexample']['lhs']} |= {m['first_counterexample']['rhs']}")
    p(f"error: {count(ran)['error']}")
    for m in ran:
        if m['outcome'] == 'error':
            p(f"        {m['id']}: {m['after']}: {m['error_class']} "
              f"({'in the example script' if m.get('in_example_code') else 'by the generator'}): {str(m.get('error_message'))[:70]}")
    p(f"timeout: {count(ran)['timeout']}")
    for m in ran:
        if m['outcome'] == 'timeout':
            p(f"        {m['id']}: {m['before']} -> {m['after']}")
    if summary['tested_only']:
        p(f"tested only: {summary['tested_only']}")
    t = summary['time']
    p(f"\ntime: generate total {t['generate_total_s']:.1f} s, median {t['generate_median_s']:.2f} s, max "
      f"{t['generate_max_s']:.1f} s (runs that finished); all processes {t['process_total_s']:.1f} s")
    p('\nsanity checks')
    p(f"  base marks equal to Table 1 for every example: {all(base_ok.values())} {[k for k, v in base_ok.items() if not v] or ''}")
    p(f"  base totals {dict(tot)}; Table 1 {want_tot}; equal: {summary['sanity']['base_totals_equal']}")
    for k, v in broken.items():
        p(f"  {k}: known {v['known']}; as the script derives it {v['script'] and v['script']['vc_status']} "
          f"(matches: {v['script_matches_known']}); "
          + (f"coinciding mutant {v['mutant']} {v['mutant_marks']['vc_status']} (same marks: {v['mutant_matches_script']})"
             if v.get('mutant') else 'no coinciding mutant'))
    text = '\n'.join(lines)
    open(os.path.join(out, 'tables.txt'), 'w').write(text + '\n')
    print(text)
    return summary


def main():
    ap = argparse.ArgumentParser(description=__doc__.split('\n')[0])
    ap.add_argument('examples', nargs='*', help='example scripts to run (default: all 14)')
    ap.add_argument('--out', help='folder for the results')
    ap.add_argument('--python', default=sys.executable, help='interpreter of the runs (default: this one)')
    ap.add_argument('--limit', type=float, default=120, help='seconds after which a mutant is killed (default 120)')
    ap.add_argument('--jobs', type=int, default=1, help='mutants run at the same time (default 1)')
    ap.add_argument('--no-wait', action='store_true', help='do not wait for a quiet machine')
    ap.add_argument('--keep-copy', action='store_true', help='keep the temporary copy of the project')
    ap.add_argument('--summarize', metavar='DIR', help='only recompute summary.json and tables.txt from DIR/all.json')
    ap.add_argument('--rerun', metavar='OPERATORS', help='rerun in --out DIR the mutants of these operators only '
                                                          '(comma-separated) and keep the other records')
    a = ap.parse_args()
    if a.summarize:
        summarize(common.outdir(a.summarize))
        return
    if a.rerun:
        rerun(a)
        return
    if not a.out:
        ap.error('--out is required')
    unknown = set(a.examples) - set(ORDER)
    if unknown:
        ap.error(f'unknown examples {sorted(unknown)}')
    names = [n for n in ORDER if n in a.examples] if a.examples else list(ORDER)
    out = common.outdir(a.out)
    if os.path.exists(os.path.join(out, 'all.json')):
        os.remove(os.path.join(out, 'all.json'))
    proj = common.copy_project()
    log = common.Log(os.path.join(out, 'drive.log'))
    log_ = lambda *x: log(*scrub([str(v) for v in x], proj))  # noqa: E731
    common.start(out, a.python, not a.no_wait, log_, f'mutations {names} limit {a.limit:g} s jobs {a.jobs}')
    info = json.load(open(os.path.join(out, 'run-info.json')))
    json.dump(scrub(info, proj) | {'interpreter': os.path.relpath(a.python, common.REPO) if a.python.startswith(common.REPO)
                                   else os.path.basename(a.python)}, open(os.path.join(out, 'run-info.json'), 'w'), indent=1)
    log_('copy of the project:', '<copy>')
    try:
        t0 = time.perf_counter()
        drive(names, proj, a.python, a.limit, a.jobs, out, log_)
        broken_versions(names, proj, a.python, out, log_)
        log_(f'done in {time.perf_counter() - t0:.0f} s', time.strftime('%Y-%m-%d %H:%M:%S'))
        summarize(out)
    finally:
        common.remove_copy(proj, a.keep_copy)


def rerun(a):
    ops = set(a.rerun.split(','))
    out = common.outdir(a.out)
    path, info_path = os.path.join(out, 'all.json'), os.path.join(out, 'run-info.json')
    known = {table_operator(m['operator']) for ex in json.load(open(path))['examples'].values() for m in ex['mutants']}
    if ops - known:
        raise SystemExit(f'unknown operators {sorted(ops - known)}; the operators are {sorted(known)}')
    old_info = json.load(open(info_path))
    runs = old_info['runs'] if 'runs' in old_info else [dict(old_info, id='run1', mutants='all')]
    for r in runs:  # the generator sources of an earlier run, from its commit (its uncommitted changes are listed)
        if 'generator_sha256' not in r and r.get('commit'):
            r['generator_sha256'] = {p: hashlib.sha256(subprocess.run(['git', 'show', f"{r['commit']}:{p}"], cwd=common.REPO,
                                                                      capture_output=True, check=True).stdout).hexdigest()
                                     for p in GEN_SOURCES}
    run_id = f'run{len(runs) + 1}'
    names = [n for n in ORDER if n in json.load(open(path))['examples']]
    proj = common.copy_project()
    log = common.Log(os.path.join(out, 'drive.log'))
    log_ = lambda *x: log(*scrub([str(v) for v in x], proj))  # noqa: E731
    common.start(out, a.python, not a.no_wait, log_, f'{run_id}: rerun {sorted(ops)} limit {a.limit:g} s')
    new = json.load(open(info_path))
    new = scrub(new, proj) | {'id': run_id, 'operators': sorted(ops), 'generator_sha256': source_hashes(common.REPO),
                              'interpreter': os.path.relpath(a.python, common.REPO) if a.python.startswith(common.REPO)
                              else os.path.basename(a.python)}
    json.dump({'runs': runs + [new]}, open(info_path, 'w'), indent=1)
    try:
        t0 = time.perf_counter()
        drive_rerun(names, ops, run_id, proj, a.python, a.limit, out, log_)
        broken_versions(names, proj, a.python, out, log_)
        log_(f'{run_id} done in {time.perf_counter() - t0:.0f} s', time.strftime('%Y-%m-%d %H:%M:%S'))
        summarize(out)
    finally:
        common.remove_copy(proj, a.keep_copy)


if __name__ == '__main__':
    main()
