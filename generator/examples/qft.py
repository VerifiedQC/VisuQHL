"""Quantum Fourier transform on three qubits (Ying, QHL+, Example 3.2 / 5.1 / 5.2), unrolled for n = 3.

Ying defines QFT*[q[m:n]] recursively and proves it by induction on n - m; for a fixed n the program
is the straight-line circuit below. The annotations are the intermediate assertions of Ying's outline
of the proof (steps (25)-(33)); the braces follow the recursion QFT*[q[1:3]] = H; CR; QFT*[q[2:3]].

Run:  generator/.venv/bin/python generator/examples/qft.py [--variant wrong-assert]

A normal run also writes the viewer example qft-wrongassert: the assertion after H[q[2]] is Q1Q2, one line
too early, so it claims q[2] already carries the phase 0.j2 j3. With --variant wrong-assert that version is
only printed.
"""
import os
import random
import sys
import time

sys.path.insert(0, os.path.join(os.path.dirname(__file__), '..'))
import sympy as sp  # noqa: E402

from qhlgen import TRUE, Context, Display, Generator, QName, Var, export_js, parse_program, payload, print_tree, summarize  # noqa: E402

kron = sp.kronecker_product
J = (Var('j1'), Var('j2'), Var('j3'))


def ket(b):
    return sp.Matrix([1, 0]) if b == 0 else sp.Matrix([0, 1])


def proj(v):
    return v * v.H


def phase_state(frac):
    """(|0> + e^{2 pi i frac}|1>)/sqrt(2)"""
    return sp.Matrix([1, sp.exp(2 * sp.pi * sp.I * frac)]) / sp.sqrt(2)


def frac(*bits):
    """0.b1 b2 ... as a rational number"""
    return sum(sp.Rational(b, 2 ** (k + 1)) for k, b in enumerate(bits))


def tensor(*ms):
    out = ms[0]
    for m in ms[1:]:
        out = kron(out, m)
    return out


def phi(m, j):   # after H on q[m]: phase 0.j_m
    return phase_state(frac(j[m - 1]))


def psi(m, j):   # after the controlled rotations on q[m]: phase 0.j_m ... j_3
    return phase_state(frac(*j[m - 1:]))


preds = {
    'A123': lambda *j: tensor(proj(ket(j[0])), proj(ket(j[1])), proj(ket(j[2]))),
    'P1': lambda *j: tensor(proj(phi(1, j)), proj(ket(j[1])), proj(ket(j[2]))),
    'Q1': lambda *j: tensor(proj(psi(1, j)), proj(ket(j[1])), proj(ket(j[2]))),
    'Q1P2': lambda *j: tensor(proj(psi(1, j)), proj(phi(2, j)), proj(ket(j[2]))),
    'Q1Q2': lambda *j: tensor(proj(psi(1, j)), proj(psi(2, j)), proj(ket(j[2]))),
    'Bs': lambda *j: tensor(proj(psi(1, j)), proj(psi(2, j)), proj(psi(3, j))),
    'B': lambda *j: tensor(proj(psi(3, j)), proj(psi(2, j)), proj(psi(1, j))),
}


def CR(l):
    return sp.diag(1, 1, 1, sp.exp(2 * sp.pi * sp.I / 2 ** l))


H = sp.Matrix([[1, 1], [1, -1]]) / sp.sqrt(2)
SWAP = sp.Matrix([[1, 0, 0, 0], [0, 0, 1, 0], [0, 1, 0, 0], [0, 0, 0, 1]])

ctx = Context(
    qubits=['q[1]', 'q[2]', 'q[3]'],
    cvars={'j1': 'bit', 'j2': 'bit', 'j3': 'bit'},
    gates={'H': H, 'CR2': CR(2), 'CR3': CR(3), 'SWAP': SWAP},
    meas={},
    preds=preds,
    params=[],
)

SOURCE = """{ H[q[1]];
  assert P1;
  CR2[q[2], q[1]];
  CR3[q[3], q[1]];
  assert Q1;
  { H[q[2]];
    assert Q1P2;
    CR2[q[3], q[2]];
    assert Q1Q2;
    { H[q[3]] } } };
assert Bs;
SWAP[q[1], q[3]]"""
prog = parse_program(SOURCE)

A = '<span class="nm" data-def="A">A</span>'
PHI = '<span class="nm" data-def="phi">φ</span>'
PSI = '<span class="nm" data-def="psi">ψ</span>'
BS = '<span class="nm" data-def="Bstar">B*</span>'
BB = '<span class="nm" data-def="B">B</span>'


def pj(sym, m):
    return f'|{sym}<sub>{m}</sub>⟩⟨{sym.split(">")[1].split("<")[0] if "<" in sym else sym}<sub>{m}</sub>|'


inline = {
    'A123': (f'{A}(j, 1 : 3)', 'A(j, 1:3)'),
    'P1': (f'{pj(PHI, 1)} ⊗ {A}(j, 2 : 3)', '|phi1><phi1| (x) A(j, 2:3)'),
    'Q1': (f'{pj(PSI, 1)} ⊗ {A}(j, 2 : 3)', '|psi1><psi1| (x) A(j, 2:3)'),
    'Q1P2': (f'{pj(PSI, 1)} ⊗ {pj(PHI, 2)} ⊗ {A}(j, 3 : 3)', '|psi1><psi1| (x) |phi2><phi2| (x) A(j, 3:3)'),
    'Q1Q2': (f'{pj(PSI, 1)} ⊗ {pj(PSI, 2)} ⊗ {A}(j, 3 : 3)', '|psi1><psi1| (x) |psi2><psi2| (x) A(j, 3:3)'),
    'Bs': (f'{BS}(j, 1 : 3)', 'B*(j, 1:3)'),
    'B': (f'{BB}(j, 1 : 3)', 'B(j, 1:3)'),
    'CR2': ('<span class="nm" data-def="CR">C(R<sub>2</sub>)</span>', 'C(R2)'),
    'CR3': ('<span class="nm" data-def="CR">C(R<sub>3</sub>)</span>', 'C(R3)'),
}
defs = {
    'j': 'j = j<sub>1</sub>j<sub>2</sub>j<sub>3</sub>, the input bits, with j<sub>1</sub> the most significant. They are '
         'classical, the program never changes them, and the derivation holds for every j. 0.j<sub>1</sub>j<sub>2</sub> is the '
         'binary fraction j<sub>1</sub>/2 + j<sub>2</sub>/4',
    'A': 'A(j, k : l) = |j<sub>k</sub> … j<sub>l</sub>⟩<sub>q[k:l]</sub>⟨j<sub>k</sub> … j<sub>l</sub>|, '
         'the input basis state on q[k], …, q[l]; j = j<sub>1</sub>j<sub>2</sub>j<sub>3</sub> is a classical bit string',
    'phi': '|φ<sub>m</sub>⟩ = (|0⟩ + e<sup>2πi·0.j<sub>m</sub></sup>|1⟩)/√2, the state of q[m] right after H[q[m]]',
    'psi': '|ψ<sub>m</sub>⟩ = (|0⟩ + e<sup>2πi·0.j<sub>m</sub>…j<sub>3</sub></sup>|1⟩)/√2, '
           'the state of q[m] after its controlled rotations',
    'Bstar': 'B*(j, 1 : 3) = |ψ<sub>1</sub>⟩⟨ψ<sub>1</sub>| ⊗ |ψ<sub>2</sub>⟩⟨ψ<sub>2</sub>| '
             '⊗ |ψ<sub>3</sub>⟩⟨ψ<sub>3</sub>|, the QFT output before the qubits are reversed',
    'B': 'B(j, 1 : 3) = |ψ<sub>3</sub>⟩⟨ψ<sub>3</sub>| ⊗ |ψ<sub>2</sub>⟩⟨ψ<sub>2</sub>| '
         '⊗ |ψ<sub>1</sub>⟩⟨ψ<sub>1</sub>|, the QFT of |j⟩',
    'CR': 'C(R<sub>l</sub>)[c, t]: controlled phase, |11⟩ ↦ e<sup>2πi/2<sup>l</sup></sup>|11⟩, other basis states unchanged',
}
disp = Display(inline=inline, defs=defs)
annotations = {name: (TRUE, QName(name, J)) for name in ('P1', 'Q1', 'Q1P2', 'Q1Q2', 'Bs')}
variant = sys.argv[sys.argv.index('--variant') + 1] if '--variant' in sys.argv else 'ok'
WRONG_KEY, WRONG_LABEL = 'qft-wrongassert', 'wrong assertion after H[q[2]] (fails)'


def derive_wrong():
    """Q1Q2 written one line too early: right after H[q[2]] it claims q[2] already has the phase 0.j2 j3."""
    ann = dict(annotations, Q1P2=annotations['Q1Q2'])
    vprog = parse_program(SOURCE)
    ctx.rng = random.Random(7)  # sample like a fresh run
    vgen = Generator(ctx, disp, ann)
    return vprog, vgen, vgen.generate(vprog, (TRUE, QName('A123', J)), (TRUE, QName('B', J)))


if variant == 'wrong-assert':
    _, vgen, vroot = derive_wrong()
    print_tree(vgen, vroot)
    print('status counts:', summarize(vroot))
    sys.exit(0)

gen = Generator(ctx, disp, annotations)
t0 = time.time()
root = gen.generate(prog, (TRUE, QName('A123', J)), (TRUE, QName('B', J)))
print(f'generated in {time.time() - t0:.1f}s')
print_tree(gen, root)
print('status counts:', summarize(root))

from simulate import Simulator, states_payload  # noqa: E402
from sessions import declare, session_types  # noqa: E402

jb = {name: sp.Symbol(name, integer=True) for name in ('j1', 'j2', 'j3')}
js = [jb['j1'], jb['j2'], jb['j3']]


def sym_ket(b):
    return sp.Matrix([1 - b, b])


def sym_phase(*bits):
    return sp.Matrix([1, sp.exp(2 * sp.pi * sp.I * sum(sp.Rational(1, 2 ** (k + 1)) * b for k, b in enumerate(bits)))]) / sp.sqrt(2)


SUB = '\u2080\u2081\u2082\u2083'
def nm(key, label):
    return f'<span class="nm" data-def="{key}">{label}</span>'


names = [(f'|{nm("j", "j" + SUB[k + 1])}⟩', sym_ket(js[k])) for k in range(3)]
names += [(f'|{nm("psi", "ψ" + SUB[m])}⟩', sym_phase(*js[m - 1:])) for m in (1, 2, 3)]
names += [(f'|{nm("phi", "φ" + SUB[m])}⟩', sym_phase(js[m - 1])) for m in (1, 2)]
names += [('(|0\u27e9 + e<sup>2\u03c0i\u00b70.j\u2081j\u2082</sup>|1\u27e9)/\u221a2', sym_phase(js[0], js[1]))]  # HTML: shown as is in the viewer
sim = Simulator(ctx, names=names, inputs=jb)
sim.run(prog, dict(jb), tensor(sym_ket(js[0]), sym_ket(js[1]), sym_ket(js[2])))
states, evo, probs = states_payload(sim, ctx, prog)
# Γ: sessions and types by the typing rules (sessions.py); the input's, with their bits and phases, are part of
# the specification (in Qafny: the type environment σ of the triple). The simulation only checks them.
types = session_types(ctx, prog, declare(ctx, ('Nor', {f'q[{k + 1}]': jb[f'j{k + 1}'] for k in range(3)})), sim=sim)
print('states:', states)
extra = {'states': states, 'types': types, 'evo': evo, 'probs': probs, 'statesNote': 'computed by symbolic simulation'}
out = os.path.join(os.path.dirname(__file__), '..', '..', 'app', 'proofs', 'qft.gen.js')
export_js(out, 'qft', payload(gen, root, prog, SOURCE, 'Quantum Fourier transform, n = 3 (Ying, Example 5.2)', extra=extra))
print('wrote', os.path.normpath(out))
vprog, vgen, vroot = derive_wrong()  # the same program, so the qubit states are the same
vextra = dict(extra, group='Ying', variantOf='qft', variantLabel=WRONG_LABEL)
export_js(os.path.join(os.path.dirname(out), f'{WRONG_KEY}.gen.js'), WRONG_KEY,
          payload(vgen, vroot, vprog, SOURCE, f'Quantum Fourier transform, n = 3: {WRONG_LABEL}', extra=vextra))
print(f'wrote variant {WRONG_KEY}: {summarize(vroot)}')
