(window.QHL_EXAMPLES = window.QHL_EXAMPLES || {})["cluster"] = {
 "title": "Cluster state (QEDIA, n = 3)",
 "source": [
  "c := 0;",
  "while c < 3 do",
  "  H[q[c]];",
  "  c := c + 1",
  "od;",
  "c := 0;",
  "while c < 2 do",
  "  CZ[q[c], q[c + 1]];",
  "  c := c + 1",
  "od"
 ],
 "qubits": [
  "q[0]",
  "q[1]",
  "q[2]"
 ],
 "cvars": {
  "c": [
   0,
   3
  ]
 },
 "outcomes": {},
 "defs": {
  "Cn": "|C<sub>3</sub>⟩ = 2<sup>−3/2</sup> Σ<sub>y</sub> (−1)<sup>y<sub>0</sub>y<sub>1</sub> + y<sub>1</sub>y<sub>2</sub></sup> |y⟩, the 1D cluster state on 3 qubits (QEDIA clusterVec, GraphState.lean:296)",
  "Had": "H<sub>fam</sub>(c): the first c qubits are |+⟩, the rest |0⟩. The invariant of the Hadamard layer (QEDIA hadFam, Qubits.lean:215)",
  "Cl": "C<sub>fam</sub>(c): |+++⟩ after CZ on the first c edges, 2<sup>−3/2</sup> Σ<sub>y</sub> Π<sub>j&lt;c</sub> (−1)<sup>y<sub>j</sub>y<sub>j+1</sub></sup> |y⟩. The invariant of the CZ chain (QEDIA clusterFam, GraphState.lean:205)",
  "CZ": "CZ[a, b]: |11⟩ ↦ −|11⟩, other basis states unchanged"
 },
 "program": {
  "sid": "s1",
  "line": 1,
  "node": "n35_seqconseq",
  "text": "c := 0; <b>while</b> c &lt; 3 <b>do</b> <span class=\"sub\">H[q[c]]; c := c + 1</span> <b>od</b>; c := 0; <b>while</b> c &lt; 2 <b>do</b> <span class=\"sub\"><span class=\"nm\" data-def=\"CZ\">CZ</span>[q[c], q[c + 1]]; c := c + 1</span> <b>od</b>",
  "kind": "seq",
  "items": [
   {
    "sid": "s2",
    "line": 1,
    "node": "n32_ass",
    "text": "c := 0",
    "kind": "assign",
    "x": "c",
    "e": {
     "t": "num",
     "v": 0
    }
   },
   {
    "sid": "s3",
    "line": 2,
    "node": "n29_looptot",
    "text": "<b>while</b> c &lt; 3 <b>do</b> <span class=\"sub\">H[q[c]]; c := c + 1</span> <b>od</b>",
    "kind": "while",
    "cond": {
     "t": "bin",
     "op": "<",
     "l": {
      "t": "var",
      "n": "c"
     },
     "r": {
      "t": "num",
      "v": 3
     }
    },
    "condText": "c &lt; 3",
    "end": 5,
    "body": {
     "sid": "s4",
     "line": 3,
     "node": "n22_seqconseq",
     "text": "H[q[c]]; c := c + 1",
     "kind": "seq",
     "items": [
      {
       "sid": "s5",
       "line": 3,
       "node": "n19_uni",
       "text": "H[q[c]]",
       "kind": "unitary",
       "gate": "H",
       "qs": [
        "q[c]"
       ],
       "dyn": true,
       "may": [
        "q[0]",
        "q[1]",
        "q[2]"
       ],
       "refs": [
        {
         "arr": "q",
         "idx": {
          "t": "var",
          "n": "c"
         }
        }
       ]
      },
      {
       "sid": "s6",
       "line": 4,
       "node": "n18_ass",
       "text": "c := c + 1",
       "kind": "assign",
       "x": "c",
       "e": {
        "t": "bin",
        "op": "+",
        "l": {
         "t": "var",
         "n": "c"
        },
        "r": {
         "t": "num",
         "v": 1
        }
       }
      }
     ]
    }
   },
   {
    "sid": "s7",
    "line": 6,
    "node": "n17_ass",
    "text": "c := 0",
    "kind": "assign",
    "x": "c",
    "e": {
     "t": "num",
     "v": 0
    }
   },
   {
    "sid": "s8",
    "line": 7,
    "node": "n14_looptot",
    "text": "<b>while</b> c &lt; 2 <b>do</b> <span class=\"sub\"><span class=\"nm\" data-def=\"CZ\">CZ</span>[q[c], q[c + 1]]; c := c + 1</span> <b>od</b>",
    "kind": "while",
    "cond": {
     "t": "bin",
     "op": "<",
     "l": {
      "t": "var",
      "n": "c"
     },
     "r": {
      "t": "num",
      "v": 2
     }
    },
    "condText": "c &lt; 2",
    "end": 10,
    "body": {
     "sid": "s9",
     "line": 8,
     "node": "n6_seqconseq",
     "text": "<span class=\"nm\" data-def=\"CZ\">CZ</span>[q[c], q[c + 1]]; c := c + 1",
     "kind": "seq",
     "items": [
      {
       "sid": "s10",
       "line": 8,
       "node": "n2_uni",
       "text": "<span class=\"nm\" data-def=\"CZ\">CZ</span>[q[c], q[c + 1]]",
       "kind": "unitary",
       "gate": "CZ",
       "qs": [
        "q[c]",
        "q[c + 1]"
       ],
       "dyn": true,
       "may": [
        "q[0]",
        "q[1]",
        "q[2]"
       ],
       "refs": [
        {
         "arr": "q",
         "idx": {
          "t": "var",
          "n": "c"
         }
        },
        {
         "arr": "q",
         "idx": {
          "t": "bin",
          "op": "+",
          "l": {
           "t": "var",
           "n": "c"
          },
          "r": {
           "t": "num",
           "v": 1
          }
         }
        }
       ]
      },
      {
       "sid": "s11",
       "line": 9,
       "node": "n1_ass",
       "text": "c := c + 1",
       "kind": "assign",
       "x": "c",
       "e": {
        "t": "bin",
        "op": "+",
        "l": {
         "t": "var",
         "n": "c"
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
  "id": "n35_seqconseq",
  "rule": "Seq + Conseq",
  "status": "rule",
  "note": "",
  "pre": [
   "true",
   "|000⟩⟨000|"
  ],
  "post": [
   "true",
   "|<span class=\"nm\" data-def=\"Cn\">C<sub>3</sub></span>⟩⟨C<sub>3</sub>|"
  ],
  "prog": "c := 0; <b>while</b> c &lt; 3 <b>do</b> <span class=\"sub\">H[q[c]]; c := c + 1</span> <b>od</b>; c := 0; <b>while</b> c &lt; 2 <b>do</b> <span class=\"sub\"><span class=\"nm\" data-def=\"CZ\">CZ</span>[q[c], q[c + 1]]; c := c + 1</span> <b>od</b>",
  "lines": [
   1,
   2,
   3,
   4,
   5,
   6,
   7,
   8,
   9,
   10
  ],
  "kids": [
   {
    "id": "n34_ent",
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
     "<span class=\"nm\" data-def=\"Had\">H</span><sub>fam</sub>(0)"
    ],
    "lines": [],
    "kids": []
   },
   {
    "id": "n32_ass",
    "rule": "Ass",
    "status": "rule",
    "note": "",
    "pre": [
     "true",
     "<span class=\"nm\" data-def=\"Had\">H</span><sub>fam</sub>(0)"
    ],
    "post": [
     "true",
     "<span class=\"nm\" data-def=\"Had\">H</span><sub>fam</sub>(c)"
    ],
    "prog": "c := 0",
    "lines": [
     1
    ],
    "marks": {
     "pre": [
      "true",
      "<span class=\"nm\" data-def=\"Had\">H</span><sub>fam</sub>(<span class=\"sb\">0</span>)"
     ],
     "post": [
      "true",
      "<span class=\"nm\" data-def=\"Had\">H</span><sub>fam</sub>(<span class=\"sbx\">c</span>)"
     ],
     "subst": "[<span class=\"sb\">0</span>/<span class=\"sbx\">c</span>]"
    },
    "kids": []
   },
   {
    "id": "n31_conseq",
    "rule": "Conseq",
    "status": "rule",
    "note": "",
    "pre": [
     "true",
     "<span class=\"nm\" data-def=\"Had\">H</span><sub>fam</sub>(c)"
    ],
    "post": [
     "true",
     "<span class=\"nm\" data-def=\"Cl\">C</span><sub>fam</sub>(0)"
    ],
    "prog": "<b>while</b> c &lt; 3 <b>do</b> <span class=\"sub\">H[q[c]]; c := c + 1</span> <b>od</b>",
    "lines": [
     2,
     3,
     4,
     5
    ],
    "kids": [
     {
      "id": "n29_looptot",
      "rule": "Loop-tot",
      "status": "rule",
      "note": "",
      "pre": [
       "true",
       "<span class=\"nm\" data-def=\"Had\">H</span><sub>fam</sub>(c)"
      ],
      "post": [
       "¬(c &lt; 3)",
       "<span class=\"nm\" data-def=\"Had\">H</span><sub>fam</sub>(c)"
      ],
      "prog": "<b>while</b> c &lt; 3 <b>do</b> <span class=\"sub\">H[q[c]]; c := c + 1</span> <b>od</b>",
      "lines": [
       2,
       3,
       4,
       5
      ],
      "kids": [
       {
        "id": "n22_seqconseq",
        "rule": "Seq + Conseq",
        "status": "rule",
        "note": "",
        "pre": [
         "c &lt; 3",
         "<span class=\"nm\" data-def=\"Had\">H</span><sub>fam</sub>(c)"
        ],
        "post": [
         "true",
         "<span class=\"nm\" data-def=\"Had\">H</span><sub>fam</sub>(c)"
        ],
        "prog": "H[q[c]]; c := c + 1",
        "lines": [
         3,
         4
        ],
        "kids": [
         {
          "id": "n21_ent",
          "rule": "Conseq",
          "status": "checked",
          "note": "classical: Z3; quantum: equal for c=0 (SymPy); equal for c=1 (SymPy); equal for c=2 (SymPy)",
          "entail": true,
          "lhs": [
           "c &lt; 3",
           "<span class=\"nm\" data-def=\"Had\">H</span><sub>fam</sub>(c)"
          ],
          "rhs": [
           "c + 1 ≤ 3",
           "H[q[c]]<sup>†</sup>(<span class=\"sub\"><span class=\"nm\" data-def=\"Had\">H</span><sub>fam</sub>(c + 1)</span>)H[q[c]]"
          ],
          "lines": [],
          "kids": []
         },
         {
          "id": "n19_uni",
          "rule": "Uni",
          "status": "rule",
          "note": "",
          "pre": [
           "c + 1 ≤ 3",
           "H[q[c]]<sup>†</sup>(<span class=\"sub\"><span class=\"nm\" data-def=\"Had\">H</span><sub>fam</sub>(c + 1)</span>)H[q[c]]"
          ],
          "post": [
           "c + 1 ≤ 3",
           "<span class=\"nm\" data-def=\"Had\">H</span><sub>fam</sub>(c + 1)"
          ],
          "prog": "H[q[c]]",
          "lines": [
           3
          ],
          "kids": []
         },
         {
          "id": "n18_ass",
          "rule": "Ass",
          "status": "rule",
          "note": "",
          "pre": [
           "c + 1 ≤ 3",
           "<span class=\"nm\" data-def=\"Had\">H</span><sub>fam</sub>(c + 1)"
          ],
          "post": [
           "true",
           "<span class=\"nm\" data-def=\"Had\">H</span><sub>fam</sub>(c)"
          ],
          "prog": "c := c + 1",
          "lines": [
           4
          ],
          "marks": {
           "pre": [
            "<span class=\"sb\">c + 1</span> ≤ 3",
            "<span class=\"nm\" data-def=\"Had\">H</span><sub>fam</sub>(<span class=\"sb\">c + 1</span>)"
           ],
           "post": [
            "true",
            "<span class=\"nm\" data-def=\"Had\">H</span><sub>fam</sub>(<span class=\"sbx\">c</span>)"
           ],
           "subst": "[<span class=\"sb\">c + 1</span>/<span class=\"sbx\">c</span>]"
          },
          "kids": []
         }
        ]
       },
       {
        "id": "n27_seqconseq",
        "rule": "Seq + Conseq",
        "status": "rule",
        "note": "",
        "pre": [
         "c &lt; 3 ∧ 3 ∸ c = z2",
         "I"
        ],
        "post": [
         "3 ∸ c &lt; z2",
         "I"
        ],
        "prog": "H[q[c]]; c := c + 1",
        "lines": [
         3,
         4
        ],
        "kids": [
         {
          "id": "n26_ent",
          "rule": "Conseq",
          "status": "checked",
          "note": "classical: Z3; quantum: equal for c=0 (SymPy); equal for c=1 (SymPy); equal for c=2 (SymPy)",
          "entail": true,
          "lhs": [
           "c &lt; 3 ∧ 3 ∸ c = z2",
           "I"
          ],
          "rhs": [
           "3 ∸ (c + 1) &lt; z2 ∧ c + 1 ≤ 3",
           "H[q[c]]<sup>†</sup>IH[q[c]]"
          ],
          "lines": [],
          "kids": []
         },
         {
          "id": "n24_uni",
          "rule": "Uni",
          "status": "rule",
          "note": "",
          "pre": [
           "3 ∸ (c + 1) &lt; z2 ∧ c + 1 ≤ 3",
           "H[q[c]]<sup>†</sup>IH[q[c]]"
          ],
          "post": [
           "3 ∸ (c + 1) &lt; z2 ∧ c + 1 ≤ 3",
           "I"
          ],
          "prog": "H[q[c]]",
          "lines": [
           3
          ],
          "kids": []
         },
         {
          "id": "n23_ass",
          "rule": "Ass",
          "status": "rule",
          "note": "",
          "pre": [
           "3 ∸ (c + 1) &lt; z2 ∧ c + 1 ≤ 3",
           "I"
          ],
          "post": [
           "3 ∸ c &lt; z2",
           "I"
          ],
          "prog": "c := c + 1",
          "lines": [
           4
          ],
          "marks": {
           "pre": [
            "3 ∸ <span class=\"sb\">(c + 1)</span> &lt; z2 ∧ <span class=\"sb\">c + 1</span> ≤ 3",
            "I"
           ],
           "post": [
            "3 ∸ <span class=\"sbx\">c</span> &lt; z2",
            "I"
           ],
           "subst": "[<span class=\"sb\">c + 1</span>/<span class=\"sbx\">c</span>]"
          },
          "kids": []
         }
        ]
       },
       {
        "id": "n28_ent",
        "rule": "arith",
        "status": "checked",
        "note": "classical: Z3; quantum: same predicate",
        "entail": true,
        "lhs": [
         "true",
         "I"
        ],
        "rhs": [
         "3 ∸ c ≥ 0",
         "I"
        ],
        "lines": [],
        "kids": []
       }
      ]
     },
     {
      "id": "n30_ent",
      "rule": "Conseq",
      "status": "checked",
      "note": "classical: Z3; quantum: equal for c=3 (SymPy)",
      "entail": true,
      "lhs": [
       "¬(c &lt; 3)",
       "<span class=\"nm\" data-def=\"Had\">H</span><sub>fam</sub>(c)"
      ],
      "rhs": [
       "true",
       "<span class=\"nm\" data-def=\"Cl\">C</span><sub>fam</sub>(0)"
      ],
      "lines": [],
      "kids": []
     }
    ]
   },
   {
    "id": "n17_ass",
    "rule": "Ass",
    "status": "rule",
    "note": "",
    "pre": [
     "true",
     "<span class=\"nm\" data-def=\"Cl\">C</span><sub>fam</sub>(0)"
    ],
    "post": [
     "true",
     "<span class=\"nm\" data-def=\"Cl\">C</span><sub>fam</sub>(c)"
    ],
    "prog": "c := 0",
    "lines": [
     6
    ],
    "marks": {
     "pre": [
      "true",
      "<span class=\"nm\" data-def=\"Cl\">C</span><sub>fam</sub>(<span class=\"sb\">0</span>)"
     ],
     "post": [
      "true",
      "<span class=\"nm\" data-def=\"Cl\">C</span><sub>fam</sub>(<span class=\"sbx\">c</span>)"
     ],
     "subst": "[<span class=\"sb\">0</span>/<span class=\"sbx\">c</span>]"
    },
    "kids": []
   },
   {
    "id": "n16_conseq",
    "rule": "Conseq",
    "status": "rule",
    "note": "",
    "pre": [
     "true",
     "<span class=\"nm\" data-def=\"Cl\">C</span><sub>fam</sub>(c)"
    ],
    "post": [
     "true",
     "|<span class=\"nm\" data-def=\"Cn\">C<sub>3</sub></span>⟩⟨C<sub>3</sub>|"
    ],
    "prog": "<b>while</b> c &lt; 2 <b>do</b> <span class=\"sub\"><span class=\"nm\" data-def=\"CZ\">CZ</span>[q[c], q[c + 1]]; c := c + 1</span> <b>od</b>",
    "lines": [
     7,
     8,
     9,
     10
    ],
    "kids": [
     {
      "id": "n14_looptot",
      "rule": "Loop-tot",
      "status": "rule",
      "note": "",
      "pre": [
       "true",
       "<span class=\"nm\" data-def=\"Cl\">C</span><sub>fam</sub>(c)"
      ],
      "post": [
       "¬(c &lt; 2)",
       "<span class=\"nm\" data-def=\"Cl\">C</span><sub>fam</sub>(c)"
      ],
      "prog": "<b>while</b> c &lt; 2 <b>do</b> <span class=\"sub\"><span class=\"nm\" data-def=\"CZ\">CZ</span>[q[c], q[c + 1]]; c := c + 1</span> <b>od</b>",
      "lines": [
       7,
       8,
       9,
       10
      ],
      "kids": [
       {
        "id": "n6_seqconseq",
        "rule": "Seq + Conseq",
        "status": "rule",
        "note": "",
        "pre": [
         "c &lt; 2",
         "<span class=\"nm\" data-def=\"Cl\">C</span><sub>fam</sub>(c)"
        ],
        "post": [
         "true",
         "<span class=\"nm\" data-def=\"Cl\">C</span><sub>fam</sub>(c)"
        ],
        "prog": "<span class=\"nm\" data-def=\"CZ\">CZ</span>[q[c], q[c + 1]]; c := c + 1",
        "lines": [
         8,
         9
        ],
        "kids": [
         {
          "id": "n5_ent",
          "rule": "Conseq",
          "status": "checked",
          "note": "classical: Z3; quantum: equal for c=0 (SymPy); equal for c=1 (SymPy)",
          "entail": true,
          "lhs": [
           "c &lt; 2",
           "<span class=\"nm\" data-def=\"Cl\">C</span><sub>fam</sub>(c)"
          ],
          "rhs": [
           "c + 1 ≤ 3",
           "<span class=\"nm\" data-def=\"CZ\">CZ</span>[q[c], q[c + 1]]<sup>†</sup>(<span class=\"sub\"><span class=\"nm\" data-def=\"Cl\">C</span><sub>fam</sub>(c + 1)</span>)<span class=\"nm\" data-def=\"CZ\">CZ</span>[q[c], q[c + 1]]"
          ],
          "lines": [],
          "kids": []
         },
         {
          "id": "n4_dist",
          "rule": "Dist",
          "status": "checked",
          "note": "different qubits: Z3",
          "entail": true,
          "lhs": [
           "c &lt; 2",
           ""
          ],
          "rhs": [
           "Dist(q[c], q[c + 1])",
           ""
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
           "c + 1 ≤ 3",
           "<span class=\"nm\" data-def=\"CZ\">CZ</span>[q[c], q[c + 1]]<sup>†</sup>(<span class=\"sub\"><span class=\"nm\" data-def=\"Cl\">C</span><sub>fam</sub>(c + 1)</span>)<span class=\"nm\" data-def=\"CZ\">CZ</span>[q[c], q[c + 1]]"
          ],
          "post": [
           "c + 1 ≤ 3",
           "<span class=\"nm\" data-def=\"Cl\">C</span><sub>fam</sub>(c + 1)"
          ],
          "prog": "<span class=\"nm\" data-def=\"CZ\">CZ</span>[q[c], q[c + 1]]",
          "lines": [
           8
          ],
          "kids": []
         },
         {
          "id": "n1_ass",
          "rule": "Ass",
          "status": "rule",
          "note": "",
          "pre": [
           "c + 1 ≤ 3",
           "<span class=\"nm\" data-def=\"Cl\">C</span><sub>fam</sub>(c + 1)"
          ],
          "post": [
           "true",
           "<span class=\"nm\" data-def=\"Cl\">C</span><sub>fam</sub>(c)"
          ],
          "prog": "c := c + 1",
          "lines": [
           9
          ],
          "marks": {
           "pre": [
            "<span class=\"sb\">c + 1</span> ≤ 3",
            "<span class=\"nm\" data-def=\"Cl\">C</span><sub>fam</sub>(<span class=\"sb\">c + 1</span>)"
           ],
           "post": [
            "true",
            "<span class=\"nm\" data-def=\"Cl\">C</span><sub>fam</sub>(<span class=\"sbx\">c</span>)"
           ],
           "subst": "[<span class=\"sb\">c + 1</span>/<span class=\"sbx\">c</span>]"
          },
          "kids": []
         }
        ]
       },
       {
        "id": "n12_seqconseq",
        "rule": "Seq + Conseq",
        "status": "rule",
        "note": "",
        "pre": [
         "c &lt; 2 ∧ 2 ∸ c = z1",
         "I"
        ],
        "post": [
         "2 ∸ c &lt; z1",
         "I"
        ],
        "prog": "<span class=\"nm\" data-def=\"CZ\">CZ</span>[q[c], q[c + 1]]; c := c + 1",
        "lines": [
         8,
         9
        ],
        "kids": [
         {
          "id": "n11_ent",
          "rule": "Conseq",
          "status": "checked",
          "note": "classical: Z3; quantum: equal for c=0 (SymPy); equal for c=1 (SymPy)",
          "entail": true,
          "lhs": [
           "c &lt; 2 ∧ 2 ∸ c = z1",
           "I"
          ],
          "rhs": [
           "2 ∸ (c + 1) &lt; z1 ∧ c + 1 ≤ 3",
           "<span class=\"nm\" data-def=\"CZ\">CZ</span>[q[c], q[c + 1]]<sup>†</sup>I<span class=\"nm\" data-def=\"CZ\">CZ</span>[q[c], q[c + 1]]"
          ],
          "lines": [],
          "kids": []
         },
         {
          "id": "n10_dist",
          "rule": "Dist",
          "status": "checked",
          "note": "different qubits: Z3",
          "entail": true,
          "lhs": [
           "c &lt; 2 ∧ 2 ∸ c = z1",
           ""
          ],
          "rhs": [
           "Dist(q[c], q[c + 1])",
           ""
          ],
          "lines": [],
          "kids": []
         },
         {
          "id": "n8_uni",
          "rule": "Uni",
          "status": "rule",
          "note": "",
          "pre": [
           "2 ∸ (c + 1) &lt; z1 ∧ c + 1 ≤ 3",
           "<span class=\"nm\" data-def=\"CZ\">CZ</span>[q[c], q[c + 1]]<sup>†</sup>I<span class=\"nm\" data-def=\"CZ\">CZ</span>[q[c], q[c + 1]]"
          ],
          "post": [
           "2 ∸ (c + 1) &lt; z1 ∧ c + 1 ≤ 3",
           "I"
          ],
          "prog": "<span class=\"nm\" data-def=\"CZ\">CZ</span>[q[c], q[c + 1]]",
          "lines": [
           8
          ],
          "kids": []
         },
         {
          "id": "n7_ass",
          "rule": "Ass",
          "status": "rule",
          "note": "",
          "pre": [
           "2 ∸ (c + 1) &lt; z1 ∧ c + 1 ≤ 3",
           "I"
          ],
          "post": [
           "2 ∸ c &lt; z1",
           "I"
          ],
          "prog": "c := c + 1",
          "lines": [
           9
          ],
          "marks": {
           "pre": [
            "2 ∸ <span class=\"sb\">(c + 1)</span> &lt; z1 ∧ <span class=\"sb\">c + 1</span> ≤ 3",
            "I"
           ],
           "post": [
            "2 ∸ <span class=\"sbx\">c</span> &lt; z1",
            "I"
           ],
           "subst": "[<span class=\"sb\">c + 1</span>/<span class=\"sbx\">c</span>]"
          },
          "kids": []
         }
        ]
       },
       {
        "id": "n13_ent",
        "rule": "arith",
        "status": "checked",
        "note": "classical: Z3; quantum: same predicate",
        "entail": true,
        "lhs": [
         "true",
         "I"
        ],
        "rhs": [
         "2 ∸ c ≥ 0",
         "I"
        ],
        "lines": [],
        "kids": []
       }
      ]
     },
     {
      "id": "n15_ent",
      "rule": "Conseq",
      "status": "checked",
      "note": "classical: Z3; quantum: equal for c=2 (SymPy); equal for c=3 (SymPy)",
      "entail": true,
      "lhs": [
       "¬(c &lt; 2)",
       "<span class=\"nm\" data-def=\"Cl\">C</span><sub>fam</sub>(c)"
      ],
      "rhs": [
       "true",
       "|<span class=\"nm\" data-def=\"Cn\">C<sub>3</sub></span>⟩⟨C<sub>3</sub>|"
      ],
      "lines": [],
      "kids": []
     }
    ]
   }
  ]
 },
 "counts": {
  "rule": 19,
  "checked": 11
 },
 "matrixNotes": [],
 "states": {
  "pre": {
   "q[0]": "|0⟩",
   "q[1]": "|0⟩",
   "q[2]": "|0⟩"
  },
  "1": {
   "q[0]": "|0⟩",
   "q[1]": "|0⟩",
   "q[2]": "|0⟩"
  },
  "2": {
   "q[0]": "|0⟩",
   "q[1]": "|0⟩",
   "q[2]": "|0⟩"
  },
  "3": {
   "q[0]": "|+⟩",
   "q[1]": "|0⟩",
   "q[2]": "|0⟩"
  },
  "4": {
   "q[0]": "|+⟩",
   "q[1]": "|0⟩",
   "q[2]": "|0⟩"
  },
  "5": {
   "q[0]": "|+⟩",
   "q[1]": "|+⟩",
   "q[2]": "|+⟩"
  },
  "6": {
   "q[0]": "|+⟩",
   "q[1]": "|+⟩",
   "q[2]": "|+⟩"
  },
  "7": {
   "q[0]": "|+⟩",
   "q[1]": "|+⟩",
   "q[2]": "|+⟩"
  },
  "8": {
   "q[0],q[1]": "√(2)/4|00⟩ + √(2)/4|01⟩ + √(2)/4|10⟩ − √(2)/4|11⟩",
   "q[2]": "|+⟩"
  },
  "9": {
   "q[0],q[1]": "√(2)/4|00⟩ + √(2)/4|01⟩ + √(2)/4|10⟩ − √(2)/4|11⟩",
   "q[2]": "|+⟩"
  },
  "10": {
   "q[0],q[1],q[2]": "√(2)/4|000⟩ + √(2)/4|001⟩ + √(2)/4|010⟩ − √(2)/4|011⟩ + √(2)/4|100⟩ + √(2)/4|101⟩ − √(2)/4|110⟩ + √(2)/4|111⟩"
  },
  "post": {
   "q[0],q[1],q[2]": "√(2)/4|000⟩ + √(2)/4|001⟩ + √(2)/4|010⟩ − √(2)/4|011⟩ + √(2)/4|100⟩ + √(2)/4|101⟩ − √(2)/4|110⟩ + √(2)/4|111⟩"
  },
  "byEnv": {
   "3": [
    {
     "env": {
      "c": 0
     },
     "q[0]": "|+⟩",
     "q[1]": "|0⟩",
     "q[2]": "|0⟩"
    },
    {
     "env": {
      "c": 1
     },
     "q[0]": "|+⟩",
     "q[1]": "|+⟩",
     "q[2]": "|0⟩"
    },
    {
     "env": {
      "c": 2
     },
     "q[0]": "|+⟩",
     "q[1]": "|+⟩",
     "q[2]": "|+⟩"
    }
   ],
   "8": [
    {
     "env": {
      "c": 0
     },
     "q[0],q[1]": "√(2)/4|00⟩ + √(2)/4|01⟩ + √(2)/4|10⟩ − √(2)/4|11⟩",
     "q[2]": "|+⟩"
    },
    {
     "env": {
      "c": 1
     },
     "q[0],q[1],q[2]": "√(2)/4|000⟩ + √(2)/4|001⟩ + √(2)/4|010⟩ − √(2)/4|011⟩ + √(2)/4|100⟩ + √(2)/4|101⟩ − √(2)/4|110⟩ + √(2)/4|111⟩"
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
     ],
     [
      [
       "q[2]"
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
      "Nor",
      "0"
     ],
     [
      [
       "q[1]"
      ],
      "Nor",
      "0"
     ],
     [
      [
       "q[2]"
      ],
      "Nor",
      "0"
     ]
    ],
    "env": {
     "c": 0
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
     ],
     [
      [
       "q[2]"
      ],
      "Nor",
      "0"
     ]
    ],
    "env": {
     "c": 0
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
     ],
     [
      [
       "q[2]"
      ],
      "Nor",
      "0"
     ]
    ],
    "env": {
     "c": 0
    },
    "rule": [
     "G-One"
    ],
    "why": [
     "q[0] goes from Nor(0) to Had(0): a Hadamard-like gate on a basis state"
    ]
   },
   "4": {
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
     ],
     [
      [
       "q[2]"
      ],
      "Nor",
      "0"
     ]
    ],
    "env": {
     "c": 1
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
       "q[0]"
      ],
      "Had",
      "0"
     ],
     [
      [
       "q[1]"
      ],
      "Had",
      "0"
     ],
     [
      [
       "q[2]"
      ],
      "Had",
      "0"
     ]
    ],
    "env": {
     "c": 3
    }
   },
   "6": {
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
      "Had",
      "0"
     ],
     [
      [
       "q[2]"
      ],
      "Had",
      "0"
     ]
    ],
    "env": {
     "c": 0
    },
    "rule": [
     "T-Assign"
    ],
    "why": []
   },
   "7": {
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
      "Had",
      "0"
     ],
     [
      [
       "q[2]"
      ],
      "Had",
      "0"
     ]
    ],
    "env": {
     "c": 0
    },
    "rule": [
     "T-While"
    ],
    "why": []
   },
   "8": {
    "gamma": [
     [
      [
       "q[0]",
       "q[1]"
      ],
      "EN",
      null
     ],
     [
      [
       "q[2]"
      ],
      "Had",
      "0"
     ]
    ],
    "env": {
     "c": 0
    },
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
   "9": {
    "gamma": [
     [
      [
       "q[0]",
       "q[1]"
      ],
      "EN",
      null
     ],
     [
      [
       "q[2]"
      ],
      "Had",
      "0"
     ]
    ],
    "env": {
     "c": 1
    },
    "rule": [
     "T-Assign"
    ],
    "why": []
   },
   "10": {
    "gamma": [
     [
      [
       "q[0]",
       "q[1]",
       "q[2]"
      ],
      "EN",
      null
     ]
    ],
    "env": {
     "c": 2
    }
   },
   "post": {
    "gamma": [
     [
      [
       "q[0]",
       "q[1]",
       "q[2]"
      ],
      "EN",
      null
     ]
    ]
   }
  },
  "prev": {
   "1": "pre",
   "2": "1",
   "3": "2",
   "4": "3",
   "6": "5",
   "7": "6",
   "8": "7",
   "9": "8"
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
      "c": 0
     },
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
      ],
      [
       [
        "q[2]"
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
      "c": 1
     },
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
      ],
      [
       [
        "q[2]"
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
      "c": 2
     },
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
       "Had",
       "0"
      ],
      [
       [
        "q[2]"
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
      "c": 0
     },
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
      ],
      [
       [
        "q[2]"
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
    {
     "env": {
      "c": 1
     },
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
       "Had",
       "0"
      ],
      [
       [
        "q[2]"
       ],
       "Nor",
       "0"
      ]
     ],
     "rule": [
      "G-One"
     ],
     "why": [
      "q[1] goes from Nor(0) to Had(0): a Hadamard-like gate on a basis state"
     ]
    },
    {
     "env": {
      "c": 2
     },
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
       "Had",
       "0"
      ],
      [
       [
        "q[2]"
       ],
       "Had",
       "0"
      ]
     ],
     "rule": [
      "G-One"
     ],
     "why": [
      "q[2] goes from Nor(0) to Had(0): a Hadamard-like gate on a basis state"
     ]
    }
   ],
   "4": [
    {
     "env": {
      "c": 1
     },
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
      ],
      [
       [
        "q[2]"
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
      "c": 2
     },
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
       "Had",
       "0"
      ],
      [
       [
        "q[2]"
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
      "c": 3
     },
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
       "Had",
       "0"
      ],
      [
       [
        "q[2]"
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
   ],
   "7": [
    {
     "env": {
      "c": 0
     },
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
       "Had",
       "0"
      ],
      [
       [
        "q[2]"
       ],
       "Had",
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
      "c": 1
     },
     "gamma": [
      [
       [
        "q[0]",
        "q[1]"
       ],
       "EN",
       null
      ],
      [
       [
        "q[2]"
       ],
       "Had",
       "0"
      ]
     ],
     "rule": [
      "T-While"
     ],
     "why": []
    }
   ],
   "8": [
    {
     "env": {
      "c": 0
     },
     "gamma": [
      [
       [
        "q[0]",
        "q[1]"
       ],
       "EN",
       null
      ],
      [
       [
        "q[2]"
       ],
       "Had",
       "0"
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
    {
     "env": {
      "c": 1
     },
     "gamma": [
      [
       [
        "q[0]",
        "q[1]",
        "q[2]"
       ],
       "EN",
       null
      ]
     ],
     "rule": [
      "G-Merge"
     ],
     "why": [
      "no case above applies to q[1], q[2], so their loci merge into one EN locus"
     ],
     "merge": [
      "q[0]",
      "q[1]",
      "q[2]"
     ]
    }
   ],
   "9": [
    {
     "env": {
      "c": 1
     },
     "gamma": [
      [
       [
        "q[0]",
        "q[1]"
       ],
       "EN",
       null
      ],
      [
       [
        "q[2]"
       ],
       "Had",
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
      "c": 2
     },
     "gamma": [
      [
       [
        "q[0]",
        "q[1]",
        "q[2]"
       ],
       "EN",
       null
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
    "6": {
     "status": "agree",
     "coarse": []
    },
    "7": {
     "status": "agree",
     "coarse": []
    },
    "8": {
     "status": "agree",
     "coarse": []
    },
    "9": {
     "status": "agree",
     "coarse": []
    },
    "10": {
     "status": "agree",
     "coarse": []
    },
    "post": {
     "status": "agree",
     "coarse": []
    }
   },
   "agree": 12,
   "conservative": 0
  }
 },
 "evo": {
  "3": "q[0] : |0⟩, q[1] : |0⟩, q[2] : |0⟩ ↦ q[0] : |+⟩, q[1] : |0⟩, q[2] : |0⟩",
  "8": "q[0] : |+⟩, q[1] : |+⟩, q[2] : |+⟩ ↦ (q[0], q[1]) : √(2)/4|00⟩ + √(2)/4|01⟩ + √(2)/4|10⟩ − √(2)/4|11⟩, q[2] : |+⟩"
 },
 "probs": {},
 "statesNote": "computed by symbolic simulation",
 "group": "QEDIA"
};
