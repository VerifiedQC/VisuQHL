"""Quantum signal processing on the Fermi–Hubbard block encoding, after the Bravyi–Kitaev circuit (QEDIA, read at commit
3dfe80b893 of github.com/qedia/quantum-formal-verification: Qhl/Examples/HubbardQSPBK.lean for the whole program,
HubbardQSPTriple.lean for the QSP loop, built on HubbardLCUTriple.lean, and BKTransformTriple.lean for the prefix; the
walk algebra in Qhl/Register/Qubitization.lean), smallest instance x = 1 (2 system qubits s[0], s[1], 6 one-hot
ancillas a[0..5]: 8 qubits) and QSP degree d = 2.

QEDIA's program is qspBKCircuit = bkPrefix ; qspProg (HubbardQSPBK.lean:31-36). bkPrefix is the Bravyi–Kitaev program
bkProg x (BKTransformTriple.lean:136-158) on the system qubits, with the two LCU counters as its level and block
counters (cOuterQ, cInnerQ: here c and i, HubbardQSPTriple.lean:171-174); qspProg is the QSP loop
(HubbardQSPTriple.lean:153-160; the fragments are the LCU programs, reused verbatim):

    c := 0;
    while c < x do                                             -- bkPrefix: level c
      i := 0;
      while i < 2^x do                                         --   block i
        if (i + 1)·2^(c+1) ≤ 2^x then CNOT[s[i·2^(c+1) + 2^c − 1], s[i·2^(c+1) + 2^(c+1) − 1]] else skip fi;
        i := i + 1
      od;
      c := c + 1
    od;
    k := 0;
    while k < d do
      a[0] *= phase(φ_k);        -- phaseProg, phase(φ) = diag(1, e^{iφ}) (Gate/Qubit.lean:111)
      prep; select; unprep;      -- prepQ, selQ, unprepQ: the LCU fragments, X[a[0]] included
      a[0] *= Z;                 -- reflProg, the reflection about |0⟩_a on the walker subspace
      k := k + 1
    od

At x = 1 the prefix has one level and two blocks: block 0 is CNOT[s[0], s[1]], block 1 skips.
Specification (stateCircuitDeriv, HubbardQSPBK.lean:260-267): { |0⟩_a ⊗ ψ } qspBKCircuit { |Ξ_out⟩ }, Ξ_out = qspSt d
applied to e_ψ = |0⟩_a ⊗ βψ: the alternating product Π_{k<d} (Z ∘ lcu ∘ phase(φ_k)) (qspSt, HubbardQSPTriple.lean:300)
after the Bravyi–Kitaev unitary β (bkUnitary, BKTransformTriple.lean:684). QEDIA composes it by (Rule-Seq) from the
prefix triple and qspDeriv (HubbardQSPTriple.lean:1143) applied to βψ; here the prefix is derived in place. QEDIA's
qspBKProg (:39-40) also initializes the ancillas first; the precondition here already has them in |0⟩, as in
stateCircuitDeriv and in the QEDIA paper's triple for QSP_d. β is computed from QEDIA's GF(2) matrix bkMat
(Register/BravyiKitaev.lean:135), independently of the circuit, so the entailment at the exit of the prefix compares the
circuit with β.
Invariants: the prefix uses QEDIA's coherent families (coherent_levelSource and bkCoherentSourceDeriv,
BKTransformTriple.lean:741-794): coherentAt c = the first c levels applied to the input, coherentMid c i = the first i
blocks of level c applied to coherentAt c, here with the ancillas in |0⟩. The QSP loop carries qspSt k (§6, :324-352);
inside pass k each fragment loop carries the prefix of its gate chain applied to the state the pass has reached
(prepPreQ :400, sgnMidQ :455, ctrlPreQ :466, unprepPreQ :536). Bound functions (loop.rank): x − c, 2^x − i, d − k, and
those of the fragments' counted loops.

The verification conditions that compare two different quantum predicates are tested numerically (status ≈) in a
256-dimensional space, on random (t, U), random QSP angles φ_0, φ_1 and random unit ψ, for every counter value that
the condition allows; the classical parts and the Dist conditions are proved by Z3. QEDIA's Tier 2 and 3 results
(the qubitization rotation, the transfer of an ε-close QSP polynomial) are not triples of this program and are not
part of the example. The Γ column is not simulated (8 qubits).

Run:  generator/.venv/bin/python generator/examples/hubbardqsp.py
"""
import itertools
import math
import os
import sys
import time

sys.path.insert(0, os.path.join(os.path.dirname(__file__), '..'))
sys.path.insert(0, os.path.dirname(__file__))
import numpy as np  # noqa: E402

import hubbardlcu as L  # noqa: E402  (gates, Hamiltonian data and helpers of the LCU example)
from qhlgen import (TRUE, Bin, Context, Display, Generator, Num, QName, Var, export_js,  # noqa: E402
                    loops, parse_program, payload, print_tree, summarize)
from sessions import declare, session_types  # noqa: E402

D = 2
NS, NA = L.NS, L.NA
XB = 1                      # x: 2^x = NS system qubits
assert 2 ** XB == NS
CNOT = np.array([[1, 0, 0, 0], [0, 1, 0, 0], [0, 0, 0, 1], [0, 0, 1, 0]], dtype=complex)  # control first


# ---- QEDIA's classical Bravyi–Kitaev layer (Register/BravyiKitaev.lean) for 2^x = NS qubits
def bk_mat(x):  # bkMat, :135: [[β, 0], [corner, β]], the corner's last row all ones
    if x == 0:
        return [[1]]
    b = bk_mat(x - 1)
    m = len(b)
    out = [[0] * (2 * m) for _ in range(2 * m)]
    for r in range(m):
        for col in range(m):
            out[r][col] = b[r][col]
            out[m + r][m + col] = b[r][col]
            out[m + r][col] = 1 if r == m - 1 else 0
    return out


def live(l, k):  # liveG, :470
    return (k + 1) * 2 ** (l + 1) <= 2 ** XB


def ctrl(l, k):  # ctrlN, :453
    return k * 2 ** (l + 1) + 2 ** l - 1


def tgt(l, k):  # tgtN, :457
    return k * 2 ** (l + 1) + 2 ** (l + 1) - 1


BKM = bk_mat(XB)
BETA = np.zeros((2 ** NS, 2 ** NS), dtype=complex)  # bkUnitary: the permutation |f⟩ ↦ |βf⟩ of the system basis
for f in itertools.product([0, 1], repeat=NS):
    g = tuple(sum(BKM[r][col] * f[col] for col in range(NS)) % 2 for r in range(NS))
    BETA[int(''.join(map(str, g)), 2), int(''.join(map(str, f)), 2)] = 1


def phase(th):
    return np.diag([1, np.exp(1j * th)])


def sampler(rng):
    S = L.sampler(rng)
    S['phi'] = [rng.uniform(-math.pi, math.pi) for _ in range(D)]
    return S


def op(S, key, make):
    k = ('op',) + key
    if k not in S['cache']:
        S['cache'][k] = make()
    return S['cache'][k]


# the full-space operators of one pass
def X0(S):
    return op(S, ('X0',), lambda: L.on(L.LET['x'], ['a[0]']))


def Z0(S):
    return op(S, ('Z0',), lambda: L.on(L.LET['z'], ['a[0]']))


def PH(S, k):
    return op(S, ('PH', k), lambda: L.on(phase(S['phi'][k]), ['a[0]']))


def Gop(S, c):
    return op(S, ('G', c), lambda: L.on(L.givens(S['ang'][c]), [f'a[{c}]', f'a[{c + 1}]']))


def GIop(S, j):
    return op(S, ('GI', j), lambda: L.on(L.givens(-S['ang'][j]), [f'a[{j}]', f'a[{j + 1}]']))


def SGNop(S, c):
    return op(S, ('SGN', c), lambda: L.on(np.diag([1, S['sg'][c]]).astype(complex), [f'a[{c}]']))


def CPop(S, c, i):
    return op(S, ('CP', c, i), lambda: L.on(L.control(L.LET[L.STR[c][i]]), [f'a[{c}]', f's[{i}]']))


def RUNGop(S, l, k):  # rungOp: the CNOT of block k at level l, or the identity on a block that does not exist
    if not live(l, k):
        return np.eye(2 ** len(L.QUBITS), dtype=complex)
    return op(S, ('RUNG', l, k), lambda: L.on(CNOT, [f's[{ctrl(l, k)}]', f's[{tgt(l, k)}]']))


def st(S, key, make):
    k = ('st',) + key
    if k not in S['cache']:
        S['cache'][k] = make()
    return S['cache'][k]


# the Bravyi–Kitaev prefix (QEDIA coherentAt / coherentMid, with the ancillas in |0⟩)
def bk_at(S, l):  # the first l levels applied to the input
    if l == 0:
        return st(S, ('bkat', 0), lambda: L.emb(S['psi'], L.anc()))
    return bk_mid(S, l - 1, NS)


def bk_mid(S, l, k):  # the first k blocks of level l applied to bk_at l
    if k == 0:
        return bk_at(S, l)
    return st(S, ('bkmid', l, k), lambda: RUNGop(S, l, k - 1) @ bk_mid(S, l, k - 1))


# the stage families of pass k (QEDIA st0..st7 and the fragment prefixes)
def qsp(S, k):  # st0 = qspSt k, from e_ψ = |0⟩_a ⊗ βψ
    if k == 0:
        return st(S, ('qsp', 0), lambda: L.emb(BETA @ S['psi'], L.anc()))
    return st(S, ('qsp', k), lambda: Z0(S) @ (X0(S) @ unprep(S, k - 1, NA - 1)))


def prep(S, k, c):  # prepPreQ: c Givens after phase and X
    if c == 0:
        return st(S, ('prep', k, 0), lambda: X0(S) @ (PH(S, k) @ qsp(S, k)))
    return st(S, ('prep', k, c), lambda: Gop(S, c - 1) @ prep(S, k, c - 1))


def sel(S, k, l):  # stSel: l whole rungs after PREPARE
    if l == 0:
        return prep(S, k, NA - 1)
    return st(S, ('sel', k, l), lambda: mid(S, k, l - 1, NS))


def mid(S, k, l, m):  # sgnMidQ / ctrlPreQ: rung l after its sign gate and m letters
    if m == 0:
        return st(S, ('mid', k, l, 0), lambda: SGNop(S, l) @ sel(S, k, l))
    return st(S, ('mid', k, l, m), lambda: CPop(S, l, m - 1) @ mid(S, k, l, m - 1))


def unprep(S, k, c):  # unprepPreQ: the first c inverse Givens (j = 4, 3, …) after SELECT
    if c == 0:
        return sel(S, k, NA)
    return st(S, ('unprep', k, c), lambda: GIop(S, NA - 1 - c) @ unprep(S, k, c - 1))


proj = L.proj


def family(state, *sizes):
    """The predicate family |v⟩⟨v| of the states v = state(S, *args), where argument j lies in 0..sizes[j] − 1. The
    counters also take the values at which their loops end (k = D, c = NA, i = NS), and the invariants use c + 1 and
    k + 1. The proof outline has no state for those arguments, and the family is 0 there."""
    zero = np.zeros((2 ** len(L.QUBITS),) * 2, dtype=complex)
    return lambda S, *args: proj(state(S, *args)) if all(0 <= a < n for a, n in zip(args, sizes)) else zero


preds = {
    'Pre': lambda S: proj(bk_at(S, 0)),
    'Post': lambda S: proj(qsp(S, D)),
    'BJ': lambda S, l: proj(bk_at(S, l)),
    'BA': lambda S, l, k: proj(bk_mid(S, l, k)),
    'Q': family(qsp, D + 1),
    'Prep': family(prep, D, NA),
    'Sel': family(sel, D, NA + 1),
    'Mid': family(mid, D, NA, NS + 1),
    'Unprep': family(unprep, D, NA),
}
gates = dict(L.gates)
gates.update({'PH': lambda S, k: phase(S['phi'][k]) if k < D else np.eye(2, dtype=complex),  # no pass k = D
              'Z': L.LET['z'], 'CNOT': CNOT})

ctx = Context(qubits=L.QUBITS, cvars={'k': (0, D), 'c': (0, NA), 'i': (0, NS)}, gates=gates, meas={}, preds=preds,
              params=[], samples=3, sampler=sampler)

SOURCE = """c := 0;
while c < 1 do
  i := 0;
  while i < 2 do
    if (i + 1) * 2 ^ (c + 1) <= 2 then
      CNOT[s[i * 2 ^ (c + 1) + 2 ^ c - 1], s[i * 2 ^ (c + 1) + 2 ^ (c + 1) - 1]]
    else
      skip
    fi;
    i := i + 1
  od;
  c := c + 1
od;
k := 0;
while k < 2 do
  PH(k)[a[0]];
  X[a[0]];
  c := 0;
  while c < 5 do
    G(c)[a[c], a[c + 1]];
    c := c + 1
  od;
  c := 0;
  while c < 6 do
    SGN(c)[a[c]];
    i := 0;
    while i < 2 do
      CP(c, i)[a[c], s[i]];
      i := i + 1
    od;
    c := c + 1
  od;
  c := 0;
  while c < 5 do
    GI(4 - c)[a[4 - c], a[5 - c]];
    c := c + 1
  od;
  X[a[0]];
  Z[a[0]];
  k := k + 1
od"""
prog = parse_program(SOURCE)

nm, fam = L.nm, L.fam
PSI_ = nm('psi', 'ψ')
inline = dict(L.disp.inline)
inline.update({
    'Pre': (f'|0⟩<sub>a</sub> ⊗ |{PSI_}⟩⟨⋯|', '|0>_a (x) |psi><.|'),
    'Post': (f'|{nm("xi", "Ξ")}<sub>out</sub>⟩⟨Ξ<sub>out</sub>|', '|Xi_out><Xi_out|'),
    'BJ': lambda args, html: (f'|0⟩<sub>a</sub> ⊗ |{nm("net", "N")}<sub>{args[0]}</sub>{PSI_}⟩⟨⋯|' if html
                              else f'|0>_a (x) |N_{args[0]} psi><.|'),
    'BA': lambda args, html: (f'|0⟩<sub>a</sub> ⊗ |{nm("lev", "L")}<sub>{args[0]}, {args[1]}</sub>'
                              f'{nm("net", "N")}<sub>{args[0]}</sub>{PSI_}⟩⟨⋯|' if html
                              else f'|0>_a (x) |L_{args[0]},{args[1]} N_{args[0]} psi><.|'),
    'Q': fam('qsp', 'qsp'), 'Prep': fam('prepq', 'prep'), 'Sel': fam('selq', 'sel'), 'Mid': fam('selq', 'sel'),
    'Unprep': fam('unprepq', 'unprep'),
    'PH': lambda args, html: (nm('PH', f'phase(φ<sub>{args[0]}</sub>)') if html else f'phase(phi_{args[0]})'),
})
defs = dict(L.disp.defs)
defs.update({
    'xi': 'Ξ<sub>out</sub>: QEDIA qspSt d applied to e<sub>ψ</sub> = |0⟩<sub>a</sub> ⊗ βψ, the product '
          'Π<sub>k&lt;d</sub> (Z ∘ lcu ∘ phase(φ<sub>k</sub>)) after the Bravyi–Kitaev unitary β; d = 2 here',
    'qsp': 'qsp<sub>k</sub>: QEDIA qspSt, the state after the Bravyi–Kitaev prefix and k passes (the QSP loop invariant); '
           'qsp<sub>0</sub> = |0⟩<sub>a</sub> ⊗ βψ, with β the Bravyi–Kitaev unitary of QEDIA bkMat: on two qubits it maps '
           '|f<sub>0</sub>f<sub>1</sub>⟩ to |f<sub>0</sub>, f<sub>0</sub>⊕f<sub>1</sub>⟩ (matrix rows 10, 11 over GF(2))',
    'prepq': 'prep<sub>k, c</sub>: pass k after its phase gate, X on a[0] and the first c Givens gates (QEDIA prepPreQ)',
    'selq': 'sel<sub>k, c</sub>: pass k after PREPARE and c whole SELECT rungs (QEDIA stSel); sel<sub>k, c, i</sub>: '
            'inside rung c after its sign gate and i letters (sgnMidQ, ctrlPreQ)',
    'unprepq': 'unprep<sub>k, c</sub>: pass k after SELECT and the first c inverse Givens gates (QEDIA unprepPreQ)',
    'PH': 'phase(φ) = diag(1, e<sup>iφ</sup>) on a[0]; the QSP angle φ<sub>k</sub> of pass k is read from the classical store',
    'net': 'N<sub>c</sub>: the first c levels of the Bravyi–Kitaev circuit as one operator on s[0], s[1] (QEDIA atOp; '
           'coherentAt c = N<sub>c</sub>ψ). N<sub>1</sub> is the whole circuit, and N<sub>1</sub> = β',
    'lev': 'L<sub>c, i</sub>: the first i blocks of level c, each a CNOT when (i + 1)·2<sup>c+1</sup> ≤ 2 and the identity '
           'otherwise (QEDIA midOp; coherentMid c i = L<sub>c, i</sub>N<sub>c</sub>ψ)',
    'CNOT': 'CNOT: control first; the Bravyi–Kitaev block CNOT[s[i·2<sup>c+1</sup> + 2<sup>c</sup> − 1], '
            's[i·2<sup>c+1</sup> + 2<sup>c+1</sup> − 1]] adds the parity of the lower half-block to the block\'s last cell',
})
disp = Display(inline=inline, defs=defs)

bko_l, bki_l, qsp_l, prep_l, sel_l, let_l, unp_l = loops(prog)
k_, c_, i_ = Var('k'), Var('c'), Var('i')


def rng(v, lo, hi):
    return Bin('and', Bin('<=', Num(lo), v), Bin('<=', v, Num(hi)))


bko_l.invariant = (rng(c_, 0, XB), QName('BJ', (c_,)))
bko_l.rank = Bin('-', Num(XB), c_)
bki_l.invariant = (Bin('and', Bin('and', Bin('<=', Num(0), c_), Bin('<', c_, Num(XB))), rng(i_, 0, NS)), QName('BA', (c_, i_)))
bki_l.rank = Bin('-', Num(NS), i_)
inpass = Bin('and', Bin('<=', Num(0), k_), Bin('<', k_, Num(D)))
qsp_l.invariant = (rng(k_, 0, D), QName('Q', (k_,)))
qsp_l.rank = Bin('-', Num(D), k_)
prep_l.invariant = (Bin('and', inpass, rng(c_, 0, NA - 1)), QName('Prep', (k_, c_)))
prep_l.rank = Bin('-', Num(NA - 1), c_)
sel_l.invariant = (Bin('and', inpass, rng(c_, 0, NA)), QName('Sel', (k_, c_)))
sel_l.rank = Bin('-', Num(NA), c_)
let_l.invariant = (Bin('and', Bin('and', inpass, Bin('and', Bin('<=', Num(0), c_), Bin('<', c_, Num(NA)))), rng(i_, 0, NS)),
                   QName('Mid', (k_, c_, i_)))
let_l.rank = Bin('-', Num(NS), i_)
unp_l.invariant = (Bin('and', inpass, rng(c_, 0, NA - 1)), QName('Unprep', (k_, c_)))
unp_l.rank = Bin('-', Num(NA - 1), c_)

if __name__ == '__main__':
    gen = Generator(ctx, disp)
    t0 = time.time()
    root = gen.generate(prog, (TRUE, QName('Pre')), (TRUE, QName('Post')))
    elapsed = time.time() - t0
    print(f'generated in {elapsed:.1f}s')
    print_tree(gen, root)
    print('status counts:', summarize(root))
    # Γ: loci and types by the typing rules (sessions.py). The input's are part of the specification (in
    # Qafny: the type environment σ of the triple) and are checked against the precondition; there is no simulation to check the rest.
    types = session_types(ctx, prog, declare(ctx, ('EN', *[q for q in ctx.qubits if q.startswith('s[')]),
                                             ('Nor', {q: 0 for q in ctx.qubits if q.startswith('a[')})),
                          precondition=(TRUE, QName('Pre')))
    extra = {'statesNote': 'not simulated: 8 qubits', 'types': types, 'group': 'QEDIA'}
    out = os.path.join(os.path.dirname(__file__), '..', '..', 'app', 'proofs', 'hubbardqsp.gen.js')
    export_js(out, 'hubbardqsp', payload(gen, root, prog, SOURCE, 'Fermi–Hubbard QSP, 2 modes, degree 2 (QEDIA)', extra=extra))
    print('wrote', os.path.normpath(out), f'({elapsed:.1f}s)')
