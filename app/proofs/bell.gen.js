(window.QHL_EXAMPLES = window.QHL_EXAMPLES || {})["bell"] = {
 "title": "Bell state (QEDIA)",
 "source": [
  "H[q[0]];",
  "CNOT[q[0], q[1]]"
 ],
 "qubits": [
  "q[0]",
  "q[1]"
 ],
 "cvars": {},
 "outcomes": {},
 "defs": {
  "bell": "|Φ<sup>+</sup>⟩ = (|00⟩ + |11⟩)/√2, the Bell state (QEDIA bellVec, BellStateTriple.lean:94)",
  "CNOT": "CNOT[c, t] flips t when c is 1"
 },
 "program": {
  "sid": "s1",
  "line": 1,
  "node": "n5_seqconseq",
  "text": "H[q[0]]; <span class=\"nm\" data-def=\"CNOT\">CNOT</span>[q[0], q[1]]",
  "kind": "seq",
  "items": [
   {
    "sid": "s2",
    "line": 1,
    "node": "n2_uni",
    "text": "H[q[0]]",
    "kind": "unitary",
    "gate": "H",
    "qs": [
     "q[0]"
    ]
   },
   {
    "sid": "s3",
    "line": 2,
    "node": "n1_uni",
    "text": "<span class=\"nm\" data-def=\"CNOT\">CNOT</span>[q[0], q[1]]",
    "kind": "unitary",
    "gate": "CNOT",
    "qs": [
     "q[0]",
     "q[1]"
    ]
   }
  ]
 },
 "tree": {
  "id": "n5_seqconseq",
  "rule": "Seq + Conseq",
  "status": "rule",
  "note": "",
  "pre": [
   "true",
   "|00⟩⟨00|"
  ],
  "post": [
   "true",
   "|<span class=\"nm\" data-def=\"bell\">Φ<sup>+</sup></span>⟩⟨Φ<sup>+</sup>|"
  ],
  "prog": "H[q[0]]; <span class=\"nm\" data-def=\"CNOT\">CNOT</span>[q[0], q[1]]",
  "lines": [
   1,
   2
  ],
  "kids": [
   {
    "id": "n4_ent",
    "rule": "Conseq",
    "status": "checked",
    "note": "classical: Z3; quantum: equal (SymPy)",
    "entail": true,
    "lhs": [
     "true",
     "|00⟩⟨00|"
    ],
    "rhs": [
     "true",
     "H[q[0]]<sup>†</sup>(<span class=\"sub\"><span class=\"nm\" data-def=\"CNOT\">CNOT</span>[q[0], q[1]]<sup>†</sup>(<span class=\"sub\">|<span class=\"nm\" data-def=\"bell\">Φ<sup>+</sup></span>⟩⟨Φ<sup>+</sup>|</span>)<span class=\"nm\" data-def=\"CNOT\">CNOT</span>[q[0], q[1]]</span>)H[q[0]]"
    ],
    "lines": [],
    "kids": []
   },
   {
    "id": "n2_uni",
    "rule": "Uni",
    "status": "rule",
    "note": "",
    "pre": [
     "true",
     "H[q[0]]<sup>†</sup>(<span class=\"sub\"><span class=\"nm\" data-def=\"CNOT\">CNOT</span>[q[0], q[1]]<sup>†</sup>(<span class=\"sub\">|<span class=\"nm\" data-def=\"bell\">Φ<sup>+</sup></span>⟩⟨Φ<sup>+</sup>|</span>)<span class=\"nm\" data-def=\"CNOT\">CNOT</span>[q[0], q[1]]</span>)H[q[0]]"
    ],
    "post": [
     "true",
     "<span class=\"nm\" data-def=\"CNOT\">CNOT</span>[q[0], q[1]]<sup>†</sup>(<span class=\"sub\">|<span class=\"nm\" data-def=\"bell\">Φ<sup>+</sup></span>⟩⟨Φ<sup>+</sup>|</span>)<span class=\"nm\" data-def=\"CNOT\">CNOT</span>[q[0], q[1]]"
    ],
    "prog": "H[q[0]]",
    "lines": [
     1
    ],
    "kids": []
   },
   {
    "id": "n1_uni",
    "rule": "Uni",
    "status": "rule",
    "note": "",
    "pre": [
     "true",
     "<span class=\"nm\" data-def=\"CNOT\">CNOT</span>[q[0], q[1]]<sup>†</sup>(<span class=\"sub\">|<span class=\"nm\" data-def=\"bell\">Φ<sup>+</sup></span>⟩⟨Φ<sup>+</sup>|</span>)<span class=\"nm\" data-def=\"CNOT\">CNOT</span>[q[0], q[1]]"
    ],
    "post": [
     "true",
     "|<span class=\"nm\" data-def=\"bell\">Φ<sup>+</sup></span>⟩⟨Φ<sup>+</sup>|"
    ],
    "prog": "<span class=\"nm\" data-def=\"CNOT\">CNOT</span>[q[0], q[1]]",
    "lines": [
     2
    ],
    "kids": []
   }
  ]
 },
 "counts": {
  "rule": 3,
  "checked": 1
 },
 "matrixNotes": [],
 "states": {
  "pre": {
   "q[0]": "|0⟩",
   "q[1]": "|0⟩"
  },
  "1": {
   "q[0]": "|+⟩",
   "q[1]": "|0⟩"
  },
  "2": {
   "q[0],q[1]": "|0⟩|0⟩ + |1⟩|1⟩"
  },
  "post": {
   "q[0],q[1]": "|0⟩|0⟩ + |1⟩|1⟩"
  }
 },
 "types": {
  "rows": {
   "pre": {
    "gamma": [
     [
      [
       "q[0]"
      ],
      "Nor",
      "0"
     ],
     [
      [
       "q[1]"
      ],
      "Nor",
      "0"
     ]
    ]
   },
   "1": {
    "gamma": [
     [
      [
       "q[0]"
      ],
      "Had",
      "0"
     ],
     [
      [
       "q[1]"
      ],
      "Nor",
      "0"
     ]
    ],
    "rule": [
     "G-One"
    ],
    "why": [
     "q[0] goes from Nor(0) to Had(0): a Hadamard-like gate on a basis state"
    ]
   },
   "2": {
    "gamma": [
     [
      [
       "q[0]",
       "q[1]"
      ],
      "EN",
      null
     ]
    ],
    "rule": [
     "G-Merge"
    ],
    "why": [
     "no case above applies to q[0], q[1], so their loci merge into one EN locus"
    ],
    "merge": [
     "q[0]",
     "q[1]"
    ]
   },
   "post": {
    "gamma": [
     [
      [
       "q[0]",
       "q[1]"
      ],
      "EN",
      null
     ]
    ]
   }
  },
  "prev": {
   "1": "pre",
   "2": "1"
  },
  "defs": {
   "type-Nor": "Nor(b): the computational basis state |b⟩. The name Nor is Qafny's; the index b is ours, an expression in the input bits, 0 or 1 for every value of them; ⊕ is exclusive or. Nor without an argument: a basis state whose bit is not known.",
   "type-Had": "Had(r): the qubit (|0⟩ + e<sup>2πi·r</sup>|1⟩)/√2. The name Had is Qafny's; the index r is ours (in Qafny the phase belongs to the Had value, not to the type). r is a phase in turns, mod 1, written as a binary fraction 0.x₀x₁… = x₀/2 + x₁/4 + … when it is one. Had without an argument: an equal superposition whose phase is not known.",
   "type-EN": "EN: any state of the qubits of the locus, which may be entangled. The name EN is Qafny's. Nor(b) ⊑ Nor ⊑ EN and Had(r) ⊑ Had ⊑ EN: Nor ⊑ EN and Had ⊑ EN are Qafny's, and the steps Nor(b) ⊑ Nor and Had(r) ⊑ Had are ours.",
   "rule-G-Ctrl": "(G-Ctrl, ours) While the gate acts on two or more qubits: a qubit of type Nor(b) on which it is block-diagonal (a control: the gate is |0⟩⟨0| ⊗ U<sub>0</sub> + |1⟩⟨1| ⊗ U<sub>1</sub> on it) stays Nor(b) and joins no locus. On a basis state the gate only applies U<sub>b</sub> to the other qubits, which are typed next: with U<sub>0</sub> where b = 0 and with U<sub>1</sub> where b = 1. Qafny's T-If, its rule for a quantum conditional, has guard and body in one EN locus here.",
   "rule-G-One": "(G-One, ours; for H on Nor(b), Had(b/2) is the state that Qafny's proof rule for H on a Nor value gives in its technical report) One qubit is left, so no locus changes; its type follows from the gate's entries. A gate with one nonzero entry per column keeps Nor and Had: a diagonal one adds its relative phase to Had(r), an anti-diagonal one flips the bit of Nor(b). A Hadamard-like gate (every entry of modulus 1/√2) turns Nor(b) into Had, and turns Had(r) back into Nor(b′) when the phase r, plus the relative phase of the gate's first row, is 0 or ½ (for H: r ≡ b′/2). Any other gate makes the qubit EN. A qubit inside an EN locus leaves the locus as it is.",
   "rule-G-Perm": "(G-Perm, ours) The gate only permutes qubits (SWAP): loci and types move with the qubits.",
   "rule-G-Basis": "(G-Basis, ours; in Qafny an oracle maps basis-kets to basis-kets, and its T-OP asks for an EN locus) The qubits left are all Nor and the gate maps basis states to basis states (one nonzero entry per column): they stay Nor, with the bits the gate computes.",
   "rule-G-Merge": "(G-Merge, ours; Qafny merges loci with T-Par and the join line of its environment order ⪯) Otherwise the loci of the qubits left merge into one EN locus.",
   "rule-T-Meas": "(T-Meas, adapted from Qafny T-Mea) m := M[q] with every outcome a computational basis state: q leaves its locus and is Nor; the rest of the locus stays EN. When the measured qubits come from several loci, what is left of these loci merges into one EN locus. In Qafny the measured qubits leave the environment; here q stays, in a basis state. Any other measurement merges the loci of the measured qubits.",
   "rule-T-Init": "(T-Init, ours; Qafny's core language has no reset statement) q := |0⟩: q leaves its locus and is Nor(0); the rest of the locus stays EN.",
   "rule-T-Assign": "(T-Assign, ours; Qafny substitutes classical values while type checking (T-ExpC)) x := e changes no locus. A variable with an explicit finite interval is tracked.",
   "rule-T-Skip": "(T-Skip, Qafny's rule for skip; the assert case is ours) skip and assertions change nothing.",
   "rule-T-Seq": "(T-Seq, Qafny T-Seq) S₁; S₂: the loci after S₁ are the loci before S₂.",
   "rule-T-If": "(T-If, ours) Classical if (not Qafny's T-If, which types a quantum conditional): each branch is typed in the classical states that take it, and where both run, the results are joined.",
   "rule-T-While": "(T-While, ours) A loop whose counter is known is typed pass by pass, one pass for each value of the counter (Qafny's T-Loop, for for-loops, also has a premise for each j, over one environment with the loop variable free). Any other loop is typed by the least fixpoint over the lattice (joins).",
   "rule-Join": "(Join, ours) Join of two type environments: equal types stay; Nor(b) and Nor(b′) with b ≠ b′ give Nor, likewise Had; Nor and Had give EN. Two partitions join by merging the loci that overlap.",
   "session": "A locus is a group of qubits that may be entangled; a type environment Γ says that the state is a tensor product across its loci (Qafny's locus, ECOOP 2024). Loci here are derived by the typing rules, not computed from states.",
   "conservative": "The rules keep these qubits in one locus, but on this line the computed state factors between them: the rules over-approximate here. They never split finer than the computed state; generation stops with an error if they do."
  },
  "input": "the input state of the simulation",
  "check": {
   "rows": {
    "pre": {
     "status": "agree",
     "coarse": []
    },
    "1": {
     "status": "agree",
     "coarse": []
    },
    "2": {
     "status": "agree",
     "coarse": []
    },
    "post": {
     "status": "agree",
     "coarse": []
    }
   },
   "agree": 4,
   "conservative": 0
  }
 },
 "evo": {
  "1": "q[0] : |0⟩, q[1] : |0⟩ ↦ q[0] : |+⟩, q[1] : |0⟩",
  "2": "q[0] : |+⟩, q[1] : |0⟩ ↦ (q[0], q[1]) : |0⟩|0⟩ + |1⟩|1⟩"
 },
 "probs": {},
 "statesNote": "computed by symbolic simulation",
 "group": "QEDIA"
};
