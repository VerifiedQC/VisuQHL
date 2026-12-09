"""Where the time of Total goes besides Z3 and the quantum checks (the Metrics paragraph of the paper).

usage: python measurements/profile_generate.py --out DIR [--python PY] [--no-wait] [--keep-copy] [example ...]

Copies the project into a new temporary directory and, for each example, runs the first Generator.generate call of the
script twice in fresh processes, an unrecorded warm-up and the recorded run, with the default bytecode cache. The
recorded run splits the wall time of generate into Z3 (time in z3.Solver.check), Quantum (time in check_quantum minus
its Z3 calls, as table1_runner.py) and the rest, and splits the rest into check_domains, classify_constant_preds,
classify_constant_ops and audit_matrices (each without its Z3 calls) and the remainder (building the rule applications
and the Python side of the classical checks). Module loading = time in the outermost import statements during generate
that load a module not loaded before. Writes DIR/profile.log (one line per example) and DIR/run-info.json.

The child part (python profile_generate.py --child <project copy> <example>) runs inside the copy and imports nothing from
this folder.
"""
import builtins
import importlib
import os
import runpy
import subprocess
import sys
import time

ORDER = ['rus', 'bell', 'tgate', 'bk', 'qft', 'parh', 'cluster', 'qftq', 'iqft', 'qpe', 'qftloop', 'trotter', 'hubbardlcu', 'hubbardqsp']


def child(proj, name):
    gen_dir = os.path.join(proj, 'generator')
    sys.path.insert(0, gen_dir)
    import z3
    import qhlgen

    T = {}
    depth = {'q': 0, 'c': 0, 'o': 0, 'd': 0, 'a': 0, 'imp': 0, 'gen': 0}

    def add(k, v):
        T[k] = T.get(k, 0.0) + v

    _check = z3.Solver.check

    def check(self, *a, **k):
        t0 = time.perf_counter()
        try:
            return _check(self, *a, **k)
        finally:
            dt = time.perf_counter() - t0
            add('z3', dt)
            for key, label in (('q', 'z3_in_q'), ('c', 'z3_in_ccp'), ('o', 'z3_in_cco'), ('d', 'z3_in_cd'), ('a', 'z3_in_audit')):
                if depth[key]:
                    add(label, dt)

    z3.Solver.check = check

    def wrap_top(label, f, key):
        def w(*a, **k):
            depth[key] += 1
            t0 = time.perf_counter()
            try:
                return f(*a, **k)
            finally:
                depth[key] -= 1
                if not depth[key]:
                    add(label, time.perf_counter() - t0)
        return w

    qhlgen.check_quantum = wrap_top('quantum_incl', qhlgen.check_quantum, 'q')
    qhlgen.Context.classify_constant_preds = wrap_top('ccp', qhlgen.Context.classify_constant_preds, 'c')
    qhlgen.Context.classify_constant_ops = wrap_top('cco', qhlgen.Context.classify_constant_ops, 'o')
    qhlgen.check_domains = wrap_top('check_domains', qhlgen.check_domains, 'd')
    qhlgen.Context.audit_matrices = wrap_top('audit', qhlgen.Context.audit_matrices, 'a')

    def timed_import(f):
        def w(*a, **k):
            if not depth['gen'] or depth['imp']:
                return f(*a, **k)
            n0 = len(sys.modules)
            depth['imp'] += 1
            t0 = time.perf_counter()
            try:
                return f(*a, **k)
            finally:
                depth['imp'] -= 1
                dt = time.perf_counter() - t0
                if len(sys.modules) > n0:
                    add('import', dt)
                    if not depth['q']:
                        add('import_rest', dt)
                    for key, label in (('c', 'import_ccp'), ('o', 'import_cco'), ('a', 'import_audit')):
                        if depth[key]:
                            add(label, dt)
        return w

    builtins.__import__ = timed_import(builtins.__import__)
    importlib.import_module = timed_import(importlib.import_module)
    _gen = qhlgen.Generator.generate

    def generate(self, *a):
        n0 = len(sys.modules)
        depth['gen'] += 1
        t0 = time.perf_counter()
        _gen(self, *a)
        wall = time.perf_counter() - t0
        depth['gen'] -= 1
        q = T.get('quantum_incl', 0) - T.get('z3_in_q', 0)
        z = T.get('z3', 0)
        ccp = T.get('ccp', 0) - T.get('z3_in_ccp', 0)
        cco = T.get('cco', 0) - T.get('z3_in_cco', 0)
        rest = wall - z - q
        cd = T.get('check_domains', 0) - T.get('z3_in_cd', 0)
        au = T.get('audit', 0) - T.get('z3_in_audit', 0)
        print(f'{name:11} wall {wall:6.3f} z3 {z:6.3f} quantum {q:6.3f} | rest {rest:6.3f} = check_domains {cd:.4f} + '
              f'classify_constant_preds {ccp:.3f} + classify_constant_ops {cco:.3f} + audit_matrices {au:.3f} + remainder '
              f'{rest - cd - ccp - cco - au:.3f} | Z3 in check_domains {T.get("z3_in_cd", 0):.4f}, in audit_matrices '
              f'{T.get("z3_in_audit", 0):.4f} | module loading during generate {T.get("import", 0):.3f} s ({len(sys.modules) - n0} '
              f'modules), of it in rest {T.get("import_rest", 0):.3f} s, in classify_constant_preds {T.get("import_ccp", 0):.3f} s, '
              f'in classify_constant_ops {T.get("import_cco", 0):.3f} s, in audit_matrices {T.get("import_audit", 0):.3f} s', flush=True)
        sys.stdout.flush()
        os._exit(0)

    qhlgen.Generator.generate = generate
    sys.argv = [os.path.join(gen_dir, 'examples', name + '.py')]
    runpy.run_path(sys.argv[0], run_name='__main__')


def main():
    import argparse
    sys.dont_write_bytecode = True  # this driver writes nothing into measurements/
    import common
    ap = argparse.ArgumentParser(description=__doc__.split('\n')[0])
    ap.add_argument('examples', nargs='*', help='examples to profile (default: all 14)')
    ap.add_argument('--out', required=True, help='folder for the results')
    ap.add_argument('--python', default=sys.executable, help='interpreter of the runs (default: this one)')
    ap.add_argument('--no-wait', action='store_true', help='do not wait for a quiet machine')
    ap.add_argument('--keep-copy', action='store_true', help='keep the temporary copy of the project')
    a = ap.parse_args()
    names = [n for n in ORDER if n in a.examples] if a.examples else ORDER
    out = common.outdir(a.out)
    log = common.Log(os.path.join(out, 'profile.log'))
    common.start(out, a.python, not a.no_wait, log, f'profile {names}')
    proj = common.copy_project()
    env = common.run_env()
    try:
        for name in names:
            cmd = [a.python, os.path.abspath(__file__), '--child', proj, name]
            subprocess.run(cmd, capture_output=True, text=True, env=env, cwd=proj, timeout=common.LIMIT)  # warm-up
            r = subprocess.run(cmd, capture_output=True, text=True, env=env, cwd=proj, timeout=common.LIMIT)
            log(r.stdout.strip() or f'{name} failed: {r.stderr[-500:]}')
    finally:
        common.remove_copy(proj, a.keep_copy)


if __name__ == '__main__':
    if len(sys.argv) == 4 and sys.argv[1] == '--child':
        child(sys.argv[2], sys.argv[3])
    else:
        main()
