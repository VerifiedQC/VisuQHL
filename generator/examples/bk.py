"""The Bravyi–Kitaev basis change as a Fenwick parity network (QEDIA, read at commit 3dfe80b893 of
github.com/qedia/quantum-formal-verification: Qhl/Examples/BKTransformTriple.lean, with the classical layer in
Qhl/Register/BravyiKitaev.lean), bounded instance x = 2, i.e. n = 2^x = 4 qubits.

QEDIA's program (BKTransformTriple.lean:136-158, bkProg; guard liveG, BravyiKitaev.lean:470; control and
target cells ctrlN, tgtN, BravyiKitaev.lean:453-457):

    l := 0;
    while l < x do
      k := 0;
      while k < 2^x do
        if (k + 1)·2^(l+1) ≤ 2^x then CNOT[q[k·2^(l+1) + 2^l − 1], q[k·2^(l+1) + 2^(l+1) − 1]] else skip fi;
        k := k + 1
      od;
      l := l + 1
    od

Specification: QEDIA's triple for every normalized input state (bkCoherentSourceDeriv, BKTransformTriple.lean:778-794),
{ |ψ⟩⟨ψ| } bkProg { |βψ⟩⟨βψ| }, where β = bkUnitary x (:684-685) is the permutation |f⟩ ↦ |bkVec x f⟩ of the basis, built
from the Bravyi–Kitaev matrix over GF(2) (bkMat, BravyiKitaev.lean:135; bkVec, :353). QEDIA's basis-state triple bkDeriv
(:512-515, { |f⟩⟨f| } bkProg { |βf⟩⟨βf| } for every bit string f) is the case ψ = |f⟩. ψ has 16 symbolic amplitudes.
Invariants, as in QEDIA's coherent derivation (coherent_levelSource and bkCoherentSourceDeriv, :741-794):
  outer loop  0 ≤ l ≤ x              |N_l ψ⟩          (coherentAt l: N_l = atOp l, the first l levels)
  inner loop  0 ≤ k ≤ 2^x, l < x     |L_{l,k} N_l ψ⟩  (coherentMid l k: L_{l,k} = midOp l k, the first k blocks of level l)
Bound functions (loop.rank) x − l and 2^x − k. N_l and L_{l,k} are products of the block operators (rungOp, :646-648:
the CNOT of a block that exists, the identity otherwise); β is computed from bkMat, independently of the circuit, so the
entailment at the exit of the outer loop compares the circuit with β (QEDIA bkCircuitOp_eq_bkUnitary, :717).

Run:  generator/.venv/bin/python generator/examples/bk.py
"""
import itertools
import os
import sys
import time

sys.path.insert(0, os.path.join(os.path.dirname(__file__), '..'))
import sympy as sp  # noqa: E402

from qhlgen import (TRUE, Bin, Context, Display, Generator, Num, QName, Var, export_js,  # noqa: E402
                    loops, parse_program, payload, print_tree, summarize)

X = 2
NQ = 2 ** X
QUBITS = [f'q[{t}]' for t in range(NQ)]
amp = sp.symbols(f'c0:{2 ** NQ}')  # ψ: any state of the four qubits
psi = sp.Matrix(amp)


# ---- QEDIA's classical layer (BravyiKitaev.lean), on bit tuples
def live(l, k):  # liveG, :470
    return (k + 1) * 2 ** (l + 1) <= 2 ** X


def ctrl(l, k):  # ctrlN, :453
    return k * 2 ** (l + 1) + 2 ** l - 1


def tgt(l, k):  # tgtN, :457
    return k * 2 ** (l + 1) + 2 ** (l + 1) - 1


def bk_mat(x):  # bkMat, :135: [[β, 0], [corner, β]], the corner's last row all ones
    if x == 0:
        return [[1]]
    b = bk_mat(x - 1)
    m = len(b)
    out = [[0] * (2 * m) for _ in range(2 * m)]
    for r in range(m):
        for c in range(m):
            out[r][c] = b[r][c]
            out[m + r][m + c] = b[r][c]
            out[m + r][c] = 1 if r == m - 1 else 0
    return out


BKM = bk_mat(X)


def bk_vec(f):  # bkVec: β f over GF(2)
    return tuple(sum(BKM[r][c] * f[c] for c in range(NQ)) % 2 for r in range(NQ))


BETA = sp.zeros(2 ** NQ, 2 ** NQ)  # bkUnitary: |f⟩ ↦ |βf⟩
for f in itertools.product([0, 1], repeat=NQ):
    BETA[int(''.join(map(str, bk_vec(f))), 2), int(''.join(map(str, f)), 2)] = 1

CNOT = sp.Matrix([[1, 0, 0, 0], [0, 1, 0, 0], [0, 0, 0, 1], [0, 0, 1, 0]])  # control first
ctx = Context(qubits=QUBITS, cvars={'l': (0, X), 'k': (0, NQ)}, gates={'CNOT': CNOT}, meas={}, preds={}, params=list(amp),
              normalized=[amp])  # ψ is a state: every sample has Σ|c_i|² = 1, so each predicate |v⟩⟨v| is at most I


# ---- the state families: N_l = atOp l, L_{l,k} = midOp l k, products of the block operators rungOp
def rung(l, k):
    if not live(l, k):
        return sp.eye(2 ** NQ)
    return ctx.embed(CNOT, (f'q[{ctrl(l, k)}]', f'q[{tgt(l, k)}]'))


_at, _mid = {}, {}


def at(l):  # coherentAt l = N_l ψ
    if l not in _at:
        _at[l] = psi if l == 0 else mid(l - 1, NQ)
    return _at[l]


def mid(l, k):  # coherentMid l k = L_{l,k} N_l ψ
    if (l, k) not in _mid:
        _mid[(l, k)] = at(l) if k == 0 else rung(l, k - 1) * mid(l, k - 1)
    return _mid[(l, k)]


def proj(v):
    return v * v.H


ctx.preds.update({
    'Pre': proj(psi),
    'Post': proj(BETA * psi),
    'J': lambda l: proj(at(l)),
    'Ac': lambda l, k: proj(mid(l, k)),
})

SOURCE = """l := 0;
while l < 2 do
  k := 0;
  while k < 4 do
    if (k + 1) * 2 ^ (l + 1) <= 4 then
      CNOT[q[k * 2 ^ (l + 1) + 2 ^ l - 1], q[k * 2 ^ (l + 1) + 2 ^ (l + 1) - 1]]
    else
      skip
    fi;
    k := k + 1
  od;
  l := l + 1
od"""
prog = parse_program(SOURCE)


def nm(key, label):
    return f'<span class="nm" data-def="{key}">{label}</span>'


PSI_ = nm('psi', 'ψ')
disp = Display(
    inline={
        'Pre': (f'|{PSI_}⟩⟨ψ|', '|psi><psi|'),
        'Post': (f'|{nm("beta", "β")}{PSI_}⟩⟨βψ|', '|beta psi><beta psi|'),
        'J': lambda args, html: (f'|{nm("net", "N")}<sub>{args[0]}</sub>{PSI_}⟩⟨⋯|' if html else f'|N_{args[0]} psi><.|'),
        'Ac': lambda args, html: (f'|{nm("lev", "L")}<sub>{args[0]},{args[1]}</sub>{nm("net", "N")}<sub>{args[0]}</sub>{PSI_}⟩⟨⋯|'
                                  if html else f'|L_{args[0]},{args[1]} N_{args[0]} psi><.|'),
    },
    defs={
        'psi': '|ψ⟩: any state of q[0], …, q[3], with 16 symbolic amplitudes c<sub>0</sub>, …, c<sub>15</sub> '
               '(QEDIA proves the triple for every normalized input; the basis state |f⟩ is the case of one amplitude 1)',
        'beta': 'β: the Bravyi–Kitaev unitary (QEDIA bkUnitary), the permutation |f⟩ ↦ |βf⟩ of the basis, with β the matrix '
                'over GF(2) of QEDIA bkMat: rows 1000, 1100, 0010, 1111 for four qubits. On a basis state it gives '
                '|f<sub>0</sub>, f<sub>0</sub>⊕f<sub>1</sub>, f<sub>2</sub>, f<sub>0</sub>⊕f<sub>1</sub>⊕f<sub>2</sub>⊕f<sub>3</sub>⟩',
        'net': 'N<sub>l</sub>: the first l levels of the network as one operator (QEDIA atOp; coherentAt l = N<sub>l</sub>ψ). '
               'N<sub>2</sub> is the whole circuit, and N<sub>2</sub> = β',
        'lev': 'L<sub>l,k</sub>: the first k blocks of level l, each a CNOT when (k+1)·2<sup>l+1</sup> ≤ 4 and the identity '
               'otherwise (QEDIA midOp; coherentMid l k = L<sub>l,k</sub>N<sub>l</sub>ψ)',
        'CNOT': 'CNOT: control first; the block CNOT[q[k·2<sup>l+1</sup> + 2<sup>l</sup> − 1], q[k·2<sup>l+1</sup> + 2<sup>l+1</sup> − 1]] '
                'adds the parity of the lower half-block to the block\'s last cell',
    })

outer, inner = loops(prog)
l, k = Var('l'), Var('k')


def rng(v, lo, hi):
    return Bin('and', Bin('<=', Num(lo), v), Bin('<=', v, Num(hi)))


outer.invariant = (rng(l, 0, X), QName('J', (l,)))
outer.rank = Bin('-', Num(X), l)
inner.invariant = (Bin('and', Bin('and', Bin('<=', Num(0), l), Bin('<', l, Num(X))), rng(k, 0, NQ)), QName('Ac', (l, k)))
inner.rank = Bin('-', Num(NQ), k)

if __name__ == '__main__':
    gen = Generator(ctx, disp)
    t0 = time.time()
    root = gen.generate(prog, (TRUE, QName('Pre')), (TRUE, QName('Post')))
    elapsed = time.time() - t0
    print(f'generated in {elapsed:.1f}s')
    print_tree(gen, root)
    print('status counts:', summarize(root))

    from simulate import Simulator, states_payload
    from sessions import declare, session_types
    names = [(f'|{PSI_}⟩', psi), (f'{nm("lev", "L<sub>0,1</sub>")}|{PSI_}⟩', mid(0, 1)),
             (f'{nm("net", "N<sub>1</sub>")}|{PSI_}⟩', at(1)), (f'{nm("beta", "β")}|{PSI_}⟩', BETA * psi)]
    sim = Simulator(ctx, names=names, max_iters=8)  # the inner loop runs 4 times
    sim.run(prog, {'l': None, 'k': None}, psi)
    states, evo, probs = states_payload(sim, ctx, prog)
    # Γ: sessions and types by the typing rules (sessions.py); the input's are part of the specification (in Qafny:
    # the type environment σ of the triple). An arbitrary input of the four qubits is one CH session. The simulation
    # only checks the types.
    types = session_types(ctx, prog, declare(ctx, ('CH', *ctx.qubits)), sim=sim)
    extra = {'states': states, 'types': types, 'evo': evo, 'probs': probs, 'statesNote': 'computed by symbolic simulation',
             'group': 'QEDIA'}
    out = os.path.join(os.path.dirname(__file__), '..', '..', 'app', 'proofs', 'bk.gen.js')
    export_js(out, 'bk', payload(gen, root, prog, SOURCE, 'Bravyi–Kitaev basis change, 4 qubits (QEDIA)', extra=extra))
    print('wrote', os.path.normpath(out), f'({elapsed:.1f}s)')
