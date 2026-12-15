# VisuQHL

VisuQHL generates proof derivations in quantum Hoare logic for annotated quantum programs and shows them in a
browser. The logic is QHL+ from Ying's paper "A Practical Quantum Hoare Logic with Classical Variables, I".

You write a program with its precondition, its postcondition and a loop invariant for each loop. The generator
applies the proof rules backwards from the postcondition, builds the derivation tree and checks each verification
condition with Z3, SymPy or NumPy. The viewer shows the program, its control flow as an automaton, the derivation
tree and the tree split into smaller steps. Clicking an item in one view highlights it in the others.

This repository accompanies the paper *VisuQHL: Generating and Exploring Quantum Hoare Logic Derivations*.

## Layout

| Folder | Contents |
|---|---|
| `generator/` | The generator and checker (`qhlgen.py`), the locus analysis for the Γ column (`sessions.py`), the simulator (`simulate.py`), the notebook front end (`qhlview.py`), the example scripts and the tests |
| `app/` | The viewer, a static web page. `proofs/` holds the data files of the examples |
| `notebook/` | A Jupyter notebook that derives one program step by step |
| `measurements/` | The scripts and raw results for Tables 1 and 2 of the paper |

## Installation

You need Python 3 with SymPy, NumPy and Z3, and a web browser. We used Python 3.14.7, SymPy 1.14.0, NumPy 2.5.5 and
Z3 5.1.0 on macOS.

```sh
python3 -m venv generator/.venv
generator/.venv/bin/python -m pip install sympy numpy z3-solver
generator/.venv/bin/python -m pip install jupyterlab nbformat nbclient ipykernel   # notebook and measurements
```

All commands below run from the repository root.

## Running an example

```sh
generator/.venv/bin/python generator/examples/rus.py
```

This prints the derivation of the repeat-until-success (RUS) program with a mark on each verification condition and
writes its data file to `app/proofs/`. Then open `app/index.html` in a browser and pick an example from the menu. The
data files of all examples are already in the repository, so the viewer also works before you run anything.

The marks are ✓ for checked exactly, ≈ for tested on samples, ✗ for failed and ? for a hole.
A failure can be a Z3 counterexample, an exact matrix refutation or a numerical violation.
For a sampled SymPy violation the checker repeats the comparison at 50 digits against −10^-9.
Trotter and the two Hubbard examples use NumPy in double precision against −10^-8.
A numerical violation is evidence and can be affected by rounding. The viewer reports the sampled
values or a sample number and the lowest eigenvalue.

## What the marks guarantee

A total-correctness proof requires a complete tree without holes, every verification condition checked
exactly, and exact evidence for the matrix premises over their full domains. The rules extend QHL+ with
conditional predicates and QEDIA's measurement axiom. A missing Notes line alone does not establish
these premises. The generator rejects illegal matrices and lists inconclusive checks in Notes.

Two points are left to the author of a program.

- A gate or predicate with arguments, such as `U(k)`, is checked at the values of `k` that the derivation uses. QHL+
  asks for a legal matrix at every value in the declared range of `k`. `measurements/premises.py` checks this for
  the examples.
- With numeric (NumPy) matrices the Γ column chooses its rules on random samples of the gate matrices. The Notes line
  says so, and the soundness proof of the locus analysis covers exact matrices.

## Examples

| Script | Program | Qubits | Rule applications | Verification conditions |
|---|---|---|---|---|
| `qft.py` | QFT example of the QHL+ paper | 3 | 14 | 6 |
| `rus.py` | Repeat-until-success | 2 | 14 | 4 |
| `bell.py` | Bell state | 2 | 3 | 1 |
| `parh.py` | Parallel Hadamard | 3 | 10 | 5 |
| `cluster.py` | Cluster state | 3 | 19 | 11 |
| `qftq.py` | QFT with nested loops | 3 | 37 | 23 |
| `iqft.py` | Inverse QFT | 3 | 37 | 23 |
| `qpe.py` | Phase estimation | 4 | 55 | 33 |
| `trotter.py` | Trotter product formula | 3 | 44 | 26, of which 14 tested |
| `bk.py` | Bravyi-Kitaev transformation | 4 | 42 | 33 |
| `hubbardlcu.py` | Fermi-Hubbard LCU block encoding | 8 | 48 | 25, of which 15 tested |
| `hubbardqsp.py` | Fermi-Hubbard QSP | 8 | 147 | 85, of which 44 tested |
| `tgate.py` | T gate by magic-state injection | 2 | 8 | 3 |
| `qftloop.py` | QFT rotations as a loop | 3 | 10 | 7 |

The eleven programs from `rus.py` to `hubbardqsp.py` are the programs verified in QEDIA, as small fixed instances.
The scripts `parh.py`, `cluster.py`, `qftq.py` and `qpe.py` take their size from the line `N = 3`.

Three scripts also write versions with a broken annotation, which the viewer lists under the example. `rus.py`
writes one without a loop invariant and one with a wrong loop invariant, `qft.py` one with an assertion placed one
line too early, and `qftloop.py` one whose loop invariant admits `l = 0`.

## The viewer

| View | Shows |
|---|---|
| Program | The program with its assertions, a circuit and the Γ column |
| Automaton | The control flow, with an assertion on each edge |
| Derivation tree | The whole derivation with the rule names of QHL+ |
| Steps | The same derivation split into smaller steps |

For viewer exports put each statement, `fi` and `od` on its own line. Proof checking alone allows several statements per line.

The quantum state may contain symbolic inputs. For simulation, provide concrete integers for classical variables read by the program.
Run matches each simulated state to the exact outcome history and visit to a line. It stops if an integer calculation exceeds the safe integer range of JavaScript.

Clicking a line, a box, a tree node or a step selects it in every view. The bar at the bottom shows how the selected
verification condition was checked, and its counterexample or violation when it fails. Run steps through one execution of the
program and asks for the outcome at each measurement. Export saves the automaton as SVG and the steps as LaTeX.

The Γ column lists after each line which qubits may be entangled and the state of each group. The groups come from a
locus analysis in the style of Qafny's locus type system, and the states come from a symbolic simulation.
`generator/sessions-soundness.md` proves the analysis sound: qubits in different loci are not entangled. Identifiers
in the code keep the word "session" for a locus.

## Notebook

```sh
generator/.venv/bin/jupyter lab notebook/qhl_viewer.ipynb
```

The notebook derives RUS three times, with no loop invariant, with a wrong one and with the right one. The viewer
appears under each cell.

## Writing your own program

```
S ::= skip | x := e | q := |0> | m := M[q1, ..., qk] | U[q1, ..., qk] | U(e1, ..., ej)[q1, ..., qk]
    | S1; S2 | { S } | if b then S1 else S0 fi | while b do S od | assert P
```

Classical variables hold integers. Expressions use `+ - * ^`, `monus(e1, e2)`, comparisons and `and`, `or`, `not`.
The generator requires the declared ranges to imply that every exponent in the program, specification
and annotations is nonnegative. If this cannot be established, generation stops. A variable exponent
that cannot be bounded by 64 for an SMT case split leaves the corresponding obligation open.
A qubit is a name or an array element `q[e]`. A gate can take classical parameters, as in `U(e1, ..., ej)`.

`Context` takes the qubits, the domain of each classical variable (`'bit'`, `'nat'`, `'int'` or a range) and the
SymPy matrices of the gates, measurements and predicates. The precondition of `x := e` and of a measurement into `x`
requires the new value to lie in the domain of `x`, unless the domains of the variables of `e` already imply it. `params` lists the symbols these matrices contain, and
`normalized=[(c0, c1)]` declares that `c0` and `c1` are the amplitudes of one state. A predicate such as
`|ψ⟩⟨ψ|` is at most I for a state, so the amplitudes of `ψ` need this declaration. Each loop gets a loop
invariant and a bound function. The following script is a complete example.

```python
import sys
sys.path.insert(0, 'generator')
import sympy as sp
from sessions import declare, session_types
from qhlgen import (TRUE, Context, Display, Generator, QName, loops, parse_expr,
                    parse_program, payload, print_tree)
import qhlview

P0 = sp.Matrix([[1, 0], [0, 0]])          # |0><0|
P1 = sp.Matrix([[0, 0], [0, 1]])          # |1><1|
X = sp.Matrix([[0, 1], [1, 0]])

ctx = Context(
    qubits=['q'],
    cvars={'k': (0, 2)},                  # k is an integer between 0 and 2
    gates={'X': X},
    meas={},
    preds={'P0': P0, 'P': lambda k: P0 if k % 2 == 0 else P1},
    params=[],
)

SOURCE = """k := 0;
while k < 2 do
  X[q];
  k := k + 1
od"""
prog = parse_program(SOURCE)
loop = loops(prog)[0]
loop.invariant = (parse_expr('k <= 2'), QName('P', (parse_expr('k'),)))
loop.rank = parse_expr('2 - k')           # the bound function

disp = Display(defs={'P': 'P(k) = |0⟩⟨0| for even k, |1⟩⟨1| for odd k'})
gen = Generator(ctx, disp)
root = gen.generate(prog, (TRUE, QName('P0')), (TRUE, QName('P0')))
print_tree(gen, root)

types = session_types(ctx, prog, declare(ctx, ('Nor', {'q': 0})))   # the Γ column
data = payload(gen, root, prog, SOURCE, 'Two X gates', extra={'types': types})
print(qhlview.failures(data))
qhlview.show(data, path='flip.html')      # a standalone viewer page
```

Save it as `flip.py` and run it with `generator/.venv/bin/python flip.py`. It prints a derivation with 5 verification
conditions, all checked, and writes `flip.html`. With `QName('P0')` as the loop invariant a verification condition
fails. The scripts in `generator/examples/` show larger programs, intermediate assertions, numeric matrices and the
simulation.

## Tests

```sh
cd generator
.venv/bin/python test_regressions.py
.venv/bin/python test_gen.py
.venv/bin/python test_domains.py
```

## Reproducing the tables of the paper

```sh
PY=generator/.venv/bin/python
$PY measurements/table1.py --out ~/qhl-results/table1         # Table 1, about 2 minutes
$PY measurements/identical.py --out ~/qhl-results/identical   # data files and whole-script times, about 1 minute
$PY measurements/table2.py --out ~/qhl-results/table2 --table1 ~/qhl-results/table1   # Table 2, about 50 minutes
$PY measurements/counts.py                                    # the count columns of Table 1
$PY measurements/premises.py --out ~/qhl-results/premises     # the conditions of the soundness proposition, under a minute
$PY measurements/mutations.py --out ~/qhl-results/mutations   # mutants of the 70 annotations, each run once, about 30 minutes
```

Each script runs the examples in a temporary copy of the code, once as a warm-up and then three times, and reports
the median. Table 2 spends most of its time on its four largest entries, and `--skip-long` leaves them out. Both
table scripts write `tables.txt` with the rows as they appear in the paper.

`measurements/results/` holds the raw results behind the tables of the paper, measured on an Apple M4 Pro at the
commit in `measurements/results/commit.txt`, with one run of each script.
The file `limit-n6.json` in `measurements/results/table2/` records an earlier run with N = 6 for qftq and qpe, which
the time limit of 900 s stopped.
