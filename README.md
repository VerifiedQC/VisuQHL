# VisuQHL

VisuQHL generates derivations in quantum Hoare logic (QHL+) for annotated quantum programs and shows them in a
browser. You write a program, its pre- and postcondition, a loop invariant and a bound function for each loop, and
optionally intermediate assertions. The generator applies the QHL+ proof rules backwards, builds the derivation
tree, and checks every verification condition: classical parts with Z3, quantum parts with SymPy (or NumPy for large
examples). What it cannot build or check becomes a hole. The viewer shows the result in four linked views: the
program with its circuit and Γ column, the control flow as an automaton, the derivation tree, and the tree cut into
steps.

This repository accompanies the paper *VisuQHL: Generating and Exploring Quantum Hoare Logic Derivations*
(QP 2027).

## Repository layout

| Folder | Contents |
|---|---|
| `generator/` | `qhlgen.py`: parser, derivation generator and checker. `sessions.py`: the session analysis behind the Γ column. `simulate.py`: the symbolic simulator for the qubit states in Γ. `qhlview.py`: the notebook front end. `examples/`: the 14 example scripts. `test_*.py`: the tests. |
| `app/` | The viewer: `index.html`, `app.js`, `export.js`, `styles.css`. A static page; it needs no server. `proofs/` holds the 18 data files the example scripts write. |
| `notebook/` | `qhl_viewer.ipynb`, the fix loop for one program in Jupyter, and `out/`, the viewer pages it saves. |
| `measurements/` | The scripts that rebuild Tables 1 and 2 of the paper, and `results/`, the raw results behind them. |

## Requirements and installation

- Python 3 with SymPy, NumPy and Z3 (the Python module `z3`). The results in this repository were produced with
  Python 3.14.7, SymPy 1.14.0, NumPy 2.5.5 and Z3 5.1.0 on macOS.
- A web browser for the viewer.
- For the notebook: JupyterLab (or VS Code with the Jupyter extension).
- For `measurements/nbtime.py`: `nbformat`, `nbclient` and `ipykernel`.

All commands in this file use a virtual environment at `generator/.venv` and run from the repository root:

```sh
python3 -m venv generator/.venv
generator/.venv/bin/python -m pip install sympy numpy z3-solver
generator/.venv/bin/python -m pip install jupyterlab nbformat nbclient ipykernel   # notebook and measurements
```

`z3-solver` from pip provides the module `z3`. If Z3 is already installed system-wide with Python bindings (for
example by Homebrew), you can instead create the environment with `python3 -m venv --system-site-packages
generator/.venv` and leave out `z3-solver`; the paper's results used this setup.

## Quick start

```sh
generator/.venv/bin/python generator/examples/rus.py
```

The script prints the derivation of repeat-until-success (RUS) with a mark for each verification condition and
writes `app/proofs/rus.gen.js`, `rus-noinv.gen.js` and `rus-wronginv.gen.js`. Open `app/index.html` in a browser
(double-click it; no server is needed) and pick an example from the menu in the header. You can also add an example's
key to the URL, such as `index.html#qpe`. The data files of all 14 examples are already in `app/proofs`, so the viewer
works without running anything.

## The examples

Each script in `generator/examples/` builds one derivation, prints it, runs the session analysis and (except for the
two Fermi-Hubbard examples) the symbolic simulation, and writes `app/proofs/<key>.gen.js`. The data files are
deterministic: a run writes the same bytes again.

| Script | Program | Qubits | Rule appl. | VCs | Notes |
|---|---|---|---|---|---|
| `rus.py` | Repeat-until-success (QEDIA's HeraldedRUS) | 2 | 14 | 4 ✓ | A loop around a measurement. Also writes `rus-noinv` and `rus-wronginv`. |
| `qft.py` | QFT for n = 3, Ying's Examples 3.2, 5.1 and 5.2 | 3 | 14 | 6 ✓ | Straight-line, with Ying's intermediate assertions. Also writes `qft-wrongassert`. |
| `tgate.py` | T gate by magic-state injection | 2 | 8 | 3 ✓ | An `if` on a measurement outcome. |
| `qftloop.py` | QFT rotations on q[1] as a loop (our rewrite) | 3 | 10 | 7 ✓ | The counter is a gate parameter and a subscript: `CR(l)[q[l], q[1]]`. Also writes `qftloop-loose`. |
| `bell.py` | Bell state (QEDIA) | 2 | 3 | 1 ✓ | |
| `parh.py` | Parallel Hadamard, n = 3 (QEDIA) | 3 | 10 | 5 ✓ | Size parameter `N`. |
| `cluster.py` | Cluster state, n = 3 (QEDIA) | 3 | 19 | 11 ✓ | Size parameter `N`. |
| `qftq.py` | QFT with QEDIA's nested loops, n = 3 | 3 | 37 | 23 ✓ | Size parameter `N`. |
| `iqft.py` | Inverse QFT with nested loops, n = 3 (QEDIA) | 3 | 37 | 23 ✓ | |
| `qpe.py` | Phase estimation, 3 counting qubits (QEDIA) | 4 | 55 | 33 ✓ | Size parameter `N` (counting qubits). |
| `trotter.py` | Trotter product formula, transverse-field Ising model, N = 2 (QEDIA) | 3 | 44 | 12 ✓, 14 ≈ | Numeric checks. |
| `bk.py` | Bravyi-Kitaev basis change, 4 qubits (QEDIA) | 4 | 42 | 33 ✓ | Two nested loops around an `if`, for every input state. |
| `hubbardlcu.py` | Fermi-Hubbard LCU block encoding (QEDIA) | 8 | 48 | 10 ✓, 15 ≈ | Numeric checks; not simulated. |
| `hubbardqsp.py` | Fermi-Hubbard QSP after Bravyi-Kitaev (QEDIA) | 8 | 147 | 41 ✓, 44 ≈ | Numeric checks; not simulated. |

✓ is a verification condition checked exactly, ≈ one tested numerically. The ten QEDIA programs plus RUS are all
eleven of QEDIA's verified programs (Lean 4), ported as fixed small instances; each script's docstring cites the Lean
definitions it follows, with file and line.

**Numeric checks.** In `trotter`, `hubbardlcu` and `hubbardqsp`, exact simplification is out of reach (symbolic 8×8
predicates, or a 256-dimensional space). Their matrices are NumPy functions of a random sample, and every quantum
verification condition is tested in floating point. The classical parts and the `Dist` conditions are still proved by
Z3.

**Versions with broken annotations.** A normal run of three scripts also writes these versions for the viewer, listed
in the menu under their example:

| Key | Written by | What is broken | Result |
|---|---|---|---|
| `rus-noinv` | `rus.py` | no loop invariant | the loop and the verification condition before it are holes |
| `rus-wronginv` | `rus.py` | the precondition used as the loop invariant | 2 fail with counterexamples, 2 checked |
| `qft-wrongassert` | `qft.py` | the assertion after `H[q[2]]` claims the phase `0.j₂j₃` one line too early | 2 fail, 4 checked |
| `qftloop-loose` | `qftloop.py` | invariant `0 ≤ l ≤ 3` instead of `1 ≤ l ≤ 3` | 2 `Dist` conditions fail with `l = 0`, 5 checked |

To print one of them on the console instead, pass a flag; the script then writes no file:

```sh
generator/.venv/bin/python generator/examples/rus.py --variant missing-invariant   # or wrong-invariant
generator/.venv/bin/python generator/examples/qft.py --variant wrong-assert
generator/.venv/bin/python generator/examples/qftloop.py --variant loose-bound
```

**Other sizes.** `parh.py`, `cluster.py`, `qftq.py` and `qpe.py` take their size from the line `N = 3`. Changing it
gives the program, the input and the specification at that size; the loop invariants and bound functions are already
written in `N`. Display texts stay written for n = 3. Such a run overwrites the example's data file, so restore it
afterwards with `git checkout app/proofs`.

**Run times.** Each script finishes within a few seconds; all 14 together take about 25 seconds.

## The viewer

`app/index.html` reads the data files listed in it and shows one example at a time. The header holds the example menu
(grouped by source: Ying's QHL+ paper, QEDIA, and ours), the count of verification conditions by result, and the
**Export** menu.

| View | Shows |
|---|---|
| Program (top left) | The program with its pre- and postcondition and `assert` lines; next to it a circuit with one wire per qubit, and the Γ column: the sessions and their types after each line, and the state each session holds. |
| Automaton (top right) | The control flow, laid out from the program. Each edge carries its assertion, with the classical part in blue. Loops and branches are drawn as regions that nest the way the derivation does. |
| Derivation tree (bottom left) | The whole derivation, with the rule names of Ying's and QEDIA's papers, such as `(Axiom-Uni)` and `(Rule-Loop-tot)`. |
| Steps (bottom right) | The same derivation cut into steps, each in a dashed frame; a premise split out reads `(Step I)`. |

- **Selection.** Clicking a line, a box, a region, a tree node or a step row selects that proof node in every view.
  Each view scrolls just far enough to show it.
- **The bar at the bottom** shows what no view shows for the selected node: how a verification condition was
  checked, its counterexample or why it is a hole (**Check**), the substitution of an assignment or measurement
  (**Subst**), and, for the whole program, the matrices whose legality rests on numeric evidence (**Notes**).
- **Split and merge.** Click a red rule name in the tree, or `split` in Steps, to make a subtree its own step; `merge
  into parent` in a step's title puts it back.
- **Folding.** The second premise of Rule-Loop-tot (the termination premise, which proves the loop body again with the
  bound function) starts folded into one line in the tree; click `show` to open it. Subformulas longer than 16
  characters fold to `…`; click to open.
- **Names.** A name with a dotted underline, such as `J` in RUS or a state name in Γ, opens its definition on click.
- **Run mode.** **Run** in the Program header steps through one execution: `next step` (at a measurement, one button
  per outcome with its probability), the classical values, the sessions with their states, and the probability of
  the outcomes picked so far.
- **Export.** **Automaton as SVG** downloads `automaton.svg`. **Steps as LaTeX** gives the steps as currently split,
  to copy or download as `steps.tex`; its first comment lists the packages it needs.
- **Marks and colours.** ✓ checked (proved exactly), ≈ tested (held on random samples only), ✗ fails (with a
  counterexample), ? hole (not built or not checkable). Holes and failures get a dashed orange outline, and the header
  turns orange. Each proof level from 2 to 10 has its own pale background colour, the same in every view. Green and
  red mark the routes of measurement outcomes 0 and 1. In Γ, the qubits of a session share a colour.

Drag the gaps between views to resize them; double-click a gap to reset it.

## The notebook

```sh
generator/.venv/bin/jupyter lab notebook/qhl_viewer.ipynb
```

Run the cells from the top. The viewer appears under each cell, and `qhlview.show(..., path=...)` also saves it as a
standalone page in `notebook/out/`. The notebook derives RUS three times, changing only the loop invariant:

1. no invariant: `qhlview.failures` prints two holes;
2. the precondition as invariant: two verification conditions fail, each with a counterexample;
3. the right invariant `J(m)`: it prints `everything is checked`.

A fourth part has a Bell-state program with an editable intermediate assertion, and the last cell shows any example
from `app/proofs` by key. To execute the whole notebook from the command line:

```sh
generator/.venv/bin/jupyter nbconvert --to notebook --execute --inplace notebook/qhl_viewer.ipynb
```

## Writing your own program

**Program syntax.**

```
S ::= skip | x := e | q := |0> | m := M[q1, ..., qk] | U[q1, ..., qk] | U(e1, ..., ej)[q1, ..., qk]
    | S1; S2 | { S } | if b then S1 else S0 fi | while b do S od | assert P
```

`x`, `m` are classical integer variables; `e` and `b` are integer expressions with `+ - * ^`, `monus(e1, e2)`
(subtraction cut at 0), comparisons `= != < <= > >=`, `and`, `or`, `not`. A qubit is a name or an array element
`q[e]` whose subscript may be a classical expression. `U(e1, ...)` is a gate with classical parameters. `#` starts a
comment.

**Annotations.** For each loop (`qhlgen.loops(prog)` lists them in program order) set `loop.invariant = (phi, A)` and,
for total correctness, the bound function `loop.rank = t`. A loop without an invariant is a hole. An outermost loop
without a bound function is proved with Rule-Loop-par (partial correctness). `assert P` names an intermediate
assertion; pass its meaning as `Generator(ctx, disp, annotations={'P': (phi, A)})`. A predicate is a pair: a classical
formula `phi` (from `parse_expr`, or `TRUE`) and a quantum predicate `A` (`QName('A')`, or `QName('A', (e1, ...))`
with classical arguments).

**The Context** gives every name its meaning:

```python
Context(qubits, cvars, gates, meas, preds, params, samples=12, seed=7, sampler=None)
```

- `qubits`: the qubit names in tensor order, such as `['a', 'd']` or `['q[1]', 'q[2]', 'q[3]']`.
- `cvars`: the domain of each classical variable: `'bit'`, `'nat'`, `'int'`, or a range `(lo, hi)`. Quantum checks
  enumerate the finite ones.
- `gates`: name to SymPy matrix, or to a function of the gate's classical parameters.
- `meas`: name to the list of measurement operators `[M0, M1, ...]`.
- `preds`: name to a matrix on all qubits, or to a function of the predicate's classical arguments.
- `params`: the SymPy symbols the matrices may contain. Their SymPy assumptions (`real=True`, `positive=True`, ...)
  are respected by the random samples.
- `samples`, `seed`: the number of random points for numeric tests, and the seed. With `samples=0` an unproved
  quantum condition is a hole.
- `sampler`: a function of a `random.Random` that returns a sample `S`. With it the context is numeric: gates,
  measurements and predicates are functions of `S` (and their classical arguments) that return NumPy arrays.

**Generate, export, show.** `Generator(ctx, disp).generate(prog, pre, post)` returns the derivation tree.
`print_tree(gen, root)` prints it. `payload(gen, root, prog, source, title, extra=None)` builds the data the viewer
reads. `export_js(path, key, data)` writes it as a data file; to show it in `app/index.html`, put the file in
`app/proofs/` and add a `<script src="proofs/<key>.gen.js">` line to `index.html`. `qhlview.show(data, path=None)`
shows the viewer in a notebook cell and, with `path`, saves a standalone page. `qhlview.failures(data)` lists what is
missing or fails. A `Display(inline=..., defs=...)` sets how names are printed and the definitions the viewer opens.

A minimal complete example, run from the repository root with `generator/.venv/bin/python flip.py`:

```python
import sys
sys.path.insert(0, 'generator')           # run from the repository root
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

It prints a derivation with 5 verification conditions, all checked, then `everything is checked`, and writes
`flip.html`. Change the invariant to `QName('P0')` to see a verification condition fail. To add qubit states to Γ,
run a `Simulator` from `simulate.py` as the example scripts do.

## What is checked

- **Classical parts** of every entailment, the `Dist` conditions (Ying's requirement that a gate acts on distinct
  qubits, added when a subscript depends on a classical variable or the precondition itself names a gate) and the premise `φ → t ≥ 0` of Rule-Loop-tot are
  proved with Z3 over the integers, assuming each variable's declared domain.
- **Quantum parts** `A ≤ B` under `φ` are first tested on random values of the symbolic parameters; a negative
  eigenvalue gives `fails` with the counterexample. Then SymPy tries to prove the inequality exactly (zero difference,
  a rule for pure-state preconditions, or SymPy's positive semidefinite test when `B - A` has no symbols, which also
  decides a constant difference below the tolerance of the floating-point test); if it succeeds the result is
  `checked`, otherwise `tested`. In a numeric
  context the result is `tested` or `fails`, never `checked`. Bits and bounded integers in predicates are checked for
  every value allowed by `φ`.
- **Samples respect the parameters' assumptions.** A real symbol is drawn from [0, 2π] (or [-2π, 0] if declared
  negative), an integer from -8..8 cut to its declared sign, other symbols as complex Gaussians. An assumption the
  sampler cannot respect (such as `even` or `rational`) leaves the property untested or makes the condition a hole, so
  a counterexample always satisfies the declared assumptions.
- **Declared ranges.** Before deriving, a value analysis checks that every assignment and measurement keeps bits,
  `nat` variables and bounded integers in their declared domains; otherwise generation stops with `RangeError`.
- **Legal inputs.** Each named predicate must be Hermitian and positive semidefinite, each gate unitary, each
  measurement complete, each matrix finite and of the right size, and each qubit reference must name a qubit of the
  program. A refuted property stops generation with `IllegalMatrixError` or `HoleError`. A property shown only on
  samples is listed in the payload's `matrixNotes`. The invariant of Rule-Loop-par must also be at most `I`.
- **Holes.** A missing loop invariant, a loop without a bound function inside a loop proved by Rule-Loop-tot, a
  classical variable without a finite range in a quantum predicate, a classical condition that needs the value of a
  power whose exponent cannot be bounded, or `samples=0` each give a hole; anything that depends on a hole is a hole too.

A derivation with no hole in which every verification condition is ✓ and every property of the matrices is proved
(no `matrixNotes`) is a finished proof: a QHL+ derivation for the stated instance, with the bounded integers in their
declared ranges and the fixed sizes of the example. With ≈ marks, the
tested conditions held on samples but are not proved.

## The Γ column

The Γ column comes from a session analysis after Qafny's session types (Li et al., ECOOP 2024), in
`generator/sessions.py`. The qubits are split into sessions, groups that may be entangled, and each session has a type:
`Nor(b)` (the basis state `|b⟩`), `Had(r)` (the qubit `(|0⟩ + e^{2πi·r}|1⟩)/√2`) or `CH` (any state). The indices `b`
and `r` are expressions in the input bits, such as `Had(0.j₁j₂)`. The typing rules read only the program and
properties of the gate and measurement matrices; their texts, and whether each is Qafny's, adapted from Qafny or ours,
are in the dictionary `RULES` in `sessions.py`, and the viewer opens them from the tags in the Γ column. The input's
sessions and types are part of the specification, given with `declare(ctx, ...)`.

`generator/simulate.py` runs the program forwards on a symbolic input state, one path per measurement outcome, and
writes the qubit state next to each session. It also checks the rules: a session that joins qubits whose computed state
factors is marked conservative, and a session finer than the computed state stops generation with an error. On the 12
simulated examples all 147 rows agree with the computed states. `hubbardlcu` and `hubbardqsp` (8 qubits) are not
simulated; their Γ shows types without states. The simulation is display only and plays no part in the derivation.

## Tests

```sh
cd generator
.venv/bin/python test_regressions.py   # unittest: "Ran 110 tests" and "OK"
.venv/bin/python test_gen.py           # prints "ok"
.venv/bin/python test_domains.py       # prints "ok"
```

Each takes about a second and writes no file. `test_regressions.py` prints some expected warnings about matrices whose
legality is only tested. pytest also collects all three.

## Reproducing the paper

The scripts in `measurements/` rebuild Tables 1 and 2 and the times quoted in the text. Run them from the repository
root, one at a time. `--out` names a new folder for the results, outside `app/`. Each script except `counts.py` copies
`generator/`, `app/` and `notebook/` into a temporary directory and runs everything there, so nothing is written into
the checkout. Before its recorded runs each script waits until the machine is quiet; `--no-wait` skips the wait.

```sh
PY=generator/.venv/bin/python
$PY measurements/table1.py --out ~/qhl-results/table1         # Table 1, about 2 minutes
$PY measurements/identical.py --out ~/qhl-results/identical   # data files and whole-script times, about 1 minute
$PY measurements/nbtime.py --out ~/qhl-results/nbtime         # the RUS cells of the notebook, under 1 minute
$PY measurements/profile_generate.py --out ~/qhl-results/profile   # what Total contains besides Z3 and Quantum, under 1 minute
$PY measurements/table2.py --out ~/qhl-results/table2 --table1 ~/qhl-results/table1   # Table 2, up to about 45 minutes
$PY measurements/counts.py                                    # count columns of Table 1 from app/proofs, a second
```

Table 2 spends most of its time on four cells, `qftq_n5`, `parh_n8`, `cluster_n8` and `qpe_n5`, each 3 to 7 minutes per run and run twice;
`--skip-long` leaves them out and the rest takes about 4 minutes. Cell or example names restrict a run, for example
`table2.py --out DIR parh_n4 cluster_n4`. `table1.py --summarize DIR` and `table2.py --summarize DIR --table1 DIR1`
recompute `summary.json` and `tables.txt` from an earlier run's `all.json`.

A quick check that the scripts work, about 15 seconds:

```sh
$PY measurements/table1.py --no-wait --out /tmp/q/table1 bell parh
$PY measurements/identical.py --no-wait --out /tmp/q/identical bell parh
$PY measurements/table2.py --no-wait --out /tmp/q/table2 --table1 /tmp/q/table1 parh_n4 cluster_n4
$PY measurements/nbtime.py --no-wait --runs 1 --out /tmp/q/nbtime
$PY measurements/profile_generate.py --no-wait --out /tmp/q/profile bell parh rus
```

**Protocol.** Each example script runs once as a warm-up, then three times in fresh processes; the median is reported.
A runner times three functions and changes nothing else: `Generator.generate` (Total), `z3.Solver.check` (Z3) and
`check_quantum` minus its Z3 calls (Quantum). The simulation and the session analysis are not part of these times.
A Table 1 row whose spread exceeds 10 % is run again once. A Table 2 cell whose warm-up takes more than 180 s gets one
recorded run instead of three. `table1.py` and `identical.py` also compare every data file the runs write with
`app/proofs` byte for byte. The whole-script time of an example is the wall time of the process, measured by
`identical.py`; it adds the interpreter start, the imports, the simulation, the session analysis and the data file.

**The results in `measurements/results/`** were measured on 2026-12-05 on an Apple M4 Pro, with the versions listed
under "Requirements" (and nbclient 0.11.0, ipykernel 7.4.0), with the scripts above at commit `e2f993c` of the
development repository (recorded in `results/commit.txt`; that commit is not part of this repository). The 18 example
data files of that version are byte-identical to the ones in this release. The checker and the session analysis
received three fixes after that commit, which change no data file and no count of Table 1.
`run-info.json` in each folder records the commit, the versions and the machine of its run; `--summarize` reproduces `summary.json` and `tables.txt` from
`all.json`. In the load logs the commands of other processes are replaced by `other process`.

**Where each number of the paper comes from** (`T1` = `results/table1`, `T2` = `results/table2`; in `summary.json`,
`wall` is Total, `z3` is Z3 and `sympy_numpy` is Quantum):

| Paper | Source |
|---|---|
| Table 1, columns Z3, Quantum, Total and the row Total (14) | `T1/summary.json`, printed with the paper's rounding in `T1/tables.txt` |
| Table 1, columns Loops, Annot., Rule appl., VC; Sec. 5.1: 212 checked and 73 tested | `T1/summary.json`, equal to `app/proofs` |
| Table 1, columns Qubits, Lines | `app/proofs`, printed by `counts.py` |
| Sec. 5.1: eight of 14 under one second; none above 6.8 s; quantum checks 13.4 of 17.0 s, Z3 1.8 s | `T1/tables.txt`, lines `under 1 s`, `slowest`, `totals over 14 examples` |
| Sec. 5.1: each version with broken annotations within 0.3 s | `T1/tables.txt`, line `broken versions` |
| Sec. 3: RUS builds in 0.7 s | `T1/summary.json`, key `rus` |
| Sec. 5 (Environment): each data file byte-identical in three runs | `results/identical/identical.json`; also `T1/datacheck.json` |
| Sec. 5 (Environment): each script finishes within 7 s | `results/identical/identical.json`, `median_wall` of each example (the whole-script time) |
| Table 2 and the larger sizes in Sec. 5.1 | `T2/summary.json` (key = cell, e.g. `qftq_n4`), printed in `T2/tables.txt`; column n = 3 from `T1/summary.json` |
| Sec. 5.1: the QFT and QPE exceed the limit of 900 s per run from n = 6 on | `T2/limit-n6.json`: one generate-only run of `table2_runner.py` for each program with `N = 6`, stopped at 900 s |
| What Total contains besides Z3 and Quantum | `T1/profile.log` |

The line counts in the paper are `wc -l` of `generator/qhlgen.py`, `sessions.py`, `simulate.py`, `qhlview.py` and of
`app/app.js`, `export.js`, `styles.css`, `index.html` in the development version, without the tests.

## Citation

```bibtex
@inproceedings{visuqhl2027,
  title     = {{VisuQHL}: Generating and Exploring Quantum {Hoare} Logic Derivations},
  author    = {Chang, Le and Tao, Runzhou},
  booktitle = {QP 2027},
  year      = {2027}
}
```

## License

License: to be added.
