"""T gate by magic-state injection. The data qubit q stays where it is; the ancilla a holds the magic
state |T> = T|+> = (|0> + e^{i pi/4}|1>)/sqrt(2).

    CNOT[q, a]; m := M[a]; if m = 1 then S[q] else skip fi

After the measurement q holds T|psi> on outcome 0 and, up to a phase, T†|psi> on outcome 1. On that
route S repairs it, since S T† = T, so both routes end with T|psi> on q.

Run:  generator/.venv/bin/python generator/examples/tgate.py
"""
import os
import sys
import time

sys.path.insert(0, os.path.join(os.path.dirname(__file__), '..'))
import sympy as sp  # noqa: E402

from qhlgen import TRUE, Context, Display, Generator, QName, export_js, parse_program, payload, print_tree, summarize  # noqa: E402

c0, c1 = sp.symbols('c0 c1')
kron = sp.kronecker_product
I2 = sp.eye(2)
P0, P1 = sp.Matrix([[1, 0], [0, 0]]), sp.Matrix([[0, 0], [0, 1]])
w = sp.exp(sp.I * sp.pi / 4)
T = sp.diag(1, w)
S = sp.diag(1, sp.I)
X = sp.Matrix([[0, 1], [1, 0]])
CNOT = sp.Matrix([[1, 0, 0, 0], [0, 1, 0, 0], [0, 0, 0, 1], [0, 0, 1, 0]])  # control first
psi = sp.Matrix([c0, c1])
tstate = sp.Matrix([1, w]) / sp.sqrt(2)
Tpsi = T * psi

ctx = Context(
    qubits=['q', 'a'],
    cvars={'m': 'bit'},
    gates={'CNOT': CNOT, 'S': S},
    meas={'M': [P0, P1]},
    preds={'Pre': kron(psi * psi.H, tstate * tstate.H), 'Post': kron(Tpsi * Tpsi.H, I2)},
    params=[c0, c1],
    normalized=[(c0, c1)],  # |psi> is a state: every sample has |c0|^2 + |c1|^2 = 1
)

SOURCE = """CNOT[q, a];
m := M[a];
if m = 1 then
  S[q]
else
  skip
fi"""
prog = parse_program(SOURCE)


def nm(key, label):
    return f'<span class="nm" data-def="{key}">{label}</span>'


disp = Display(
    inline={
        'Pre': (f'|{nm("psi", "ψ")}⟩⟨ψ|<sub>q</sub> ⊗ |{nm("Tst", "T")}⟩⟨T|<sub>a</sub>', '|psi><psi|_q (x) |T><T|_a'),
        'Post': (f'|{nm("T", "T")}ψ⟩⟨Tψ|<sub>q</sub> ⊗ I<sub>a</sub>', '|T psi><T psi|_q (x) I_a'),
    },
    defs={
        'psi': '|ψ⟩ = c<sub>0</sub>|0⟩ + c<sub>1</sub>|1⟩, any state of q (c<sub>0</sub>, c<sub>1</sub> stay symbolic)',
        'Tst': '|T⟩ = T|+⟩ = (|0⟩ + e<sup>iπ/4</sup>|1⟩)/√2, the magic state held by a',
        'T': 'T = |0⟩⟨0| + e<sup>iπ/4</sup>|1⟩⟨1|, the T gate; the program applies it to q without using it',
        'S': 'S = |0⟩⟨0| + i|1⟩⟨1| = T<sup>2</sup>, the correction',
        'CNOT': 'CNOT[c, t] flips t when c is 1',
        'M': 'measurement of a in the computational basis: M<sub>0</sub> = |0⟩⟨0|<sub>a</sub>, '
             'M<sub>1</sub> = |1⟩⟨1|<sub>a</sub>',
    })

gen = Generator(ctx, disp)
t0 = time.time()
root = gen.generate(prog, (TRUE, QName('Pre')), (TRUE, QName('Post')))
print(f'generated in {time.time() - t0:.1f}s')
print_tree(gen, root)
print('status counts:', summarize(root))

from simulate import Simulator, states_payload  # noqa: E402
from sessions import declare, session_types  # noqa: E402

e0, e1 = sp.Matrix([1, 0]), sp.Matrix([0, 1])
PSI, TST, TG = nm('psi', 'ψ'), nm('Tst', 'T'), nm('T', 'T')
sim = Simulator(ctx,
                names=[(f'|{PSI}⟩', psi), (f'|{TST}⟩', tstate), (f'X|{TST}⟩', X * tstate),
                       (f'{TG}|{PSI}⟩', Tpsi), (f'{TG}<sup>†</sup>|{PSI}⟩', T.H * psi),
                       ('|0⟩', e0), ('|1⟩', e1)],
                scalars=[(c0, nm('psi', 'c₀')), (c1, nm('psi', 'c₁'))])
sim.run(prog, {'m': None}, kron(psi, tstate))
states, evo, probs = states_payload(sim, ctx, prog, measured='m')
# Γ: sessions and types by the typing rules (sessions.py); the input's, with their bits and phases, are part of
# the specification (in Qafny: the type environment σ of the triple). The simulation only checks them.
types = session_types(ctx, prog, declare(ctx, ('CH', 'q'), ('Had', {'a': sp.Rational(1, 8)})), sim=sim)
print('states:', states)
extra = {'states': states, 'types': types, 'evo': evo, 'probs': probs, 'statesNote': 'computed by symbolic simulation'}
out = os.path.join(os.path.dirname(__file__), '..', '..', 'app', 'proofs', 'tgate.gen.js')
export_js(out, 'tgate', payload(gen, root, prog, SOURCE, 'T gate by magic-state injection', extra=extra))
print('wrote', os.path.normpath(out))
