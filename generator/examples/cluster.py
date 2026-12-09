"""1D cluster-state preparation, ported from QEDIA (Qhl/Examples/ClusterStateTriple.lean), for n = N, the constant
below (N = 3). The program at N = 3:

    c := 0;
    while c < 3 do
      H[q[c]];
      c := c + 1
    od;
    c := 0;
    while c < 2 do
      CZ[q[c], q[c + 1]];
      c := c + 1
    od

QEDIA's clusterProg = hLayer ;; czChain (ClusterStateTriple.lean:104-114).
- Both layers are counted loops "cnt := 0; while cnt < N do BODY; cnt := cnt + 1 od" (countedProg,
  Qhl/Logic/CountedWhile.lean:119). They share the one counter c, and the CZ chain runs over the n - 1
  nearest-neighbour edges.
- Triple: clusterDeriv (line 189) goes from |0...0> to |C_n> = clusterVec n = clusterFam n (n - 1)
  (Qhl/Register/GraphState.lean:296).
- Loop invariants:
  - Hadamard layer: hadFam c (Qhl/Register/Qubits.lean:215), where the first c cells are |+> and the rest |0>;
  - CZ chain: clusterFam n c (GraphState.lean:205), the state after c edges,
    2^(-n/2) * sum_y czSign(c, y) |y>, with czSign(c, y) = prod_{j<c} (-1)^(y_j y_(j+1)) (lines 160, 174).
- Bound functions (loop.rank): N - c, the natural-number difference.

Run:  generator/.venv/bin/python generator/examples/cluster.py
"""
import itertools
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
CZ = sp.diag(1, 1, 1, -1)


def tensor(vs):
    out = vs[0]
    for v in vs[1:]:
        out = kron(out, v)
    return out


def proj(v):
    return v * v.H


def had_fam(c):
    """QEDIA hadFam c: the first c cells are |+>, the rest |0>."""
    return tensor([plus if j < c else k0 for j in range(N)])


def cluster_fam(c):
    """QEDIA clusterFam n c: CZ on the first c edges applied to |+...+>."""
    amps = []
    for y in itertools.product([0, 1], repeat=N):
        sign = 1
        for j in range(min(c, N - 1)):
            if y[j] and y[j + 1]:
                sign = -sign
        amps.append(sp.Integer(sign))
    return sp.Matrix(amps) / sp.sqrt(2) ** N


ctx = Context(
    qubits=[f'q[{j}]' for j in range(N)],
    cvars={'c': (0, N)},
    gates={'H': H, 'CZ': CZ},
    meas={},
    preds={'P0': proj(had_fam(0)), 'Cn': proj(cluster_fam(N - 1)),
           'Had': lambda c: proj(had_fam(c)), 'Cl': lambda c: proj(cluster_fam(c))},
    params=[],
)

SOURCE = f"""c := 0;
while c < {N} do
  H[q[c]];
  c := c + 1
od;
c := 0;
while c < {N - 1} do
  CZ[q[c], q[c + 1]];
  c := c + 1
od"""
prog = parse_program(SOURCE)


def nm(key, label):
    return f'<span class="nm" data-def="{key}">{label}</span>'


disp = Display(
    inline={
        'P0': ('|000⟩⟨000|', '|000><000|'),
        'Cn': (f'|{nm("Cn", "C<sub>3</sub>")}⟩⟨C<sub>3</sub>|', '|C3><C3|'),
        'Had': lambda args, html: (f'{nm("Had", "H")}<sub>fam</sub>({args[0]})' if html else f'Hfam({args[0]})'),
        'Cl': lambda args, html: (f'{nm("Cl", "C")}<sub>fam</sub>({args[0]})' if html else f'Cfam({args[0]})'),
    },
    defs={
        'Cn': '|C<sub>3</sub>⟩ = 2<sup>−3/2</sup> Σ<sub>y</sub> (−1)<sup>y<sub>0</sub>y<sub>1</sub> + y<sub>1</sub>y<sub>2</sub></sup> |y⟩, '
              'the 1D cluster state on 3 qubits (QEDIA clusterVec, GraphState.lean:296)',
        'Had': 'H<sub>fam</sub>(c): the first c qubits are |+⟩, the rest |0⟩. The invariant of the Hadamard layer '
               '(QEDIA hadFam, Qubits.lean:215)',
        'Cl': 'C<sub>fam</sub>(c): |+++⟩ after CZ on the first c edges, 2<sup>−3/2</sup> Σ<sub>y</sub> Π<sub>j&lt;c</sub> '
              '(−1)<sup>y<sub>j</sub>y<sub>j+1</sub></sup> |y⟩. The invariant of the CZ chain (QEDIA clusterFam, GraphState.lean:205)',
        'CZ': 'CZ[a, b]: |11⟩ ↦ −|11⟩, other basis states unchanged',
    })

hloop, czloop = loops(prog)
hloop.invariant = (TRUE, QName('Had', (Var('c'),)))
hloop.rank = Monus(Num(N), Var('c'))
czloop.invariant = (TRUE, QName('Cl', (Var('c'),)))
czloop.rank = Monus(Num(N - 1), Var('c'))

gen = Generator(ctx, disp)
t0 = time.time()
root = gen.generate(prog, (TRUE, QName('P0')), (TRUE, QName('Cn')))
print(f'generated in {time.time() - t0:.1f}s')
print_tree(gen, root)
print('status counts:', summarize(root))

from simulate import Simulator, states_payload  # noqa: E402
from sessions import declare, session_types  # noqa: E402

sim = Simulator(ctx, names=[('|0⟩', k0), ('|1⟩', k1), ('|+⟩', plus)], max_iters=N)
sim.run(prog, {'c': None}, had_fam(0))
states, evo, probs = states_payload(sim, ctx, prog)
# Γ: sessions and types by the typing rules (sessions.py); the input's, with their bits and phases, are part of
# the specification (in Qafny: the type environment σ of the triple). The simulation only checks them.
types = session_types(ctx, prog, declare(ctx, ('Nor', {q: 0 for q in ctx.qubits})), sim=sim)
print('states:', states)
extra = {'states': states, 'types': types, 'evo': evo, 'probs': probs, 'statesNote': 'computed by symbolic simulation',
         'group': 'QEDIA'}
out = os.path.join(os.path.dirname(__file__), '..', '..', 'app', 'proofs', 'cluster.gen.js')
export_js(out, 'cluster', payload(gen, root, prog, SOURCE, 'Cluster state (QEDIA, n = 3)', extra=extra))
print('wrote', os.path.normpath(out))
