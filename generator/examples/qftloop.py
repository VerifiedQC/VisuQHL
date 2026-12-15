"""The controlled rotations of the QFT on q[1], written as a loop over a classical counter l.

Ying defines the QFT recursively (QFT*[q[m:n]] and CR[q[m:n]], Example 3.2). This loop is our own
rewrite of CR[q[1:3]]: it is the same circuit, C(R_2)[q[2], q[1]]; C(R_3)[q[3], q[1]], but the
classical variable l now appears in a gate parameter (R_l) and in an array subscript (q[l]).

    l := 1;
    while l < 3 do
      l := l + 1;
      CR(l)[q[l], q[1]]
    od

The assignment comes before the gate, so going backwards over l := l + 1 rewrites the gate's
parameter and subscript as well as the invariant: C(R_l)[q[l], q[1]] becomes C(R_{l+1})[q[l+1], q[1]].
The specification is Ying's segment P1 -> Q1 of the QFT proof (steps (25)-(26)), for n = 3.

Run:  generator/.venv/bin/python generator/examples/qftloop.py [--variant loose-bound]

With --variant loose-bound the user's invariant starts at 0 instead of 1. Both versions declare l in 0..3, so they
differ in this one annotation.
The circuit is unchanged, but the invariant no longer rules out l = 0, where the body's gate would be
C(R_1)[q[1], q[1]]: Ying's Dist(q[l + 1], q[1]) fails and the derivation reports it with l = 0. With the
flag that version is only printed. A normal run also writes it for the viewer, as qftloop-loose.
"""
import os
import sys
import time

sys.path.insert(0, os.path.join(os.path.dirname(__file__), '..'))
import sympy as sp  # noqa: E402

from qhlgen import (TRUE, Bin, Context, Display, Generator, Num, QName, Var, export_js,  # noqa: E402
                    loops, parse_program, payload, print_tree, summarize)

variant = sys.argv[sys.argv.index('--variant') + 1] if '--variant' in sys.argv else 'ok'
LO = 0 if variant == 'loose-bound' else 1  # lower bound of l in the invariant
kron = sp.kronecker_product
J = (Var('j1'), Var('j2'), Var('j3'))


def ket(b):
    return sp.Matrix([1, 0]) if b == 0 else sp.Matrix([0, 1])


def proj(v):
    return v * v.H


def phase_state(*bits):
    """(|0> + e^{2 pi i 0.b1 b2 ...}|1>)/sqrt(2)"""
    frac = sum(sp.Rational(b, 2 ** (k + 1)) for k, b in enumerate(bits))
    return sp.Matrix([1, sp.exp(2 * sp.pi * sp.I * frac)]) / sp.sqrt(2)


def tensor(*ms):
    out = ms[0]
    for m in ms[1:]:
        out = kron(out, m)
    return out


def chi(l, j):  # q[1] after the rotations up to R_l: phase 0.j_1 ... j_l
    return phase_state(*j[:l])


preds = {
    'Pre': lambda *j: tensor(proj(chi(1, j)), proj(ket(j[1])), proj(ket(j[2]))),
    'Post': lambda *j: tensor(proj(chi(3, j)), proj(ket(j[1])), proj(ket(j[2]))),
    'Inv': lambda l, *j: tensor(proj(chi(l, j)), proj(ket(j[1])), proj(ket(j[2]))),
}


def CR(l):
    """controlled-R_l, control first: |11> -> e^{2 pi i / 2^l}|11>"""
    return sp.diag(1, 1, 1, sp.exp(2 * sp.pi * sp.I / 2 ** l))


def make_ctx():
    """l is declared in 0..3 in both versions, so that they differ in the invariant alone."""
    return Context(
        qubits=['q[1]', 'q[2]', 'q[3]'],
        cvars={'j1': 'bit', 'j2': 'bit', 'j3': 'bit', 'l': (0, 3)},
        gates={'CR': CR},
        meas={},
        preds=preds,
        params=[],
    )


ctx = make_ctx()

SOURCE = """l := 1;
while l < 3 do
  l := l + 1;
  CR(l)[q[l], q[1]]
od"""
prog = parse_program(SOURCE)


def nm(key, label):
    return f'<span class="nm" data-def="{key}">{label}</span>'


A = nm('A', 'A')
disp = Display(
    inline={
        'Pre': (f'|{nm("phi", "φ")}<sub>1</sub>⟩⟨φ<sub>1</sub>| ⊗ {A}(j, 2 : 3)', '|phi1><phi1| (x) A(j, 2:3)'),
        'Post': (f'|{nm("psi", "ψ")}<sub>1</sub>⟩⟨ψ<sub>1</sub>| ⊗ {A}(j, 2 : 3)', '|psi1><psi1| (x) A(j, 2:3)'),
        'Inv': lambda args, html: (f'|{nm("chi", "χ")}<sub>{args[0]}</sub>⟩⟨χ<sub>{args[0]}</sub>| ⊗ {A}(j, 2 : 3)' if html
                                   else f'|chi_{args[0]}><chi_{args[0]}| (x) A(j, 2:3)'),
        'CR': lambda args, html: (nm('CR', f'C(R<sub>{args[0]}</sub>)') if html
                                  else f'C(R_{args[0]})' if ' ' not in args[0] else f'C(R_{{{args[0]}}})'),
    },
    defs={
        'j': 'j = j<sub>1</sub>j<sub>2</sub>j<sub>3</sub>, the input bits, with j<sub>1</sub> the most significant. They are '
             'classical, the program never changes them, and the derivation holds for every j. 0.j<sub>1</sub>j<sub>2</sub> is the '
             'binary fraction j<sub>1</sub>/2 + j<sub>2</sub>/4',
        'chi': '|χ<sub>l</sub>⟩ = (|0⟩ + e<sup>2πi·0.j<sub>1</sub>…j<sub>l</sub></sup>|1⟩)/√2, the state of q[1] once the '
               'rotations up to R<sub>l</sub> are done, so χ<sub>1</sub> = φ<sub>1</sub> and χ<sub>3</sub> = ψ<sub>1</sub>. '
               'With 1 ≤ l ≤ 3 it is the loop invariant, given by the user',
        'phi': '|φ<sub>1</sub>⟩ = (|0⟩ + e<sup>2πi·0.j<sub>1</sub></sup>|1⟩)/√2, the state of q[1] right after H[q[1]]',
        'psi': '|ψ<sub>1</sub>⟩ = (|0⟩ + e<sup>2πi·0.j<sub>1</sub>j<sub>2</sub>j<sub>3</sub></sup>|1⟩)/√2, '
               'the state of q[1] after all its controlled rotations',
        'A': 'A(j, 2 : 3) = |j<sub>2</sub>j<sub>3</sub>⟩<sub>q[2:3]</sub>⟨j<sub>2</sub>j<sub>3</sub>|, the input basis state '
             'on q[2], q[3]; j = j<sub>1</sub>j<sub>2</sub>j<sub>3</sub> is a classical bit string',
        'CR': 'C(R<sub>l</sub>)[c, t]: controlled phase on control c and target t, |11⟩ ↦ e<sup>2πi/2<sup>l</sup></sup>|11⟩, '
              'other basis states unchanged. The parameter l is a classical integer',
    })

def derive(c, p, lo):
    """The derivation with the invariant 'lo ≤ l ≤ 3' (lo = 1 is right; lo = 0 is the loose bound)."""
    lp = loops(p)[0]
    lp.invariant = (Bin('and', Bin('<=', Num(lo), Var('l')), Bin('<=', Var('l'), Num(3))), QName('Inv', (Var('l'),) + J))
    lp.rank = Bin('-', Num(3), Var('l'))
    g = Generator(c, disp)
    return g, g.generate(p, (TRUE, QName('Pre', J)), (TRUE, QName('Post', J)))


t0 = time.time()
gen, root = derive(ctx, prog, LO)
print(f'generated in {time.time() - t0:.1f}s  ({variant})')
print_tree(gen, root)
print('status counts:', summarize(root))
if variant != 'ok':
    sys.exit(0)

from simulate import Simulator, states_payload  # noqa: E402
from sessions import declare, session_types  # noqa: E402

jb = {name: sp.Symbol(name, integer=True) for name in ('j1', 'j2', 'j3')}
js = [jb['j1'], jb['j2'], jb['j3']]


def sym_ket(b):
    return sp.Matrix([1 - b, b])


def sym_phase(*bits):
    return sp.Matrix([1, sp.exp(2 * sp.pi * sp.I * sum(sp.Rational(1, 2 ** (k + 1)) * b for k, b in enumerate(bits)))]) / sp.sqrt(2)


SUB = '₀₁₂₃'
names = [(f'|{nm("phi", "φ" + SUB[1])}⟩', sym_phase(js[0])), (f'|{nm("chi", "χ" + SUB[2])}⟩', sym_phase(js[0], js[1])),
         (f'|{nm("psi", "ψ" + SUB[1])}⟩', sym_phase(*js)), (f'|{nm("j", "j" + SUB[2])}⟩', sym_ket(js[1])),
         (f'|{nm("j", "j" + SUB[3])}⟩', sym_ket(js[2]))]
sim = Simulator(ctx, names=names, inputs=jb)
sim.run(prog, {'l': None, **jb}, tensor(sym_phase(js[0]), sym_ket(js[1]), sym_ket(js[2])))
states, evo, probs = states_payload(sim, ctx, prog)
# Γ: loci and types by the typing rules (sessions.py); the input's, with their bits and phases, are part of
# the specification (in Qafny: the type environment σ of the triple). The simulation only checks them.
types = session_types(ctx, prog, declare(ctx, ('Had', {'q[1]': jb['j1'] / 2}), ('Nor', {'q[2]': jb['j2'], 'q[3]': jb['j3']})), sim=sim)
print('states:', states)
extra = {'states': states, 'types': types, 'evo': evo, 'probs': probs, 'statesNote': 'computed by symbolic simulation'}
out = os.path.join(os.path.dirname(__file__), '..', '..', 'app', 'proofs', 'qftloop.gen.js')
export_js(out, 'qftloop', payload(gen, root, prog, SOURCE, 'QFT rotations on q[1] as a loop (our rewrite)', extra=extra))
print('wrote', os.path.normpath(out))
# The loose bound, for the viewer: same program and declared range, so the same qubit states; a fresh context
# for its own run.
LOOSE_KEY, LOOSE_LABEL = 'qftloop-loose', 'invariant bound too loose (Dist fails)'
vprog = parse_program(SOURCE)
vgen, vroot = derive(make_ctx(), vprog, 0)
vextra = dict(extra, group='Ours', variantOf='qftloop', variantLabel=LOOSE_LABEL)
export_js(os.path.join(os.path.dirname(out), f'{LOOSE_KEY}.gen.js'), LOOSE_KEY,
          payload(vgen, vroot, vprog, SOURCE, f'QFT rotations on q[1] as a loop: {LOOSE_LABEL}', extra=vextra))
print(f'wrote variant {LOOSE_KEY}: {summarize(vroot)}')
