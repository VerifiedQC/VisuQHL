"""Table 2 of the paper: Total at the larger sizes of four examples, with a check that the counts stay constant.

usage: python measurements/table2.py --out DIR [--python PY] [--skip-long] [--no-wait] [--keep-copy] [cell ...]
       python measurements/table2.py --summarize DIR [--table1 DIR1]

Cells: parh_n4, parh_n5, parh_n6, cluster_n4, cluster_n5, cluster_n6, qpe_n4, qftq_n4, parh_n7, cluster_n7, then the four
long cells qftq_n5, parh_n8, cluster_n8, qpe_n5 (3 to 7 minutes per run each, about 50 minutes for the four with their
warm-ups; --skip-long leaves them out). With cell names, only those run.

Protocol:
1. Wait until the machine is quiet (common.wait_quiet) and log the load every 10 s into DIR/load.log.
2. Copy the project into a new temporary directory (common.copy_project) and write the per-size scripts
   generator/examples/<name>_n<k>.py into the copy; each differs from <name>.py only in the line 'N = 3'.
3. For each cell, one process at a time: a warm-up, unrecorded for the median. For the cells of parh and cluster up to
   n = 6 and for qpe_n4 the warm-up is the whole script under table2_full.py (which also times the simulation and
   the session types); for qftq_n4, the cells with n = 7 and the long cells it is one table2_runner.py run (generate
   only), because the whole script would spend most of its time in the simulation.
4. Recorded runs of table2_runner.py (generate only), each in a fresh process: three, or one when the warm-up's
   generate took more than 180 s. A run is killed after 900 s; a cell whose warm-up is killed is given up.
5. summary.json and tables.txt: medians, counts per cell (constant across the sizes: qftq 37 rule applications,
   23 verification conditions, 6 annotations; parh 10/5/2; cluster 19/11/4; qpe 55/33/10), and the rows of Table 2
   with the column n = 3 from Table 1 when --table1 points to its results (summary.json).
Results go to DIR: rec-<cell>-<k>.json, warmup-<cell>.json or full-<cell>.json, all.json, drive.log, load.log,
run-info.json, summary.json, tables.txt.
"""
import argparse
import json
import os
import statistics
import subprocess
import sys
import time

sys.dont_write_bytecode = True  # this driver writes nothing into measurements/
import common  # noqa: E402

HERE = os.path.dirname(os.path.abspath(__file__))
FULL = ['parh_n4', 'parh_n5', 'parh_n6', 'cluster_n4', 'cluster_n5', 'cluster_n6', 'qpe_n4']  # warm-up: whole script
RUNNER = ['qftq_n4', 'parh_n7', 'cluster_n7']  # warm-up: generate only
LONG = ['qftq_n5', 'parh_n8', 'cluster_n8', 'qpe_n5']  # warm-up: generate only; one recorded run each
CELLS = FULL + RUNNER + LONG
ONE_RUN_ABOVE = 180
SERIES = {'parh': 'Parallel Hadamard', 'cluster': 'Cluster state', 'qftq': 'QFT', 'qpe': 'QPE ($n + 1$ qubits)'}
SIZES = [3, 4, 5, 6, 7, 8]
TIMES = ('wall', 'z3', 'sympy_numpy')


def make_sizes(proj, cells):
    ex = os.path.join(proj, 'generator', 'examples')
    for cell in cells:
        name, n = cell.split('_n')
        src = open(os.path.join(ex, name + '.py'), encoding='utf-8').read()
        assert src.count('\nN = 3\n') == 1, name
        open(os.path.join(ex, cell + '.py'), 'w', encoding='utf-8').write(src.replace('\nN = 3\n', f'\nN = {n}\n'))


def run(cmd, logpath, proj):
    t0 = time.perf_counter()
    with open(logpath, 'w') as f:
        try:
            rc = subprocess.run(cmd, stdout=f, stderr=subprocess.STDOUT, env=common.run_env(), cwd=proj, timeout=common.LIMIT).returncode
        except subprocess.TimeoutExpired:
            rc = 'timeout'
    return rc, time.perf_counter() - t0


def drive(cells, proj, python, out, log):
    path = os.path.join(out, 'all.json')
    for cell in cells:
        logs = os.path.join(out, 'logs')
        os.makedirs(logs, exist_ok=True)
        if cell in FULL:
            fout = os.path.join(out, f'full-{cell}.json')
            rc, wall = run([python, os.path.join(HERE, 'table2_full.py'), proj, cell, fout], os.path.join(logs, f'full-{cell}.log'), proj)
            full = json.load(open(fout)) if os.path.exists(fout) else {}
        else:
            wout = os.path.join(out, f'warmup-{cell}.json')
            rc, wall = run([python, os.path.join(HERE, 'table2_runner.py'), proj, cell, wout], os.path.join(logs, f'warmup-{cell}.log'), proj)
            wrec = json.load(open(wout))[0] if os.path.exists(wout) else None
            full = {'warmup_runner': wrec, 'phases': {'generate': wrec['wall']} if wrec else {}, 'vc_status': wrec and wrec['vc_status']}
        gen_t = full.get('phases', {}).get('generate')
        log('warmup', cell, 'rc', rc, 'process', round(wall, 2), 'generate', gen_t and round(gen_t, 3), 'vc', full.get('vc_status'),
            'phases', {k: round(v, 3) for k, v in full.get('phases', {}).items()}, 'gamma', full.get('gamma'), time.strftime('%H:%M:%S'))
        entry = {'full': {'process_rc': rc, 'process_wall': wall, **full}, 'runs': []}
        if gen_t is None:
            entry['gave_up'] = f'warm-up killed after {common.LIMIT} s before generate returned' if rc == 'timeout' else f'warm-up failed rc={rc}'
            log('give up', cell, entry['gave_up'])
        else:
            for k in range(3 if gen_t <= ONE_RUN_ABOVE else 1):
                rec = os.path.join(out, f'rec-{cell}-{k}.json')
                if os.path.exists(rec):
                    os.remove(rec)
                rc, wall = run([python, os.path.join(HERE, 'table2_runner.py'), proj, cell, rec], os.path.join(logs, f'rec-{cell}-{k}.log'), proj)
                recs = json.load(open(rec)) if os.path.exists(rec) else None
                entry['runs'].append({'rc': rc, 'process_wall': wall, 'records': recs, 'when': time.strftime('%H:%M:%S')})
                log(cell, k, 'rc', rc, round(wall, 2), [(round(x['wall'], 3), round(x['z3'], 3), round(x['sympy_numpy'], 3), x['vc_status'])
                                                        for x in recs or []])
        res = json.load(open(path)) if os.path.exists(path) else {}
        res[cell] = entry
        json.dump(res, open(path, 'w'), indent=1)


def fmt(x):
    """Rounding of Table 2: two decimals below 10 s, one decimal from 10 to 100 s, whole seconds above 100 s."""
    return f'{x:.2f}' if x < 10 else f'{x:.1f}' if x < 100 else f'{x:.0f}'


def summarize(out, table1=None):
    res = json.load(open(os.path.join(out, 'all.json')))
    summary, lines = {}, []
    p = lines.append
    for cell, e in res.items():
        full = e['full']
        row = {'name': cell, 'gave_up': e.get('gave_up'), 'n_runs': len(e['runs']), 'warmup': full}
        recs = [r['records'][0] for r in e['runs'] if r['records']]
        if recs:
            strip = lambda x: {k: v for k, v in x.items() if k not in TIMES + ('quantum_incl_z3',)}
            r0 = recs[0]
            row.update({c: statistics.median(x[c] for x in recs) for c in TIMES})
            row.update({'runs_wall': [x['wall'] for x in recs], 'runs_z3': [x['z3'] for x in recs],
                        'runs_quantum': [x['sympy_numpy'] for x in recs], 'runs_agree': all(strip(x) == strip(r0) for x in recs),
                        'warmup_generate': full.get('phases', {}).get('generate'),
                        'spread': (max(x['wall'] for x in recs) - min(x['wall'] for x in recs)) / row['wall'] if len(recs) > 1 else None})
            for c in ('qubits', 'lines', 'loops', 'invariants', 'bound_functions', 'asserts', 'rule_applications', 'rule_holes', 'vc',
                      'vc_status', 'vc_not_checked', 'matrix_notes'):
                row[c] = r0[c]
            row['annot'] = r0['invariants'] + r0['bound_functions'] + r0['asserts']
            row['all_checked'] = set(r0['vc_status']) == {'checked'} and not r0['rule_holes']
        summary[cell] = row
    json.dump(summary, open(os.path.join(out, 'summary.json'), 'w'), indent=1)
    p(f"{'cell':11}{'qb':>3}{'lines':>6}{'loops':>6}{'annot':>6}{'rules':>6}{'VC':>5}  {'marks':18}{'all':>4} {'mn':>2}{'Z3':>9}"
      f"{'Quantum':>10}{'Total':>10} {'runs':>4} {'spread':>7}  warm-up")
    for cell in [c for c in CELLS if c in summary] + [c for c in summary if c not in CELLS]:
        r = summary[cell]
        if r.get('gave_up') or 'wall' not in r:
            p(f'{cell:11} gave up: {r.get("gave_up")}')
            continue
        w = r['warmup']
        ph = w.get('phases') or {}
        g = w.get('gamma') or {}
        wstr = (f"whole script {w['script_wall']:.1f} s (generate {ph.get('generate', 0):.1f}, simulate {ph.get('simulate', 0):.2f}, states "
                f"{ph.get('states_payload', 0):.1f}, Γ {ph.get('session_types', 0):.1f}), Γ rows {g.get('rows')} agree {g.get('agree')}"
                if w.get('script_wall') else f"generate only, {ph.get('generate', 0):.1f} s")
        sp_ = f"{100 * r['spread']:6.1f}%" if r['spread'] is not None else '      -'
        p(f"{cell:11}{r['qubits']:>3}{r['lines']:>6}{r['loops']:>6}{r['annot']:>6}{r['rule_applications']:>6}{r['vc']:>5}  "
          f"{str(r['vc_status']):18}{'yes' if r['all_checked'] else 'NO':>4} {len(r['matrix_notes']):>2}{r['z3']:9.3f}{r['sympy_numpy']:10.3f}"
          f"{r['wall']:10.3f} {r['n_runs']:>4} {sp_}  {wstr}")
    counts = {}
    for cell, r in summary.items():
        if 'wall' in r:
            counts.setdefault(cell.split('_n')[0], set()).add((r['rule_applications'], r['vc'], r['annot'], r['all_checked'], len(r['matrix_notes'])))
    p(f"\ncounts per example over its sizes (rules, VC, annotations, all checked, matrix notes): {({k: sorted(v) for k, v in counts.items()})}")
    t1 = json.load(open(os.path.join(table1, 'summary.json'))) if table1 else {}
    p('\nTable 2 rows (n = 3 from Table 1' + ('' if t1 else ', not given') + '):')
    for name, label in SERIES.items():
        cols = []
        for n in SIZES:
            if n == 3:
                cols.append(fmt(t1[name]['wall']) if name in t1 else '?')
            else:
                r = summary.get(f'{name}_n{n}')
                cols.append(fmt(r['wall']) if r and 'wall' in r else '--')
        p(f"{label:22} & {' & '.join(cols)} \\\\")
    text = '\n'.join(lines)
    open(os.path.join(out, 'tables.txt'), 'w').write(text + '\n')
    print(text)
    return summary


def main():
    ap = argparse.ArgumentParser(description=__doc__.split('\n')[0])
    ap.add_argument('cells', nargs='*', help=f'cells to run (default: all {len(CELLS)})')
    ap.add_argument('--out', help='folder for the results')
    ap.add_argument('--python', default=sys.executable, help='interpreter of the runs (default: this one)')
    ap.add_argument('--skip-long', action='store_true', help='leave out ' + ', '.join(LONG))
    ap.add_argument('--no-wait', action='store_true', help='do not wait for a quiet machine')
    ap.add_argument('--keep-copy', action='store_true', help='keep the temporary copy of the project')
    ap.add_argument('--summarize', metavar='DIR', help='only recompute summary.json and tables.txt from DIR/all.json')
    ap.add_argument('--table1', metavar='DIR1', help='results of table1.py, for the column n = 3')
    a = ap.parse_args()
    if a.summarize:
        summarize(common.outdir(a.summarize), a.table1)
        return
    if not a.out:
        ap.error('--out is required')
    unknown = set(a.cells) - set(CELLS)
    if unknown:
        ap.error(f'unknown cells {sorted(unknown)}')
    cells = [c for c in CELLS if c in a.cells] if a.cells else list(CELLS)
    if a.skip_long:
        cells = [c for c in cells if c not in LONG]
    out = common.outdir(a.out)
    log = common.Log(os.path.join(out, 'drive.log'))
    common.start(out, a.python, not a.no_wait, log, f'table2 {cells}')
    proj = common.copy_project()
    make_sizes(proj, cells)
    log('copy of the project:', proj)
    try:
        with common.LoadLog(os.path.join(out, 'load.log')):
            drive(cells, proj, a.python, out, log)
        summarize(out, a.table1)
        log('done', time.strftime('%Y-%m-%d %H:%M:%S'), 'load', ' '.join(f'{x:.2f}' for x in os.getloadavg()))
    finally:
        common.remove_copy(proj, a.keep_copy)


if __name__ == '__main__':
    main()
