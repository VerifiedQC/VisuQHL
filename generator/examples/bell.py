"""Bell-state preparation, ported from QEDIA (Qhl/Examples/BellStateTriple.lean).

    H[q[0]];
    CNOT[q[0], q[1]]

QEDIA's program bellProg is "q0 *= H; (q0, q1) *= CNOT" (BellStateTriple.lean:74-77). Its triple in QHL+ tot,
bellStateDeriv (line 150), goes from P00 = |00><00| to Pbell = |Phi+><Phi+|, with |Phi+> = (|00> + |11>)/sqrt 2
(lines 83-94 and 138-143). The example has two qubits, so it has no size parameter n.

Run:  generator/.venv/bin/python generator/examples/bell.py
"""
import os
import sys
import time

sys.path.insert(0, os.path.join(os.path.dirname(__file__), '..'))
import sympy as sp  # noqa: E402

from qhlgen import TRUE, Context, Display, Generator, QName, export_js, parse_program, payload, print_tree, summarize  # noqa: E402

kron = sp.kronecker_product
k0, k1 = sp.Matrix([1, 0]), sp.Matrix([0, 1])
plus = (k0 + k1) / sp.sqrt(2)
H = sp.Matrix([[1, 1], [1, -1]]) / sp.sqrt(2)
CNOT = sp.Matrix([[1, 0, 0, 0], [0, 1, 0, 0], [0, 0, 0, 1], [0, 0, 1, 0]])  # control first
ket00 = kron(k0, k0)
bell = (kron(k0, k0) + kron(k1, k1)) / sp.sqrt(2)

ctx = Context(
    qubits=['q[0]', 'q[1]'],
    cvars={},
    gates={'H': H, 'CNOT': CNOT},
    meas={},
    preds={'P00': ket00 * ket00.H, 'Pbell': bell * bell.H},
    params=[],
)

SOURCE = """H[q[0]];
CNOT[q[0], q[1]]"""
prog = parse_program(SOURCE)


def nm(key, label):
    return f'<span class="nm" data-def="{key}">{label}</span>'


disp = Display(
    inline={
        'P00': ('|00⟩⟨00|', '|00><00|'),
        'Pbell': (f'|{nm("bell", "Φ<sup>+</sup>")}⟩⟨Φ<sup>+</sup>|', '|Phi+><Phi+|'),
    },
    defs={
        'bell': '|Φ<sup>+</sup>⟩ = (|00⟩ + |11⟩)/√2, the Bell state (QEDIA bellVec, BellStateTriple.lean:94)',
        'CNOT': 'CNOT[c, t] flips t when c is 1',
    })

gen = Generator(ctx, disp)
t0 = time.time()
root = gen.generate(prog, (TRUE, QName('P00')), (TRUE, QName('Pbell')))
print(f'generated in {time.time() - t0:.1f}s')
print_tree(gen, root)
print('status counts:', summarize(root))

from simulate import Simulator, states_payload  # noqa: E402
from sessions import declare, session_types  # noqa: E402

sim = Simulator(ctx, names=[('|0⟩', k0), ('|1⟩', k1), ('|+⟩', plus)])
sim.run(prog, {}, ket00)
states, evo, probs = states_payload(sim, ctx, prog)
# Γ: sessions and types by the typing rules (sessions.py); the input's, with their bits and phases, are part of
# the specification (in Qafny: the type environment σ of the triple). The simulation only checks them.
types = session_types(ctx, prog, declare(ctx, ('Nor', {q: 0 for q in ctx.qubits})), sim=sim)
print('states:', states)
extra = {'states': states, 'types': types, 'evo': evo, 'probs': probs, 'statesNote': 'computed by symbolic simulation',
         'group': 'QEDIA'}
out = os.path.join(os.path.dirname(__file__), '..', '..', 'app', 'proofs', 'bell.gen.js')
export_js(out, 'bell', payload(gen, root, prog, SOURCE, 'Bell state (QEDIA)', extra=extra))
print('wrote', os.path.normpath(out))
