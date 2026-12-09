"""Table 1 of the paper: the Z3, Quantum and Total columns, their medians and spreads, and a check of the counts.

usage: python measurements/table1.py --out DIR [--python PY] [--no-wait] [--keep-copy] [example ...]
       python measurements/table1.py --summarize DIR

Protocol:
1. Wait until the machine is quiet (common.wait_quiet) and log the load every 10 s into DIR/load.log.
2. Copy the project into a new temporary directory (common.copy_project) and delete the data files of the copy's
   app/proofs, so that the data check below sees what the warm-up wrote.
3. Warm-up, unrecorded: each example script runs once as a user runs it (python generator/examples/<name>.py in the
   copy), so the copy's .pyc files exist.
4. Recorded runs: table1_runner.py runs three times for each example, each in a fresh process, one after another.
5. A row of Table 1 whose spread (largest minus smallest Total over the median) exceeds 10 % is repeated once, with its
   warm-up, and the repeat replaces the earlier runs (kept in all-replaced.json).
6. summary.json and tables.txt: medians per derivation, the time columns of Table 1 and the values quoted in the text.
7. datacheck.json: the data files written by the warm-up compared byte for byte with app/proofs of the checkout.
Results go to DIR: rec-<name>-<k>.json, all.json, all-replaced.json, drive.log, load.log, run-info.json, summary.json,
tables.txt, datacheck.json. The interpreter is this one (sys.executable) unless --python is given. With example names,
only those run (and the totals of Table 1 are not printed). --summarize DIR only recomputes summary.json and tables.txt
from DIR/all.json.
"""
import argparse
import collections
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
TIMES = ('wall', 'z3', 'sympy_numpy')
ORDER = ['qft', 'rus', 'bell', 'parh', 'cluster', 'qftq', 'iqft', 'qpe', 'trotter', 'bk', 'hubbardlcu', 'hubbardqsp', 'tgate', 'qftloop']
NAME = {'qft': 'QFT example', 'rus': 'RUS', 'bell': 'Bell state', 'parh': 'Parallel Hadamard', 'cluster': 'Cluster state', 'qftq': 'QFT',
        'iqft': 'Inverse QFT', 'qpe': 'QPE', 'trotter': 'Trotter product formula', 'bk': 'Bravyi--Kitaev transformation',
        'hubbardlcu': 'Fermi--Hubbard LCU block encoding', 'hubbardqsp': 'Fermi--Hubbard QSP', 'tgate': 'T gate by magic-state injection',
        'qftloop': 'QFT rotations as a loop'}
SPREAD = 0.10


def load_data(path):
    t = open(path, encoding='utf-8').read()
    return json.loads(t[t.index('] = ') + 4:].rstrip().rstrip(';'))


def tree_nodes(n):
    yield n
    for c in n['kids']:
        yield from tree_nodes(c)


def spread(walls):
    m = statistics.median(walls)
    return (max(walls) - min(walls)) / m if m > 0 else 0.0


def drive(names, proj, python, out, log, warmup=True):
    env = common.run_env()
    if warmup:
        for name in names:
            t0 = time.perf_counter()
            r = subprocess.run([python, os.path.join(proj, 'generator', 'examples', name + '.py')], capture_output=True, text=True,
                               env=env, cwd=proj, timeout=common.LIMIT)
            log('warmup', name, r.returncode, round(time.perf_counter() - t0, 2),
                [l for l in r.stdout.splitlines() if l.startswith('generated in')], r.stderr[-200:])
    path = os.path.join(out, 'all.json')
    res = json.load(open(path)) if os.path.exists(path) else {}
    replaced_path = os.path.join(out, 'all-replaced.json')
    for name in names:
        if name in res:
            old = json.load(open(replaced_path)) if os.path.exists(replaced_path) else {}
            old.setdefault(name, []).append(res[name])
            json.dump(old, open(replaced_path, 'w'), indent=1)
        runs = []
        for k in range(3):
            rec = os.path.join(out, f'rec-{name}-{k}.json')
            if os.path.exists(rec):
                os.remove(rec)
            t0 = time.perf_counter()
            r = subprocess.run([python, os.path.join(HERE, 'table1_runner.py'), proj, name, rec], capture_output=True, text=True,
                               env=env, cwd=proj, timeout=common.LIMIT)
            wall = time.perf_counter() - t0
            recs = json.load(open(rec)) if os.path.exists(rec) else None
            gen_lines = [l for l in r.stdout.splitlines() if l.startswith('generated in')]
            runs.append({'rc': r.returncode, 'process_wall': wall, 'records': recs, 'generated_in': gen_lines,
                         'stderr_tail': r.stderr[-300:], 'when': time.strftime('%H:%M:%S')})
            log(name, k, r.returncode, round(wall, 2), [round(x['wall'], 3) for x in recs or []], gen_lines)
        res[name] = runs
        json.dump(res, open(path, 'w'), indent=1)
    return res


def summarize(out):
    """Medians of the three runs per derivation, their spread and counts, checked against app/proofs of the checkout.
    Writes summary.json and tables.txt and returns the summary."""
    res = json.load(open(os.path.join(out, 'all.json')))
    summary, lines = {}, []
    for name in [n for n in ORDER if n in res]:
        runs = res[name]
        assert all(r['rc'] == 0 for r in runs), name
        for i, key in enumerate(common.keys(name)):
            recs = [r['records'][i] for r in runs]
            strip = lambda x: {k: v for k, v in x.items() if k not in TIMES + ('quantum_incl_z3',)}
            d = load_data(os.path.join(common.REPO, 'app', 'proofs', key + '.gen.js'))
            ns = list(tree_nodes(d['tree']))
            vcs = [n for n in ns if n.get('entail')]
            st = dict(collections.Counter(n['status'] for n in vcs))
            r0 = recs[0]
            med = {c: statistics.median(x[c] for x in recs) for c in TIMES}
            walls = [x['wall'] for x in recs]
            summary[key] = {**med, 'other': med['wall'] - med['z3'] - med['sympy_numpy'], 'runs_wall': walls,
                            'runs_z3': [x['z3'] for x in recs], 'runs_sympy_numpy': [x['sympy_numpy'] for x in recs],
                            'spread': spread(walls), 'annot': r0['invariants'] + r0['bound_functions'] + r0['asserts'],
                            'invariants': r0['invariants'], 'bound_functions': r0['bound_functions'], 'asserts': r0['asserts'],
                            'loops': r0['loops'], 'numeric': r0['numeric_context'], 'rule_applications': r0['rule_applications'],
                            'vc': r0['vc'], 'vc_status': r0['vc_status'], 'runs_agree': all(strip(x) == strip(r0) for x in recs),
                            'counts_match_data': (r0['rule_applications'] == sum(1 for n in ns if not n.get('entail'))
                                                  and r0['vc'] == len(vcs) and r0['vc_status'] == st)}
    json.dump(summary, open(os.path.join(out, 'summary.json'), 'w'), indent=1)
    p = lines.append
    p(f"{'key':16}{'rules':>6}{'vc':>4}  {'status':30}{'z3':>8}{'quant':>8}{'other':>8}{'total':>8}  {'min':>7}{'max':>7}{'spread':>7} agree match")
    for k, v in summary.items():
        p(f"{k:16}{v['rule_applications']:>6}{v['vc']:>4}  {str(v['vc_status']):30}{v['z3']:8.3f}{v['sympy_numpy']:8.3f}{v['other']:8.3f}"
          f"{v['wall']:8.3f}  {min(v['runs_wall']):7.3f}{max(v['runs_wall']):7.3f}{100 * v['spread']:6.1f}% {v['runs_agree']} {v['counts_match_data']}")
    base = [k for k in summary if '-' not in k]
    tot = lambda c: sum(summary[k][c] for k in base)
    p(f"totals over {len(base)} examples: annot {tot('annot')} rules {tot('rule_applications')} vc {tot('vc')} "
      f"checked {sum(summary[k]['vc_status'].get('checked', 0) for k in base)} tested {sum(summary[k]['vc_status'].get('tested', 0) for k in base)} "
      f"z3 {tot('z3'):.4f} quantum {tot('sympy_numpy'):.4f} total {tot('wall'):.4f}")
    p(f"under 1 s: {sorted((k, round(summary[k]['wall'], 3)) for k in base if summary[k]['wall'] < 1)} "
      f"{len([k for k in base if summary[k]['wall'] < 1])}")
    slow = max(base, key=lambda k: summary[k]['wall'])
    p(f"slowest: {slow} {summary[slow]['wall']:.3f}, its quantum checks {summary[slow]['sympy_numpy']:.3f}")
    p(f"broken versions: {({k: round(v['wall'], 4) for k, v in summary.items() if '-' in k})}")
    p(f"rows of Table 1 with a spread above {100 * SPREAD:.0f} %: {[k for k in base if summary[k]['spread'] > SPREAD]}")
    p(f"every count equal to app/proofs and every run agreeing: {all(v['counts_match_data'] and v['runs_agree'] for v in summary.values())}")

    def t(x):
        return '$<$0.01' if x < 0.005 else f'{x:.2f}'

    p('\nTable 1 time columns (Z3 & Quantum & Total):')
    for k in [k for k in ORDER if k in summary]:
        v = summary[k]
        p(f"{NAME[k]:36} {t(v['z3'])} & {t(v['sympy_numpy'])} & {t(v['wall'])}")
    if len(base) == len(ORDER):
        p(f"{'Total (14)':36} {tot('z3'):.2f} & {tot('sympy_numpy'):.2f} & {tot('wall'):.2f}")
    text = '\n'.join(lines)
    open(os.path.join(out, 'tables.txt'), 'w').write(text + '\n')
    print(text)
    return summary


def datacheck(proj, names, out):
    """The data files the warm-up wrote into the copy, compared byte for byte with app/proofs of the checkout."""
    h = lambda p: hashlib.sha256(open(p, 'rb').read()).hexdigest() if os.path.exists(p) else None
    res = {}
    for name in names:
        for key in common.keys(name):
            f = key + '.gen.js'
            a, b = h(os.path.join(proj, 'app', 'proofs', f)), h(os.path.join(common.REPO, 'app', 'proofs', f))
            res[f] = {'written': a is not None, 'identical': a is not None and a == b}
    json.dump(res, open(os.path.join(out, 'datacheck.json'), 'w'), indent=1)
    return res


def main():
    ap = argparse.ArgumentParser(description=__doc__.split('\n')[0])
    ap.add_argument('examples', nargs='*', help='example scripts to run (default: all 14)')
    ap.add_argument('--out', help='folder for the results')
    ap.add_argument('--python', default=sys.executable, help='interpreter of the runs (default: this one)')
    ap.add_argument('--no-wait', action='store_true', help='do not wait for a quiet machine')
    ap.add_argument('--keep-copy', action='store_true', help='keep the temporary copy of the project')
    ap.add_argument('--summarize', metavar='DIR', help='only recompute summary.json and tables.txt from DIR/all.json')
    a = ap.parse_args()
    if a.summarize:
        summarize(common.outdir(a.summarize))
        return
    if not a.out:
        ap.error('--out is required')
    names = [n for n in common.EXAMPLES if n in a.examples] if a.examples else list(common.EXAMPLES)
    unknown = set(a.examples) - set(common.EXAMPLES)
    if unknown:
        ap.error(f'unknown examples {sorted(unknown)}')
    out = common.outdir(a.out)
    log = common.Log(os.path.join(out, 'drive.log'))
    common.start(out, a.python, not a.no_wait, log, f'table1 {names}')
    proj = common.copy_project()
    for f in os.listdir(os.path.join(proj, 'app', 'proofs')):
        if f.endswith('.gen.js'):
            os.remove(os.path.join(proj, 'app', 'proofs', f))
    log('copy of the project:', proj)
    try:
        with common.LoadLog(os.path.join(out, 'load.log')):
            drive(names, proj, a.python, out, log)
            dc = datacheck(proj, names, out)
            res = json.load(open(os.path.join(out, 'all.json')))
            redo = [n for n in names if spread([r['records'][0]['wall'] for r in res[n]]) > SPREAD]
            if redo:
                log('spread above 10 %, repeating once:', redo)
                drive(redo, proj, a.python, out, log)
        log('data files written by the warm-up identical to app/proofs:', all(v['identical'] for v in dc.values()), len(dc), 'files')
        summarize(out)
        log('done', time.strftime('%Y-%m-%d %H:%M:%S'), 'load', ' '.join(f'{x:.2f}' for x in os.getloadavg()))
    finally:
        common.remove_copy(proj, a.keep_copy)


if __name__ == '__main__':
    main()
