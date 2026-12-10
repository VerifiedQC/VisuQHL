"""Trotter product formula for the transverse-field Ising model (QEDIA: Qhl/Examples/TrotterTFIMTriple.lean,
TrotterTFIMClassicalTriple.lean and Qhl/Register/TFIMApprox.lean, read at commit 3dfe80b893 of
github.com/qedia/quantum-formal-verification), bounded instance n = 3 qubits, N = 2 slices.

QEDIA's program (TrotterTFIMTriple.lean:142-163, tfimProg; with the parameters in the classical store,
TrotterTFIMClassicalTriple.lean:44-50):

    i := 0;
    while i < N do
      j := 0; while j < n do q[j] *= Rx(2 a_j θ/N); j := j + 1 od;              -- xLayer
      j := 0; while j < n - 1 do (q[j], q[j+1]) *= Rzz(2 b_j θ/N); j := j + 1 od;  -- zzLayer
      i := i + 1
    od

Specification: QEDIA's approximation triple approxSourceDeriv (TrotterTFIMClassicalTriple.lean:452-475),

    { Φ_ε, c|ψ⟩⟨ψ| } tfimProg { true, c(|U_θ ψ⟩⟨U_θ ψ| + εI) },   c = 1/(1 + ε),

with U_θ = e^{-iθH}, H = H_X + H_ZZ, H_X = Σ_j a_j X_j, H_ZZ = Σ_j b_j Z_j Z_{j+1} (evolution, TFIMApprox.lean:42-43),
and Φ_ε: N ≥ 1 and ε ≥ θ²‖[H_X, H_ZZ]‖/(2N), the first-order Trotter error bound (good, TrotterTFIMClassicalTriple
.lean:205-206; trotterErrorBound, TFIMApprox.lean:80-83). W = B·A is one slice (Register/TFIM.lean:138-151: A = AOp,
the whole Rx layer; B = BOp, the whole Rzz layer; W = WOp; W^s ψ = wIter = sW).
The derivation follows QEDIA's proof outline (§6.4 of the QEDIA paper). Every invariant carries the factor c
(scaledSourceDeriv, TrotterTFIMClassicalTriple.lean:410-425). The loop ends in the asserted state c|W^N ψ⟩⟨W^N ψ|,
the exact product-formula triple (exactDeriv, :154-170) scaled by c. The last (Rule-Conseq) step (:462-475) is the
verification condition

    c|W^N ψ⟩⟨W^N ψ|  ≤  c(|U_θ ψ⟩⟨U_θ ψ| + εI).

QEDIA proves it from the error bound ‖W^N − U_θ‖ ≤ θ²‖[H_X, H_ZZ]‖/(2N) (norm_product_sub_evolution_le,
TFIMApprox.lean:105-107). Here it is tested on samples, like every quantum verification condition of this example.
Invariants, taken from QEDIA (TrotterTFIMClassicalTriple.lean:74-79, TrotterTFIMTriple.lean:172-186), times c:
  outer loop      0 ≤ i ≤ N          |W^i ψ⟩          (invariant / sW)
  Rx layer        0 ≤ j ≤ n, i < N   |A_j W^i ψ⟩      (chi1, A_j = aPart j: the first j Rx gates)
  Rzz layer       0 ≤ j ≤ n−1, i < N |B_j A W^i ψ⟩    (chi2, B_j = bPart j: the first j Rzz gates)
Bound functions (loop.rank) N − i, n − j and n − 1 − j, as in countedProg.

Parameters and sampling. θ, a_j, b_j, ε and ψ are parameters of the specification. QEDIA keeps θ, a, b, N and ε in
the classical store (TrotterTFIMClassicalTriple.lean:17-24). The classical assertions here are Z3 integer arithmetic
and cannot state Φ_ε, so Φ_ε is a condition on the samples, as in QEDIA's tfimDerivApprox (TrotterTFIMTriple.lean:
743-751), where ε and the bound are hypotheses of the theorem. Each sample draws a_j and b_j uniformly from [−2, 2]
and ψ as eight complex Gaussian amplitudes, normalized; then it draws t uniformly from [0.01, 0.9], sets
θ = ±√(2N·t/‖[H_X, H_ZZ]‖) with a sign drawn uniformly, and sets ε to the bound θ²‖[H_X, H_ZZ]‖/(2N) computed from
these values (so ε = t up to rounding), the smallest ε that Φ_ε allows. Keeping ε below 1 matters: for ε ≥ 1 the last
condition holds for every pair of states, since |v⟩⟨v| ≤ I.

The verification conditions that compare two different quantum predicates are tested numerically (status ≈), not
proved: with an arbitrary input ψ (eight symbolic amplitudes) and symbolic angles, exact SymPy simplification of the
8×8 predicates did not finish (one matrix entry took more than three minutes). The derivation is the same either way;
each of them is tested in floating point on 8 samples, for every value of the counters that the condition allows. The
other verification conditions are checked. The states in the Γ column come from a symbolic simulation; the locus
rule for each gate is chosen on random samples of its matrix.

Run:  generator/.venv/bin/python generator/examples/trotter.py
"""
import math
import os
import sys
import time

sys.path.insert(0, os.path.join(os.path.dirname(__file__), '..'))
import numpy as np  # noqa: E402
import sympy as sp  # noqa: E402

from qhlgen import (TRUE, Bin, Context, Display, Generator, Num, QName, Var, export_js,  # noqa: E402
                    loops, parse_program, payload, print_tree, summarize)

n, N = 3, 2
theta = sp.Symbol('theta', real=True)
a = sp.symbols('a0:3', real=True)
b = sp.symbols('b0:2', real=True)
c = sp.symbols('c0:8')  # ψ: any state of the three qubits

I2 = sp.eye(2)
kron = sp.kronecker_product


def Rx(phi):  # QEDIA Gate/Qubit.lean:188-193, exp(-i phi X / 2)
    return sp.Matrix([[sp.cos(phi / 2), -sp.I * sp.sin(phi / 2)], [-sp.I * sp.sin(phi / 2), sp.cos(phi / 2)]])


def Rzz(phi):  # QEDIA Gate/Rzz.lean:66, exp(-i phi Z⊗Z / 2)
    e = sp.exp(-sp.I * phi / 2)
    return sp.diag(e, 1 / e, 1 / e, e)


# The counter j ends its loops at n (Rx layer) and n − 1 (Rzz layer). The layers have no gate there, and the gate
# families are the identity at these values.
def RX(j):  # the gate of the Rx layer at counter j: Rx(2 a_j θ/N) (TrotterTFIMTriple.lean:117)
    return Rx(2 * a[j] * theta / N) if j < n else sp.eye(2)


def RZZ(j):  # the gate of the Rzz layer at counter j: Rzz(2 b_j θ/N) (TrotterTFIMTriple.lean:133)
    return Rzz(2 * b[j] * theta / N) if j < n - 1 else sp.eye(4)


def on(j, g):  # a one-qubit gate on q[j] of three qubits
    ms = [I2] * n
    ms[j] = g
    return kron(kron(ms[0], ms[1]), ms[2])


def on2(j, g):  # a two-qubit gate on q[j], q[j+1]
    return kron(g, I2) if j == 0 else kron(I2, g)


def Apart(k):  # aPart: the first k gates of the Rx layer (identity beyond n)
    m = sp.eye(2 ** n)
    for j in range(min(k, n)):
        m = on(j, RX(j)) * m
    return m


def Bpart(k):  # bPart: the first k gates of the Rzz layer
    m = sp.eye(2 ** n)
    for j in range(min(k, n - 1)):
        m = on2(j, RZZ(j)) * m
    return m


psi = sp.Matrix(c)
A, B = Apart(n), Bpart(n - 1)
W = B * A
_pow = {0: psi}


def Wpow(s):  # W^s ψ (wIter), for the symbolic simulation of the Γ column
    if s not in _pow:
        _pow[s] = W * Wpow(s - 1)
    return _pow[s]


# ---- numeric versions (numpy), functions of a sample S of all parameters: these are what the checks use
def rx_np(phi):
    return np.array([[np.cos(phi / 2), -1j * np.sin(phi / 2)], [-1j * np.sin(phi / 2), np.cos(phi / 2)]])


def rzz_np(phi):
    e = np.exp(-1j * phi / 2)
    return np.diag([e, 1 / e, 1 / e, e])


def on_np(j, g):
    ms = [np.eye(2)] * n
    ms[j] = g
    return np.kron(np.kron(ms[0], ms[1]), ms[2])


def on2_np(j, g):
    return np.kron(g, np.eye(2)) if j == 0 else np.kron(np.eye(2), g)


def RX_np(S, j):
    return rx_np(2 * S['a'][j] * S['theta'] / N) if j < n else np.eye(2, dtype=complex)


def RZZ_np(S, j):
    return rzz_np(2 * S['b'][j] * S['theta'] / N) if j < n - 1 else np.eye(4, dtype=complex)


def Apart_np(S, k):
    m = np.eye(2 ** n, dtype=complex)
    for t in range(min(k, n)):
        m = on_np(t, RX_np(S, t)) @ m
    return m


def Bpart_np(S, k):
    m = np.eye(2 ** n, dtype=complex)
    for t in range(min(k, n - 1)):
        m = on2_np(t, RZZ_np(S, t)) @ m
    return m


def Wpow_np(S, s):
    W_ = Bpart_np(S, n - 1) @ Apart_np(S, n)
    v = S['psi']
    for _ in range(s):
        v = W_ @ v
    return v


def proj_np(v):
    return np.outer(v, v.conj())


PAULI_X = np.array([[0, 1], [1, 0]], dtype=complex)
PAULI_ZZ = np.diag([1, -1, -1, 1]).astype(complex)


def HX_np(S):  # H_X = Σ_j a_j X_j
    return sum(S['a'][j] * on_np(j, PAULI_X) for j in range(n))


def HZZ_np(S):  # H_ZZ = Σ_j b_j Z_j Z_{j+1}
    return sum(S['b'][j] * on2_np(j, PAULI_ZZ) for j in range(n - 1))


def comm_norm(S):  # ‖[H_X, H_ZZ]‖, the operator norm of the commutator
    hx, hz = HX_np(S), HZZ_np(S)
    return float(np.linalg.norm(hx @ hz - hz @ hx, 2))


def error_bound(S):  # trotterErrorBound (TFIMApprox.lean:80-83): θ²‖[H_X, H_ZZ]‖/(2N)
    return S['theta'] ** 2 / (2 * N) * comm_norm(S)


def U_psi_np(S):  # U_θ ψ = e^{-iθH} ψ, H = H_X + H_ZZ, by diagonalizing H
    w, v = np.linalg.eigh(HX_np(S) + HZZ_np(S))
    return v @ (np.exp(-1j * S['theta'] * w) * (v.conj().T @ S['psi']))


def scale(S):  # c = 1/(1 + ε)
    return 1 / (1 + S['eps'])


def sampler(rng):
    """a_j, b_j uniform in [−2, 2]; ψ normalized complex Gaussian; θ such that the error bound is t ∈ [0.01, 0.9];
    ε = the bound computed from these values, the smallest ε that Φ_ε allows."""
    psi_ = np.array([complex(rng.gauss(0, 1), rng.gauss(0, 1)) for _ in range(2 ** n)])
    S = {'a': [rng.uniform(-2, 2) for _ in range(n)], 'b': [rng.uniform(-2, 2) for _ in range(n - 1)],
         'psi': psi_ / np.linalg.norm(psi_)}
    t = rng.uniform(0.01, 0.9)
    S['theta'] = math.copysign(math.sqrt(2 * N * t / comm_norm(S)), rng.uniform(-1, 1))
    S['eps'] = error_bound(S)
    return S


preds_np = {
    'Pre': lambda S: scale(S) * proj_np(S['psi']),
    'PF': lambda S: scale(S) * proj_np(Wpow_np(S, N)),
    'Post': lambda S: scale(S) * (proj_np(U_psi_np(S)) + S['eps'] * np.eye(2 ** n)),
    'S': lambda S, i: scale(S) * proj_np(Wpow_np(S, i)),
    'SX': lambda S, i, j: scale(S) * proj_np(Apart_np(S, j) @ Wpow_np(S, i)),
    'SZ': lambda S, i, j: scale(S) * proj_np(Bpart_np(S, j) @ Apart_np(S, n) @ Wpow_np(S, i)),
}

QUBITS = ['q[0]', 'q[1]', 'q[2]']
CVARS = {'i': (0, N), 'j': (0, n)}
# the checks run in the numeric context; the symbolic one drives the Γ simulation, which needs the gates only
ctx = Context(qubits=QUBITS, cvars=dict(CVARS), gates={'RX': RX_np, 'RZZ': RZZ_np}, meas={}, preds=preds_np,
              params=[], samples=8, sampler=sampler)
sym_ctx = Context(qubits=QUBITS, cvars=dict(CVARS), gates={'RX': RX, 'RZZ': RZZ}, meas={}, preds={},
                  params=[theta, *a, *b, *c])

SOURCE = """i := 0;
while i < 2 do
  j := 0;
  while j < 3 do
    RX(j)[q[j]];
    j := j + 1
  od;
  j := 0;
  while j < 2 do
    RZZ(j)[q[j], q[j + 1]];
    j := j + 1
  od;
  i := i + 1
od;
assert PF"""
prog = parse_program(SOURCE)
annotations = {'PF': (TRUE, QName('PF'))}  # QEDIA's outline: { Φ_ε, c|W^N ψ⟩⟨W^N ψ| } after the loop


def nm(key, label):
    return f'<span class="nm" data-def="{key}">{label}</span>'


C_, PSI_, W_, EPS_ = nm('c', 'c'), nm('psi', 'ψ'), nm('W', 'W'), nm('eps', 'ε')
disp = Display(
    inline={
        'Pre': (f'{C_}|{PSI_}⟩⟨ψ|', 'c|psi><psi|'),
        'PF': (f'{C_}|{W_}<sup>N</sup>{PSI_}⟩⟨W<sup>N</sup>ψ|', 'c|W^N psi><W^N psi|'),
        'Post': (f'{C_}(|{nm("U", "U<sub>θ</sub>")}{PSI_}⟩⟨U<sub>θ</sub>ψ| + {EPS_}I)', 'c(|U psi><U psi| + eps I)'),
        'S': lambda args, html: (f'{C_}|{W_}<sup>{args[0]}</sup>{PSI_}⟩⟨W<sup>{args[0]}</sup>ψ|' if html
                                 else f'c|W^{args[0]} psi><.|'),
        'SX': lambda args, html: (f'{C_}|{nm("Aj", "A")}<sub>{args[1]}</sub>W<sup>{args[0]}</sup>ψ⟩⟨⋯|' if html
                                  else f'c|A_{args[1]} W^{args[0]} psi><.|'),
        'SZ': lambda args, html: (f'{C_}|{nm("Bj", "B")}<sub>{args[1]}</sub>AW<sup>{args[0]}</sup>ψ⟩⟨⋯|' if html
                                  else f'c|B_{args[1]} A W^{args[0]} psi><.|'),
        'RX': lambda args, html: (nm('RX', f'R<sub>x</sub>(2a<sub>{args[0]}</sub>θ/N)') if html else f'Rx(2a_{args[0]} θ/N)'),
        'RZZ': lambda args, html: (nm('RZZ', f'R<sub>zz</sub>(2b<sub>{args[0]}</sub>θ/N)') if html else f'Rzz(2b_{args[0]} θ/N)'),
    },
    defs={
        'psi': '|ψ⟩: any state of q[0], q[1], q[2]. The checks draw it at random (eight complex Gaussian amplitudes, '
               'normalized); the Γ column uses eight symbolic amplitudes c<sub>0</sub>, …, c<sub>7</sub>',
        'W': 'W = BA, one slice of the first-order product formula for H = Σ a<sub>j</sub>X<sub>j</sub> + Σ b<sub>j</sub>Z<sub>j</sub>Z<sub>j+1</sub>: '
             'all R<sub>x</sub> gates, then all R<sub>zz</sub> gates (QEDIA Register/TFIM.lean, WOp). N = 2 slices here',
        'Aj': 'A<sub>j</sub>: the first j gates of the R<sub>x</sub> layer (QEDIA aPart); A = A<sub>3</sub> is the whole layer',
        'Bj': 'B<sub>j</sub>: the first j gates of the R<sub>zz</sub> layer (QEDIA bPart); B = B<sub>2</sub> is the whole layer',
        'RX': 'R<sub>x</sub>(φ) = e<sup>−iφX/2</sup> on q[j]; φ = 2a<sub>j</sub>θ/N, with a<sub>j</sub>, θ parameters of the specification',
        'RZZ': 'R<sub>zz</sub>(φ) = e<sup>−iφZ⊗Z/2</sup> on q[j], q[j+1]; φ = 2b<sub>j</sub>θ/N, with b<sub>j</sub>, θ parameters of the specification',
        'c': 'c = 1/(1 + ε): the factor of QEDIA\'s approximation triple. Every predicate of the derivation carries it, so '
             'that the postcondition c(|U<sub>θ</sub>ψ⟩⟨U<sub>θ</sub>ψ| + εI) is at most I (QEDIA scaledSourceDeriv)',
        'eps': 'ε: the target error. QEDIA\'s classical precondition Φ<sub>ε</sub> requires N ≥ 1 and '
               'ε ≥ θ<sup>2</sup>‖[H<sub>X</sub>, H<sub>ZZ</sub>]‖/(2N), the first-order Trotter error bound, where '
               'H<sub>X</sub> = Σ a<sub>j</sub>X<sub>j</sub>, H<sub>ZZ</sub> = Σ b<sub>j</sub>Z<sub>j</sub>Z<sub>j+1</sub>, '
               '[H<sub>X</sub>, H<sub>ZZ</sub>] = H<sub>X</sub>H<sub>ZZ</sub> − H<sub>ZZ</sub>H<sub>X</sub> and ‖·‖ is the operator norm '
               '(QEDIA trotterErrorBound). Here Φ<sub>ε</sub> is a condition on the samples: each draws θ so that the bound '
               'lies between 0.01 and 0.9 and sets ε to the bound computed from the sample, the smallest ε that '
               'Φ<sub>ε</sub> allows. The last verification condition is tested on these samples; QEDIA proves it from '
               'the bound ‖W<sup>N</sup> − U<sub>θ</sub>‖ ≤ θ<sup>2</sup>‖[H<sub>X</sub>, H<sub>ZZ</sub>]‖/(2N)',
        'U': 'U<sub>θ</sub> = e<sup>−iθH</sup>, H = H<sub>X</sub> + H<sub>ZZ</sub> = Σ a<sub>j</sub>X<sub>j</sub> + '
             'Σ b<sub>j</sub>Z<sub>j</sub>Z<sub>j+1</sub>: the evolution that the circuit approximates (QEDIA evolution), '
             'computed for each sample by diagonalizing H',
    })

outer, xl, zl = loops(prog)
i, j = Var('i'), Var('j')


def rng(v, lo, hi):
    return Bin('and', Bin('<=', Num(lo), v), Bin('<=', v, Num(hi)))


inside = Bin('and', Bin('<=', Num(0), i), Bin('<', i, Num(N)))   # the outer counter, carried by the layer masks
outer.invariant = (rng(i, 0, N), QName('S', (i,)))
outer.rank = Bin('-', Num(N), i)
xl.invariant = (Bin('and', inside, rng(j, 0, n)), QName('SX', (i, j)))
xl.rank = Bin('-', Num(n), j)
zl.invariant = (Bin('and', inside, rng(j, 0, n - 1)), QName('SZ', (i, j)))
zl.rank = Bin('-', Num(n - 1), j)

if __name__ == '__main__':
    gen = Generator(ctx, disp, annotations)
    t0 = time.time()
    root = gen.generate(prog, (TRUE, QName('Pre')), (TRUE, QName('Post')))
    elapsed = time.time() - t0
    print(f'generated in {elapsed:.1f}s')
    print_tree(gen, root)
    print('status counts:', summarize(root))

    from simulate import Simulator, states_payload
    from sessions import declare, session_types
    names = [(f'|{PSI_}⟩', psi), (f'{W_}|{PSI_}⟩', Wpow(1)), (f'{W_}²|{PSI_}⟩', Wpow(2))]
    for s_ in range(N):
        w_ = '' if s_ == 0 else W_ if s_ == 1 else f'{W_}²'
        for k_ in range(1, n + 1):
            names.append((f'{nm("Aj", f"A<sub>{k_}</sub>")}{w_}|{PSI_}⟩' if k_ < n else f'{nm("Aj", "A")}{w_}|{PSI_}⟩', Apart(k_) * Wpow(s_)))
        for k_ in range(1, n - 1):
            names.append((f'{nm("Bj", f"B<sub>{k_}</sub>")}{nm("Aj", "A")}{w_}|{PSI_}⟩', Bpart(k_) * A * Wpow(s_)))
    sim = Simulator(sym_ctx, names=names, max_iters=4)
    sim.run(prog, {'i': None, 'j': None}, psi)
    states, evo, probs = states_payload(sim, sym_ctx, prog)
    # Γ: loci and types by the typing rules (sessions.py); the input's, with their bits and phases, are part of
    # the specification (in Qafny: the type environment σ of the triple). The simulation only checks them.
    types = session_types(ctx, prog, declare(ctx, ('EN', *ctx.qubits)), sim=sim)
    extra = {'states': states, 'types': types, 'evo': evo, 'probs': probs, 'statesNote': 'computed by symbolic simulation',
             'group': 'QEDIA'}
    out = os.path.join(os.path.dirname(__file__), '..', '..', 'app', 'proofs', 'trotter.gen.js')
    export_js(out, 'trotter', payload(gen, root, prog, SOURCE, 'Trotter product formula, TFIM, 3 qubits (QEDIA)', extra=extra))
    print('wrote', os.path.normpath(out), f'({elapsed:.1f}s)')
