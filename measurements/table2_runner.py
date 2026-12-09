"""One recorded run of one per-size example script of the project copy (generate only), for Table 2.

usage: python table2_runner.py <project copy> <script name without .py, e.g. qftq_n4> <out.json>

The same timers as table1_runner.py (z3.Solver.check, qhlgen.check_quantum, qhlgen.Generator.generate; nothing in the
generator changes), and these columns besides: qubits (len(ctx.qubits)), lines (len(SOURCE.split('\\n'))), every
verification condition that is not checked (rule, status, both sides as text), and the matrix notes (predicates, gates
and measurements whose legality rests on numeric evidence). The process exits right after the first generate call
returns, so the simulation and the session analysis of the script never run here.
"""
import json
import os
import runpy
import sys
import time

proj, name, out = sys.argv[1], sys.argv[2], sys.argv[3]
GEN = os.path.join(proj, 'generator')
sys.path.insert(0, GEN)
CALLS = 1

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
    src = sys._getframe(1).f_globals.get('SOURCE')
    odd = []
    for n in vcs:
        if n['status'] != 'checked':
            try:
                lhs, rhs = qhlgen.text_pair(self, n['lhs']), qhlgen.text_pair(self, n['rhs'])
            except Exception:  # noqa: BLE001 - Dist nodes have no quantum part
                lhs, rhs = repr(n['lhs']), repr(n['rhs'])
            odd.append({'id': n['id'], 'rule': n['rule'], 'status': n['status'], 'note': n['note'], 'lhs': lhs, 'rhs': rhs})
    records.append({
        'wall': wall, 'z3': d['z3'], 'sympy_numpy': d['quantum'] - d['z3_in_quantum'], 'quantum_incl_z3': d['quantum'],
        'numeric_context': self.ctx.sampler is not None,
        'qubits': len(self.ctx.qubits), 'lines': len(src.split('\n')) if src else None,
        'loops': len(lps), 'invariants': sum(1 for w in lps if w.invariant is not None),
        'bound_functions': sum(1 for w in lps if w.rank is not None),
        'asserts': sum(1 for s in walk_stmt(prog) if isinstance(s, qhlgen.Assert)),
        'rule_applications': sum(1 for n in ns if not n.get('entail')),
        'rule_holes': sum(1 for n in ns if not n.get('entail') and n['status'] == 'hole'),
        'vc': len(vcs), 'vc_status': st, 'vc_not_checked': odd,
        'matrix_notes': self.ctx.matrix_notes(),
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
