"""Exact quantum phase estimation, ported from QEDIA (Qhl/Examples/QPEClassicalTriple.lean): N counting qubits
q[0..N-1], with N the constant below (N = 3), and the target q[N]. The program at N = 3:

    c := 0;
    while c < 3 do
      H[q[c]];
      c := c + 1
    od;
    c := 0;
    while c < 3 do
      CU(2 - c)[q[c], q[3]];
      c := c + 1
    od;
    s := 0;
    while s < 1 do
      SWAP[q[s], q[2 - s]];
      s := s + 1
    od;
    s := 0;
    while s < 3 do
      r := 0;
      while r < s do
        CRi(s - r + 1)[q[2 - s], q[2 - r]];
        r := r + 1
      od;
      H[q[2 - s]];
      s := s + 1
    od

The program is QEDIA's qpeCir = phCtrl ;; kickCir ;; iqftCtrl (QPEClassicalTriple.lean:18-46). Its three parts:
1. phCtrl: a Hadamard on each counting qubit.
2. kickCir: the controlled power U^(2^(n-1-c)) with control q[c] and target q[n] (QPETriple.lean:157-164).
3. iqftCtrl: the inverse QFT of Qhl/Examples/InverseQFTClassicalTriple.lean on the counting register.

QEDIA keeps one counter and packs the inverse QFT's stage and rung counters into it with Nat.pair (iqftStore,
line 30). Here the inverse QFT simply uses its own counters s and r, as in iqft.py.

Specification (qpeDeriv, line 220). QEDIA's x = x0 ... x(N-1) is a classical phase witness that no gate reads:
- precondition: initial masked by eigen, i.e. |0...0> (x) |psi> with U|psi> = e^(2πi natVal(x)/2^N)|psi> (lines 53-60);
- postcondition: |x> (x) |psi> (qpeOutFam, Qhl/Register/Fourier.lean:1452).

Our instance:
- U = diag(1, e^(2πi·5/8)) and |psi> = |1>. The phase 5/8 = 0.101 needs 3 bits, so N >= 3.
- So the eigenrelation is the classical precondition natVal(x) = 5·2^N/8; at N = 3 it is 4·x0 + 2·x1 + x2 = 5.
- Every assertion before the inverse QFT carries it, as QEDIA's eigen mask does.

Loop invariants, from QEDIA:
- Hadamard loop: the first c counting qubits are |+>, the rest |0> (QPETriple.phDeriv, as in parallel Hadamard);
- kickback loop: qpeKickFam x c (Fourier.lean:1459). The first c counting wires carry ph(qftAngle x (n-1-i)), the rest |+>;
- inverse QFT: the invariants of iqft.py on the counting register, with the target |psi> untouched
  (iqftCtrlDeriv, line 182).

Run:  generator/.venv/bin/python generator/examples/qpe.py
"""
import os
import sys
import time

sys.path.insert(0, os.path.join(os.path.dirname(__file__), '..'))
import sympy as sp  # noqa: E402

from qhlgen import (TRUE, Bin, Context, Display, Generator, Monus, Num, QName, Var,  # noqa: E402
                    conj, export_js, loops, parse_expr, parse_program, payload, print_tree, summarize)

N = 3
kron = sp.kronecker_product
X = tuple(Var(f'x{i}') for i in range(N))


def ket(b):
    return sp.Matrix([1 - b, b])


def tensor(vs):
    out = vs[0]
    for v in vs[1:]:
        out = kron(out, v)
    return out


def proj(v):
    return v * v.H


def ph(turns):
    """QEDIA phaseKet(2π·turns) = (|0> + e^(2πi·turns)|1>)/√2; turns is a fraction of a full turn."""
    return sp.Matrix([1, sp.exp(2 * sp.pi * sp.I * turns)]) / sp.sqrt(2)


def angle(x, i):
    """qftAngle x i / 2π = 0.x_i x_(i+1) ... x_(n-1)."""
    return sum(sp.Rational(x[t], 2 ** (t - i + 1)) for t in range(i, N))


def stage(s, x):
    """qftStageFam x s."""
    return tensor([ph(angle(x, i)) if i < s else ket(x[i]) for i in range(N)])


def ladder(s, r, x):
    """qftLadderFamN x s r: the mid-stage family with wire s at ph(π x_s + qftLadderSum r)."""
    k = N - 1 - s  # number of rungs of stage s; the sum stops there
    turns = sp.Rational(x[s], 2) + sum(sp.Rational(x[s + 1 + j], 2 ** (j + 2)) for j in range(min(r, k)))
    return tensor([ph(angle(x, i)) if i < s else ph(turns) if i == s else ket(x[i]) for i in range(N)])


def rev(s, x):
    """qftRevFamN x s: wires i < s or i > n-1-s carry the phase of wire n-1-i."""
    return tensor([ph(angle(x, N - 1 - i)) if (i < s or i > N - 1 - s) else ph(angle(x, i)) for i in range(N)])


def fourier(x):
    """fourierState n x."""
    xv = sum(b * 2 ** (N - 1 - i) for i, b in enumerate(x))
    return sp.Matrix([sp.exp(2 * sp.pi * sp.I * sp.Rational(xv * y, 2 ** N)) for y in range(2 ** N)]) / sp.sqrt(2) ** N


def CR(k):
    """cphase(2π/2^k): |11> -> e^(2πi/2^k)|11>."""
    return sp.diag(1, 1, 1, sp.exp(2 * sp.pi * sp.I / sp.Integer(2) ** k))  # exact for every integer k



def irev(s, x):
    """iqftRevFamN x s: qftRevFam over the wires ph(qftAngle x (n-1-j))."""
    def phi(j):
        return ph(angle(x, N - 1 - j))
    return tensor([phi(N - 1 - i) if (i < s or i > N - 1 - s) else phi(i) for i in range(N)])


def CRi(k):
    """cphase(-2π/2^k): |11> -> e^(-2πi/2^k)|11>, the inverse of C(R_k)."""
    return sp.diag(1, 1, 1, sp.exp(-2 * sp.pi * sp.I / sp.Integer(2) ** k))  # exact for every integer k



PHASE = sp.Rational(5, 8)  # 0.101 in binary
psi = sp.Matrix([0, 1])     # |1>, the eigenvector of U with eigenvalue e^(2πi·5/8)
plus = sp.Matrix([1, 1]) / sp.sqrt(2)
k0 = sp.Matrix([1, 0])


def with_target(v):
    return kron(v, psi)


def h_fam(c):
    """first c counting qubits |+>, the rest |0>, then the target"""
    return with_target(tensor([plus if i < c else k0 for i in range(N)]))


def kick_fam(c, x):
    """qpeKickFam x c"""
    return with_target(tensor([ph(angle(x, N - 1 - i)) if i < c else plus for i in range(N)]))


def CU(k):
    """controlled U^(2^k), control first: |11> -> e^(2πi·5·2^k/8)|11>"""
    return sp.diag(1, 1, 1, sp.exp(2 * sp.pi * sp.I * PHASE * sp.Integer(2) ** k))  # exact for every integer k


H = sp.Matrix([[1, 1], [1, -1]]) / sp.sqrt(2)
SWAP = sp.Matrix([[1, 0, 0, 0], [0, 0, 1, 0], [0, 1, 0, 0], [0, 0, 0, 1]])

ctx = Context(
    qubits=[f'q[{j}]' for j in range(N + 1)],
    cvars={**{f'x{i}': 'bit' for i in range(N)}, 'c': (0, N), 's': (0, N), 'r': (0, N - 1)},
    gates={'H': H, 'CU': CU, 'CRi': CRi, 'SWAP': SWAP},
    meas={},
    preds={
        'Init': proj(h_fam(0)),
        'Had': lambda c: proj(h_fam(c)),
        'Kick': lambda c, *x: proj(kick_fam(c, x)),
        'IRev': lambda s, *x: proj(with_target(irev(s, x))),
        'Stage': lambda m, *x: proj(with_target(stage(m, x))),
        'Lad': lambda k, j, *x: proj(with_target(ladder(k, j, x))),
        'Out': lambda *x: proj(with_target(tensor([ket(b) for b in x]))),
    },
    params=[],
)

SOURCE = f"""c := 0;
while c < {N} do
  H[q[c]];
  c := c + 1
od;
c := 0;
while c < {N} do
  CU({N - 1} - c)[q[c], q[{N}]];
  c := c + 1
od;
s := 0;
while s < {N // 2} do
  SWAP[q[s], q[{N - 1} - s]];
  s := s + 1
od;
s := 0;
while s < {N} do
  r := 0;
  while r < s do
    CRi(s - r + 1)[q[{N - 1} - s], q[{N - 1} - r]];
    r := r + 1
  od;
  H[q[{N - 1} - s]];
  s := s + 1
od"""
prog = parse_program(SOURCE)


def nm(key, label):
    return f'<span class="nm" data-def="{key}">{label}</span>'


T = '<sub>3</sub>'
disp = Display(
    inline={
        'Init': (f'|000⟩⟨000| ⊗ |{nm("psi", "ψ")}⟩⟨ψ|{T}', '|000><000| (x) |psi><psi|'),
        'Out': (f'|{nm("x", "x")}⟩⟨x| ⊗ |{nm("psi", "ψ")}⟩⟨ψ|{T}', '|x><x| (x) |psi><psi|'),
        'Had': lambda args, html: (f'{nm("Had", "Had")}({args[0]})' if html else f'Had({args[0]})'),
        'Kick': lambda args, html: (f'{nm("Kick", "Kick")}({args[0]})' if html else f'Kick({args[0]})'),
        'IRev': lambda args, html: (f'{nm("IRev", "IRev")}({args[0]})' if html else f'IRev({args[0]})'),
        'Stage': lambda args, html: (f'{nm("Stage", "Stage")}({args[0]})' if html else f'Stage({args[0]})'),
        'Lad': lambda args, html: (f'{nm("Lad", "Ladder")}({args[0]}, {args[1]})' if html else f'Ladder({args[0]}, {args[1]})'),
        'CU': lambda args, html: (nm('CU', f'C(U<sup>2<sup>{args[0]}</sup></sup>)') if html else f'C(U^(2^({args[0]})))'),
        'CRi': lambda args, html: (nm('CRi', f'C(R<sub>{args[0]}</sub><sup>−1</sup>)') if html else f'C(R_{{{args[0]}}}^-1)'),
    },
    defs={
        'x': 'x = x<sub>0</sub>x<sub>1</sub>x<sub>2</sub> = 101, the phase 5/8 = 0.101 in binary, which the counting '
             'qubits q[0], q[1], q[2] end in',
        'ph': 'ph(t) = (|0⟩ + e<sup>2πi·t</sup>|1⟩)/√2, one qubit with the relative phase 2πt (QEDIA phaseKet). '
              't is written in binary: ph(0.101) has t = 1/2 + 0/4 + 1/8 = 5/8',
        'psi': '|ψ⟩ = |1⟩ on the target q[3], an eigenvector of U = diag(1, e<sup>2πi·5/8</sup>) with phase 5/8 = 0.101',
        'CU': 'C(U<sup>2<sup>k</sup></sup>)[c, t]: U<sup>2<sup>k</sup></sup> on t when c is 1, with U = diag(1, e<sup>2πi·5/8</sup>) '
              '(QEDIA kickGate, QPETriple.lean:162)',
        'Had': 'Had(c): the first c counting qubits are |+⟩, the rest |0⟩, the target |ψ⟩ (QEDIA QPETriple.phDeriv)',
        'Kick': 'Kick(c): counting wire i &lt; c carries ph(0.x<sub>2−i</sub>…x<sub>2</sub>), the others |+⟩, the target |ψ⟩ '
                '(QEDIA qpeKickFam, Fourier.lean:1459). ph(t) = (|0⟩ + e<sup>2πi·t</sup>|1⟩)/√2',
        'IRev': 'IRev(s) ⊗ |ψ⟩: the Fourier state of x in product form with the outer s pairs of counting wires swapped '
                '(QEDIA iqftRevFamN, Fourier.lean:968)',
        'Stage': 'Stage(m) ⊗ |ψ⟩: counting wire i &lt; m carries ph(0.x<sub>i</sub>…x<sub>2</sub>), the others |x<sub>i</sub>⟩ '
                 '(QEDIA qftStageFam, Fourier.lean:430)',
        'Lad': 'Ladder(k, j) ⊗ |ψ⟩: Stage(k) with wire k at ph(0.x<sub>k</sub> + Σ<sub>i&lt;j</sub> x<sub>k+1+i</sub>/2<sup>i+2</sup>) '
               '(QEDIA qftLadderFamN, Fourier.lean:672)',
        'CRi': 'C(R<sub>k</sub><sup>−1</sup>)[a, b]: |11⟩ ↦ e<sup>−2πi/2<sup>k</sup></sup>|11⟩ (QEDIA cphase(−2π/2<sup>k</sup>))',
        'SWAP': 'SWAP[a, b] exchanges the two qubits',
    })

XV = PHASE * 2 ** N  # natVal(x), the phase as an N-bit integer
# U|psi> = e^(2πi natVal(x)/2^N)|psi>; at N = 3: 4 * x0 + 2 * x1 + x2 = 5
EIGEN = parse_expr(' + '.join(f'{2 ** (N - 1 - i)} * x{i}' if i < N - 1 else f'x{i}' for i in range(N)) + f' = {XV}')
h_loop, kick_loop, rev_loop, stage_loop, rung_loop = loops(prog)
h_loop.invariant = (EIGEN, QName('Had', (Var('c'),)))
h_loop.rank = Monus(Num(N), Var('c'))
kick_loop.invariant = (EIGEN, QName('Kick', (Var('c'),) + X))
kick_loop.rank = Monus(Num(N), Var('c'))
rev_loop.invariant = (TRUE, QName('IRev', (Var('s'),) + X))
rev_loop.rank = Monus(Num(N // 2), Var('s'))
stage_loop.invariant = (TRUE, QName('Stage', (Bin('-', Num(N), Var('s')),) + X))
stage_loop.rank = Monus(Num(N), Var('s'))
rung_loop.invariant = (Bin('<', Var('s'), Num(N)),
                       QName('Lad', (Bin('-', Num(N - 1), Var('s')), Bin('-', Var('s'), Var('r'))) + X))
rung_loop.rank = Monus(Var('s'), Var('r'))

gen = Generator(ctx, disp)
t0 = time.time()
root = gen.generate(prog, (EIGEN, QName('Init')), (TRUE, QName('Out', X)))
print(f'generated in {time.time() - t0:.1f}s')
print_tree(gen, root)
print('status counts:', summarize(root))

from simulate import Simulator, states_payload  # noqa: E402
from sessions import declare, session_types  # noqa: E402

names = [('|0⟩', k0), ('|1⟩', psi), ('|+⟩', plus)]
names += [(f'{nm("ph", "ph")}(0.{k:0{N}b})', ph(sp.Rational(k, 2 ** N))) for k in range(1, 2 ** N)]
sim = Simulator(ctx, names=names, max_iters=N)
sim.run(prog, {'c': None, 's': None, 'r': None, **{f'x{i}': (int(XV) >> (N - 1 - i)) & 1 for i in range(N)}}, h_fam(0))
states, evo, probs = states_payload(sim, ctx, prog)
# Γ: sessions and types by the typing rules (sessions.py); the input's, with their bits and phases, are part of
# the specification (in Qafny: the type environment σ of the triple). The simulation only checks them.
types = session_types(ctx, prog, declare(ctx, ('Nor', {**{f'q[{i}]': 0 for i in range(N)}, f'q[{N}]': 1})), sim=sim)
print('states:', states)
extra = {'states': states, 'types': types, 'evo': evo, 'probs': probs, 'statesNote': 'computed by symbolic simulation, x = 101',
         'group': 'QEDIA'}
out = os.path.join(os.path.dirname(__file__), '..', '..', 'app', 'proofs', 'qpe.gen.js')
export_js(out, 'qpe', payload(gen, root, prog, SOURCE, 'Phase estimation (QEDIA, 3 counting qubits)', extra=extra))
print('wrote', os.path.normpath(out))
