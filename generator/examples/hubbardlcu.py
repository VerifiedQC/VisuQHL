"""LCU block encoding of the Bravyi–Kitaev Fermi–Hubbard Hamiltonian (QEDIA: Qhl/Examples/HubbardLCUTriple.lean,
with the Hamiltonian in Qhl/Register/HubbardBK.lean), smallest instance x = 1: n = 2 modes, so 2 system qubits
s[0], s[1] and N = 6(n − 1) = 6 one-hot ancillas a[0..5], 8 qubits in all.

QEDIA's program (HubbardLCUTriple.lean:365-466, lcuProg = prepProg; selProg; unprepProg):

    X[a[0]];
    c := 0; while c < N−1 do (a[c], a[c+1]) *= Givens(θ_c); c := c + 1 od                    -- PREPARE
    c := 0; while c < N do
      a[c] *= sgn(c_c);
      i := 0; while i < n do (a[c], s[i]) *= C-(P_c)_i; i := i + 1 od;                       -- SELECT
      c := c + 1
    od;
    c := 0; while c < N−1 do (a[N−2−c], a[N−1−c]) *= Givens(−θ_{N−2−c}); c := c + 1 od;     -- UNPREPARE
    X[a[0]]

The six terms (termString / termCoef, HubbardBK.lean:565-581), worked out for x = 1 from QEDIA's definitions
(bkMat, pSet, uSet, fSet, rhoSet, xStr, yStr, PLetter.mul, phSign):
    P_0 = X⊗Z  c_0 = t/2      P_1 = X⊗I  c_1 = −t/2     P_2 = I⊗I  c_2 = U/4
    P_3 = Z⊗I  c_3 = −U/4     P_4 = Z⊗Z  c_4 = −U/4     P_5 = I⊗Z  c_5 = U/4
Amplitudes a_l = √(|c_l|/λ) with λ = Σ|c_l| (am), tails tail_k (tl), angles θ_k = arccos(a_k/tail_k) (ang),
signs sg_l (sg); Givens, sgn and control as in Qhl/Gate/Givens.lean and Gate/Qubit.lean.

Specification lcuDeriv (HubbardLCUTriple.lean:1517): { |0⟩_a ⊗ ψ } lcuProg { |Φ_out⟩ } for every unit system
state ψ and every coefficient pair (t, U), with Φ_out = outSt (:1154). Invariants are QEDIA's state families:
    PREPARE   0 ≤ c ≤ N−1         prepSt c   (:564, the first c amplitudes planted, the rest on cell c)
    SELECT    0 ≤ c ≤ N           selSt c    (:821, the first c branches carry sg_l·P_l)
    letters   0 ≤ i ≤ n, c < N    selMid c i (:835, rung c after its sign gate and i letters)
    UNPREPARE 0 ≤ c ≤ N−1         unprepSt c (:1170, the first c inverse Givens applied to selSt N)
with bound functions (loop.rank) N−1−c, N−c, n−i and N−1−c.

The verification conditions that compare two different quantum predicates are tested numerically (status ≈) in a
256-dimensional space: random (t, U) of both signs and random unit ψ, for every counter value that the condition
allows; the other verification conditions are checked. Exact SymPy checks are out of reach at
this size (θ_k involves arccos and square roots of |t|, |U|). The Γ column is not simulated (8 qubits).
QEDIA's further theorems about the output (the block-encoding identity, the Born reading) are not triples
of the program and are not part of this example.

Run:  generator/.venv/bin/python generator/examples/hubbardlcu.py
"""
import math
import os
import sys
import time

sys.path.insert(0, os.path.join(os.path.dirname(__file__), '..'))
import numpy as np  # noqa: E402

from qhlgen import (TRUE, Bin, Context, Display, Generator, Num, QName, Var, export_js,  # noqa: E402
                    loops, parse_program, payload, print_tree, summarize)
from sessions import declare, session_types  # noqa: E402

NS, NA = 2, 6                      # system modes n = 2^x, ancillas N = 6(n − 1)
QUBITS = [f's[{t}]' for t in range(NS)] + [f'a[{t}]' for t in range(NA)]

# ---- the Hamiltonian's six Pauli strings (letters on s[0], s[1]) and coefficient functions
STR = [('x', 'z'), ('x', '1'), ('1', '1'), ('z', '1'), ('z', 'z'), ('1', 'z')]
LET = {'1': np.eye(2), 'x': np.array([[0, 1], [1, 0]]), 'y': np.array([[0, -1j], [1j, 0]]), 'z': np.diag([1, -1])}


def coefs(t, U):
    return [t / 2, -t / 2, U / 4, -U / 4, -U / 4, U / 4]


def data(t, U):
    """am, tl, ang and sg of QEDIA, for one coefficient pair."""
    c = coefs(t, U)
    lam = sum(abs(v) for v in c)
    am = [math.sqrt(abs(v) / lam) if lam > 0 else (1.0 if k == 0 else 0.0) for k, v in enumerate(c)]
    tl = [math.sqrt(sum(am[i] ** 2 for i in range(k, NA))) for k in range(NA + 1)]
    ang = [math.acos(max(-1.0, min(1.0, am[k] / tl[k]))) if tl[k] > 0 else 0.0 for k in range(NA)]
    sg = [-1.0 if v < 0 else 1.0 for v in c]
    return am, tl, ang, sg


def givens(th):  # Gate/Givens.lean:32: |10⟩ ↦ cos θ|10⟩ + sin θ|01⟩, |01⟩ ↦ −sin θ|10⟩ + cos θ|01⟩
    co, si = math.cos(th), math.sin(th)
    return np.array([[1, 0, 0, 0], [0, co, si, 0], [0, -si, co, 0], [0, 0, 0, 1]], dtype=complex)


def control(u):  # Gate/Qubit.lean:311, control first
    out = np.eye(4, dtype=complex)
    out[2:, 2:] = u
    return out


def string(P, m=NS):  # pauliString / stringTake: the letters of the first m sites
    ops = [LET[P[k]] if k < m else np.eye(2) for k in range(NS)]
    return np.kron(ops[0], ops[1])


def anc(k=None):  # the ancilla basis state: all zero, or one-hot at k
    v = np.zeros(2 ** NA)
    v[0 if k is None else 1 << (NA - 1 - k)] = 1
    return v


def emb(w, e):  # ancEmbed: system state w, ancilla state e (system qubits first)
    return np.kron(w, e)


def on(op, qs):  # an operator on some of the eight qubits
    from qhlgen import _embed_np, qubit_index
    return _embed_np(op, [qubit_index(QUBITS, q) for q in qs], len(QUBITS))


def sampler(rng):
    psi = np.array([complex(rng.gauss(0, 1), rng.gauss(0, 1)) for _ in range(2 ** NS)])
    t, U = rng.uniform(-2, 2), rng.uniform(-2, 2)
    am, tl, ang, sg = data(t, U)
    S = {'psi': psi / np.linalg.norm(psi), 't': t, 'U': U, 'am': am, 'tl': tl, 'ang': ang, 'sg': sg}
    S['cache'] = {}
    return S


def prep_st(S, k):  # prepSt
    v = np.zeros(2 ** (NS + NA), dtype=complex)
    for i in range(NA):
        cf = S['am'][i] if i < k else S['tl'][k] if i == k else 0.0
        v += cf * emb(S['psi'], anc(i))
    return v


def sel_w(S, l, i):  # selW
    return S['sg'][i] * string(STR[i]) if i < l else np.eye(2 ** NS)


def sel_st(S, l):  # selSt
    return sum(S['am'][i] * emb(sel_w(S, l, i) @ S['psi'], anc(i)) for i in range(NA))


def sel_mid(S, l, m):  # selMid
    def w(i):
        if i < l:
            return S['sg'][i] * string(STR[i])
        if i == l:
            return S['sg'][l] * string(STR[l], m)
        return np.eye(2 ** NS)
    return sum(S['am'][i] * emb(w(i) @ S['psi'], anc(i)) for i in range(NA))


def unprep_st(S, k):  # unprepSt: the first k inverse Givens of the reversed list N−2, …, 0, applied to selSt N
    key = ('unprep', k)
    if key not in S['cache']:
        v = sel_st(S, NA)
        for j in list(range(NA - 1))[::-1][:k]:
            v = on(givens(-S['ang'][j]), [f'a[{j}]', f'a[{j + 1}]']) @ v
        S['cache'][key] = v
    return S['cache'][key]


def out_st(S):  # outSt: X on a[0] after UNPREPARE
    return on(LET['x'], ['a[0]']) @ unprep_st(S, NA - 1)


def proj(v):
    return np.outer(v, v.conj())


preds = {
    'Pre': lambda S: proj(emb(S['psi'], anc())),
    'Post': lambda S: proj(out_st(S)),
    'Prep': lambda S, c: proj(prep_st(S, c)),
    'Sel': lambda S, c: proj(sel_st(S, c)),
    'Mid': lambda S, c, i: proj(sel_mid(S, c, i)),
    'Unprep': lambda S, c: proj(unprep_st(S, c)),
}
# The counters end their loops at c = NA and i = NS. No gate is applied there, and the gate families are the identity
# at these values.
gates = {
    'X': LET['x'],
    'G': lambda S, c: givens(S['ang'][c]) if c < NA else np.eye(4, dtype=complex),
    'GI': lambda S, j: givens(-S['ang'][j]),
    'SGN': lambda S, c: np.diag([1, S['sg'][c]]).astype(complex) if c < NA else np.eye(2, dtype=complex),
    'CP': lambda S, c, i: control(LET[STR[c][i]]) if c < NA and i < NS else np.eye(4, dtype=complex),
}

ctx = Context(qubits=QUBITS, cvars={'c': (0, NA), 'i': (0, NS)}, gates=gates, meas={}, preds=preds,
              params=[], samples=3, sampler=sampler)

SOURCE = """X[a[0]];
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
X[a[0]]"""
prog = parse_program(SOURCE)


def nm(key, label):
    return f'<span class="nm" data-def="{key}">{label}</span>'


def fam(key, label):
    return lambda args, html: (f'|{nm(key, label)}<sub>{", ".join(args)}</sub>⟩⟨⋯|' if html else f'|{label}_{",".join(args)}><.|')


disp = Display(
    inline={
        'Pre': (f'|0⟩<sub>a</sub> ⊗ |{nm("psi", "ψ")}⟩⟨⋯|', '|0>_a (x) |psi><.|'),
        'Post': (f'|{nm("out", "Φ")}<sub>out</sub>⟩⟨Φ<sub>out</sub>|', '|Phi_out><Phi_out|'),
        'Prep': fam('prep', 'prep'), 'Sel': fam('sel', 'sel'), 'Mid': fam('mid', 'sel'), 'Unprep': fam('unprep', 'unprep'),
        'G': lambda args, html: (nm('G', f'G(θ<sub>{args[0]}</sub>)') if html else f'G(theta_{args[0]})'),
        'GI': lambda args, html: (nm('G', f'G(−θ<sub>{args[0]}</sub>)') if html else f'G(-theta_{args[0]})'),
        'SGN': lambda args, html: (nm('SGN', f'sgn(c<sub>{args[0]}</sub>)') if html else f'sgn(c_{args[0]})'),
        'CP': lambda args, html: (nm('CP', f'C-(P<sub>{args[0]}</sub>)<sub>{args[1]}</sub>') if html else f'C-(P_{args[0]})_{args[1]}'),
    },
    defs={
        'psi': '|ψ⟩: any unit state of the two system qubits s[0], s[1] (random in the numeric tests)',
        'out': 'Φ<sub>out</sub>: QEDIA outSt, X on a[0] after UNPREPARE; its ancilla-vacuum block applies H/λ to ψ',
        'prep': 'prep<sub>c</sub>: QEDIA prepSt, the one-hot ancilla superposition with the first c amplitudes '
                'a<sub>l</sub> = √(|c<sub>l</sub>|/λ) planted and the remaining weight on a[c]; the system holds ψ',
        'sel': 'sel<sub>c</sub>: QEDIA selSt, branch l (ancilla one-hot at l, amplitude a<sub>l</sub>) carries '
               'sg<sub>l</sub>·P<sub>l</sub>ψ for l &lt; c and ψ otherwise; sel<sub>c, i</sub> (selMid) is the same inside rung c, '
               'after its sign gate and the first i letters of P<sub>c</sub>',
        'mid': 'sel<sub>c, i</sub>: QEDIA selMid, inside rung c after its sign gate and the first i letters of P<sub>c</sub>',
        'unprep': 'unprep<sub>c</sub>: QEDIA unprepSt, the first c inverse Givens gates applied to sel<sub>6</sub>',
        'G': 'G(θ): Givens rotation on two ancillas, |10⟩ ↦ cos θ|10⟩ + sin θ|01⟩; θ<sub>c</sub> = arccos(a<sub>c</sub>/tail<sub>c</sub>) '
             'is computed from the coefficients (t, U) in the classical store',
        'SGN': 'sgn(c<sub>c</sub>) = diag(1, ±1): the sign of term c on its ancilla',
        'CP': 'C-(P<sub>c</sub>)<sub>i</sub>: letter i of the Pauli string P<sub>c</sub> on s[i], controlled by a[c]. '
              'P = X⊗Z, X⊗I, I⊗I, Z⊗I, Z⊗Z, I⊗Z with c = t/2, −t/2, U/4, −U/4, −U/4, U/4',
    })

prep_l, sel_l, let_l, unp_l = loops(prog)
c, i = Var('c'), Var('i')


def rng(v, lo, hi):
    return Bin('and', Bin('<=', Num(lo), v), Bin('<=', v, Num(hi)))


prep_l.invariant = (rng(c, 0, NA - 1), QName('Prep', (c,)))
prep_l.rank = Bin('-', Num(NA - 1), c)
sel_l.invariant = (rng(c, 0, NA), QName('Sel', (c,)))
sel_l.rank = Bin('-', Num(NA), c)
let_l.invariant = (Bin('and', Bin('and', Bin('<=', Num(0), c), Bin('<', c, Num(NA))), rng(i, 0, NS)), QName('Mid', (c, i)))
let_l.rank = Bin('-', Num(NS), i)
unp_l.invariant = (rng(c, 0, NA - 1), QName('Unprep', (c,)))
unp_l.rank = Bin('-', Num(NA - 1), c)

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
    out = os.path.join(os.path.dirname(__file__), '..', '..', 'app', 'proofs', 'hubbardlcu.gen.js')
    export_js(out, 'hubbardlcu', payload(gen, root, prog, SOURCE, 'Fermi–Hubbard LCU block encoding, 2 modes (QEDIA)', extra=extra))
    print('wrote', os.path.normpath(out), f'({elapsed:.1f}s)')
