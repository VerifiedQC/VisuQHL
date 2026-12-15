# Soundness of the locus analysis

This note states what the Γ column guarantees and proves it. It is about `sessions.py` in this folder, and line numbers refer to that file. Identifiers in the code keep the word "session" for a locus, as in `session_types` and `Lattice.session`. The analysis is `session_types` without a simulation: `Typer.run` from the declared input (lines 1063–1065). The comparison with a simulation (`check`) plays no part in the proof.

## 1. Definitions

### Programs

A context (`qhlgen.Context`) fixes the qubits $q_1, \dots, q_n$ in program order, the classical variables with their domains (`bit`, `nat`, `int` or a range $lo..hi$), the gates and the measurements. A gate name denotes a $2^k \times 2^k$ matrix. It may be a function of classical parameter values and may contain SymPy symbols. A measurement name denotes operators $M_0, \dots, M_{m-1}$ on $k$ qubits. The statements are those of `qhlgen.parse_program`:

$$S ::= \mathtt{skip} \mid \mathtt{assert}\ P \mid x := e \mid r := |0\rangle \mid U(\bar e)[\bar r] \mid x := M[\bar r] \mid S_1; S_2 \mid \mathtt{if}\ b\ \mathtt{then}\ S_1\ \mathtt{else}\ S_0\ \mathtt{fi} \mid \mathtt{while}\ b\ \mathtt{do}\ S\ \mathtt{od}$$

A qubit reference $r$ is a name or $a[e]$ with a classical expression $e$. In a classical state $\sigma$ it denotes the qubit $[\![r]\!]\sigma$, which is $a[v]$ with $v = [\![e]\!]\sigma$ in the second case.

Throughout, fix values $\vartheta$ of the SymPy symbols of the matrices, at which every matrix is defined and which respect the symbols' assumptions. Fix also values $\beta$ of the input bits, the variables declared `bit` that occur in the indices of the declared input. For an operator $X$ on $k$ qubits and distinct qubits $\bar q = (p_1, \dots, p_k)$, $X_{\bar q}$ is $X$ applied to $\bar q$ in that order and extended by the identity. Qubit $p_1$ is the most significant position of $X$ (`Context.embed`, `_bit`).

### Semantics

Let $B$ be the set of variables with a declared range $lo..hi$ (`Typer.bounded`, line 435). A configuration is a triple $c = (\sigma, W, \psi)$. Here $\sigma$ is a classical state, $W \subseteq B$ is the set of variables in $B$ that the execution has assigned so far, and $\psi \in (\mathbb{C}^2)^{\otimes n}$ is a nonzero vector. $W$ records history only and does not influence the execution. The relation $\langle S, c\rangle \Downarrow c'$ has one result for each branch:

- `skip` and `assert`: $c' = c$.
- $x := e$: $c' = (\sigma[x \mapsto [\![e]\!]\sigma],\ W \cup (\{x\} \cap B),\ \psi)$.
- $U(\bar e)[\bar r]$: let $\bar q = [\![\bar r]\!]\sigma$. If the $\bar q$ are pairwise different qubits of the program, $c' = (\sigma, W, U_{\bar q}\psi)$, where $U$ is the matrix at $\vartheta$ and at the parameter values $[\![\bar e]\!]\sigma$. Otherwise there is no $c'$.
- $x := M[\bar r]$: with $\bar q$ as before, one $c' = (\sigma[x \mapsto i],\ W \cup (\{x\} \cap B),\ (M_i)_{\bar q}\psi)$ for each outcome $i$ with $(M_i)_{\bar q}\psi \neq 0$.
- $r := |0\rangle$: with $q = [\![r]\!]\sigma$, one $c' = (\sigma, W, (|0\rangle\langle n|)_q\psi)$ for each $n \in \{0, 1\}$ that gives a nonzero vector. These are the Kraus operators of the reset. The branch is not recorded in $\sigma$.
- Sequence, `if` and `while` as usual. A loop whose guard holds runs its body and then the loop again.

States are not normalised. Every type below is closed under nonzero scalars, so normalisation does not matter. The density operator of a run is the mixture of these branches. Pure branches suffice for every claim below.

Reachability covers executions that do not terminate. It is the least relation with these properties, for the program $P$ and its sub-statements:

1. The input configuration is reached before $P$.
2. If $c$ is reached before $S_1; S_2$, it is reached before $S_1$. If moreover $\langle S_1, c\rangle \Downarrow c'$, then $c'$ is reached before $S_2$.
3. If $c$ is reached before an `if`, it is reached before the branch that its guard selects in $\sigma$.
4. If $c$ is reached before a loop, it is reached at its head. If $c$ is reached at the head and the guard holds in $\sigma$, it is reached before the body. If moreover $\langle S, c\rangle \Downarrow c'$ for the body $S$, then $c'$ is reached at the head.

A configuration $c'$ is reached after $S'$ when some $c$ is reached before $S'$ and $\langle S', c\rangle \Downarrow c'$.

The analysis records environments under rows (`Typer._record`, line 478). A configuration is reached at row $\ell$ when:

- $\ell$ is the line of `skip`, `assert`, an assignment, a gate, a measurement or a reset, and $c$ is reached after that statement;
- $\ell$ is the line of an `if` and $c$ is reached before it, or $\ell$ is its `fi` and $c$ is reached after it;
- $\ell$ is the line of a `while` and $c$ is reached at its head with the guard true, or $\ell$ is its `od` and $c$ is reached after the loop;
- $\ell$ is `pre` and $c$ is the input, or $\ell$ is `post` and $c$ is reached after $P$.

### Types and environments

Indices are polynomials in the input bits (class `Ix`, line 224). A Nor index $b$ has integer coefficients; a Had index $r$ has real coefficients (SymPy numbers) and is a phase in turns. The types are $\mathrm{Nor}(b)$, $\mathrm{Nor}$, $\mathrm{Had}(r)$, $\mathrm{Had}$ and $\mathrm{EN}$. An environment $\Gamma$ is a partition of the qubits into loci, each with a type. In the code it is a tuple of pairs (qubits, (name, index)), with index `None` for a type without index. A Nor or Had locus has one qubit (`Lattice.canon`, lines 356–368).

For a locus $\kappa$ the type $\tau$ denotes a set $[\![\tau]\!]_\kappa$ of nonzero vectors on $\kappa$. In each line, $\lambda$ ranges over the nonzero complex numbers:

$$[\![\mathrm{Nor}(b)]\!] = \{\lambda|b(\beta)\rangle\}, \qquad [\![\mathrm{Nor}]\!] = \{\lambda|0\rangle, \lambda|1\rangle\},$$
$$[\![\mathrm{Had}(r)]\!] = \{\lambda(|0\rangle + e^{2\pi i r(\beta)}|1\rangle)\}, \qquad [\![\mathrm{Had}]\!] = \{\lambda(|0\rangle + e^{i\varphi}|1\rangle) : \varphi \in \mathbb{R}\},$$
$$[\![\mathrm{EN}]\!]_\kappa = \mathbb{C}^{2^{|\kappa|}} \setminus \{0\}.$$

$[\![\mathrm{Nor}(b)]\!]$ is empty when $b(\beta) \notin \{0, 1\}$. Global phases are not tracked, since every set is closed under nonzero scalars. The relative phase of a Had qubit is its index. A vector $\psi$ satisfies $\Gamma$, written $\psi \models \Gamma$, when $\psi = \bigotimes_{(\kappa, \tau) \in \Gamma} \varphi_\kappa$ with $\varphi_\kappa \in [\![\tau]\!]_\kappa$. The tensor product places each factor on the qubits of its locus.

The order $\Gamma \sqsubseteq \Gamma'$ holds when every locus of $\Gamma'$ is a union of loci of $\Gamma$, and a single-qubit locus $\{q\}$ of $\Gamma'$ has a type at least the type of $q$ in $\Gamma$. Types are ordered by $\mathrm{Nor}(b) \sqsubseteq \mathrm{Nor} \sqsubseteq \mathrm{EN}$ and $\mathrm{Had}(r) \sqsubseteq \mathrm{Had} \sqsubseteq \mathrm{EN}$. This order is the subtyping of the module docstring, extended to partitions.

### The analysis

A key is a finite map from $B$ to integers (a sorted tuple, `Typer._key`, line 458). A table maps keys to environments. `run(S, st)` (lines 764–843) returns a table. It also joins into $A[\ell][e]$ every environment it records at row $\ell$ under key $e$ (`_record`, lines 478–483). The analysis is the call `run(P, {(): Γ_in})`, where $\Gamma_{in}$ is `typer.pre`, the declared input after `_canon_type` (lines 434, 447–451). Row `pre` holds $\Gamma_{in}$ and row `post` holds the result (lines 1063–1065).

The key of a configuration is $\mathrm{key}(c) = \sigma|_W$, the values of the variables in $W$. A table $st$ covers $c$ when $\mathrm{key}(c) \in \mathrm{dom}\, st$ and $\psi \models st[\mathrm{key}(c)]$.

## 2. The theorem

Theorem (type soundness). Let $P$ be a program, $\Gamma_{in}$ its declared input and $A$ the table that the analysis records, in a run of `session_types`. Fix $\vartheta$ and $\beta$ and assume A1–A4 of Section 7. Let $\psi_0 \models \Gamma_{in}$ and let $\sigma_0$ be any classical state. Then every configuration $c = (\sigma, W, \psi)$ that is reached at a row $\ell$ from $(\sigma_0, \emptyset, \psi_0)$ satisfies $\mathrm{key}(c) \in \mathrm{dom}\, A[\ell]$ and $\psi \models A[\ell][\mathrm{key}(c)]$.

This has the form of Qafny's type soundness (Li et al., Theorem 2): a state that satisfies the input environment leads to states that satisfy the environments of the analysis. The proof does not follow Qafny's, because most rules here are not Qafny's. The indices are evaluated at the input values $\beta$, also after the program assigns to an input bit.

Corollary. Let $c$ be reached at row $\ell$ and let $\Gamma = A[\ell][\mathrm{key}(c)]$.

1. Two qubits in different loci of $\Gamma$ are not entangled in $c$. The state of $c$ is a product of one state per locus. A mixture of such configurations is separable, but it can be classically correlated. An example is the two branches of a measurement whose outcome variable has no range.
2. A qubit typed $\mathrm{Nor}(b)$ is in the state $|b(\beta)\rangle$, and a qubit typed $\mathrm{Had}(r)$ is in the state $(|0\rangle + e^{2\pi i r(\beta)}|1\rangle)/\sqrt 2$. Both hold up to a global phase. A qubit typed $\mathrm{Nor}$ is in a basis state. A qubit typed $\mathrm{Had}$ is in an equal superposition.

Proof. Both follow from $\psi \models \Gamma$. The factor of a single-qubit locus is the qubit's state up to a scalar.

The static row for a line joins all keys that first reached it in the earliest recorded pass, including different measurement outcomes (`_row_envs`, `_row_gamma`). The loop header and body share a round. A loop exit belongs to the enclosing pass. Outside loops the join includes all keys. By weakening, the corollary applies to each configuration represented by these keys. The check against simulation compares loci and single-qubit indices on samples. It does not certify displayed amplitudes.

## 3. Lattice and classical part

Lemma 1 (weakening). If $\psi \models \Gamma$ and $\Gamma \sqsubseteq \Gamma'$, then $\psi \models \Gamma'$.

Proof. Group the factors of $\Gamma$ by the loci of $\Gamma'$. A tensor product of nonzero vectors is nonzero, so it lies in $[\![\mathrm{EN}]\!]$. For a single-qubit locus the denotations are nested: $[\![\mathrm{Nor}(b)]\!] \subseteq [\![\mathrm{Nor}]\!] \subseteq [\![\mathrm{EN}]\!]$, and likewise for Had.

Lemma 2 (join). Let $\Gamma$ be `join(Γ1, Γ2)` (lines 377–398). Then $\Gamma_1 \sqsubseteq \Gamma$ and $\Gamma_2 \sqsubseteq \Gamma$.

Proof. The union-find merges the loci of both arguments, so each block is a union of loci of each. A block of two or more qubits gets EN. A single-qubit block is a locus in both arguments. Its type is `tjoin` of the two types (lines 339–344). `tjoin` returns $a$ when $a = b$ as SymPy expressions, the name without index when the names agree, and EN otherwise. Each result is at least both arguments. The cases `g1 is None` and `g1 == g2` return an argument.

Lemma 3 (evaluation). Let $c = (\sigma, W, \psi)$ and $e = \mathrm{key}(c)$.

1. If `ceval(t, e)` returns $v$, then $[\![t]\!]\sigma = v$.
2. Under A2, the list `_values(ē, e)` (lines 488–504) contains $[\![\bar e]\!]\sigma$ whenever it is not `None`.
3. `_qubits(r̄, e)` (lines 506–514) contains $[\![\bar r]\!]\sigma$ whenever these are qubits of the program.
4. `_split(b, st)` (lines 461–469) gives $e$ to the part of the branch that $c$ takes.

Proof. (1) `ceval` reads only the variables of $t$ and raises `KeyError` for one that is missing. The variables it reads are in $W$, where $\sigma$ agrees with $e$. (2) The variables outside $e$ range over `ctx.values`: $\{0, 1\}$ for a bit and $lo..hi$ for a range. Any other variable gives `None`. Under A2, $\sigma$ takes one of these values, and (1) applies to the extended map. (3) A subscript that `ceval` evaluates gives `ref_name`. Any other subscript gives every element of the array. (4) A `KeyError` puts $e$ in both parts. Otherwise (1) applies.

Lemma 4 (keys). Let $c'$ be a successor of $c$ and $e = \mathrm{key}(c)$.

1. For $x := t$: if $x \notin B$, then $\mathrm{key}(c') = e$, the key `run` keeps (line 788, $x \notin \mathrm{dom}\, e$). If $x \in B$, then $\mathrm{key}(c') = e[x \mapsto [\![t]\!]\sigma]$. This key is among those of line 786. If `ceval` succeeds, its value is $[\![t]\!]\sigma$ by Lemma 3.1, which lies in $lo..hi$ by A2, so line 783 keeps it. Otherwise the line enumerates $lo..hi$, which contains the value by A2.
2. For $x := M[\bar r]$ with outcome $i$: the key is $e[x \mapsto i]$ if $x \in B$ (line 805) and $e$ otherwise.
3. Gates and resets keep the key.

## 4. Gate rules

Fix $\psi \models \Gamma$ and assume A1. Write $\mathrm{Bl}_i^v(V)$ for `block(V, i, v)` (line 161), the block of $V$ with position $i$ fixed to $v$.

Lemma 5 (G-Ctrl). Consider the loop of `_gate` at lines 624–645. Let $R$ be the qubits at the positions `pos`, and let `branches` be pairs $(c_k, V_k)$. Before and after each pass the following holds. Every qubit of $\bar q$ outside $R$ is a single-qubit Nor locus of $\Gamma$. Each $V_k$ is unitary. There is a $k^*$ with $U_{\bar q}\psi = (V_{k^*})_R\psi$. Either every $c_k$ is `None`, or $c_{k^*}(\beta) = 1$ and $c_k(\beta) = 0$ for every $k \ne k^*$.

Proof. At the start there is one pair $(1, U)$ and $R = \bar q$. In the exact case the condition is 1; in the numeric case it is `None` (line 622). A pass drops the qubit $p$ at position $i$ of $R$. Its type is $\mathrm{Nor}(b)$ or $\mathrm{Nor}$, so $p$ is a single-qubit locus (`type_of`, line 373, gives EN for a qubit inside a larger locus). Every $V_k$ is block-diagonal at $i$ (`is_control`, line 155): $V_k = |0\rangle\langle 0|_p \otimes \mathrm{Bl}_i^0 + |1\rangle\langle 1|_p \otimes \mathrm{Bl}_i^1$. A block of a block-diagonal unitary is unitary. Since $\psi \models \Gamma$, $\psi = \lambda|v_0\rangle_p \otimes \chi$ with $v_0 = b(\beta)$, or with some $v_0$ if there is no index. Then
$$(V_{k^*})_R\,\psi = \lambda|v_0\rangle_p \otimes (\mathrm{Bl}_i^{v_0}(V_{k^*}))_{R \setminus p}\,\chi = (\mathrm{Bl}_i^{v_0}(V_{k^*}))_{R \setminus p}\,\psi .$$
The new pairs are $(c_k \cdot (1 - b), \mathrm{Bl}_i^0)$ and $(c_k \cdot b, \mathrm{Bl}_i^1)$. The products are taken by `Ix.bit`, which is exact on $\{0,1\}$ because $x^2 = x$ there. At $\beta$ the pair from $k^*$ and $v_0$ has the value 1 and every other pair has 0. A pair whose condition is the zero polynomial is dropped (line 637). It has the value 0, so it is never the pair from $k^*$. With $b$ unknown the conditions become `None`. In the numeric case the pairs hold blocks of the three samples. There $V_{k^*}$ stands for the block of the actual matrix that the same control values select. By A4 it has every property that all sample blocks have.

The loop stops when one qubit is left or no qubit is a control, so $R$ is never empty (line 647 is not reached). The rules below change only loci that meet $R$. Each dropped control keeps its locus and its factor $\lambda|v_0\rangle$. The control's type, $\mathrm{Nor}(b)$, is therefore still right.

Lemma 6 (one qubit, `_one`, lines 534–566). Let $V$ be a $2 \times 2$ unitary and $\varphi \in [\![t]\!]$. Then $V\varphi$ lies in the denotation of the type `_one(V, t)`.

Proof. In the numeric case `known` is false and no index is produced. The argument is the same without indices.

1. Assume `basis_map(V)` (line 167). Every column has exactly one entry not proved zero. If $V_{10}$ is proved zero, column 0 is $(u_0, 0)$, and the columns are orthonormal, so $V = \mathrm{diag}(u_0, u_1)$. Otherwise $V_{00}$ is proved zero, so column 0 is $(0, v_{10})$ and $V$ is anti-diagonal. The nonzero entries have modulus 1.
   - A diagonal $V$ maps $|b\rangle$ to $u_b|b\rangle$. It maps $|0\rangle + w|1\rangle$ to $u_0(|0\rangle + (u_1/u_0)w|1\rangle)$, which is $\mathrm{Had}(r + d)$ with $d = \arg(u_1/u_0)/2\pi$.
   - An anti-diagonal $V$ maps $|b\rangle$ to $v|1 - b\rangle$. It maps $|0\rangle + w|1\rangle$ with $|w| = 1$ to $v_{01}w(|0\rangle + (v_{10}/v_{01})\bar w|1\rangle)$, which is $\mathrm{Had}(d - r)$ with $d = \arg(v_{10}/v_{01})/2\pi$.
   - `_turns` (line 206) returns $d$ only for an exact number. Otherwise the result is Had without index. EN stays EN (line 552).
2. Assume `hadamard_like(V)` (line 173): $|V_{jk}|^2 = 1/2$ is proved for all entries.
   - $V|b\rangle = V_{0b}(|0\rangle + (V_{1b}/V_{0b})|1\rangle)$, which is Had with phase $f_b = \arg(V_{1b}/V_{0b})/2\pi$. The code's $(1 - b)f_0 + b f_1$ equals $f_{b(\beta)}$ at $\beta$ (line 558). Unitarity is not needed here.
   - For $\mathrm{Had}(r)$, let $w = V_{01}/V_{00}$, so $|w| = 1$. Orthogonality of the columns gives $V_{00}\bar V_{01} + V_{10}\bar V_{11} = 0$. Hence $V_{11} = -wV_{10}$ and $V = D\,K\,\mathrm{diag}(1, w)$ with $D = \mathrm{diag}(V_{00}, V_{10})$ and $K = \begin{pmatrix}1 & 1\\ 1 & -1\end{pmatrix}$.
   - Then $V(|0\rangle + e^{2\pi i r}|1\rangle) = D K (|0\rangle + e^{2\pi i s}|1\rangle)$ with $s = r + d$ and $d = \arg w/2\pi$. Also $K(|0\rangle + e^{2\pi i s}|1\rangle) = (1 + e^{2\pi i s})|0\rangle + (1 - e^{2\pi i s})|1\rangle$. This is $2|0\rangle$ for $s \equiv 0$ and $2|1\rangle$ for $s \equiv \frac12 \pmod 1$.
   - `half_bit(s)` (line 278) returns $b'$ only if $2s$ has integer coefficients. Then $2s(\beta)$ is an integer, and $b'(\beta) = 2s(\beta) \bmod 2$, because `from_table` interpolates exactly on $\{0,1\}$. So $s(\beta) \equiv b'(\beta)/2$, and $V\varphi = 2\lambda D|b'(\beta)\rangle$, which is $\mathrm{Nor}(b')$. In every other case the result is EN.
3. Any other gate gives EN.

`Ix.phase` (line 258) changes rational coefficients by integers. The monomials are 0 or 1 at $\beta$, so the value changes by an integer, which is invisible mod 1.

Lemma 7 (`_combine`, lines 568–582). Let $\varphi \in [\![t]\!]$, let $t_k$ be the type `_one(V_k, t)` for each branch, and let $k^*$ be as in Lemma 5. Then $V_{k^*}\varphi$ lies in the type that `_combine` returns for the pairs $(c_k, t_k)$.

Proof. Assume the names differ or one is EN. The fold of `tjoin` is at least every $t_k$ (Lemma 2). Assume all names are equal and all conditions and indices are known. Then $\sum_k c_k i_k$ evaluates to $i_{k^*}(\beta)$ by Lemma 5, and `bit` and `phase` keep the value (mod 1 for a phase). Otherwise the index is kept only when all indices are equal, so it is $i_{k^*}$.

Lemma 8 (the rules after G-Ctrl). Let $\Gamma'$ be the result of `_gate` (lines 646–686). Then $U_{\bar q}\psi \models \Gamma'$.

Proof. By Lemma 5, $U_{\bar q}\psi = (V_{k^*})_R\psi$. The rules are tried in this order.

- G-One (lines 649–658), $R = \{q\}$. If $q$ lies in a locus $\kappa$ of two or more qubits, then $\psi = \varphi_\kappa \otimes \chi$ and the result is $(V_{k^*}\varphi_\kappa) \otimes \chi$, which is nonzero. $\Gamma$ is unchanged. Otherwise $\psi = \varphi_q \otimes \chi$, and Lemmas 6 and 7 give the type of $V_{k^*}\varphi_q$.
- G-Perm (lines 659–666). Every $V_k$ is a permutation matrix with entries proved 0 or 1, induced by a permutation $\pi_k$ of positions (`qubit_permutation`, line 177). Output position $j$ holds input position $\pi_k(j)$. In $(V_{k^*})_R\psi$ qubit $R_j$ holds the state that $R_{\pi_{k^*}(j)}$ held, for every $j$. So it satisfies $\Gamma$ relabelled by $R_{\pi_{k^*}(j)} \mapsto R_j$ (`relabel`, line 416). The result joins the relabelled environments of all branches, which is at least that one by Lemma 2. Indices that differ between branches are dropped here and are not combined by $(1-b)i_0 + b\,i_1$.
- G-Basis (lines 667–680). Every qubit of $R$ is a single-qubit Nor locus, and every $V_k$ has one entry per column not proved zero. By unitarity that entry is nonzero, so $V_k|x\rangle = \mu_x|\pi_k(x)\rangle$ for a permutation $\pi_k$ of basis states. Each qubit of $R$ is again a basis state, and the product with the rest is kept. `_basis_outputs` (line 596) builds $o_j = \sum_a \pi_k(a)_j \prod_i (\mathrm{in}_i \text{ if } a_i = 1 \text{ else } 1 - \mathrm{in}_i)$. At $\beta$ exactly one product is 1, the one for $a = (\mathrm{in}_i(\beta))_i$, so $o_j(\beta)$ is the right bit. Lemma 7 combines the branches qubit by qubit.
- G-Merge (lines 681–686). Let $K$ be the union of the loci that meet $R$. Then $\psi = \varphi_K \otimes \chi$, and $(V_{k^*})_R$ acts inside $K$. The result is $(V_{k^*}\varphi_K) \otimes \chi \ne 0$, and `merge` makes $K$ one EN locus.

Lemma 9 (gate statement, lines 707–723 and 747–755). If the table covers $c$ and $c'$ is the successor of a gate statement, then $c'$ is covered by the result of `run`.

Proof. By Lemma 3, the true qubits and parameter values are among those enumerated. A tuple that fails Dist (line 709) has no successor. If `_values` gives `None`, the loci of all of $\bar q$ merge (lines 713–717), and the G-Merge argument applies with any invertible matrix. The cache `_gates` returns the result of `_gate` for the same arguments. The final environment joins all cases (Lemma 2), and the key is unchanged (Lemma 4).

## 5. Measurement and reset

Lemma 10 (T-Meas, lines 724–746). Let $c$ be covered by $(e, \Gamma)$ and let $c'$ be the outcome-$i$ successor. Then $c'$ is covered by the result of `run`.

Proof. The key is right by Lemma 4. Let $\bar q$ be the measured qubits, $H$ the loci of $\Gamma$ that meet $\bar q$, $K = \bigcup H$ and $L = K \setminus \bar q$. Then $\psi = \varphi_K \otimes \chi$ with $\varphi_K = \bigotimes_{\kappa \in H}\varphi_\kappa$.

First assume every operator passes `rank1_basis` (line 200): at most one row has an entry not proved zero. Then $M_i = |b_i\rangle\langle v_i|$ for a basis state $|b_i\rangle$ (or $M_i = 0$, which has no successor). So
$$(M_i)_{\bar q}\psi = |b_i\rangle_{\bar q} \otimes \eta \otimes \chi, \qquad \eta = (\langle v_i|_{\bar q} \otimes I_L)\,\varphi_K .$$
The vector is nonzero, so $\eta \neq 0$; for $L = \emptyset$, $\eta$ is a scalar. Each measured qubit is a basis state, which is Nor without index. $\eta$ is a state of $L$. It can be entangled across the parts of $L$ that came from different loci, because $v_i$ can be entangled.

The code isolates each measured qubit as Nor; what is left of its locus becomes EN (`isolate`, line 406). If $L$ then meets two or more loci, they merge into one EN locus (lines 736–741). In both cases $L$ is one EN locus or empty, the measured qubits are Nor, and the loci outside $H$ are unchanged. So $(M_i)_{\bar q}\psi$ satisfies the result.

Any other measurement merges the loci of $\bar q$ (line 744). Then $(M_i)_{\bar q}$ acts inside $K$, and $(M_i\varphi_K) \otimes \chi \ne 0$ satisfies the merged environment.

Several possible tuples $\bar q$ (a subscript that the key does not fix) are joined (lines 747–755). The true tuple is among them by Lemma 3.

Lemma 11 (T-Init, lines 692–706). The successors of $r := |0\rangle$ are covered.

Proof. Let $q = [\![r]\!]\sigma$, which is among the enumerated qubits, and let $\kappa \ni q$ be its locus. Then
$$(|0\rangle\langle n|)_q(\varphi_\kappa \otimes \chi) = |0\rangle_q \otimes \eta \otimes \chi, \qquad \eta = (\langle n|_q \otimes I)\varphi_\kappa \ne 0 .$$
`isolate` gives $q$ the type $\mathrm{Nor}(0)$ ($\mathrm{Nor}$ in a numeric context) and makes $\kappa \setminus \{q\}$ one EN locus. Several possible qubits are joined.

## 6. Induction over the program

Lemma 12. Let `run(S, st)` be a call made by the analysis. If $st$ covers $c$ and $\langle S, c\rangle \Downarrow c'$, then `run(S, st)` covers $c'$.

Proof. By induction on the derivation of $\Downarrow$.

- `skip`, `assert` and assignment (T-Skip, T-Assign): $\psi$ is unchanged, and Lemma 4 gives the key. The result joins into that key (line 791), and Lemma 2 applies.
- Gates, measurements and resets: Lemmas 9–11. The results join into the key (line 807).
- Sequence (T-Seq, lines 767–770): apply the induction hypothesis to each item in turn.
- `if` (T-If, lines 812–820): by Lemma 3.4, the branch that $c$ takes receives the key with the same environment. By induction its result covers $c'$, and `_join_st` joins per key (Lemma 2).
- `while` (T-While, lines 821–842). Let $H$ be the final `head`. `head[e]` only grows, by `join`.
  - Claim (a): for every key $e$ of $H$ whose guard is not false, some round ran the body on a table $t$ with $t[e] = H[e]$. Take the last round in which `head[e]` changed. Then $e$ was in `grown` with the value $H[e]$, and `_split` put it into $t$.
  - Claim (b): every configuration at the head during this execution is covered by $H$. The input is covered, since round 0 sets `head` to $st$ on its keys. Let $d$ be at the head with key $e$, covered by $H[e]$, with a true guard. By Lemma 3.4 and Claim (a), the body was run on a table that covers $d$. By induction, its result `todo` covers the configuration $d'$ after the body, under some key $e'$. The next round sets `head[e']` to `join(head[e'], todo[e'])`, whether or not this grows (line 827), so $H$ covers $d'$ by Lemma 2.
  - When the guard is false in $\sigma$, $e$ lies in the false part of $H$, which is the result (line 839).

The derivation of $\Downarrow$ for a loop is finite, so the induction is well founded. A loop typed pass by pass and a loop typed by a fixpoint are the same code. They differ only in whether the keys change from pass to pass.

Lemma 13. Every configuration reached before a sub-statement $S'$ is covered by the input table of some call `run(S', ·)`. Every configuration reached at a row $\ell$ is covered by $A[\ell]$.

Proof. The first part is by induction on the rules of reachability. The input has $W = \emptyset$, so its key is $()$, and the top call is `run(P, {(): Γ_in})`. A sequence passes the result of `run(S_1, ·)` to `run(S_2, ·)`, which covers the configurations after $S_1$ by Lemma 12. An `if` passes the two parts of `_split`. For a loop, Claims (a) and (b) of Lemma 12 give a body call that covers each head configuration with a true guard.

For the second part, simple statements record their result (lines 774, 793, 810). An `if` records its input and its result (lines 815, 819). A loop records each round's $t$ (line 835), so $A[\ell][e]$ includes $H[e]$, and records its exit table (line 841). Lemma 12 and Lemma 2 then give the claim. Later records only join into $A[\ell]$, and Lemma 2 keeps coverage.

The theorem is Lemma 13 for the rows, with rows `pre` and `post` from lines 1063 and 1065.

The rules map to the lemmas as follows:

- G-Ctrl: Lemma 5.
- G-One, G-Perm, G-Basis and G-Merge: Lemmas 6–9.
- T-Meas: Lemma 10.
- T-Init: Lemma 11.
- T-Assign, T-Skip, T-If and T-While: Lemma 12.
- Join: Lemma 2.
- Subtyping: Lemma 1.
- T-Seq: the sequence case of Lemma 12. `RULES` lists these thirteen rules.

## 7. Assumptions

A1. Every gate matrix is unitary at $\vartheta$ and at the parameter values that occur. The generator checks this with `classify_gate`. It stops on a gate that it refutes and reports one that it can neither prove nor refute. Measurement operators need no property.

A2. Every variable declared `bit` or with a range $lo..hi$ holds a value in its domain. `Generator.generate` stops when `check_domains` finds a value outside. The analysis itself enumerates domains when it cannot evaluate an expression (lines 784–785 and 498–504), and it does not follow an assigned value outside the range of its variable (line 783).

A3. In an exact context, `_is0` (line 124) returns true only for the literal 0, or when `sp.simplify` returns 0, after a 30-digit numeric filter when there are no symbols. Every property the rules use requires entries proved zero, proved equal to 1 (`qubit_permutation`), or with $|x|^2 - \frac12$ proved zero (`_abs2_is_half`). An entry that SymPy cannot prove zero counts as nonzero. Then the property is not claimed, and a later case applies, ending in G-Merge or EN. So an undecided case errs towards coarser loci. The proof assumes that SymPy is right when it simplifies to 0 and that `sp.arg` returns an argument of its input (`_turns`). A simplification such as $\tan\theta\cos\theta - \sin\theta = 0$ holds only where the expression is defined, hence the restriction on $\vartheta$ in Section 1.

A4. In a numeric context (`ctx.sampler` set: `examples/trotter.py`, `hubbardlcu.py`, `hubbardqsp.py`), the types carry no index (`_canon_type`, line 449). Each gate and measurement is evaluated at three samples (`_matrices` and `_matrices_op`, seed 5), and `_is0` is $|x| < 10^{-9}$. A property is used only when it holds for every sample. The theorem holds there under this assumption: for each sampled matrix, an entry that is below $10^{-9}$, within $10^{-9}$ of 1, or of squared modulus within $10^{-9}$ of $\frac12$ on the samples is exactly so at the actual parameter values. Then each sample block has exactly the properties of the block of the actual matrix that the same control values select. Without indices, `_one`, `qubit_permutation`, `basis_map` and `rank1_basis` give the same results for both. So Lemmas 5–11 hold with the actual block in place of $V_{k^*}$.

## 8. Termination

The analysis returns. A key maps variables of $B$ to integers. An assignment stores a value of the variable's range (lines 781–785), and a measurement stores one of its finitely many outcomes (line 805), so there are finitely many keys. In a loop, `head[e]` changes only to a strictly larger environment in the order $\sqsubseteq$ (Lemma 2). That order has finite height: a partition can be merged at most $n - 1$ times, and a type can grow at most twice. So every worklist of lines 821–842 ends after finitely many rounds.
