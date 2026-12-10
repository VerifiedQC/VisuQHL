"""The data files of the 14 example scripts: identical across three runs and to app/proofs of the checkout.

usage: python measurements/identical.py --out DIR [--python PY] [--runs N] [--no-wait] [--keep-copy] [example ...]

Copies the project into a new temporary directory, then runs each example script three times as a user runs it
(python generator/examples/<name>.py in the copy, default bytecode cache), one process at a time. Before each run the
script's data files are deleted from the copy's app/proofs. After each run their SHA-256 is recorded and compared
across the three runs and with app/proofs of the checkout, which is only read. The process wall time of each run is
recorded too: it is the whole-script time in README.md, "Reproducing the tables of the paper" (interpreter start, imports, derivation, symbolic
simulation, locus types, data file). Waits for a quiet machine first and logs the load into DIR/load.log.
Writes DIR/identical.json, DIR/identical.log, DIR/run-info.json; exits with status 1 if a file differs.
"""
import argparse
import hashlib
import json
import os
import statistics
import subprocess
import sys
import time

sys.dont_write_bytecode = True  # this driver writes nothing into measurements/
import common  # noqa: E402


def sha(p):
    return hashlib.sha256(open(p, 'rb').read()).hexdigest()


def main():
    ap = argparse.ArgumentParser(description=__doc__.split('\n')[0])
    ap.add_argument('examples', nargs='*', help='example scripts to run (default: all 14)')
    ap.add_argument('--out', required=True, help='folder for the results')
    ap.add_argument('--python', default=sys.executable, help='interpreter of the runs (default: this one)')
    ap.add_argument('--runs', type=int, default=3)
    ap.add_argument('--no-wait', action='store_true', help='do not wait for a quiet machine')
    ap.add_argument('--keep-copy', action='store_true', help='keep the temporary copy of the project')
    a = ap.parse_args()
    names = [n for n in common.EXAMPLES if n in a.examples] if a.examples else list(common.EXAMPLES)
    out = common.outdir(a.out)
    log = common.Log(os.path.join(out, 'identical.log'))
    common.start(out, a.python, not a.no_wait, log, f'identical {names}')
    proj = common.copy_project()
    env = common.run_env()
    res = {}
    try:
        with common.LoadLog(os.path.join(out, 'load.log')):
            for name in names:
                hashes, walls = [], []
                for _ in range(a.runs):
                    for key in common.keys(name):
                        p = os.path.join(proj, 'app', 'proofs', key + '.gen.js')
                        if os.path.exists(p):
                            os.remove(p)
                    t0 = time.perf_counter()
                    r = subprocess.run([a.python, os.path.join(proj, 'generator', 'examples', name + '.py')], capture_output=True,
                                       text=True, env=env, cwd=proj, timeout=common.LIMIT)
                    walls.append(time.perf_counter() - t0)
                    if r.returncode:
                        sys.exit(f'{name} failed: {r.stderr[-500:]}')
                    hashes.append({key: sha(os.path.join(proj, 'app', 'proofs', key + '.gen.js')) for key in common.keys(name)})
                repo = {key: sha(os.path.join(common.REPO, 'app', 'proofs', key + '.gen.js')) for key in common.keys(name)}
                res[name] = {'runs': hashes, 'walls': walls, 'median_wall': statistics.median(walls), 'repo': repo,
                             'runs_identical': all(x == hashes[0] for x in hashes), 'equal_to_repo': all(x == repo for x in hashes)}
                log(name, res[name]['runs_identical'], res[name]['equal_to_repo'], [round(w, 2) for w in walls], time.strftime('%H:%M:%S'))
                json.dump(res, open(os.path.join(out, 'identical.json'), 'w'), indent=1)
    finally:
        common.remove_copy(proj, a.keep_copy)
    ok = all(v['runs_identical'] and v['equal_to_repo'] for v in res.values())
    log('all identical across the runs:', all(v['runs_identical'] for v in res.values()), 'all equal to app/proofs:',
        all(v['equal_to_repo'] for v in res.values()), sum(len(v['repo']) for v in res.values()), 'files')
    log('end', time.strftime('%Y-%m-%d %H:%M:%S'), 'load', ' '.join(f'{x:.2f}' for x in os.getloadavg()))
    sys.exit(0 if ok else 1)


if __name__ == '__main__':
    main()
