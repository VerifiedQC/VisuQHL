"""Parallel Hadamard, ported from QEDIA (Qhl/Examples/ParallelHadamardTriple.lean), for n = N, the constant below
(N = 3). The program at N = 3:

    i := 0;
    while i < 3 do
      H[x[i]];
      i := i + 1
    od

QEDIA's program phProg is "i := 0; while i < n do x[i] *= H; i := i + 1 od" (ParallelHadamardTriple.lean:88-93),
with these parts:
- pre: P0 = |0...0><0...0| (line 162);
- post: Pplus = |+...+><+...+| (line 168);
- loop invariant: J(i) = |phi_i><phi_i|, with phi_i = |+>^(x)i (x) |0>^(x)(n-i), the interpolating state plusAt
  (lines 99-104, 156);
- bound function: n - i (QEDIA's `rank`, line 173), the natural-number difference, written here as N ∸ i.

QEDIA's invariant has no classical part. The counter i is a bounded integer 0..N here.

Run:  generator/.venv/bin/python generator/examples/parh.py
"""
import os
import sys
import time

sys.path.insert(0, os.path.join(os.path.dirname(__file__), '..'))
import sympy as sp  # noqa: E402

from qhlgen import (TRUE, Context, Display, Generator, Monus, Num, QName, Var, export_js,  # noqa: E402
                    loops, parse_program, payload, print_tree, summarize)

N = 3
kron = sp.kronecker_product
k0, k1 = sp.Matrix([1, 0]), sp.Matrix([0, 1])
plus = (k0 + k1) / sp.sqrt(2)
H = sp.Matrix([[1, 1], [1, -1]]) / sp.sqrt(2)


def tensor(vs):
    out = vs[0]
    for v in vs[1:]:
        out = kron(out, v)
    return out


def plus_at(i):
    """QEDIA plusAt i: the first i cells are |+>, the rest |0> (it stays at |+...+> beyond n)."""
    return tensor([plus if j < i else k0 for j in range(N)])


def proj(v):
    return v * v.H


ctx = Context(
    qubits=[f'x[{j}]' for j in range(N)],
    cvars={'i': (0, N)},
    gates={'H': H},
    meas={},
    preds={'P0': proj(plus_at(0)), 'Pplus': proj(plus_at(N)), 'J': lambda i: proj(plus_at(i))},
    params=[],
)

SOURCE = f"""i := 0;
while i < {N} do
  H[x[i]];
  i := i + 1
od"""
prog = parse_program(SOURCE)


def nm(key, label):
    return f'<span class="nm" data-def="{key}">{label}</span>'


disp = Display(
    inline={
        'P0': ('|000⟩⟨000|', '|000><000|'),
        'Pplus': ('|+++⟩⟨+++|', '|+++><+++|'),
        'J': lambda args, html: (f'{nm("J", "J")}({args[0]})' if html else f'J({args[0]})'),
    },
    defs={
        'J': 'J(i) = |φ<sub>i</sub>⟩⟨φ<sub>i</sub>| with |φ<sub>i</sub>⟩ = |+⟩<sup>⊗i</sup> ⊗ |0⟩<sup>⊗(3−i)</sup>: '
             'the first i qubits are already |+⟩. The loop invariant, from QEDIA (plusAt, J; '
             'ParallelHadamardTriple.lean:103, 156)',
    })

loop = loops(prog)[0]
loop.invariant = (TRUE, QName('J', (Var('i'),)))
loop.rank = Monus(Num(N), Var('i'))

gen = Generator(ctx, disp)
t0 = time.time()
root = gen.generate(prog, (TRUE, QName('P0')), (TRUE, QName('Pplus')))
print(f'generated in {time.time() - t0:.1f}s')
print_tree(gen, root)
print('status counts:', summarize(root))

from simulate import Simulator, states_payload  # noqa: E402
from sessions import declare, session_types  # noqa: E402

sim = Simulator(ctx, names=[('|0⟩', k0), ('|1⟩', k1), ('|+⟩', plus)], max_iters=N)
sim.run(prog, {'i': None}, plus_at(0))
states, evo, probs = states_payload(sim, ctx, prog)
# Γ: sessions and types by the typing rules (sessions.py); the input's, with their bits and phases, are part of
# the specification (in Qafny: the type environment σ of the triple). The simulation only checks them.
types = session_types(ctx, prog, declare(ctx, ('Nor', {q: 0 for q in ctx.qubits})), sim=sim)
print('states:', states)
extra = {'states': states, 'types': types, 'evo': evo, 'probs': probs, 'statesNote': 'computed by symbolic simulation',
         'group': 'QEDIA'}
out = os.path.join(os.path.dirname(__file__), '..', '..', 'app', 'proofs', 'parh.gen.js')
export_js(out, 'parh', payload(gen, root, prog, SOURCE, 'Parallel Hadamard (QEDIA, n = 3)', extra=extra))
print('wrote', os.path.normpath(out))
