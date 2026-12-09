"""One recorded run of one example script of the project copy, with timers around Z3 and the quantum checks.

usage: python table1_runner.py <project copy> <script name without .py> <out.json>

table1.py starts it in a fresh process for every recorded run. Nothing in the generator changes: the script of the copy
runs unmodified, and only these wrappers are installed before it:
  z3.Solver.check            -> time in Z3 (every call, wherever it comes from, the value analysis included)
  qhlgen.check_quantum       -> time in the quantum checks; minus the Z3 calls made inside it this is the SymPy time
                                (exact contexts) or the NumPy time (numeric contexts)
  qhlgen.Generator.generate  -> one record per derivation: wall time of the call (the script's "generated in", the
                                Total of Table 1), Z3 and Quantum time inside it, the annotations it was given, and the
                                counts of the resulting tree
Annotations = loop invariants + bound functions + assert statements (intermediate assertions) of the program passed to
generate; the specification is not counted. rus.py, qft.py and qftloop.py derive their versions with a broken
annotation after the main derivation, in the same process. The process exits right after the last derivation, so the
symbolic simulation and the session analysis of the script do not run here. The script writes its data files into the
copy's app/proofs.
"""
import json
import os
import runpy
import sys
import time

proj, name, out = sys.argv[1], sys.argv[2], sys.argv[3]
GEN = os.path.join(proj, 'generator')
sys.path.insert(0, GEN)
CALLS = {'rus': 3, 'qft': 2, 'qftloop': 2}.get(name, 1)  # main derivation first, then the broken versions

import z3  # noqa: E402
import qhlgen  # noqa: E402

T = {'z3': 0.0, 'quantum': 0.0, 'z3_in_quantum': 0.0}
depth = {'q': 0}
_check = z3.Solver.check


def check(self, *a, **k):
    t0 = time.perf_counter()
    try:
        return _check(self, *a, **k)
    finally:
        dt = time.perf_counter() - t0
        T['z3'] += dt
        if depth['q']:
            T['z3_in_quantum'] += dt


z3.Solver.check = check
_cq = qhlgen.check_quantum


def check_quantum(*a, **k):
    depth['q'] += 1
    t0 = time.perf_counter()
    try:
        return _cq(*a, **k)
    finally:
        depth['q'] -= 1
        if not depth['q']:
            T['quantum'] += time.perf_counter() - t0


qhlgen.check_quantum = check_quantum


def walk_stmt(s):
    yield s
    for attr in ('items',):
        for t in getattr(s, attr, None) or []:
            yield from walk_stmt(t)
    for attr in ('body', 's1', 's0'):
        t = getattr(s, attr, None)
        if t is not None and isinstance(t, qhlgen.Stmt):
            yield from walk_stmt(t)


def nodes(n):
    yield n
    for k in n['kids']:
        yield from nodes(k)


records = []
_gen = qhlgen.Generator.generate


def generate(self, prog, pre, post):
    before = dict(T)
    t0 = time.perf_counter()
    root = _gen(self, prog, pre, post)
    wall = time.perf_counter() - t0
    d = {k: T[k] - before[k] for k in T}
    lps = qhlgen.loops(prog)
    ns = list(nodes(root))
    vcs = [n for n in ns if n.get('entail')]
    st = {}
    for n in vcs:
        st[n['status']] = st.get(n['status'], 0) + 1
    records.append({
        'wall': wall, 'z3': d['z3'], 'sympy_numpy': d['quantum'] - d['z3_in_quantum'], 'quantum_incl_z3': d['quantum'],
        'numeric_context': self.ctx.sampler is not None,
        'loops': len(lps), 'invariants': sum(1 for w in lps if w.invariant is not None),
        'bound_functions': sum(1 for w in lps if w.rank is not None),
        'asserts': sum(1 for s in walk_stmt(prog) if isinstance(s, qhlgen.Assert)),
        'rule_applications': sum(1 for n in ns if not n.get('entail')),
        'rule_holes': sum(1 for n in ns if not n.get('entail') and n['status'] == 'hole'),
        'vc': len(vcs), 'vc_status': st,
    })
    if len(records) == CALLS:
        json.dump(records, open(out, 'w'), indent=1)
        sys.stdout.flush()
        os._exit(0)
    return root


qhlgen.Generator.generate = generate
sys.argv = [os.path.join(GEN, 'examples', name + '.py')]
runpy.run_path(sys.argv[0], run_name='__main__')
json.dump(records, open(out, 'w'), indent=1)
