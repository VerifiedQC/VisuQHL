"""QFT as QEDIA writes it: nested counted loops and a reversal loop (Qhl/Examples/QFTClassicalTriple.lean), n = N,
the constant below (N = 3). The program at N = 3:

    s := 0;
    while s < 3 do
      H[q[s]];
      r := 0;
      while r < 2 - s do
        CR(r + 2)[q[s], q[s + 1 + r]];
        r := r + 1
      od;
      s := s + 1
    od;
    s := 0;
    while s < 1 do
      SWAP[q[s], q[2 - s]];
      s := s + 1
    od

The program is QEDIA's qftCir = qftIter ;; revCirc (QFTClassicalTriple.lean:49-58).
- Stage s: a Hadamard on q[s], then the ladder qftSub with n - 1 - s rungs. Rung r is the controlled phase
  cphase(2π/2^(r+2)) on (q[s], q[s+1+r]) (Qhl/Examples/QFTTriple.lean:70-104). Here it is written C(R_(r+2)).
- Reversal: floor(n/2) swaps of q[s] and q[n-1-s] (QFTTriple.lean:107-112).
- The loops are QEDIA's counted loops (countedProg, Qhl/Logic/CountedWhile.lean:119). s is the stage counter, which
  the reversal reuses, and r is the rung counter.

Specification: qftDeriv (QFTClassicalTriple.lean:255), from inputAssn = |x><x| to outputAssn = |QFT x><QFT x|
(lines 72-82), where x = x0 ... x(n-1) is a read-only classical bit array.
- fourierState: |QFT x> = 2^(-n/2) sum_y e^(2πi natVal(x) natVal(y) / 2^n) |y>, where x0 is the most significant bit
  (Qhl/Register/Fourier.lean:65, 245).

Loop invariants (Qhl/Register/Fourier.lean):
- stage loop: qftStageFam x s (line 430). Wire i < s carries ph(qftAngle x i), the others still |x_i>;
- rung loop: qftLadderFamN x s r (line 672) is qftStageMidN x s (line 667), the stage family after the stage
  Hadamard. Its wire s carries ph(π x_s + qftLadderSum r), with qftLadderSum r = sum_{j<r} x_(s+1+j) 2π/2^(j+2)
  (line 367 and the sum just above it). QEDIA's mask for this loop is the stage guard s < n (qftSub_deriv,
  QFTClassicalTriple.lean:101-111);
- reversal loop: qftRevFamN x s (line 677). The outer s pairs of wires are swapped.

ph(θ) = (|0> + e^(iθ)|1>)/√2 (phaseKet, Qhl/Gate/Phase.lean:59), and qftAngle x i = 2π · 0.x_i ... x_(n-1)
(Fourier.lean:82). The bound functions (loop.rank) are QEDIA's natural-number differences N - counter.

Run:  generator/.venv/bin/python generator/examples/qftq.py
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
    return sp.diag(1, 1, 1, sp.exp(2 * sp.pi * sp.I / 2 ** k))


H = sp.Matrix([[1, 1], [1, -1]]) / sp.sqrt(2)
SWAP = sp.Matrix([[1, 0, 0, 0], [0, 0, 1, 0], [0, 1, 0, 0], [0, 0, 0, 1]])

ctx = Context(
    qubits=[f'q[{j}]' for j in range(N)],
    cvars={**{f'x{i}': 'bit' for i in range(N)}, 's': (0, N), 'r': (0, N - 1)},
    gates={'H': H, 'CR': CR, 'SWAP': SWAP},
    meas={},
    preds={
        'In': lambda *x: proj(tensor([ket(b) for b in x])),
        'Out': lambda *x: proj(fourier(x)),
        'Stage': lambda s, *x: proj(stage(s, x)),
        # stage s has a ladder for s < N; the family is 0 at s = N, the value of s when the stage loop ends
        'Lad': lambda s, r, *x: proj(ladder(s, r, x)) if s < N else sp.zeros(2 ** N),
        'Rev': lambda s, *x: proj(rev(s, x)),
    },
    params=[],
)

SOURCE = f"""s := 0;
while s < {N} do
  H[q[s]];
  r := 0;
  while r < {N - 1} - s do
    CR(r + 2)[q[s], q[s + 1 + r]];
    r := r + 1
  od;
  s := s + 1
od;
s := 0;
while s < {N // 2} do
  SWAP[q[s], q[{N - 1} - s]];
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
        'Rev': lambda args, html: (f'{nm("Rev", "Rev")}({args[0]})' if html else f'Rev({args[0]})'),
        'CR': lambda args, html: (nm('CR', f'C(R<sub>{args[0]}</sub>)') if html else f'C(R_{{{args[0]}}})'),
    },
    defs={
        'x': 'x = x<sub>0</sub>x<sub>1</sub>x<sub>2</sub>, the input bits: the program starts in '
             '|x<sub>0</sub>⟩|x<sub>1</sub>⟩|x<sub>2</sub>⟩, with x<sub>0</sub> the most significant. They are classical, the '
             'program never changes them, and the derivation holds for every x (QEDIA inputAssn, QFTClassicalTriple.lean:72)',
        'ph': 'ph(t) = (|0⟩ + e<sup>2πi·t</sup>|1⟩)/√2, one qubit with the relative phase 2πt (QEDIA phaseKet, '
              'Phase.lean:59). Here t is a binary fraction of the input bits: 0.x<sub>0</sub>x<sub>1</sub>x<sub>2</sub> = '
              'x<sub>0</sub>/2 + x<sub>1</sub>/4 + x<sub>2</sub>/8. H[q[s]] turns |x<sub>s</sub>⟩ into ph(0.x<sub>s</sub>), and '
              'C(R<sub>k</sub>)[q[s], q[t]] with q[t] still in |x<sub>t</sub>⟩ adds x<sub>t</sub>/2<sup>k</sup> to the phase of q[s]',
        'Out': '|QFT x⟩ = 2<sup>−3/2</sup> Σ<sub>y</sub> e<sup>2πi·xy/8</sup> |y⟩, the Fourier state of the input '
               'x = x<sub>0</sub>x<sub>1</sub>x<sub>2</sub> (QEDIA fourierState, Fourier.lean:245)',
        'Stage': 'Stage(s): wire i &lt; s carries ph(0.x<sub>i</sub>…x<sub>2</sub>), the others still |x<sub>i</sub>⟩. '
                 'Invariant of the stage loop (QEDIA qftStageFam, Fourier.lean:430). '
                 'ph(t) = (|0⟩ + e<sup>2πi·t</sup>|1⟩)/√2',
        'Lad': 'Ladder(s, r): Stage(s) after the Hadamard on q[s] and r rungs, so wire s carries '
               'ph(0.x<sub>s</sub> + Σ<sub>j&lt;r</sub> x<sub>s+1+j</sub>/2<sup>j+2</sup>). Invariant of the rung loop '
               '(QEDIA qftLadderFamN, Fourier.lean:672)',
        'Rev': 'Rev(s): after s swaps the outer s pairs of wires are exchanged. Invariant of the reversal loop '
               '(QEDIA qftRevFamN, Fourier.lean:677)',
        'CR': 'C(R<sub>k</sub>)[a, b]: controlled phase, |11⟩ ↦ e<sup>2πi/2<sup>k</sup></sup>|11⟩ (QEDIA cphase). '
              'The parameter k is a classical integer',
        'SWAP': 'SWAP[a, b] exchanges the two qubits',
    })

stage_loop, rung_loop, rev_loop = loops(prog)
stage_loop.invariant = (TRUE, QName('Stage', (Var('s'),) + X))
stage_loop.rank = Monus(Num(N), Var('s'))
rung_loop.invariant = (Bin('<', Var('s'), Num(N)), QName('Lad', (Var('s'), Var('r')) + X))
rung_loop.rank = Monus(Monus(Num(N - 1), Var('s')), Var('r'))
rev_loop.invariant = (TRUE, QName('Rev', (Var('s'),) + X))
rev_loop.rank = Monus(Num(N // 2), Var('s'))

gen = Generator(ctx, disp)
t0 = time.time()
root = gen.generate(prog, (TRUE, QName('In', X)), (TRUE, QName('Out', X)))
gen_time = time.time() - t0
print(f'generated in {gen_time:.1f}s')
print_tree(gen, root)
print('status counts:', summarize(root))

from simulate import Simulator, states_payload  # noqa: E402
from sessions import declare, session_types  # noqa: E402

xb = {f'x{i}': sp.Symbol(f'x{i}', integer=True) for i in range(N)}
xs = [xb[f'x{i}'] for i in range(N)]
SUB = '₀₁₂₃₄₅₆₇₈₉'


def sym_ph(i, j):
    """ph(0.x_i ... x_j) with symbolic bits."""
    return sp.Matrix([1, sp.exp(2 * sp.pi * sp.I * sum(xs[t] * sp.Rational(1, 2 ** (t - i + 1)) for t in range(i, j + 1)))]) / sp.sqrt(2)


names = [(f'|{nm("x", "x" + SUB[i])}⟩', ket(xs[i])) for i in range(N)]
names += [(f'{nm("ph", "ph")}(0.{"".join("x" + SUB[t] for t in range(i, j + 1))})', sym_ph(i, j)) for i in range(N) for j in range(i, N)]
sim = Simulator(ctx, names=names, inputs=xb, max_iters=N)
sim.run(prog, {'s': None, 'r': None, **xb}, tensor([ket(b) for b in xs]))
states, evo, probs = states_payload(sim, ctx, prog)
# Γ: sessions and types by the typing rules (sessions.py); the input's, with their bits and phases, are part of
# the specification (in Qafny: the type environment σ of the triple). The simulation only checks them.
types = session_types(ctx, prog, declare(ctx, ('Nor', {f'q[{i}]': xs[i] for i in range(N)})), sim=sim)
print('states:', states)
extra = {'states': states, 'types': types, 'evo': evo, 'probs': probs, 'statesNote': 'computed by symbolic simulation',
         'group': 'QEDIA'}
out = os.path.join(os.path.dirname(__file__), '..', '..', 'app', 'proofs', 'qftq.gen.js')
export_js(out, 'qftq', payload(gen, root, prog, SOURCE, 'QFT with loops (QEDIA, n = 3)', extra=extra))
print('wrote', os.path.normpath(out))
