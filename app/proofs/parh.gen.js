(window.QHL_EXAMPLES = window.QHL_EXAMPLES || {})["parh"] = {
 "title": "Parallel Hadamard (QEDIA, n = 3)",
 "source": [
  "i := 0;",
  "while i < 3 do",
  "  H[x[i]];",
  "  i := i + 1",
  "od"
 ],
 "qubits": [
  "x[0]",
  "x[1]",
  "x[2]"
 ],
 "cvars": {
  "i": [
   0,
   3
  ]
 },
 "outcomes": {},
 "defs": {
  "J": "J(i) = |φ<sub>i</sub>⟩⟨φ<sub>i</sub>| with |φ<sub>i</sub>⟩ = |+⟩<sup>⊗i</sup> ⊗ |0⟩<sup>⊗(3−i)</sup>: the first i qubits are already |+⟩. The loop invariant, from QEDIA (plusAt, J; ParallelHadamardTriple.lean:103, 156)"
 },
 "program": {
  "sid": "s1",
  "line": 1,
  "node": "n18_seqconseq",
  "text": "i := 0; <b>while</b> i &lt; 3 <b>do</b> <span class=\"sub\">H[x[i]]; i := i + 1</span> <b>od</b>",
  "kind": "seq",
  "items": [
   {
    "sid": "s2",
    "line": 1,
    "node": "n15_ass",
    "text": "i := 0",
    "kind": "assign",
    "x": "i",
    "e": {
     "t": "num",
     "v": 0
    }
   },
   {
    "sid": "s3",
    "line": 2,
    "node": "n12_looptot",
    "text": "<b>while</b> i &lt; 3 <b>do</b> <span class=\"sub\">H[x[i]]; i := i + 1</span> <b>od</b>",
    "kind": "while",
    "cond": {
     "t": "bin",
     "op": "<",
     "l": {
      "t": "var",
      "n": "i"
     },
     "r": {
      "t": "num",
      "v": 3
     }
    },
    "condText": "i &lt; 3",
    "end": 5,
    "body": {
     "sid": "s4",
     "line": 3,
     "node": "n5_seqconseq",
     "text": "H[x[i]]; i := i + 1",
     "kind": "seq",
     "items": [
      {
       "sid": "s5",
       "line": 3,
       "node": "n2_uni",
       "text": "H[x[i]]",
       "kind": "unitary",
       "gate": "H",
       "qs": [
        "x[i]"
       ],
       "dyn": true,
       "may": [
        "x[0]",
        "x[1]",
        "x[2]"
       ],
       "refs": [
        {
         "arr": "x",
         "idx": {
          "t": "var",
          "n": "i"
         }
        }
       ]
      },
      {
       "sid": "s6",
       "line": 4,
       "node": "n1_ass",
       "text": "i := i + 1",
       "kind": "assign",
       "x": "i",
       "e": {
        "t": "bin",
        "op": "+",
        "l": {
         "t": "var",
         "n": "i"
        },
        "r": {
         "t": "num",
         "v": 1
        }
       }
      }
     ]
    }
   }
  ]
 },
 "tree": {
  "id": "n18_seqconseq",
  "rule": "Seq + Conseq",
  "status": "rule",
  "note": "",
  "pre": [
   "true",
   "|000⟩⟨000|"
  ],
  "post": [
   "true",
   "|+++⟩⟨+++|"
  ],
  "prog": "i := 0; <b>while</b> i &lt; 3 <b>do</b> <span class=\"sub\">H[x[i]]; i := i + 1</span> <b>od</b>",
  "lines": [
   1,
   2,
   3,
   4,
   5
  ],
  "kids": [
   {
    "id": "n17_ent",
    "rule": "Conseq",
    "status": "checked",
    "note": "classical: Z3; quantum: equal (SymPy)",
    "entail": true,
    "lhs": [
     "true",
     "|000⟩⟨000|"
    ],
    "rhs": [
     "true",
     "<span class=\"nm\" data-def=\"J\">J</span>(0)"
    ],
    "lines": [],
    "kids": []
   },
   {
    "id": "n15_ass",
    "rule": "Ass",
    "status": "rule",
    "note": "",
    "pre": [
     "true",
     "<span class=\"nm\" data-def=\"J\">J</span>(0)"
    ],
    "post": [
     "true",
     "<span class=\"nm\" data-def=\"J\">J</span>(i)"
    ],
    "prog": "i := 0",
    "lines": [
     1
    ],
    "marks": {
     "pre": [
      "true",
      "<span class=\"nm\" data-def=\"J\">J</span>(<span class=\"sb\">0</span>)"
     ],
     "post": [
      "true",
      "<span class=\"nm\" data-def=\"J\">J</span>(<span class=\"sbx\">i</span>)"
     ],
     "subst": "[<span class=\"sb\">0</span>/<span class=\"sbx\">i</span>]"
    },
    "kids": []
   },
   {
    "id": "n14_conseq",
    "rule": "Conseq",
    "status": "rule",
    "note": "",
    "pre": [
     "true",
     "<span class=\"nm\" data-def=\"J\">J</span>(i)"
    ],
    "post": [
     "true",
     "|+++⟩⟨+++|"
    ],
    "prog": "<b>while</b> i &lt; 3 <b>do</b> <span class=\"sub\">H[x[i]]; i := i + 1</span> <b>od</b>",
    "lines": [
     2,
     3,
     4,
     5
    ],
    "kids": [
     {
      "id": "n12_looptot",
      "rule": "Loop-tot",
      "status": "rule",
      "note": "",
      "pre": [
       "true",
       "<span class=\"nm\" data-def=\"J\">J</span>(i)"
      ],
      "post": [
       "¬(i &lt; 3)",
       "<span class=\"nm\" data-def=\"J\">J</span>(i)"
      ],
      "prog": "<b>while</b> i &lt; 3 <b>do</b> <span class=\"sub\">H[x[i]]; i := i + 1</span> <b>od</b>",
      "lines": [
       2,
       3,
       4,
       5
      ],
      "kids": [
       {
        "id": "n5_seqconseq",
        "rule": "Seq + Conseq",
        "status": "rule",
        "note": "",
        "pre": [
         "i &lt; 3",
         "<span class=\"nm\" data-def=\"J\">J</span>(i)"
        ],
        "post": [
         "true",
         "<span class=\"nm\" data-def=\"J\">J</span>(i)"
        ],
        "prog": "H[x[i]]; i := i + 1",
        "lines": [
         3,
         4
        ],
        "kids": [
         {
          "id": "n4_ent",
          "rule": "Conseq",
          "status": "checked",
          "note": "classical: Z3; quantum: equal for i=0 (SymPy); equal for i=1 (SymPy); equal for i=2 (SymPy)",
          "entail": true,
          "lhs": [
           "i &lt; 3",
           "<span class=\"nm\" data-def=\"J\">J</span>(i)"
          ],
          "rhs": [
           "i + 1 ≤ 3",
           "H[x[i]]<sup>†</sup>(<span class=\"sub\"><span class=\"nm\" data-def=\"J\">J</span>(i + 1)</span>)H[x[i]]"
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
           "i + 1 ≤ 3",
           "H[x[i]]<sup>†</sup>(<span class=\"sub\"><span class=\"nm\" data-def=\"J\">J</span>(i + 1)</span>)H[x[i]]"
          ],
          "post": [
           "i + 1 ≤ 3",
           "<span class=\"nm\" data-def=\"J\">J</span>(i + 1)"
          ],
          "prog": "H[x[i]]",
          "lines": [
           3
          ],
          "kids": []
         },
         {
          "id": "n1_ass",
          "rule": "Ass",
          "status": "rule",
          "note": "",
          "pre": [
           "i + 1 ≤ 3",
           "<span class=\"nm\" data-def=\"J\">J</span>(i + 1)"
          ],
          "post": [
           "true",
           "<span class=\"nm\" data-def=\"J\">J</span>(i)"
          ],
          "prog": "i := i + 1",
          "lines": [
           4
          ],
          "marks": {
           "pre": [
            "<span class=\"sb\">i + 1</span> ≤ 3",
            "<span class=\"nm\" data-def=\"J\">J</span>(<span class=\"sb\">i + 1</span>)"
           ],
           "post": [
            "true",
            "<span class=\"nm\" data-def=\"J\">J</span>(<span class=\"sbx\">i</span>)"
           ],
           "subst": "[<span class=\"sb\">i + 1</span>/<span class=\"sbx\">i</span>]"
          },
          "kids": []
         }
        ]
       },
       {
        "id": "n10_seqconseq",
        "rule": "Seq + Conseq",
        "status": "rule",
        "note": "",
        "pre": [
         "i &lt; 3 ∧ 3 ∸ i = z1",
         "I"
        ],
        "post": [
         "3 ∸ i &lt; z1",
         "I"
        ],
        "prog": "H[x[i]]; i := i + 1",
        "lines": [
         3,
         4
        ],
        "kids": [
         {
          "id": "n9_ent",
          "rule": "Conseq",
          "status": "checked",
          "note": "classical: Z3; quantum: equal for i=0 (SymPy); equal for i=1 (SymPy); equal for i=2 (SymPy)",
          "entail": true,
          "lhs": [
           "i &lt; 3 ∧ 3 ∸ i = z1",
           "I"
          ],
          "rhs": [
           "3 ∸ (i + 1) &lt; z1 ∧ i + 1 ≤ 3",
           "H[x[i]]<sup>†</sup>IH[x[i]]"
          ],
          "lines": [],
          "kids": []
         },
         {
          "id": "n7_uni",
          "rule": "Uni",
          "status": "rule",
          "note": "",
          "pre": [
           "3 ∸ (i + 1) &lt; z1 ∧ i + 1 ≤ 3",
           "H[x[i]]<sup>†</sup>IH[x[i]]"
          ],
          "post": [
           "3 ∸ (i + 1) &lt; z1 ∧ i + 1 ≤ 3",
           "I"
          ],
          "prog": "H[x[i]]",
          "lines": [
           3
          ],
          "kids": []
         },
         {
          "id": "n6_ass",
          "rule": "Ass",
          "status": "rule",
          "note": "",
          "pre": [
           "3 ∸ (i + 1) &lt; z1 ∧ i + 1 ≤ 3",
           "I"
          ],
          "post": [
           "3 ∸ i &lt; z1",
           "I"
          ],
          "prog": "i := i + 1",
          "lines": [
           4
          ],
          "marks": {
           "pre": [
            "3 ∸ <span class=\"sb\">(i + 1)</span> &lt; z1 ∧ <span class=\"sb\">i + 1</span> ≤ 3",
            "I"
           ],
           "post": [
            "3 ∸ <span class=\"sbx\">i</span> &lt; z1",
            "I"
           ],
           "subst": "[<span class=\"sb\">i + 1</span>/<span class=\"sbx\">i</span>]"
          },
          "kids": []
         }
        ]
       },
       {
        "id": "n11_ent",
        "rule": "arith",
        "status": "checked",
        "note": "classical: Z3; quantum: same predicate",
        "entail": true,
        "lhs": [
         "true",
         "I"
        ],
        "rhs": [
         "3 ∸ i ≥ 0",
         "I"
        ],
        "lines": [],
        "kids": []
       }
      ]
     },
     {
      "id": "n13_ent",
      "rule": "Conseq",
      "status": "checked",
      "note": "classical: Z3; quantum: equal for i=3 (SymPy)",
      "entail": true,
      "lhs": [
       "¬(i &lt; 3)",
       "<span class=\"nm\" data-def=\"J\">J</span>(i)"
      ],
      "rhs": [
       "true",
       "|+++⟩⟨+++|"
      ],
      "lines": [],
      "kids": []
     }
    ]
   }
  ]
 },
 "counts": {
  "rule": 10,
  "checked": 5
 },
 "matrixNotes": [],
 "states": {
  "pre": {
   "x[0]": "|0⟩",
   "x[1]": "|0⟩",
   "x[2]": "|0⟩"
  },
  "1": {
   "x[0]": "|0⟩",
   "x[1]": "|0⟩",
   "x[2]": "|0⟩"
  },
  "2": {
   "x[0]": "|0⟩",
   "x[1]": "|0⟩",
   "x[2]": "|0⟩"
  },
  "3": {
   "x[0]": "|+⟩",
   "x[1]": "|0⟩",
   "x[2]": "|0⟩"
  },
  "4": {
   "x[0]": "|+⟩",
   "x[1]": "|0⟩",
   "x[2]": "|0⟩"
  },
  "5": {
   "x[0]": "|+⟩",
   "x[1]": "|+⟩",
   "x[2]": "|+⟩"
  },
  "post": {
   "x[0]": "|+⟩",
   "x[1]": "|+⟩",
   "x[2]": "|+⟩"
  },
  "byEnv": {
   "3": [
    {
     "env": {
      "i": 0
     },
     "x[0]": "|+⟩",
     "x[1]": "|0⟩",
     "x[2]": "|0⟩"
    },
    {
     "env": {
      "i": 1
     },
     "x[0]": "|+⟩",
     "x[1]": "|+⟩",
     "x[2]": "|0⟩"
    },
    {
     "env": {
      "i": 2
     },
     "x[0]": "|+⟩",
     "x[1]": "|+⟩",
     "x[2]": "|+⟩"
    }
   ]
  }
 },
 "types": {
  "rows": {
   "pre": {
    "gamma": [
     [
      [
       "x[0]"
      ],
      "Nor",
      "0"
     ],
     [
      [
       "x[1]"
      ],
      "Nor",
      "0"
     ],
     [
      [
       "x[2]"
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
       "x[0]"
      ],
      "Nor",
      "0"
     ],
     [
      [
       "x[1]"
      ],
      "Nor",
      "0"
     ],
     [
      [
       "x[2]"
      ],
      "Nor",
      "0"
     ]
    ],
    "env": {
     "i": 0
    },
    "rule": [
     "T-Assign"
    ],
    "why": []
   },
   "2": {
    "gamma": [
     [
      [
       "x[0]"
      ],
      "Nor",
      "0"
     ],
     [
      [
       "x[1]"
      ],
      "Nor",
      "0"
     ],
     [
      [
       "x[2]"
      ],
      "Nor",
      "0"
     ]
    ],
    "env": {
     "i": 0
    },
    "rule": [
     "T-While"
    ],
    "why": []
   },
   "3": {
    "gamma": [
     [
      [
       "x[0]"
      ],
      "Had",
      "0"
     ],
     [
      [
       "x[1]"
      ],
      "Nor",
      "0"
     ],
     [
      [
       "x[2]"
      ],
      "Nor",
      "0"
     ]
    ],
    "env": {
     "i": 0
    },
    "rule": [
     "G-One"
    ],
    "why": [
     "x[0] goes from Nor(0) to Had(0): a Hadamard-like gate on a basis state"
    ]
   },
   "4": {
    "gamma": [
     [
      [
       "x[0]"
      ],
      "Had",
      "0"
     ],
     [
      [
       "x[1]"
      ],
      "Nor",
      "0"
     ],
     [
      [
       "x[2]"
      ],
      "Nor",
      "0"
     ]
    ],
    "env": {
     "i": 1
    },
    "rule": [
     "T-Assign"
    ],
    "why": []
   },
   "5": {
    "gamma": [
     [
      [
       "x[0]"
      ],
      "Had",
      "0"
     ],
     [
      [
       "x[1]"
      ],
      "Had",
      "0"
     ],
     [
      [
       "x[2]"
      ],
      "Had",
      "0"
     ]
    ],
    "env": {
     "i": 3
    }
   },
   "post": {
    "gamma": [
     [
      [
       "x[0]"
      ],
      "Had",
      "0"
     ],
     [
      [
       "x[1]"
      ],
      "Had",
      "0"
     ],
     [
      [
       "x[2]"
      ],
      "Had",
      "0"
     ]
    ]
   }
  },
  "prev": {
   "1": "pre",
   "2": "1",
   "3": "2",
   "4": "3"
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
  "byEnv": {
   "2": [
    {
     "env": {
      "i": 0
     },
     "gamma": [
      [
       [
        "x[0]"
       ],
       "Nor",
       "0"
      ],
      [
       [
        "x[1]"
       ],
       "Nor",
       "0"
      ],
      [
       [
        "x[2]"
       ],
       "Nor",
       "0"
      ]
     ],
     "rule": [
      "T-While"
     ],
     "why": []
    },
    {
     "env": {
      "i": 1
     },
     "gamma": [
      [
       [
        "x[0]"
       ],
       "Had",
       "0"
      ],
      [
       [
        "x[1]"
       ],
       "Nor",
       "0"
      ],
      [
       [
        "x[2]"
       ],
       "Nor",
       "0"
      ]
     ],
     "rule": [
      "T-While"
     ],
     "why": []
    },
    {
     "env": {
      "i": 2
     },
     "gamma": [
      [
       [
        "x[0]"
       ],
       "Had",
       "0"
      ],
      [
       [
        "x[1]"
       ],
       "Had",
       "0"
      ],
      [
       [
        "x[2]"
       ],
       "Nor",
       "0"
      ]
     ],
     "rule": [
      "T-While"
     ],
     "why": []
    }
   ],
   "3": [
    {
     "env": {
      "i": 0
     },
     "gamma": [
      [
       [
        "x[0]"
       ],
       "Had",
       "0"
      ],
      [
       [
        "x[1]"
       ],
       "Nor",
       "0"
      ],
      [
       [
        "x[2]"
       ],
       "Nor",
       "0"
      ]
     ],
     "rule": [
      "G-One"
     ],
     "why": [
      "x[0] goes from Nor(0) to Had(0): a Hadamard-like gate on a basis state"
     ]
    },
    {
     "env": {
      "i": 1
     },
     "gamma": [
      [
       [
        "x[0]"
       ],
       "Had",
       "0"
      ],
      [
       [
        "x[1]"
       ],
       "Had",
       "0"
      ],
      [
       [
        "x[2]"
       ],
       "Nor",
       "0"
      ]
     ],
     "rule": [
      "G-One"
     ],
     "why": [
      "x[1] goes from Nor(0) to Had(0): a Hadamard-like gate on a basis state"
     ]
    },
    {
     "env": {
      "i": 2
     },
     "gamma": [
      [
       [
        "x[0]"
       ],
       "Had",
       "0"
      ],
      [
       [
        "x[1]"
       ],
       "Had",
       "0"
      ],
      [
       [
        "x[2]"
       ],
       "Had",
       "0"
      ]
     ],
     "rule": [
      "G-One"
     ],
     "why": [
      "x[2] goes from Nor(0) to Had(0): a Hadamard-like gate on a basis state"
     ]
    }
   ],
   "4": [
    {
     "env": {
      "i": 1
     },
     "gamma": [
      [
       [
        "x[0]"
       ],
       "Had",
       "0"
      ],
      [
       [
        "x[1]"
       ],
       "Nor",
       "0"
      ],
      [
       [
        "x[2]"
       ],
       "Nor",
       "0"
      ]
     ],
     "rule": [
      "T-Assign"
     ],
     "why": []
    },
    {
     "env": {
      "i": 2
     },
     "gamma": [
      [
       [
        "x[0]"
       ],
       "Had",
       "0"
      ],
      [
       [
        "x[1]"
       ],
       "Had",
       "0"
      ],
      [
       [
        "x[2]"
       ],
       "Nor",
       "0"
      ]
     ],
     "rule": [
      "T-Assign"
     ],
     "why": []
    },
    {
     "env": {
      "i": 3
     },
     "gamma": [
      [
       [
        "x[0]"
       ],
       "Had",
       "0"
      ],
      [
       [
        "x[1]"
       ],
       "Had",
       "0"
      ],
      [
       [
        "x[2]"
       ],
       "Had",
       "0"
      ]
     ],
     "rule": [
      "T-Assign"
     ],
     "why": []
    }
   ]
  },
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
    "3": {
     "status": "agree",
     "coarse": []
    },
    "4": {
     "status": "agree",
     "coarse": []
    },
    "5": {
     "status": "agree",
     "coarse": []
    },
    "post": {
     "status": "agree",
     "coarse": []
    }
   },
   "agree": 7,
   "conservative": 0
  }
 },
 "evo": {
  "3": "x[0] : |0⟩, x[1] : |0⟩, x[2] : |0⟩ ↦ x[0] : |+⟩, x[1] : |0⟩, x[2] : |0⟩"
 },
 "probs": {},
 "statesNote": "computed by symbolic simulation",
 "group": "QEDIA"
};
