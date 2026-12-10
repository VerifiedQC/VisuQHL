"""Inverse QFT as QEDIA writes it (Qhl/Examples/InverseQFTClassicalTriple.lean), for n = 3.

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

The program is QEDIA's iqftRevCir = revCirc ;; iqftIter (InverseQFTClassicalTriple.lean:20-35).
- First the reversal: floor(n/2) swaps of q[s] and q[n-1-s].
- Then stage s runs the reversed ladder iqftSub, s rungs counted by r, and then a Hadamard on q[n-1-s].
- Rung r is the inverted controlled phase cphase(-2π/2^(s-1-r+2)) on (q[n-1-s], q[n-1-r]).
  Its registers and gates are in Qhl/Examples/InverseQFTTriple.lean:143-167. Here it is written CRi(s - r + 1).

Specification: the QFT endpoints reversed, from |QFT x><QFT x| to |x><x| (QFTClassicalTriple.lean:79-82).

Loop invariants, all from QEDIA:
- reversal loop: iqftRevFamN x m (Qhl/Register/Fourier.lean:968). This is qftRevFam over the wires
  ph(qftAngle x (n-1-j)), so at m = 0 it is the Fourier state in product form;
- stage loop: qftStageFam x (n - m), the QFT stage family traversed backwards (iqftIter_deriv,
  InverseQFTClassicalTriple.lean:156-170);
- rung loop: qftLadderFamN x (n-1-s) (s-m), the ladder read backwards (iqftSub_current, lines 117-150). Its mask is
  the stage guard s < n.

The bound functions (loop.rank) are QEDIA's natural-number differences N - counter.

Run:  generator/.venv/bin/python generator/examples/iqft.py
"""
import os
import sys
import time

sys.path.insert(0, os.path.join(os.path.dirname(__file__), '..'))
import sympy as sp  # noqa: E402

from qhlgen import (TRUE, Bin, Context, Display, Generator, Monus, Num, QName, Var,  # noqa: E402
                    export_js, loops, parse_program, payload, print_tree, summarize)

N = 3
kron = sp.kronecker_product
X = (Var('x0'), Var('x1'), Var('x2'))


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


H = sp.Matrix([[1, 1], [1, -1]]) / sp.sqrt(2)
SWAP = sp.Matrix([[1, 0, 0, 0], [0, 0, 1, 0], [0, 1, 0, 0], [0, 0, 0, 1]])

ctx = Context(
    qubits=[f'q[{j}]' for j in range(N)],
    cvars={'x0': 'bit', 'x1': 'bit', 'x2': 'bit', 's': (0, N), 'r': (0, N - 1)},
    gates={'H': H, 'CRi': CRi, 'SWAP': SWAP},
    meas={},
    preds={
        'In': lambda *x: proj(tensor([ket(b) for b in x])),
        'Out': lambda *x: proj(fourier(x)),
        'Stage': lambda s, *x: proj(stage(s, x)),
        'Lad': lambda s, r, *x: proj(ladder(s, r, x)),
        'IRev': lambda s, *x: proj(irev(s, x)),
    },
    params=[],
)

SOURCE = """s := 0;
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
od"""
prog = parse_program(SOURCE)


def nm(key, label):
    return f'<span class="nm" data-def="{key}">{label}</span>'


disp = Display(
    inline={
        'In': (f'|{nm("x", "x")}⟩⟨x|', '|x><x|'),
        'Out': (f'|{nm("Out", "QFT x")}⟩⟨QFT x|', '|QFT x><QFT x|'),
        'Stage': lambda args, html: (f'{nm("Stage", "Stage")}({args[0]})' if html else f'Stage({args[0]})'),
        'Lad': lambda args, html: (f'{nm("Lad", "Ladder")}({args[0]}, {args[1]})' if html else f'Ladder({args[0]}, {args[1]})'),
        'IRev': lambda args, html: (f'{nm("IRev", "IRev")}({args[0]})' if html else f'IRev({args[0]})'),
        'CRi': lambda args, html: (nm('CRi', f'C(R<sub>{args[0]}</sub><sup>−1</sup>)') if html else f'C(R_{{{args[0]}}}^-1)'),
    },
    defs={
        'x': 'x = x<sub>0</sub>x<sub>1</sub>x<sub>2</sub>, the bits that the inverse QFT recovers: the program starts in '
             '|QFT x⟩ and ends in |x<sub>0</sub>⟩|x<sub>1</sub>⟩|x<sub>2</sub>⟩, with x<sub>0</sub> the most significant. '
             'They are classical, the program never changes them, and the derivation holds for every x',
        'ph': 'ph(t) = (|0⟩ + e<sup>2πi·t</sup>|1⟩)/√2, one qubit with the relative phase 2πt (QEDIA phaseKet, '
              'Phase.lean:59). Here t is a binary fraction of the bits of x: 0.x<sub>0</sub>x<sub>1</sub>x<sub>2</sub> = '
              'x<sub>0</sub>/2 + x<sub>1</sub>/4 + x<sub>2</sub>/8. The program undoes the phases: '
              'C(R<sub>k</sub><sup>−1</sup>)[a, b] with b back in |x<sub>t</sub>⟩ takes x<sub>t</sub>/2<sup>k</sup> off the phase of a, '
              'and H turns ph(0.x<sub>i</sub>) back into |x<sub>i</sub>⟩',
        'Out': '|QFT x⟩ = 2<sup>−3/2</sup> Σ<sub>y</sub> e<sup>2πi·xy/8</sup> |y⟩, the Fourier state of '
               'x = x<sub>0</sub>x<sub>1</sub>x<sub>2</sub> (QEDIA fourierState, Fourier.lean:245)',
        'Stage': 'Stage(m): wire i &lt; m carries ph(0.x<sub>i</sub>…x<sub>2</sub>), the others |x<sub>i</sub>⟩ '
                 '(QEDIA qftStageFam, Fourier.lean:430). The stage loop runs it backwards, Stage(3 − s). '
                 'ph(t) = (|0⟩ + e<sup>2πi·t</sup>|1⟩)/√2',
        'Lad': 'Ladder(k, j): Stage(k) with wire k at ph(0.x<sub>k</sub> + Σ<sub>i&lt;j</sub> x<sub>k+1+i</sub>/2<sup>i+2</sup>) '
               '(QEDIA qftLadderFamN, Fourier.lean:672). The rung loop reads it backwards, Ladder(2 − s, s − r)',
        'IRev': 'IRev(s): the Fourier state in product form, wire i at ph(0.x<sub>2−i</sub>…x<sub>2</sub>), with the outer '
                's pairs of wires swapped (QEDIA iqftRevFamN, Fourier.lean:968)',
        'CRi': 'C(R<sub>k</sub><sup>−1</sup>)[a, b]: inverse controlled phase, |11⟩ ↦ e<sup>−2πi/2<sup>k</sup></sup>|11⟩ '
               '(QEDIA cphase(−2π/2<sup>k</sup>))',
        'SWAP': 'SWAP[a, b] exchanges the two qubits',
    })

rev_loop, stage_loop, rung_loop = loops(prog)
rev_loop.invariant = (TRUE, QName('IRev', (Var('s'),) + X))
rev_loop.rank = Monus(Num(N // 2), Var('s'))
stage_loop.invariant = (TRUE, QName('Stage', (Bin('-', Num(N), Var('s')),) + X))
stage_loop.rank = Monus(Num(N), Var('s'))
rung_loop.invariant = (Bin('<', Var('s'), Num(N)),
                       QName('Lad', (Bin('-', Num(N - 1), Var('s')), Bin('-', Var('s'), Var('r'))) + X))
rung_loop.rank = Monus(Var('s'), Var('r'))

gen = Generator(ctx, disp)
t0 = time.time()
root = gen.generate(prog, (TRUE, QName('Out', X)), (TRUE, QName('In', X)))
print(f'generated in {time.time() - t0:.1f}s')
print_tree(gen, root)
print('status counts:', summarize(root))

from simulate import Simulator, states_payload  # noqa: E402
from sessions import declare, session_types  # noqa: E402

xb = {f'x{i}': sp.Symbol(f'x{i}', integer=True) for i in range(N)}
xs = [xb[f'x{i}'] for i in range(N)]
SUB = '₀₁₂'


def sym_ph(i, j):
    """ph(0.x_i ... x_j) with symbolic bits."""
    return sp.Matrix([1, sp.exp(2 * sp.pi * sp.I * sum(xs[t] * sp.Rational(1, 2 ** (t - i + 1)) for t in range(i, j + 1)))]) / sp.sqrt(2)


names = [(f'|{nm("x", "x" + SUB[i])}⟩', ket(xs[i])) for i in range(N)]
names += [(f'{nm("ph", "ph")}(0.{"".join("x" + SUB[t] for t in range(i, j + 1))})', sym_ph(i, j)) for i in range(N) for j in range(i, N)]
sim = Simulator(ctx, names=names, inputs=xb, max_iters=N)
sim.run(prog, {'s': None, 'r': None, **xb}, tensor([sym_ph(N - 1 - i, N - 1) for i in range(N)]))
states, evo, probs = states_payload(sim, ctx, prog)
# Γ: sessions and types by the typing rules (sessions.py); the input's, with their bits and phases, are part of
# the specification (in Qafny: the type environment σ of the triple). The simulation only checks them.
types = session_types(ctx, prog, declare(ctx, ('Had', {f'q[{i}]': sum(xs[N - 1 - i + k] / 2 ** (k + 1) for k in range(i + 1)) for i in range(N)})), sim=sim)
print('states:', states)
extra = {'states': states, 'types': types, 'evo': evo, 'probs': probs, 'statesNote': 'computed by symbolic simulation',
         'group': 'QEDIA'}
out = os.path.join(os.path.dirname(__file__), '..', '..', 'app', 'proofs', 'iqft.gen.js')
export_js(out, 'iqft', payload(gen, root, prog, SOURCE, 'Inverse QFT with loops (QEDIA, n = 3)', extra=extra))
print('wrote', os.path.normpath(out))
