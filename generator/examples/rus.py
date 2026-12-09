"""Repeat-until-success (QEDIA HeraldedRUS), with a concrete instance of W for checking.

W = (|0><0| ⊗ V + |1><1| ⊗ I)(Ry(theta) ⊗ I), so W|0>|phi> = cos(theta/2)|0>V|phi> + sin(theta/2)|1>|phi>.
V = Ry(chi) Rz(lam) and |psi> = c0|0> + c1|1> stay symbolic.

Run:  generator/.venv/bin/python generator/examples/rus.py [--variant missing-invariant|wrong-invariant]
"""
import os
import random
import sys
import time

sys.path.insert(0, os.path.join(os.path.dirname(__file__), '..'))
import sympy as sp  # noqa: E402

from qhlgen import (TRUE, Context, Display, Generator, Monus, Not, QName, Var, export_js,  # noqa: E402
                    loops, parse_program, payload, print_tree, summarize)

theta, chi, lam = sp.symbols('theta chi lambda', real=True)
c0, c1 = sp.symbols('c0 c1')


def Ry(t):
    return sp.Matrix([[sp.cos(t / 2), -sp.sin(t / 2)], [sp.sin(t / 2), sp.cos(t / 2)]])


def Rz(t):
    return sp.Matrix([[sp.exp(-sp.I * t / 2), 0], [0, sp.exp(sp.I * t / 2)]])


kron = sp.kronecker_product
I2 = sp.eye(2)
P0, P1 = sp.Matrix([[1, 0], [0, 0]]), sp.Matrix([[0, 0], [0, 1]])
V = Ry(chi) * Rz(lam)
W = (kron(P0, V) + kron(P1, I2)) * kron(Ry(theta), I2)
psi = sp.Matrix([c0, c1])
Vpsi = V * psi
R = kron(I2, psi * psi.H)            # on (a, d)
S = kron(P0, Vpsi * Vpsi.H)

ctx = Context(
    qubits=['a', 'd'],
    cvars={'m': 'bit', 'k': 'nat', 'N': 'nat'},
    gates={'W': W},
    meas={'M': [P0, P1]},
    preds={'R': R, 'S': S, 'J': lambda m: S if m == 0 else R},
    params=[theta, chi, lam, c0, c1],
    normalized=[(c0, c1)],  # |psi> is a state: every sample has |c0|^2 + |c1|^2 = 1
)

SOURCE = """m := 1;
k := 0;
while m = 1 and k < N do
  a := |0>;
  W[a, d];
  m := M[a];
  k := k + 1
od"""
prog = parse_program(SOURCE)

# Only J (the loop invariant) and the program's own gate and measurement get names; R is written out.
def nm(key, label):
    return f'<span class="nm" data-def="{key}">{label}</span>'


disp = Display(
    inline={'R': (f'I<sub>a</sub> \u2297 |{nm("psi", "\u03c8")}\u27e9\u27e8\u03c8|<sub>d</sub>', 'I_a \u2297 |\u03c8\u27e9\u27e8\u03c8|_d')},
    defs={
        'psi': '|\u03c8\u27e9 = c<sub>0</sub>|0\u27e9 + c<sub>1</sub>|1\u27e9, any state of d; c<sub>0</sub> and c<sub>1</sub> stay symbolic',
        'V': 'V: the gate that a successful round applies to d. Checked with V = R<sub>y</sub>(\u03c7)R<sub>z</sub>(\u03bb), '
             'with \u03c7 and \u03bb symbolic',
        'J': 'J(m) = |0\u27e9\u27e80|<sub>a</sub> \u2297 |V\u03c8\u27e9\u27e8V\u03c8|<sub>d</sub> if m = 0, '
             'and I<sub>a</sub> \u2297 |\u03c8\u27e9\u27e8\u03c8|<sub>d</sub> if m = 1 (the loop invariant)',
        'W': 'W(|0\u27e9<sub>a</sub> \u2297 |\u03c6\u27e9<sub>d</sub>) = \u03b1|0\u27e9<sub>a</sub> \u2297 V|\u03c6\u27e9<sub>d</sub> '
             '+ \u03b2|1\u27e9<sub>a</sub> \u2297 |\u03c6\u27e9<sub>d</sub> for every |\u03c6\u27e9, with |\u03b1|\u00b2 + |\u03b2|\u00b2 = 1. '
             'Checked with W = (|0\u27e9\u27e80| \u2297 V + |1\u27e9\u27e81| \u2297 I)(R<sub>y</sub>(\u03b8) \u2297 I), '
             '\u03b1 = cos \u03b8/2, \u03b2 = sin \u03b8/2, V = R<sub>y</sub>(\u03c7)R<sub>z</sub>(\u03bb)',
        'M': 'measurement of a in the computational basis: M<sub>0</sub> = |0\u27e9\u27e80|<sub>a</sub>, '
             'M<sub>1</sub> = |1\u27e9\u27e81|<sub>a</sub>',
        'F_B': 'F<sub>B</sub>[q](X) = \u03a3<sub>n</sub> |n\u27e9\u27e80|<sub>q</sub> X |0\u27e9\u27e8n|<sub>q</sub>, '
               'the precondition of q := |0\u27e9 (Axiom-Init)',
    })

variant = sys.argv[sys.argv.index('--variant') + 1] if '--variant' in sys.argv else 'ok'
J = QName('J', (Var('m'),))
VARIANTS = {  # viewer key, label
    'missing-invariant': ('rus-noinv', 'no loop invariant (holes)'),
    'wrong-invariant': ('rus-wronginv', 'wrong loop invariant (fails)'),
}


def derive(which):
    """The derivation for one version of the annotations; the program is the same in every version."""
    prog = parse_program(SOURCE)
    loop = loops(prog)[0]
    if which == 'ok':
        loop.invariant = (TRUE, J)
    elif which == 'wrong-invariant':
        loop.invariant = (TRUE, QName('R'))
    loop.rank = Monus(Var('N'), Var('k'))
    ctx.rng = random.Random(7)  # every version samples like a fresh run
    gen = Generator(ctx, disp)
    t0 = time.time()
    root = gen.generate(prog, (TRUE, QName('R')), (Not(loop.b), J))
    return prog, gen, root, time.time() - t0


prog, gen, root, dt = derive(variant)
print(f'generated in {dt:.1f}s  ({variant})')
print_tree(gen, root)
print('status counts:', summarize(root))

if variant == 'ok':
    proofs = os.path.join(os.path.dirname(__file__), '..', '..', 'app', 'proofs')
    out = os.path.join(proofs, 'rus.gen.js')
    from simulate import Simulator, states_payload
    from sessions import declare, session_types
    u0, u1 = sp.symbols('u0 u1')
    any_a = sp.Matrix([u0, u1])
    e0, e1 = sp.Matrix([1, 0]), sp.Matrix([0, 1])
    sim = Simulator(ctx,
                    names=[('any', any_a), (f'|{nm("psi", "\u03c8")}\u27e9', psi), (f'{nm("V", "V")}|{nm("psi", "\u03c8")}\u27e9', Vpsi),
                           ('|0\u27e9', e0), ('|1\u27e9', e1)],
                    scalars=[(sp.cos(theta / 2), nm('W', '\u03b1')), (sp.sin(theta / 2), nm('W', '\u03b2')),
                             (sp.cos(theta / 2) ** 2, '|\u03b1|\u00b2'), (sp.sin(theta / 2) ** 2, '|\u03b2|\u00b2')],
                    max_iters=3)
    sim.run(prog, {'m': None, 'k': None, 'N': 3}, sp.kronecker_product(any_a, psi))
    states, evo, probs = states_payload(sim, ctx, prog, measured='m')
    # Γ: sessions and types by the typing rules (sessions.py); the input's, with their bits and phases, are part of
    # the specification (in Qafny: the type environment σ of the triple). The simulation only checks them.
    types = session_types(ctx, prog, declare(ctx, ('CH', 'a'), ('CH', 'd')), sim=sim)
    extra = {'run': {'N': 3}, 'states': states, 'types': types, 'evo': evo, 'probs': probs, 'statesNote': 'computed by symbolic simulation'}
    export_js(out, 'rus', payload(gen, root, prog, SOURCE, 'Repeat-until-success (RUS)', extra=extra))
    print('states:', {k: v for k, v in states.items()})
    print('wrote', os.path.normpath(out))
    # The same program with broken annotations, for the viewer. The qubit states do not depend on the proof.
    for which, (key, label) in VARIANTS.items():
        vprog, vgen, vroot, _ = derive(which)
        vextra = dict(extra, group='QEDIA', variantOf='rus', variantLabel=label)
        export_js(os.path.join(proofs, f'{key}.gen.js'), key,
                  payload(vgen, vroot, vprog, SOURCE, f'Repeat-until-success (RUS): {label}', extra=vextra))
        print(f'wrote variant {key}: {summarize(vroot)}')
