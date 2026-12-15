(window.QHL_EXAMPLES = window.QHL_EXAMPLES || {})["qftq"] = {
 "title": "QFT with loops (QEDIA, n = 3)",
 "source": [
  "s := 0;",
  "while s < 3 do",
  "  H[q[s]];",
  "  r := 0;",
  "  while r < 2 - s do",
  "    CR(r + 2)[q[s], q[s + 1 + r]];",
  "    r := r + 1",
  "  od;",
  "  s := s + 1",
  "od;",
  "s := 0;",
  "while s < 1 do",
  "  SWAP[q[s], q[2 - s]];",
  "  s := s + 1",
  "od"
 ],
 "qubits": [
  "q[0]",
  "q[1]",
  "q[2]"
 ],
 "cvars": {
  "x0": "bit",
  "x1": "bit",
  "x2": "bit",
  "s": [
   0,
   3
  ],
  "r": [
   0,
   2
  ]
 },
 "outcomes": {},
 "defs": {
  "x": "x = x<sub>0</sub>x<sub>1</sub>x<sub>2</sub>, the input bits: the program starts in |x<sub>0</sub>⟩|x<sub>1</sub>⟩|x<sub>2</sub>⟩, with x<sub>0</sub> the most significant. They are classical, the program never changes them, and the derivation holds for every x (QEDIA inputAssn, QFTClassicalTriple.lean:72)",
  "ph": "ph(t) = (|0⟩ + e<sup>2πi·t</sup>|1⟩)/√2, one qubit with the relative phase 2πt (QEDIA phaseKet, Phase.lean:59). Here t is a binary fraction of the input bits: 0.x<sub>0</sub>x<sub>1</sub>x<sub>2</sub> = x<sub>0</sub>/2 + x<sub>1</sub>/4 + x<sub>2</sub>/8. H[q[s]] turns |x<sub>s</sub>⟩ into ph(0.x<sub>s</sub>), and C(R<sub>k</sub>)[q[s], q[t]] with q[t] still in |x<sub>t</sub>⟩ adds x<sub>t</sub>/2<sup>k</sup> to the phase of q[s]",
  "Out": "|QFT x⟩ = 2<sup>−3/2</sup> Σ<sub>y</sub> e<sup>2πi·xy/8</sup> |y⟩, the Fourier state of the input x = x<sub>0</sub>x<sub>1</sub>x<sub>2</sub> (QEDIA fourierState, Fourier.lean:245)",
  "Stage": "Stage(s): wire i &lt; s carries ph(0.x<sub>i</sub>…x<sub>2</sub>), the others still |x<sub>i</sub>⟩. Invariant of the stage loop (QEDIA qftStageFam, Fourier.lean:430). ph(t) = (|0⟩ + e<sup>2πi·t</sup>|1⟩)/√2",
  "Lad": "Ladder(s, r): Stage(s) after the Hadamard on q[s] and r rungs, so wire s carries ph(0.x<sub>s</sub> + Σ<sub>j&lt;r</sub> x<sub>s+1+j</sub>/2<sup>j+2</sup>). Invariant of the rung loop (QEDIA qftLadderFamN, Fourier.lean:672)",
  "Rev": "Rev(s): after s swaps the outer s pairs of wires are exchanged. Invariant of the reversal loop (QEDIA qftRevFamN, Fourier.lean:677)",
  "CR": "C(R<sub>k</sub>)[a, b]: controlled phase, |11⟩ ↦ e<sup>2πi/2<sup>k</sup></sup>|11⟩ (QEDIA cphase). The parameter k is a classical integer",
  "SWAP": "SWAP[a, b] exchanges the two qubits"
 },
 "program": {
  "sid": "s1",
  "line": 1,
  "node": "n69_seqconseq",
  "text": "s := 0; <b>while</b> s &lt; 3 <b>do</b> <span class=\"sub\">H[q[s]]; r := 0; <b>while</b> r &lt; 2 − s <b>do</b> <span class=\"sub\"><span class=\"nm\" data-def=\"CR\">C(R<sub>r + 2</sub>)</span>[q[s], q[s + 1 + r]]; r := r + 1</span> <b>od</b>; s := s + 1</span> <b>od</b>; s := 0; <b>while</b> s &lt; 1 <b>do</b> <span class=\"sub\"><span class=\"nm\" data-def=\"SWAP\">SWAP</span>[q[s], q[2 − s]]; s := s + 1</span> <b>od</b>",
  "kind": "seq",
  "items": [
   {
    "sid": "s2",
    "line": 1,
    "node": "n66_ass",
    "text": "s := 0",
    "kind": "assign",
    "x": "s",
    "e": {
     "t": "num",
     "v": 0
    }
   },
   {
    "sid": "s3",
    "line": 2,
    "node": "n63_looptot",
    "text": "<b>while</b> s &lt; 3 <b>do</b> <span class=\"sub\">H[q[s]]; r := 0; <b>while</b> r &lt; 2 − s <b>do</b> <span class=\"sub\"><span class=\"nm\" data-def=\"CR\">C(R<sub>r + 2</sub>)</span>[q[s], q[s + 1 + r]]; r := r + 1</span> <b>od</b>; s := s + 1</span> <b>od</b>",
    "kind": "while",
    "cond": {
     "t": "bin",
     "op": "<",
     "l": {
      "t": "var",
      "n": "s"
     },
     "r": {
      "t": "num",
      "v": 3
     }
    },
    "condText": "s &lt; 3",
    "end": 10,
    "body": {
     "sid": "s4",
     "line": 3,
     "node": "n39_seqconseq",
     "text": "H[q[s]]; r := 0; <b>while</b> r &lt; 2 − s <b>do</b> <span class=\"sub\"><span class=\"nm\" data-def=\"CR\">C(R<sub>r + 2</sub>)</span>[q[s], q[s + 1 + r]]; r := r + 1</span> <b>od</b>; s := s + 1",
     "kind": "seq",
     "items": [
      {
       "sid": "s5",
       "line": 3,
       "node": "n36_uni",
       "text": "H[q[s]]",
       "kind": "unitary",
       "gate": "H",
       "qs": [
        "q[s]"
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
          "n": "s"
         }
        }
       ]
      },
      {
       "sid": "s6",
       "line": 4,
       "node": "n35_ass",
       "text": "r := 0",
       "kind": "assign",
       "x": "r",
       "e": {
        "t": "num",
        "v": 0
       }
      },
      {
       "sid": "s7",
       "line": 5,
       "node": "n32_looptot",
       "text": "<b>while</b> r &lt; 2 − s <b>do</b> <span class=\"sub\"><span class=\"nm\" data-def=\"CR\">C(R<sub>r + 2</sub>)</span>[q[s], q[s + 1 + r]]; r := r + 1</span> <b>od</b>",
       "kind": "while",
       "cond": {
        "t": "bin",
        "op": "<",
        "l": {
         "t": "var",
         "n": "r"
        },
        "r": {
         "t": "bin",
         "op": "-",
         "l": {
          "t": "num",
          "v": 2
         },
         "r": {
          "t": "var",
          "n": "s"
         }
        }
       },
       "condText": "r &lt; 2 − s",
       "end": 8,
       "body": {
        "sid": "s8",
        "line": 6,
        "node": "n24_seqconseq",
        "text": "<span class=\"nm\" data-def=\"CR\">C(R<sub>r + 2</sub>)</span>[q[s], q[s + 1 + r]]; r := r + 1",
        "kind": "seq",
        "items": [
         {
          "sid": "s9",
          "line": 6,
          "node": "n20_uni",
          "text": "<span class=\"nm\" data-def=\"CR\">C(R<sub>r + 2</sub>)</span>[q[s], q[s + 1 + r]]",
          "kind": "unitary",
          "gate": "CR",
          "qs": [
           "q[s]",
           "q[s + 1 + r]"
          ],
          "params": [
           {
            "t": "bin",
            "op": "+",
            "l": {
             "t": "var",
             "n": "r"
            },
            "r": {
             "t": "num",
             "v": 2
            }
           }
          ],
          "glabel": "CR(r + 2)",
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
             "n": "s"
            }
           },
           {
            "arr": "q",
            "idx": {
             "t": "bin",
             "op": "+",
             "l": {
              "t": "bin",
              "op": "+",
              "l": {
               "t": "var",
               "n": "s"
              },
              "r": {
               "t": "num",
               "v": 1
              }
             },
             "r": {
              "t": "var",
              "n": "r"
             }
            }
           }
          ]
         },
         {
          "sid": "s10",
          "line": 7,
          "node": "n19_ass",
          "text": "r := r + 1",
          "kind": "assign",
          "x": "r",
          "e": {
           "t": "bin",
           "op": "+",
           "l": {
            "t": "var",
            "n": "r"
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
       "sid": "s11",
       "line": 9,
       "node": "n18_ass",
       "text": "s := s + 1",
       "kind": "assign",
       "x": "s",
       "e": {
        "t": "bin",
        "op": "+",
        "l": {
         "t": "var",
         "n": "s"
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
    "sid": "s12",
    "line": 11,
    "node": "n17_ass",
    "text": "s := 0",
    "kind": "assign",
    "x": "s",
    "e": {
     "t": "num",
     "v": 0
    }
   },
   {
    "sid": "s13",
    "line": 12,
    "node": "n14_looptot",
    "text": "<b>while</b> s &lt; 1 <b>do</b> <span class=\"sub\"><span class=\"nm\" data-def=\"SWAP\">SWAP</span>[q[s], q[2 − s]]; s := s + 1</span> <b>od</b>",
    "kind": "while",
    "cond": {
     "t": "bin",
     "op": "<",
     "l": {
      "t": "var",
      "n": "s"
     },
     "r": {
      "t": "num",
      "v": 1
     }
    },
    "condText": "s &lt; 1",
    "end": 15,
    "body": {
     "sid": "s14",
     "line": 13,
     "node": "n6_seqconseq",
     "text": "<span class=\"nm\" data-def=\"SWAP\">SWAP</span>[q[s], q[2 − s]]; s := s + 1",
     "kind": "seq",
     "items": [
      {
       "sid": "s15",
       "line": 13,
       "node": "n2_uni",
       "text": "<span class=\"nm\" data-def=\"SWAP\">SWAP</span>[q[s], q[2 − s]]",
       "kind": "unitary",
       "gate": "SWAP",
       "qs": [
        "q[s]",
        "q[2 − s]"
       ],
       "dyn": true,
       "may": [
        "q[0]",
        "q[2]"
       ],
       "refs": [
        {
         "arr": "q",
         "idx": {
          "t": "var",
          "n": "s"
         }
        },
        {
         "arr": "q",
         "idx": {
          "t": "bin",
          "op": "-",
          "l": {
           "t": "num",
           "v": 2
          },
          "r": {
           "t": "var",
           "n": "s"
          }
         }
        }
       ]
      },
      {
       "sid": "s16",
       "line": 14,
       "node": "n1_ass",
       "text": "s := s + 1",
       "kind": "assign",
       "x": "s",
       "e": {
        "t": "bin",
        "op": "+",
        "l": {
         "t": "var",
         "n": "s"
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
  "id": "n69_seqconseq",
  "rule": "Seq + Conseq",
  "status": "rule",
  "note": "",
  "pre": [
   "true",
   "|<span class=\"nm\" data-def=\"x\">x</span>⟩⟨x|"
  ],
  "post": [
   "true",
   "|<span class=\"nm\" data-def=\"Out\">QFT x</span>⟩⟨QFT x|"
  ],
  "prog": "s := 0; <b>while</b> s &lt; 3 <b>do</b> <span class=\"sub\">H[q[s]]; r := 0; <b>while</b> r &lt; 2 − s <b>do</b> <span class=\"sub\"><span class=\"nm\" data-def=\"CR\">C(R<sub>r + 2</sub>)</span>[q[s], q[s + 1 + r]]; r := r + 1</span> <b>od</b>; s := s + 1</span> <b>od</b>; s := 0; <b>while</b> s &lt; 1 <b>do</b> <span class=\"sub\"><span class=\"nm\" data-def=\"SWAP\">SWAP</span>[q[s], q[2 − s]]; s := s + 1</span> <b>od</b>",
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
   10,
   11,
   12,
   13,
   14,
   15
  ],
  "kids": [
   {
    "id": "n68_ent",
    "rule": "Conseq",
    "status": "checked",
    "note": "classical: Z3; quantum: equal for x0=0, x1=0, x2=0 (SymPy); equal for x0=0, x1=0, x2=1 (SymPy); equal for x0=0, x1=1, x2=0 (SymPy); equal for x0=0, x1=1, x2=1 (SymPy); equal for x0=1, x1=0, x2=0 (SymPy); equal for x0=1, x1=0, x2=1 (SymPy); equal for x0=1, x1=1, x2=0 (SymPy); equal for x0=1, x1=1, x2=1 (SymPy)",
    "entail": true,
    "lhs": [
     "true",
     "|<span class=\"nm\" data-def=\"x\">x</span>⟩⟨x|"
    ],
    "rhs": [
     "true",
     "<span class=\"nm\" data-def=\"Stage\">Stage</span>(0)"
    ],
    "lines": [],
    "kids": []
   },
   {
    "id": "n66_ass",
    "rule": "Ass",
    "status": "rule",
    "note": "",
    "pre": [
     "true",
     "<span class=\"nm\" data-def=\"Stage\">Stage</span>(0)"
    ],
    "post": [
     "true",
     "<span class=\"nm\" data-def=\"Stage\">Stage</span>(s)"
    ],
    "prog": "s := 0",
    "lines": [
     1
    ],
    "marks": {
     "pre": [
      "true",
      "<span class=\"nm\" data-def=\"Stage\">Stage</span>(<span class=\"sb\">0</span>)"
     ],
     "post": [
      "true",
      "<span class=\"nm\" data-def=\"Stage\">Stage</span>(<span class=\"sbx\">s</span>)"
     ],
     "subst": "[<span class=\"sb\">0</span>/<span class=\"sbx\">s</span>]"
    },
    "kids": []
   },
   {
    "id": "n65_conseq",
    "rule": "Conseq",
    "status": "rule",
    "note": "",
    "pre": [
     "true",
     "<span class=\"nm\" data-def=\"Stage\">Stage</span>(s)"
    ],
    "post": [
     "true",
     "<span class=\"nm\" data-def=\"Rev\">Rev</span>(0)"
    ],
    "prog": "<b>while</b> s &lt; 3 <b>do</b> <span class=\"sub\">H[q[s]]; r := 0; <b>while</b> r &lt; 2 − s <b>do</b> <span class=\"sub\"><span class=\"nm\" data-def=\"CR\">C(R<sub>r + 2</sub>)</span>[q[s], q[s + 1 + r]]; r := r + 1</span> <b>od</b>; s := s + 1</span> <b>od</b>",
    "lines": [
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
      "id": "n63_looptot",
      "rule": "Loop-tot",
      "status": "rule",
      "note": "",
      "pre": [
       "true",
       "<span class=\"nm\" data-def=\"Stage\">Stage</span>(s)"
      ],
      "post": [
       "¬(s &lt; 3)",
       "<span class=\"nm\" data-def=\"Stage\">Stage</span>(s)"
      ],
      "prog": "<b>while</b> s &lt; 3 <b>do</b> <span class=\"sub\">H[q[s]]; r := 0; <b>while</b> r &lt; 2 − s <b>do</b> <span class=\"sub\"><span class=\"nm\" data-def=\"CR\">C(R<sub>r + 2</sub>)</span>[q[s], q[s + 1 + r]]; r := r + 1</span> <b>od</b>; s := s + 1</span> <b>od</b>",
      "lines": [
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
        "id": "n39_seqconseq",
        "rule": "Seq + Conseq",
        "status": "rule",
        "note": "",
        "pre": [
         "s &lt; 3",
         "<span class=\"nm\" data-def=\"Stage\">Stage</span>(s)"
        ],
        "post": [
         "true",
         "<span class=\"nm\" data-def=\"Stage\">Stage</span>(s)"
        ],
        "prog": "H[q[s]]; r := 0; <b>while</b> r &lt; 2 − s <b>do</b> <span class=\"sub\"><span class=\"nm\" data-def=\"CR\">C(R<sub>r + 2</sub>)</span>[q[s], q[s + 1 + r]]; r := r + 1</span> <b>od</b>; s := s + 1",
        "lines": [
         3,
         4,
         5,
         6,
         7,
         8,
         9
        ],
        "kids": [
         {
          "id": "n38_ent",
          "rule": "Conseq",
          "status": "checked",
          "note": "classical: Z3; quantum: equal for s=0, x0=0, x1=0, x2=0 (SymPy); equal for s=0, x0=0, x1=0, x2=1 (SymPy); equal for s=0, x0=0, x1=1, x2=0 (SymPy); equal for s=0, x0=0, x1=1, x2=1 (SymPy); equal for s=0, x0=1, x1=0, x2=0 (SymPy); equal for s=0, x0=1, x1=0, x2=1 (SymPy); equal for s=0, x0=1, x1=1, x2=0 (SymPy); equal for s=0, x0=1, x1=1, x2=1 (SymPy); equal for s=1, x0=0, x1=0, x2=0 (SymPy); equal for s=1, x0=0, x1=0, x2=1 (SymPy); equal for s=1, x0=0, x1=1, x2=0 (SymPy); equal for s=1, x0=0, x1=1, x2=1 (SymPy); equal for s=1, x0=1, x1=0, x2=0 (SymPy); equal for s=1, x0=1, x1=0, x2=1 (SymPy); equal for s=1, x0=1, x1=1, x2=0 (SymPy); equal for s=1, x0=1, x1=1, x2=1 (SymPy); equal for s=2, x0=0, x1=0, x2=0 (SymPy); equal for s=2, x0=0, x1=0, x2=1 (SymPy); equal for s=2, x0=0, x1=1, x2=0 (SymPy); equal for s=2, x0=0, x1=1, x2=1 (SymPy); equal for s=2, x0=1, x1=0, x2=0 (SymPy); equal for s=2, x0=1, x1=0, x2=1 (SymPy); equal for s=2, x0=1, x1=1, x2=0 (SymPy); equal for s=2, x0=1, x1=1, x2=1 (SymPy)",
          "entail": true,
          "lhs": [
           "s &lt; 3",
           "<span class=\"nm\" data-def=\"Stage\">Stage</span>(s)"
          ],
          "rhs": [
           "s &lt; 3",
           "H[q[s]]<sup>†</sup>(<span class=\"sub\"><span class=\"nm\" data-def=\"Lad\">Ladder</span>(s, 0)</span>)H[q[s]]"
          ],
          "lines": [],
          "kids": []
         },
         {
          "id": "n36_uni",
          "rule": "Uni",
          "status": "rule",
          "note": "",
          "pre": [
           "s &lt; 3",
           "H[q[s]]<sup>†</sup>(<span class=\"sub\"><span class=\"nm\" data-def=\"Lad\">Ladder</span>(s, 0)</span>)H[q[s]]"
          ],
          "post": [
           "s &lt; 3",
           "<span class=\"nm\" data-def=\"Lad\">Ladder</span>(s, 0)"
          ],
          "prog": "H[q[s]]",
          "lines": [
           3
          ],
          "kids": []
         },
         {
          "id": "n35_ass",
          "rule": "Ass",
          "status": "rule",
          "note": "",
          "pre": [
           "s &lt; 3",
           "<span class=\"nm\" data-def=\"Lad\">Ladder</span>(s, 0)"
          ],
          "post": [
           "s &lt; 3",
           "<span class=\"nm\" data-def=\"Lad\">Ladder</span>(s, r)"
          ],
          "prog": "r := 0",
          "lines": [
           4
          ],
          "marks": {
           "pre": [
            "s &lt; 3",
            "<span class=\"nm\" data-def=\"Lad\">Ladder</span>(s, <span class=\"sb\">0</span>)"
           ],
           "post": [
            "s &lt; 3",
            "<span class=\"nm\" data-def=\"Lad\">Ladder</span>(s, <span class=\"sbx\">r</span>)"
           ],
           "subst": "[<span class=\"sb\">0</span>/<span class=\"sbx\">r</span>]"
          },
          "kids": []
         },
         {
          "id": "n34_conseq",
          "rule": "Conseq",
          "status": "rule",
          "note": "",
          "pre": [
           "s &lt; 3",
           "<span class=\"nm\" data-def=\"Lad\">Ladder</span>(s, r)"
          ],
          "post": [
           "s + 1 ≤ 3",
           "<span class=\"nm\" data-def=\"Stage\">Stage</span>(s + 1)"
          ],
          "prog": "<b>while</b> r &lt; 2 − s <b>do</b> <span class=\"sub\"><span class=\"nm\" data-def=\"CR\">C(R<sub>r + 2</sub>)</span>[q[s], q[s + 1 + r]]; r := r + 1</span> <b>od</b>",
          "lines": [
           5,
           6,
           7,
           8
          ],
          "kids": [
           {
            "id": "n32_looptot",
            "rule": "Loop-tot",
            "status": "rule",
            "note": "",
            "pre": [
             "s &lt; 3",
             "<span class=\"nm\" data-def=\"Lad\">Ladder</span>(s, r)"
            ],
            "post": [
             "s &lt; 3 ∧ ¬(r &lt; 2 − s)",
             "<span class=\"nm\" data-def=\"Lad\">Ladder</span>(s, r)"
            ],
            "prog": "<b>while</b> r &lt; 2 − s <b>do</b> <span class=\"sub\"><span class=\"nm\" data-def=\"CR\">C(R<sub>r + 2</sub>)</span>[q[s], q[s + 1 + r]]; r := r + 1</span> <b>od</b>",
            "lines": [
             5,
             6,
             7,
             8
            ],
            "kids": [
             {
              "id": "n24_seqconseq",
              "rule": "Seq + Conseq",
              "status": "rule",
              "note": "",
              "pre": [
               "s &lt; 3 ∧ r &lt; 2 − s",
               "<span class=\"nm\" data-def=\"Lad\">Ladder</span>(s, r)"
              ],
              "post": [
               "s &lt; 3",
               "<span class=\"nm\" data-def=\"Lad\">Ladder</span>(s, r)"
              ],
              "prog": "<span class=\"nm\" data-def=\"CR\">C(R<sub>r + 2</sub>)</span>[q[s], q[s + 1 + r]]; r := r + 1",
              "lines": [
               6,
               7
              ],
              "kids": [
               {
                "id": "n23_ent",
                "rule": "Conseq",
                "status": "checked",
                "note": "classical: Z3; quantum: equal for r=0, s=0, x0=0, x1=0, x2=0 (SymPy); equal for r=0, s=0, x0=0, x1=0, x2=1 (SymPy); equal for r=0, s=0, x0=0, x1=1, x2=0 (SymPy); equal for r=0, s=0, x0=0, x1=1, x2=1 (SymPy); equal for r=0, s=0, x0=1, x1=0, x2=0 (SymPy); equal for r=0, s=0, x0=1, x1=0, x2=1 (SymPy); equal for r=0, s=0, x0=1, x1=1, x2=0 (SymPy); equal for r=0, s=0, x0=1, x1=1, x2=1 (SymPy); equal for r=0, s=1, x0=0, x1=0, x2=0 (SymPy); equal for r=0, s=1, x0=0, x1=0, x2=1 (SymPy); equal for r=0, s=1, x0=0, x1=1, x2=0 (SymPy); equal for r=0, s=1, x0=0, x1=1, x2=1 (SymPy); equal for r=0, s=1, x0=1, x1=0, x2=0 (SymPy); equal for r=0, s=1, x0=1, x1=0, x2=1 (SymPy); equal for r=0, s=1, x0=1, x1=1, x2=0 (SymPy); equal for r=0, s=1, x0=1, x1=1, x2=1 (SymPy); equal for r=1, s=0, x0=0, x1=0, x2=0 (SymPy); equal for r=1, s=0, x0=0, x1=0, x2=1 (SymPy); equal for r=1, s=0, x0=0, x1=1, x2=0 (SymPy); equal for r=1, s=0, x0=0, x1=1, x2=1 (SymPy); equal for r=1, s=0, x0=1, x1=0, x2=0 (SymPy); equal for r=1, s=0, x0=1, x1=0, x2=1 (SymPy); equal for r=1, s=0, x0=1, x1=1, x2=0 (SymPy); equal for r=1, s=0, x0=1, x1=1, x2=1 (SymPy)",
                "entail": true,
                "lhs": [
                 "s &lt; 3 ∧ r &lt; 2 − s",
                 "<span class=\"nm\" data-def=\"Lad\">Ladder</span>(s, r)"
                ],
                "rhs": [
                 "s &lt; 3 ∧ r + 1 ≤ 2",
                 "<span class=\"nm\" data-def=\"CR\">C(R<sub>r + 2</sub>)</span>[q[s], q[s + 1 + r]]<sup>†</sup>(<span class=\"sub\"><span class=\"nm\" data-def=\"Lad\">Ladder</span>(s, r + 1)</span>)<span class=\"nm\" data-def=\"CR\">C(R<sub>r + 2</sub>)</span>[q[s], q[s + 1 + r]]"
                ],
                "lines": [],
                "kids": []
               },
               {
                "id": "n22_dist",
                "rule": "Dist",
                "status": "checked",
                "note": "different qubits: Z3",
                "entail": true,
                "lhs": [
                 "s &lt; 3 ∧ r &lt; 2 − s",
                 ""
                ],
                "rhs": [
                 "Dist(q[s], q[s + 1 + r])",
                 ""
                ],
                "lines": [],
                "kids": []
               },
               {
                "id": "n20_uni",
                "rule": "Uni",
                "status": "rule",
                "note": "",
                "pre": [
                 "s &lt; 3 ∧ r + 1 ≤ 2",
                 "<span class=\"nm\" data-def=\"CR\">C(R<sub>r + 2</sub>)</span>[q[s], q[s + 1 + r]]<sup>†</sup>(<span class=\"sub\"><span class=\"nm\" data-def=\"Lad\">Ladder</span>(s, r + 1)</span>)<span class=\"nm\" data-def=\"CR\">C(R<sub>r + 2</sub>)</span>[q[s], q[s + 1 + r]]"
                ],
                "post": [
                 "s &lt; 3 ∧ r + 1 ≤ 2",
                 "<span class=\"nm\" data-def=\"Lad\">Ladder</span>(s, r + 1)"
                ],
                "prog": "<span class=\"nm\" data-def=\"CR\">C(R<sub>r + 2</sub>)</span>[q[s], q[s + 1 + r]]",
                "lines": [
                 6
                ],
                "kids": []
               },
               {
                "id": "n19_ass",
                "rule": "Ass",
                "status": "rule",
                "note": "",
                "pre": [
                 "s &lt; 3 ∧ r + 1 ≤ 2",
                 "<span class=\"nm\" data-def=\"Lad\">Ladder</span>(s, r + 1)"
                ],
                "post": [
                 "s &lt; 3",
                 "<span class=\"nm\" data-def=\"Lad\">Ladder</span>(s, r)"
                ],
                "prog": "r := r + 1",
                "lines": [
                 7
                ],
                "marks": {
                 "pre": [
                  "s &lt; 3 ∧ <span class=\"sb\">r + 1</span> ≤ 2",
                  "<span class=\"nm\" data-def=\"Lad\">Ladder</span>(s, <span class=\"sb\">r + 1</span>)"
                 ],
                 "post": [
                  "s &lt; 3",
                  "<span class=\"nm\" data-def=\"Lad\">Ladder</span>(s, <span class=\"sbx\">r</span>)"
                 ],
                 "subst": "[<span class=\"sb\">r + 1</span>/<span class=\"sbx\">r</span>]"
                },
                "kids": []
               }
              ]
             },
             {
              "id": "n30_seqconseq",
              "rule": "Seq + Conseq",
              "status": "rule",
              "note": "",
              "pre": [
               "s &lt; 3 ∧ r &lt; 2 − s ∧ 2 ∸ s ∸ r = z2",
               "I"
              ],
              "post": [
               "2 ∸ s ∸ r &lt; z2",
               "I"
              ],
              "prog": "<span class=\"nm\" data-def=\"CR\">C(R<sub>r + 2</sub>)</span>[q[s], q[s + 1 + r]]; r := r + 1",
              "lines": [
               6,
               7
              ],
              "kids": [
               {
                "id": "n29_ent",
                "rule": "Conseq",
                "status": "checked",
                "note": "classical: Z3; quantum: equal for r=0, s=0 (SymPy); equal for r=0, s=1 (SymPy); equal for r=1, s=0 (SymPy)",
                "entail": true,
                "lhs": [
                 "s &lt; 3 ∧ r &lt; 2 − s ∧ 2 ∸ s ∸ r = z2",
                 "I"
                ],
                "rhs": [
                 "2 ∸ s ∸ (r + 1) &lt; z2 ∧ r + 1 ≤ 2",
                 "<span class=\"nm\" data-def=\"CR\">C(R<sub>r + 2</sub>)</span>[q[s], q[s + 1 + r]]<sup>†</sup>I<span class=\"nm\" data-def=\"CR\">C(R<sub>r + 2</sub>)</span>[q[s], q[s + 1 + r]]"
                ],
                "lines": [],
                "kids": []
               },
               {
                "id": "n28_dist",
                "rule": "Dist",
                "status": "checked",
                "note": "different qubits: Z3",
                "entail": true,
                "lhs": [
                 "s &lt; 3 ∧ r &lt; 2 − s ∧ 2 ∸ s ∸ r = z2",
                 ""
                ],
                "rhs": [
                 "Dist(q[s], q[s + 1 + r])",
                 ""
                ],
                "lines": [],
                "kids": []
               },
               {
                "id": "n26_uni",
                "rule": "Uni",
                "status": "rule",
                "note": "",
                "pre": [
                 "2 ∸ s ∸ (r + 1) &lt; z2 ∧ r + 1 ≤ 2",
                 "<span class=\"nm\" data-def=\"CR\">C(R<sub>r + 2</sub>)</span>[q[s], q[s + 1 + r]]<sup>†</sup>I<span class=\"nm\" data-def=\"CR\">C(R<sub>r + 2</sub>)</span>[q[s], q[s + 1 + r]]"
                ],
                "post": [
                 "2 ∸ s ∸ (r + 1) &lt; z2 ∧ r + 1 ≤ 2",
                 "I"
                ],
                "prog": "<span class=\"nm\" data-def=\"CR\">C(R<sub>r + 2</sub>)</span>[q[s], q[s + 1 + r]]",
                "lines": [
                 6
                ],
                "kids": []
               },
               {
                "id": "n25_ass",
                "rule": "Ass",
                "status": "rule",
                "note": "",
                "pre": [
                 "2 ∸ s ∸ (r + 1) &lt; z2 ∧ r + 1 ≤ 2",
                 "I"
                ],
                "post": [
                 "2 ∸ s ∸ r &lt; z2",
                 "I"
                ],
                "prog": "r := r + 1",
                "lines": [
                 7
                ],
                "marks": {
                 "pre": [
                  "2 ∸ s ∸ <span class=\"sb\">(r + 1)</span> &lt; z2 ∧ <span class=\"sb\">r + 1</span> ≤ 2",
                  "I"
                 ],
                 "post": [
                  "2 ∸ s ∸ <span class=\"sbx\">r</span> &lt; z2",
                  "I"
                 ],
                 "subst": "[<span class=\"sb\">r + 1</span>/<span class=\"sbx\">r</span>]"
                },
                "kids": []
               }
              ]
             },
             {
              "id": "n31_ent",
              "rule": "arith",
              "status": "checked",
              "note": "classical: Z3; quantum: same predicate",
              "entail": true,
              "lhs": [
               "s &lt; 3",
               "I"
              ],
              "rhs": [
               "2 ∸ s ∸ r ≥ 0",
               "I"
              ],
              "lines": [],
              "kids": []
             }
            ]
           },
           {
            "id": "n33_ent",
            "rule": "Conseq",
            "status": "checked",
            "note": "classical: Z3; quantum: equal for r=0, s=2, x0=0, x1=0, x2=0 (SymPy); equal for r=0, s=2, x0=0, x1=0, x2=1 (SymPy); equal for r=0, s=2, x0=0, x1=1, x2=0 (SymPy); equal for r=0, s=2, x0=0, x1=1, x2=1 (SymPy); equal for r=0, s=2, x0=1, x1=0, x2=0 (SymPy); equal for r=0, s=2, x0=1, x1=0, x2=1 (SymPy); equal for r=0, s=2, x0=1, x1=1, x2=0 (SymPy); equal for r=0, s=2, x0=1, x1=1, x2=1 (SymPy); equal for r=1, s=1, x0=0, x1=0, x2=0 (SymPy); equal for r=1, s=1, x0=0, x1=0, x2=1 (SymPy); equal for r=1, s=1, x0=0, x1=1, x2=0 (SymPy); equal for r=1, s=1, x0=0, x1=1, x2=1 (SymPy); equal for r=1, s=1, x0=1, x1=0, x2=0 (SymPy); equal for r=1, s=1, x0=1, x1=0, x2=1 (SymPy); equal for r=1, s=1, x0=1, x1=1, x2=0 (SymPy); equal for r=1, s=1, x0=1, x1=1, x2=1 (SymPy); equal for r=1, s=2, x0=0, x1=0, x2=0 (SymPy); equal for r=1, s=2, x0=0, x1=0, x2=1 (SymPy); equal for r=1, s=2, x0=0, x1=1, x2=0 (SymPy); equal for r=1, s=2, x0=0, x1=1, x2=1 (SymPy); equal for r=1, s=2, x0=1, x1=0, x2=0 (SymPy); equal for r=1, s=2, x0=1, x1=0, x2=1 (SymPy); equal for r=1, s=2, x0=1, x1=1, x2=0 (SymPy); equal for r=1, s=2, x0=1, x1=1, x2=1 (SymPy); equal for r=2, s=0, x0=0, x1=0, x2=0 (SymPy); equal for r=2, s=0, x0=0, x1=0, x2=1 (SymPy); equal for r=2, s=0, x0=0, x1=1, x2=0 (SymPy); equal for r=2, s=0, x0=0, x1=1, x2=1 (SymPy); equal for r=2, s=0, x0=1, x1=0, x2=0 (SymPy); equal for r=2, s=0, x0=1, x1=0, x2=1 (SymPy); equal for r=2, s=0, x0=1, x1=1, x2=0 (SymPy); equal for r=2, s=0, x0=1, x1=1, x2=1 (SymPy); equal for r=2, s=1, x0=0, x1=0, x2=0 (SymPy); equal for r=2, s=1, x0=0, x1=0, x2=1 (SymPy); equal for r=2, s=1, x0=0, x1=1, x2=0 (SymPy); equal for r=2, s=1, x0=0, x1=1, x2=1 (SymPy); equal for r=2, s=1, x0=1, x1=0, x2=0 (SymPy); equal for r=2, s=1, x0=1, x1=0, x2=1 (SymPy); equal for r=2, s=1, x0=1, x1=1, x2=0 (SymPy); equal for r=2, s=1, x0=1, x1=1, x2=1 (SymPy); equal for r=2, s=2, x0=0, x1=0, x2=0 (SymPy); equal for r=2, s=2, x0=0, x1=0, x2=1 (SymPy); equal for r=2, s=2, x0=0, x1=1, x2=0 (SymPy); equal for r=2, s=2, x0=0, x1=1, x2=1 (SymPy); equal for r=2, s=2, x0=1, x1=0, x2=0 (SymPy); equal for r=2, s=2, x0=1, x1=0, x2=1 (SymPy); equal for r=2, s=2, x0=1, x1=1, x2=0 (SymPy); equal for r=2, s=2, x0=1, x1=1, x2=1 (SymPy)",
            "entail": true,
            "lhs": [
             "s &lt; 3 ∧ ¬(r &lt; 2 − s)",
             "<span class=\"nm\" data-def=\"Lad\">Ladder</span>(s, r)"
            ],
            "rhs": [
             "s + 1 ≤ 3",
             "<span class=\"nm\" data-def=\"Stage\">Stage</span>(s + 1)"
            ],
            "lines": [],
            "kids": []
           }
          ]
         },
         {
          "id": "n18_ass",
          "rule": "Ass",
          "status": "rule",
          "note": "",
          "pre": [
           "s + 1 ≤ 3",
           "<span class=\"nm\" data-def=\"Stage\">Stage</span>(s + 1)"
          ],
          "post": [
           "true",
           "<span class=\"nm\" data-def=\"Stage\">Stage</span>(s)"
          ],
          "prog": "s := s + 1",
          "lines": [
           9
          ],
          "marks": {
           "pre": [
            "<span class=\"sb\">s + 1</span> ≤ 3",
            "<span class=\"nm\" data-def=\"Stage\">Stage</span>(<span class=\"sb\">s + 1</span>)"
           ],
           "post": [
            "true",
            "<span class=\"nm\" data-def=\"Stage\">Stage</span>(<span class=\"sbx\">s</span>)"
           ],
           "subst": "[<span class=\"sb\">s + 1</span>/<span class=\"sbx\">s</span>]"
          },
          "kids": []
         }
        ]
       },
       {
        "id": "n61_seqconseq",
        "rule": "Seq + Conseq",
        "status": "rule",
        "note": "",
        "pre": [
         "s &lt; 3 ∧ 3 ∸ s = z3",
         "I"
        ],
        "post": [
         "3 ∸ s &lt; z3",
         "I"
        ],
        "prog": "H[q[s]]; r := 0; <b>while</b> r &lt; 2 − s <b>do</b> <span class=\"sub\"><span class=\"nm\" data-def=\"CR\">C(R<sub>r + 2</sub>)</span>[q[s], q[s + 1 + r]]; r := r + 1</span> <b>od</b>; s := s + 1",
        "lines": [
         3,
         4,
         5,
         6,
         7,
         8,
         9
        ],
        "kids": [
         {
          "id": "n60_ent",
          "rule": "Conseq",
          "status": "checked",
          "note": "classical: Z3; quantum: equal for s=0 (SymPy); equal for s=1 (SymPy); equal for s=2 (SymPy)",
          "entail": true,
          "lhs": [
           "s &lt; 3 ∧ 3 ∸ s = z3",
           "I"
          ],
          "rhs": [
           "s &lt; 3 ∧ 3 ∸ (s + 1) &lt; z3 ∧ s + 1 ≤ 3",
           "H[q[s]]<sup>†</sup>IH[q[s]]"
          ],
          "lines": [],
          "kids": []
         },
         {
          "id": "n58_uni",
          "rule": "Uni",
          "status": "rule",
          "note": "",
          "pre": [
           "s &lt; 3 ∧ 3 ∸ (s + 1) &lt; z3 ∧ s + 1 ≤ 3",
           "H[q[s]]<sup>†</sup>IH[q[s]]"
          ],
          "post": [
           "s &lt; 3 ∧ 3 ∸ (s + 1) &lt; z3 ∧ s + 1 ≤ 3",
           "I"
          ],
          "prog": "H[q[s]]",
          "lines": [
           3
          ],
          "kids": []
         },
         {
          "id": "n57_ass",
          "rule": "Ass",
          "status": "rule",
          "note": "",
          "pre": [
           "s &lt; 3 ∧ 3 ∸ (s + 1) &lt; z3 ∧ s + 1 ≤ 3",
           "I"
          ],
          "post": [
           "s &lt; 3 ∧ 3 ∸ (s + 1) &lt; z3 ∧ s + 1 ≤ 3",
           "I"
          ],
          "prog": "r := 0",
          "lines": [
           4
          ],
          "kids": []
         },
         {
          "id": "n56_conseq",
          "rule": "Conseq",
          "status": "rule",
          "note": "",
          "pre": [
           "s &lt; 3 ∧ 3 ∸ (s + 1) &lt; z3 ∧ s + 1 ≤ 3",
           "I"
          ],
          "post": [
           "3 ∸ (s + 1) &lt; z3 ∧ s + 1 ≤ 3",
           "I"
          ],
          "prog": "<b>while</b> r &lt; 2 − s <b>do</b> <span class=\"sub\"><span class=\"nm\" data-def=\"CR\">C(R<sub>r + 2</sub>)</span>[q[s], q[s + 1 + r]]; r := r + 1</span> <b>od</b>",
          "lines": [
           5,
           6,
           7,
           8
          ],
          "kids": [
           {
            "id": "n54_looptot",
            "rule": "Loop-tot",
            "status": "rule",
            "note": "",
            "pre": [
             "s &lt; 3 ∧ 3 ∸ (s + 1) &lt; z3 ∧ s + 1 ≤ 3",
             "I"
            ],
            "post": [
             "s &lt; 3 ∧ 3 ∸ (s + 1) &lt; z3 ∧ s + 1 ≤ 3 ∧ ¬(r &lt; 2 − s)",
             "I"
            ],
            "prog": "<b>while</b> r &lt; 2 − s <b>do</b> <span class=\"sub\"><span class=\"nm\" data-def=\"CR\">C(R<sub>r + 2</sub>)</span>[q[s], q[s + 1 + r]]; r := r + 1</span> <b>od</b>",
            "lines": [
             5,
             6,
             7,
             8
            ],
            "kids": [
             {
              "id": "n46_seqconseq",
              "rule": "Seq + Conseq",
              "status": "rule",
              "note": "",
              "pre": [
               "s &lt; 3 ∧ 3 ∸ (s + 1) &lt; z3 ∧ s + 1 ≤ 3 ∧ r &lt; 2 − s",
               "I"
              ],
              "post": [
               "s &lt; 3 ∧ 3 ∸ (s + 1) &lt; z3 ∧ s + 1 ≤ 3",
               "I"
              ],
              "prog": "<span class=\"nm\" data-def=\"CR\">C(R<sub>r + 2</sub>)</span>[q[s], q[s + 1 + r]]; r := r + 1",
              "lines": [
               6,
               7
              ],
              "kids": [
               {
                "id": "n45_ent",
                "rule": "Conseq",
                "status": "checked",
                "note": "classical: Z3; quantum: equal for r=0, s=0 (SymPy); equal for r=0, s=1 (SymPy); equal for r=1, s=0 (SymPy)",
                "entail": true,
                "lhs": [
                 "s &lt; 3 ∧ 3 ∸ (s + 1) &lt; z3 ∧ s + 1 ≤ 3 ∧ r &lt; 2 − s",
                 "I"
                ],
                "rhs": [
                 "s &lt; 3 ∧ 3 ∸ (s + 1) &lt; z3 ∧ s + 1 ≤ 3 ∧ r + 1 ≤ 2",
                 "<span class=\"nm\" data-def=\"CR\">C(R<sub>r + 2</sub>)</span>[q[s], q[s + 1 + r]]<sup>†</sup>I<span class=\"nm\" data-def=\"CR\">C(R<sub>r + 2</sub>)</span>[q[s], q[s + 1 + r]]"
                ],
                "lines": [],
                "kids": []
               },
               {
                "id": "n44_dist",
                "rule": "Dist",
                "status": "checked",
                "note": "different qubits: Z3",
                "entail": true,
                "lhs": [
                 "s &lt; 3 ∧ 3 ∸ (s + 1) &lt; z3 ∧ s + 1 ≤ 3 ∧ r &lt; 2 − s",
                 ""
                ],
                "rhs": [
                 "Dist(q[s], q[s + 1 + r])",
                 ""
                ],
                "lines": [],
                "kids": []
               },
               {
                "id": "n42_uni",
                "rule": "Uni",
                "status": "rule",
                "note": "",
                "pre": [
                 "s &lt; 3 ∧ 3 ∸ (s + 1) &lt; z3 ∧ s + 1 ≤ 3 ∧ r + 1 ≤ 2",
                 "<span class=\"nm\" data-def=\"CR\">C(R<sub>r + 2</sub>)</span>[q[s], q[s + 1 + r]]<sup>†</sup>I<span class=\"nm\" data-def=\"CR\">C(R<sub>r + 2</sub>)</span>[q[s], q[s + 1 + r]]"
                ],
                "post": [
                 "s &lt; 3 ∧ 3 ∸ (s + 1) &lt; z3 ∧ s + 1 ≤ 3 ∧ r + 1 ≤ 2",
                 "I"
                ],
                "prog": "<span class=\"nm\" data-def=\"CR\">C(R<sub>r + 2</sub>)</span>[q[s], q[s + 1 + r]]",
                "lines": [
                 6
                ],
                "kids": []
               },
               {
                "id": "n41_ass",
                "rule": "Ass",
                "status": "rule",
                "note": "",
                "pre": [
                 "s &lt; 3 ∧ 3 ∸ (s + 1) &lt; z3 ∧ s + 1 ≤ 3 ∧ r + 1 ≤ 2",
                 "I"
                ],
                "post": [
                 "s &lt; 3 ∧ 3 ∸ (s + 1) &lt; z3 ∧ s + 1 ≤ 3",
                 "I"
                ],
                "prog": "r := r + 1",
                "lines": [
                 7
                ],
                "kids": []
               }
              ]
             },
             {
              "id": "n52_seqconseq",
              "rule": "Seq + Conseq",
              "status": "rule",
              "note": "",
              "pre": [
               "s &lt; 3 ∧ 3 ∸ (s + 1) &lt; z3 ∧ s + 1 ≤ 3 ∧ r &lt; 2 − s ∧ 2 ∸ s ∸ r = z4",
               "I"
              ],
              "post": [
               "2 ∸ s ∸ r &lt; z4",
               "I"
              ],
              "prog": "<span class=\"nm\" data-def=\"CR\">C(R<sub>r + 2</sub>)</span>[q[s], q[s + 1 + r]]; r := r + 1",
              "lines": [
               6,
               7
              ],
              "kids": [
               {
                "id": "n51_ent",
                "rule": "Conseq",
                "status": "checked",
                "note": "classical: Z3; quantum: equal for r=0, s=0 (SymPy); equal for r=0, s=1 (SymPy); equal for r=1, s=0 (SymPy)",
                "entail": true,
                "lhs": [
                 "s &lt; 3 ∧ 3 ∸ (s + 1) &lt; z3 ∧ s + 1 ≤ 3 ∧ r &lt; 2 − s ∧ 2 ∸ s ∸ r = z4",
                 "I"
                ],
                "rhs": [
                 "2 ∸ s ∸ (r + 1) &lt; z4 ∧ r + 1 ≤ 2",
                 "<span class=\"nm\" data-def=\"CR\">C(R<sub>r + 2</sub>)</span>[q[s], q[s + 1 + r]]<sup>†</sup>I<span class=\"nm\" data-def=\"CR\">C(R<sub>r + 2</sub>)</span>[q[s], q[s + 1 + r]]"
                ],
                "lines": [],
                "kids": []
               },
               {
                "id": "n50_dist",
                "rule": "Dist",
                "status": "checked",
                "note": "different qubits: Z3",
                "entail": true,
                "lhs": [
                 "s &lt; 3 ∧ 3 ∸ (s + 1) &lt; z3 ∧ s + 1 ≤ 3 ∧ r &lt; 2 − s ∧ 2 ∸ s ∸ r = z4",
                 ""
                ],
                "rhs": [
                 "Dist(q[s], q[s + 1 + r])",
                 ""
                ],
                "lines": [],
                "kids": []
               },
               {
                "id": "n48_uni",
                "rule": "Uni",
                "status": "rule",
                "note": "",
                "pre": [
                 "2 ∸ s ∸ (r + 1) &lt; z4 ∧ r + 1 ≤ 2",
                 "<span class=\"nm\" data-def=\"CR\">C(R<sub>r + 2</sub>)</span>[q[s], q[s + 1 + r]]<sup>†</sup>I<span class=\"nm\" data-def=\"CR\">C(R<sub>r + 2</sub>)</span>[q[s], q[s + 1 + r]]"
                ],
                "post": [
                 "2 ∸ s ∸ (r + 1) &lt; z4 ∧ r + 1 ≤ 2",
                 "I"
                ],
                "prog": "<span class=\"nm\" data-def=\"CR\">C(R<sub>r + 2</sub>)</span>[q[s], q[s + 1 + r]]",
                "lines": [
                 6
                ],
                "kids": []
               },
               {
                "id": "n47_ass",
                "rule": "Ass",
                "status": "rule",
                "note": "",
                "pre": [
                 "2 ∸ s ∸ (r + 1) &lt; z4 ∧ r + 1 ≤ 2",
                 "I"
                ],
                "post": [
                 "2 ∸ s ∸ r &lt; z4",
                 "I"
                ],
                "prog": "r := r + 1",
                "lines": [
                 7
                ],
                "marks": {
                 "pre": [
                  "2 ∸ s ∸ <span class=\"sb\">(r + 1)</span> &lt; z4 ∧ <span class=\"sb\">r + 1</span> ≤ 2",
                  "I"
                 ],
                 "post": [
                  "2 ∸ s ∸ <span class=\"sbx\">r</span> &lt; z4",
                  "I"
                 ],
                 "subst": "[<span class=\"sb\">r + 1</span>/<span class=\"sbx\">r</span>]"
                },
                "kids": []
               }
              ]
             },
             {
              "id": "n53_ent",
              "rule": "arith",
              "status": "checked",
              "note": "classical: Z3; quantum: same predicate",
              "entail": true,
              "lhs": [
               "s &lt; 3 ∧ 3 ∸ (s + 1) &lt; z3 ∧ s + 1 ≤ 3",
               "I"
              ],
              "rhs": [
               "2 ∸ s ∸ r ≥ 0",
               "I"
              ],
              "lines": [],
              "kids": []
             }
            ]
           },
           {
            "id": "n55_ent",
            "rule": "Conseq",
            "status": "checked",
            "note": "classical: Z3; quantum: same predicate",
            "entail": true,
            "lhs": [
             "s &lt; 3 ∧ 3 ∸ (s + 1) &lt; z3 ∧ s + 1 ≤ 3 ∧ ¬(r &lt; 2 − s)",
             "I"
            ],
            "rhs": [
             "3 ∸ (s + 1) &lt; z3 ∧ s + 1 ≤ 3",
             "I"
            ],
            "lines": [],
            "kids": []
           }
          ]
         },
         {
          "id": "n40_ass",
          "rule": "Ass",
          "status": "rule",
          "note": "",
          "pre": [
           "3 ∸ (s + 1) &lt; z3 ∧ s + 1 ≤ 3",
           "I"
          ],
          "post": [
           "3 ∸ s &lt; z3",
           "I"
          ],
          "prog": "s := s + 1",
          "lines": [
           9
          ],
          "marks": {
           "pre": [
            "3 ∸ <span class=\"sb\">(s + 1)</span> &lt; z3 ∧ <span class=\"sb\">s + 1</span> ≤ 3",
            "I"
           ],
           "post": [
            "3 ∸ <span class=\"sbx\">s</span> &lt; z3",
            "I"
           ],
           "subst": "[<span class=\"sb\">s + 1</span>/<span class=\"sbx\">s</span>]"
          },
          "kids": []
         }
        ]
       },
       {
        "id": "n62_ent",
        "rule": "arith",
        "status": "checked",
        "note": "classical: Z3; quantum: same predicate",
        "entail": true,
        "lhs": [
         "true",
         "I"
        ],
        "rhs": [
         "3 ∸ s ≥ 0",
         "I"
        ],
        "lines": [],
        "kids": []
       }
      ]
     },
     {
      "id": "n64_ent",
      "rule": "Conseq",
      "status": "checked",
      "note": "classical: Z3; quantum: equal for s=3, x0=0, x1=0, x2=0 (SymPy); equal for s=3, x0=0, x1=0, x2=1 (SymPy); equal for s=3, x0=0, x1=1, x2=0 (SymPy); equal for s=3, x0=0, x1=1, x2=1 (SymPy); equal for s=3, x0=1, x1=0, x2=0 (SymPy); equal for s=3, x0=1, x1=0, x2=1 (SymPy); equal for s=3, x0=1, x1=1, x2=0 (SymPy); equal for s=3, x0=1, x1=1, x2=1 (SymPy)",
      "entail": true,
      "lhs": [
       "¬(s &lt; 3)",
       "<span class=\"nm\" data-def=\"Stage\">Stage</span>(s)"
      ],
      "rhs": [
       "true",
       "<span class=\"nm\" data-def=\"Rev\">Rev</span>(0)"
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
     "<span class=\"nm\" data-def=\"Rev\">Rev</span>(0)"
    ],
    "post": [
     "true",
     "<span class=\"nm\" data-def=\"Rev\">Rev</span>(s)"
    ],
    "prog": "s := 0",
    "lines": [
     11
    ],
    "marks": {
     "pre": [
      "true",
      "<span class=\"nm\" data-def=\"Rev\">Rev</span>(<span class=\"sb\">0</span>)"
     ],
     "post": [
      "true",
      "<span class=\"nm\" data-def=\"Rev\">Rev</span>(<span class=\"sbx\">s</span>)"
     ],
     "subst": "[<span class=\"sb\">0</span>/<span class=\"sbx\">s</span>]"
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
     "<span class=\"nm\" data-def=\"Rev\">Rev</span>(s)"
    ],
    "post": [
     "true",
     "|<span class=\"nm\" data-def=\"Out\">QFT x</span>⟩⟨QFT x|"
    ],
    "prog": "<b>while</b> s &lt; 1 <b>do</b> <span class=\"sub\"><span class=\"nm\" data-def=\"SWAP\">SWAP</span>[q[s], q[2 − s]]; s := s + 1</span> <b>od</b>",
    "lines": [
     12,
     13,
     14,
     15
    ],
    "kids": [
     {
      "id": "n14_looptot",
      "rule": "Loop-tot",
      "status": "rule",
      "note": "",
      "pre": [
       "true",
       "<span class=\"nm\" data-def=\"Rev\">Rev</span>(s)"
      ],
      "post": [
       "¬(s &lt; 1)",
       "<span class=\"nm\" data-def=\"Rev\">Rev</span>(s)"
      ],
      "prog": "<b>while</b> s &lt; 1 <b>do</b> <span class=\"sub\"><span class=\"nm\" data-def=\"SWAP\">SWAP</span>[q[s], q[2 − s]]; s := s + 1</span> <b>od</b>",
      "lines": [
       12,
       13,
       14,
       15
      ],
      "kids": [
       {
        "id": "n6_seqconseq",
        "rule": "Seq + Conseq",
        "status": "rule",
        "note": "",
        "pre": [
         "s &lt; 1",
         "<span class=\"nm\" data-def=\"Rev\">Rev</span>(s)"
        ],
        "post": [
         "true",
         "<span class=\"nm\" data-def=\"Rev\">Rev</span>(s)"
        ],
        "prog": "<span class=\"nm\" data-def=\"SWAP\">SWAP</span>[q[s], q[2 − s]]; s := s + 1",
        "lines": [
         13,
         14
        ],
        "kids": [
         {
          "id": "n5_ent",
          "rule": "Conseq",
          "status": "checked",
          "note": "classical: Z3; quantum: equal for s=0, x0=0, x1=0, x2=0 (SymPy); equal for s=0, x0=0, x1=0, x2=1 (SymPy); equal for s=0, x0=0, x1=1, x2=0 (SymPy); equal for s=0, x0=0, x1=1, x2=1 (SymPy); equal for s=0, x0=1, x1=0, x2=0 (SymPy); equal for s=0, x0=1, x1=0, x2=1 (SymPy); equal for s=0, x0=1, x1=1, x2=0 (SymPy); equal for s=0, x0=1, x1=1, x2=1 (SymPy)",
          "entail": true,
          "lhs": [
           "s &lt; 1",
           "<span class=\"nm\" data-def=\"Rev\">Rev</span>(s)"
          ],
          "rhs": [
           "s + 1 ≤ 3",
           "<span class=\"nm\" data-def=\"SWAP\">SWAP</span>[q[s], q[2 − s]]<sup>†</sup>(<span class=\"sub\"><span class=\"nm\" data-def=\"Rev\">Rev</span>(s + 1)</span>)<span class=\"nm\" data-def=\"SWAP\">SWAP</span>[q[s], q[2 − s]]"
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
           "s &lt; 1",
           ""
          ],
          "rhs": [
           "Dist(q[s], q[2 − s])",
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
           "s + 1 ≤ 3",
           "<span class=\"nm\" data-def=\"SWAP\">SWAP</span>[q[s], q[2 − s]]<sup>†</sup>(<span class=\"sub\"><span class=\"nm\" data-def=\"Rev\">Rev</span>(s + 1)</span>)<span class=\"nm\" data-def=\"SWAP\">SWAP</span>[q[s], q[2 − s]]"
          ],
          "post": [
           "s + 1 ≤ 3",
           "<span class=\"nm\" data-def=\"Rev\">Rev</span>(s + 1)"
          ],
          "prog": "<span class=\"nm\" data-def=\"SWAP\">SWAP</span>[q[s], q[2 − s]]",
          "lines": [
           13
          ],
          "kids": []
         },
         {
          "id": "n1_ass",
          "rule": "Ass",
          "status": "rule",
          "note": "",
          "pre": [
           "s + 1 ≤ 3",
           "<span class=\"nm\" data-def=\"Rev\">Rev</span>(s + 1)"
          ],
          "post": [
           "true",
           "<span class=\"nm\" data-def=\"Rev\">Rev</span>(s)"
          ],
          "prog": "s := s + 1",
          "lines": [
           14
          ],
          "marks": {
           "pre": [
            "<span class=\"sb\">s + 1</span> ≤ 3",
            "<span class=\"nm\" data-def=\"Rev\">Rev</span>(<span class=\"sb\">s + 1</span>)"
           ],
           "post": [
            "true",
            "<span class=\"nm\" data-def=\"Rev\">Rev</span>(<span class=\"sbx\">s</span>)"
           ],
           "subst": "[<span class=\"sb\">s + 1</span>/<span class=\"sbx\">s</span>]"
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
         "s &lt; 1 ∧ 1 ∸ s = z1",
         "I"
        ],
        "post": [
         "1 ∸ s &lt; z1",
         "I"
        ],
        "prog": "<span class=\"nm\" data-def=\"SWAP\">SWAP</span>[q[s], q[2 − s]]; s := s + 1",
        "lines": [
         13,
         14
        ],
        "kids": [
         {
          "id": "n11_ent",
          "rule": "Conseq",
          "status": "checked",
          "note": "classical: Z3; quantum: equal for s=0 (SymPy)",
          "entail": true,
          "lhs": [
           "s &lt; 1 ∧ 1 ∸ s = z1",
           "I"
          ],
          "rhs": [
           "1 ∸ (s + 1) &lt; z1 ∧ s + 1 ≤ 3",
           "<span class=\"nm\" data-def=\"SWAP\">SWAP</span>[q[s], q[2 − s]]<sup>†</sup>I<span class=\"nm\" data-def=\"SWAP\">SWAP</span>[q[s], q[2 − s]]"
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
           "s &lt; 1 ∧ 1 ∸ s = z1",
           ""
          ],
          "rhs": [
           "Dist(q[s], q[2 − s])",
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
           "1 ∸ (s + 1) &lt; z1 ∧ s + 1 ≤ 3",
           "<span class=\"nm\" data-def=\"SWAP\">SWAP</span>[q[s], q[2 − s]]<sup>†</sup>I<span class=\"nm\" data-def=\"SWAP\">SWAP</span>[q[s], q[2 − s]]"
          ],
          "post": [
           "1 ∸ (s + 1) &lt; z1 ∧ s + 1 ≤ 3",
           "I"
          ],
          "prog": "<span class=\"nm\" data-def=\"SWAP\">SWAP</span>[q[s], q[2 − s]]",
          "lines": [
           13
          ],
          "kids": []
         },
         {
          "id": "n7_ass",
          "rule": "Ass",
          "status": "rule",
          "note": "",
          "pre": [
           "1 ∸ (s + 1) &lt; z1 ∧ s + 1 ≤ 3",
           "I"
          ],
          "post": [
           "1 ∸ s &lt; z1",
           "I"
          ],
          "prog": "s := s + 1",
          "lines": [
           14
          ],
          "marks": {
           "pre": [
            "1 ∸ <span class=\"sb\">(s + 1)</span> &lt; z1 ∧ <span class=\"sb\">s + 1</span> ≤ 3",
            "I"
           ],
           "post": [
            "1 ∸ <span class=\"sbx\">s</span> &lt; z1",
            "I"
           ],
           "subst": "[<span class=\"sb\">s + 1</span>/<span class=\"sbx\">s</span>]"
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
         "1 ∸ s ≥ 0",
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
      "note": "classical: Z3; quantum: equal for s=1, x0=0, x1=0, x2=0 (SymPy); equal for s=1, x0=0, x1=0, x2=1 (SymPy); equal for s=1, x0=0, x1=1, x2=0 (SymPy); equal for s=1, x0=0, x1=1, x2=1 (SymPy); equal for s=1, x0=1, x1=0, x2=0 (SymPy); equal for s=1, x0=1, x1=0, x2=1 (SymPy); equal for s=1, x0=1, x1=1, x2=0 (SymPy); equal for s=1, x0=1, x1=1, x2=1 (SymPy); equal for s=2, x0=0, x1=0, x2=0 (SymPy); equal for s=2, x0=0, x1=0, x2=1 (SymPy); equal for s=2, x0=0, x1=1, x2=0 (SymPy); equal for s=2, x0=0, x1=1, x2=1 (SymPy); equal for s=2, x0=1, x1=0, x2=0 (SymPy); equal for s=2, x0=1, x1=0, x2=1 (SymPy); equal for s=2, x0=1, x1=1, x2=0 (SymPy); equal for s=2, x0=1, x1=1, x2=1 (SymPy); equal for s=3, x0=0, x1=0, x2=0 (SymPy); equal for s=3, x0=0, x1=0, x2=1 (SymPy); equal for s=3, x0=0, x1=1, x2=0 (SymPy); equal for s=3, x0=0, x1=1, x2=1 (SymPy); equal for s=3, x0=1, x1=0, x2=0 (SymPy); equal for s=3, x0=1, x1=0, x2=1 (SymPy); equal for s=3, x0=1, x1=1, x2=0 (SymPy); equal for s=3, x0=1, x1=1, x2=1 (SymPy)",
      "entail": true,
      "lhs": [
       "¬(s &lt; 1)",
       "<span class=\"nm\" data-def=\"Rev\">Rev</span>(s)"
      ],
      "rhs": [
       "true",
       "|<span class=\"nm\" data-def=\"Out\">QFT x</span>⟩⟨QFT x|"
      ],
      "lines": [],
      "kids": []
     }
    ]
   }
  ]
 },
 "counts": {
  "rule": 37,
  "checked": 23
 },
 "matrixNotes": [],
 "states": {
  "pre": {
   "q[0]": "|<span class=\"nm\" data-def=\"x\">x₀</span>⟩",
   "q[1]": "|<span class=\"nm\" data-def=\"x\">x₁</span>⟩",
   "q[2]": "|<span class=\"nm\" data-def=\"x\">x₂</span>⟩"
  },
  "1": {
   "q[0]": "|<span class=\"nm\" data-def=\"x\">x₀</span>⟩",
   "q[1]": "|<span class=\"nm\" data-def=\"x\">x₁</span>⟩",
   "q[2]": "|<span class=\"nm\" data-def=\"x\">x₂</span>⟩"
  },
  "2": {
   "q[0]": "|<span class=\"nm\" data-def=\"x\">x₀</span>⟩",
   "q[1]": "|<span class=\"nm\" data-def=\"x\">x₁</span>⟩",
   "q[2]": "|<span class=\"nm\" data-def=\"x\">x₂</span>⟩"
  },
  "3": {
   "q[0]": "<span class=\"nm\" data-def=\"ph\">ph</span>(0.x₀)",
   "q[1]": "|<span class=\"nm\" data-def=\"x\">x₁</span>⟩",
   "q[2]": "|<span class=\"nm\" data-def=\"x\">x₂</span>⟩"
  },
  "4": {
   "q[0]": "<span class=\"nm\" data-def=\"ph\">ph</span>(0.x₀)",
   "q[1]": "|<span class=\"nm\" data-def=\"x\">x₁</span>⟩",
   "q[2]": "|<span class=\"nm\" data-def=\"x\">x₂</span>⟩"
  },
  "5": {
   "q[0]": "<span class=\"nm\" data-def=\"ph\">ph</span>(0.x₀)",
   "q[1]": "|<span class=\"nm\" data-def=\"x\">x₁</span>⟩",
   "q[2]": "|<span class=\"nm\" data-def=\"x\">x₂</span>⟩"
  },
  "6": {
   "q[0]": "<span class=\"nm\" data-def=\"ph\">ph</span>(0.x₀x₁)",
   "q[1]": "|<span class=\"nm\" data-def=\"x\">x₁</span>⟩",
   "q[2]": "|<span class=\"nm\" data-def=\"x\">x₂</span>⟩"
  },
  "7": {
   "q[0]": "<span class=\"nm\" data-def=\"ph\">ph</span>(0.x₀x₁)",
   "q[1]": "|<span class=\"nm\" data-def=\"x\">x₁</span>⟩",
   "q[2]": "|<span class=\"nm\" data-def=\"x\">x₂</span>⟩"
  },
  "8": {
   "q[0]": "<span class=\"nm\" data-def=\"ph\">ph</span>(0.x₀x₁x₂)",
   "q[1]": "|<span class=\"nm\" data-def=\"x\">x₁</span>⟩",
   "q[2]": "|<span class=\"nm\" data-def=\"x\">x₂</span>⟩"
  },
  "9": {
   "q[0]": "<span class=\"nm\" data-def=\"ph\">ph</span>(0.x₀x₁x₂)",
   "q[1]": "|<span class=\"nm\" data-def=\"x\">x₁</span>⟩",
   "q[2]": "|<span class=\"nm\" data-def=\"x\">x₂</span>⟩"
  },
  "10": {
   "q[0]": "<span class=\"nm\" data-def=\"ph\">ph</span>(0.x₀x₁x₂)",
   "q[1]": "<span class=\"nm\" data-def=\"ph\">ph</span>(0.x₁x₂)",
   "q[2]": "<span class=\"nm\" data-def=\"ph\">ph</span>(0.x₂)"
  },
  "11": {
   "q[0]": "<span class=\"nm\" data-def=\"ph\">ph</span>(0.x₀x₁x₂)",
   "q[1]": "<span class=\"nm\" data-def=\"ph\">ph</span>(0.x₁x₂)",
   "q[2]": "<span class=\"nm\" data-def=\"ph\">ph</span>(0.x₂)"
  },
  "12": {
   "q[0]": "<span class=\"nm\" data-def=\"ph\">ph</span>(0.x₀x₁x₂)",
   "q[1]": "<span class=\"nm\" data-def=\"ph\">ph</span>(0.x₁x₂)",
   "q[2]": "<span class=\"nm\" data-def=\"ph\">ph</span>(0.x₂)"
  },
  "13": {
   "q[0]": "<span class=\"nm\" data-def=\"ph\">ph</span>(0.x₂)",
   "q[1]": "<span class=\"nm\" data-def=\"ph\">ph</span>(0.x₁x₂)",
   "q[2]": "<span class=\"nm\" data-def=\"ph\">ph</span>(0.x₀x₁x₂)"
  },
  "14": {
   "q[0]": "<span class=\"nm\" data-def=\"ph\">ph</span>(0.x₂)",
   "q[1]": "<span class=\"nm\" data-def=\"ph\">ph</span>(0.x₁x₂)",
   "q[2]": "<span class=\"nm\" data-def=\"ph\">ph</span>(0.x₀x₁x₂)"
  },
  "15": {
   "q[0]": "<span class=\"nm\" data-def=\"ph\">ph</span>(0.x₂)",
   "q[1]": "<span class=\"nm\" data-def=\"ph\">ph</span>(0.x₁x₂)",
   "q[2]": "<span class=\"nm\" data-def=\"ph\">ph</span>(0.x₀x₁x₂)"
  },
  "post": {
   "q[0]": "<span class=\"nm\" data-def=\"ph\">ph</span>(0.x₂)",
   "q[1]": "<span class=\"nm\" data-def=\"ph\">ph</span>(0.x₁x₂)",
   "q[2]": "<span class=\"nm\" data-def=\"ph\">ph</span>(0.x₀x₁x₂)"
  },
  "byEnv": {
   "3": [
    {
     "env": {
      "s": 0
     },
     "q[0]": "<span class=\"nm\" data-def=\"ph\">ph</span>(0.x₀)",
     "q[1]": "|<span class=\"nm\" data-def=\"x\">x₁</span>⟩",
     "q[2]": "|<span class=\"nm\" data-def=\"x\">x₂</span>⟩"
    },
    {
     "env": {
      "r": 2,
      "s": 1
     },
     "q[0]": "<span class=\"nm\" data-def=\"ph\">ph</span>(0.x₀x₁x₂)",
     "q[1]": "<span class=\"nm\" data-def=\"ph\">ph</span>(0.x₁)",
     "q[2]": "|<span class=\"nm\" data-def=\"x\">x₂</span>⟩"
    },
    {
     "env": {
      "r": 1,
      "s": 2
     },
     "q[0]": "<span class=\"nm\" data-def=\"ph\">ph</span>(0.x₀x₁x₂)",
     "q[1]": "<span class=\"nm\" data-def=\"ph\">ph</span>(0.x₁x₂)",
     "q[2]": "<span class=\"nm\" data-def=\"ph\">ph</span>(0.x₂)"
    }
   ],
   "6": [
    {
     "env": {
      "r": 0,
      "s": 0
     },
     "q[0]": "<span class=\"nm\" data-def=\"ph\">ph</span>(0.x₀x₁)",
     "q[1]": "|<span class=\"nm\" data-def=\"x\">x₁</span>⟩",
     "q[2]": "|<span class=\"nm\" data-def=\"x\">x₂</span>⟩"
    },
    {
     "env": {
      "r": 1,
      "s": 0
     },
     "q[0]": "<span class=\"nm\" data-def=\"ph\">ph</span>(0.x₀x₁x₂)",
     "q[1]": "|<span class=\"nm\" data-def=\"x\">x₁</span>⟩",
     "q[2]": "|<span class=\"nm\" data-def=\"x\">x₂</span>⟩"
    },
    {
     "env": {
      "r": 0,
      "s": 1
     },
     "q[0]": "<span class=\"nm\" data-def=\"ph\">ph</span>(0.x₀x₁x₂)",
     "q[1]": "<span class=\"nm\" data-def=\"ph\">ph</span>(0.x₁x₂)",
     "q[2]": "|<span class=\"nm\" data-def=\"x\">x₂</span>⟩"
    }
   ],
   "13": [
    {
     "env": {
      "r": 0,
      "s": 0
     },
     "q[0]": "<span class=\"nm\" data-def=\"ph\">ph</span>(0.x₂)",
     "q[1]": "<span class=\"nm\" data-def=\"ph\">ph</span>(0.x₁x₂)",
     "q[2]": "<span class=\"nm\" data-def=\"ph\">ph</span>(0.x₀x₁x₂)"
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
      "x₀"
     ],
     [
      [
       "q[1]"
      ],
      "Nor",
      "x₁"
     ],
     [
      [
       "q[2]"
      ],
      "Nor",
      "x₂"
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
      "x₀"
     ],
     [
      [
       "q[1]"
      ],
      "Nor",
      "x₁"
     ],
     [
      [
       "q[2]"
      ],
      "Nor",
      "x₂"
     ]
    ],
    "env": {
     "s": 0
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
      "x₀"
     ],
     [
      [
       "q[1]"
      ],
      "Nor",
      "x₁"
     ],
     [
      [
       "q[2]"
      ],
      "Nor",
      "x₂"
     ]
    ],
    "env": {
     "s": 0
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
      "0.x₀"
     ],
     [
      [
       "q[1]"
      ],
      "Nor",
      "x₁"
     ],
     [
      [
       "q[2]"
      ],
      "Nor",
      "x₂"
     ]
    ],
    "env": {
     "s": 0
    },
    "rule": [
     "G-One"
    ],
    "why": [
     "q[0] goes from Nor(x₀) to Had(0.x₀): a Hadamard-like gate on a basis state"
    ]
   },
   "4": {
    "gamma": [
     [
      [
       "q[0]"
      ],
      "Had",
      "0.x₀"
     ],
     [
      [
       "q[1]"
      ],
      "Nor",
      "x₁"
     ],
     [
      [
       "q[2]"
      ],
      "Nor",
      "x₂"
     ]
    ],
    "env": {
     "r": 0,
     "s": 0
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
      "0.x₀"
     ],
     [
      [
       "q[1]"
      ],
      "Nor",
      "x₁"
     ],
     [
      [
       "q[2]"
      ],
      "Nor",
      "x₂"
     ]
    ],
    "env": {
     "r": 0,
     "s": 0
    },
    "rule": [
     "T-While"
    ],
    "why": []
   },
   "6": {
    "gamma": [
     [
      [
       "q[0]"
      ],
      "Had",
      "0.x₀x₁"
     ],
     [
      [
       "q[1]"
      ],
      "Nor",
      "x₁"
     ],
     [
      [
       "q[2]"
      ],
      "Nor",
      "x₂"
     ]
    ],
    "env": {
     "r": 0,
     "s": 0
    },
    "rule": [
     "G-Ctrl",
     "G-One"
    ],
    "why": [
     "q[1] is Nor(x₁) and a control of the gate, so it stays Nor(x₁)",
     "q[0] goes from Had(0.x₀) to Had(0.x₀x₁): the gate maps basis states to basis states"
    ]
   },
   "7": {
    "gamma": [
     [
      [
       "q[0]"
      ],
      "Had",
      "0.x₀x₁"
     ],
     [
      [
       "q[1]"
      ],
      "Nor",
      "x₁"
     ],
     [
      [
       "q[2]"
      ],
      "Nor",
      "x₂"
     ]
    ],
    "env": {
     "r": 1,
     "s": 0
    },
    "rule": [
     "T-Assign"
    ],
    "why": []
   },
   "8": {
    "gamma": [
     [
      [
       "q[0]"
      ],
      "Had",
      "0.x₀x₁x₂"
     ],
     [
      [
       "q[1]"
      ],
      "Nor",
      "x₁"
     ],
     [
      [
       "q[2]"
      ],
      "Nor",
      "x₂"
     ]
    ],
    "env": {
     "r": 2,
     "s": 0
    }
   },
   "9": {
    "gamma": [
     [
      [
       "q[0]"
      ],
      "Had",
      "0.x₀x₁x₂"
     ],
     [
      [
       "q[1]"
      ],
      "Nor",
      "x₁"
     ],
     [
      [
       "q[2]"
      ],
      "Nor",
      "x₂"
     ]
    ],
    "env": {
     "r": 2,
     "s": 1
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
       "q[0]"
      ],
      "Had",
      "0.x₀x₁x₂"
     ],
     [
      [
       "q[1]"
      ],
      "Had",
      "0.x₁x₂"
     ],
     [
      [
       "q[2]"
      ],
      "Had",
      "0.x₂"
     ]
    ],
    "env": {
     "r": 0,
     "s": 3
    }
   },
   "11": {
    "gamma": [
     [
      [
       "q[0]"
      ],
      "Had",
      "0.x₀x₁x₂"
     ],
     [
      [
       "q[1]"
      ],
      "Had",
      "0.x₁x₂"
     ],
     [
      [
       "q[2]"
      ],
      "Had",
      "0.x₂"
     ]
    ],
    "env": {
     "r": 0,
     "s": 0
    },
    "rule": [
     "T-Assign"
    ],
    "why": []
   },
   "12": {
    "gamma": [
     [
      [
       "q[0]"
      ],
      "Had",
      "0.x₀x₁x₂"
     ],
     [
      [
       "q[1]"
      ],
      "Had",
      "0.x₁x₂"
     ],
     [
      [
       "q[2]"
      ],
      "Had",
      "0.x₂"
     ]
    ],
    "env": {
     "r": 0,
     "s": 0
    },
    "rule": [
     "T-While"
    ],
    "why": []
   },
   "13": {
    "gamma": [
     [
      [
       "q[0]"
      ],
      "Had",
      "0.x₂"
     ],
     [
      [
       "q[1]"
      ],
      "Had",
      "0.x₁x₂"
     ],
     [
      [
       "q[2]"
      ],
      "Had",
      "0.x₀x₁x₂"
     ]
    ],
    "env": {
     "r": 0,
     "s": 0
    },
    "rule": [
     "G-Perm"
    ],
    "why": [
     "the gate permutes q[0], q[2]: loci and types move with them"
    ]
   },
   "14": {
    "gamma": [
     [
      [
       "q[0]"
      ],
      "Had",
      "0.x₂"
     ],
     [
      [
       "q[1]"
      ],
      "Had",
      "0.x₁x₂"
     ],
     [
      [
       "q[2]"
      ],
      "Had",
      "0.x₀x₁x₂"
     ]
    ],
    "env": {
     "r": 0,
     "s": 1
    },
    "rule": [
     "T-Assign"
    ],
    "why": []
   },
   "15": {
    "gamma": [
     [
      [
       "q[0]"
      ],
      "Had",
      "0.x₂"
     ],
     [
      [
       "q[1]"
      ],
      "Had",
      "0.x₁x₂"
     ],
     [
      [
       "q[2]"
      ],
      "Had",
      "0.x₀x₁x₂"
     ]
    ],
    "env": {
     "r": 0,
     "s": 1
    }
   },
   "post": {
    "gamma": [
     [
      [
       "q[0]"
      ],
      "Had",
      "0.x₂"
     ],
     [
      [
       "q[1]"
      ],
      "Had",
      "0.x₁x₂"
     ],
     [
      [
       "q[2]"
      ],
      "Had",
      "0.x₀x₁x₂"
     ]
    ]
   }
  },
  "prev": {
   "1": "pre",
   "2": "1",
   "3": "2",
   "4": "3",
   "5": "4",
   "6": "5",
   "7": "6",
   "9": "8",
   "11": "10",
   "12": "11",
   "13": "12",
   "14": "13"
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
      "s": 0
     },
     "gamma": [
      [
       [
        "q[0]"
       ],
       "Nor",
       "x₀"
      ],
      [
       [
        "q[1]"
       ],
       "Nor",
       "x₁"
      ],
      [
       [
        "q[2]"
       ],
       "Nor",
       "x₂"
      ]
     ],
     "rule": [
      "T-While"
     ],
     "why": []
    },
    {
     "env": {
      "r": 2,
      "s": 1
     },
     "gamma": [
      [
       [
        "q[0]"
       ],
       "Had",
       "0.x₀x₁x₂"
      ],
      [
       [
        "q[1]"
       ],
       "Nor",
       "x₁"
      ],
      [
       [
        "q[2]"
       ],
       "Nor",
       "x₂"
      ]
     ],
     "rule": [
      "T-While"
     ],
     "why": []
    },
    {
     "env": {
      "r": 1,
      "s": 2
     },
     "gamma": [
      [
       [
        "q[0]"
       ],
       "Had",
       "0.x₀x₁x₂"
      ],
      [
       [
        "q[1]"
       ],
       "Had",
       "0.x₁x₂"
      ],
      [
       [
        "q[2]"
       ],
       "Nor",
       "x₂"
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
      "s": 0
     },
     "gamma": [
      [
       [
        "q[0]"
       ],
       "Had",
       "0.x₀"
      ],
      [
       [
        "q[1]"
       ],
       "Nor",
       "x₁"
      ],
      [
       [
        "q[2]"
       ],
       "Nor",
       "x₂"
      ]
     ],
     "rule": [
      "G-One"
     ],
     "why": [
      "q[0] goes from Nor(x₀) to Had(0.x₀): a Hadamard-like gate on a basis state"
     ]
    },
    {
     "env": {
      "r": 2,
      "s": 1
     },
     "gamma": [
      [
       [
        "q[0]"
       ],
       "Had",
       "0.x₀x₁x₂"
      ],
      [
       [
        "q[1]"
       ],
       "Had",
       "0.x₁"
      ],
      [
       [
        "q[2]"
       ],
       "Nor",
       "x₂"
      ]
     ],
     "rule": [
      "G-One"
     ],
     "why": [
      "q[1] goes from Nor(x₁) to Had(0.x₁): a Hadamard-like gate on a basis state"
     ]
    },
    {
     "env": {
      "r": 1,
      "s": 2
     },
     "gamma": [
      [
       [
        "q[0]"
       ],
       "Had",
       "0.x₀x₁x₂"
      ],
      [
       [
        "q[1]"
       ],
       "Had",
       "0.x₁x₂"
      ],
      [
       [
        "q[2]"
       ],
       "Had",
       "0.x₂"
      ]
     ],
     "rule": [
      "G-One"
     ],
     "why": [
      "q[2] goes from Nor(x₂) to Had(0.x₂): a Hadamard-like gate on a basis state"
     ]
    }
   ],
   "4": [
    {
     "env": {
      "r": 0,
      "s": 0
     },
     "gamma": [
      [
       [
        "q[0]"
       ],
       "Had",
       "0.x₀"
      ],
      [
       [
        "q[1]"
       ],
       "Nor",
       "x₁"
      ],
      [
       [
        "q[2]"
       ],
       "Nor",
       "x₂"
      ]
     ],
     "rule": [
      "T-Assign"
     ],
     "why": []
    },
    {
     "env": {
      "r": 0,
      "s": 1
     },
     "gamma": [
      [
       [
        "q[0]"
       ],
       "Had",
       "0.x₀x₁x₂"
      ],
      [
       [
        "q[1]"
       ],
       "Had",
       "0.x₁"
      ],
      [
       [
        "q[2]"
       ],
       "Nor",
       "x₂"
      ]
     ],
     "rule": [
      "T-Assign"
     ],
     "why": []
    },
    {
     "env": {
      "r": 0,
      "s": 2
     },
     "gamma": [
      [
       [
        "q[0]"
       ],
       "Had",
       "0.x₀x₁x₂"
      ],
      [
       [
        "q[1]"
       ],
       "Had",
       "0.x₁x₂"
      ],
      [
       [
        "q[2]"
       ],
       "Had",
       "0.x₂"
      ]
     ],
     "rule": [
      "T-Assign"
     ],
     "why": []
    }
   ],
   "5": [
    {
     "env": {
      "r": 0,
      "s": 0
     },
     "gamma": [
      [
       [
        "q[0]"
       ],
       "Had",
       "0.x₀"
      ],
      [
       [
        "q[1]"
       ],
       "Nor",
       "x₁"
      ],
      [
       [
        "q[2]"
       ],
       "Nor",
       "x₂"
      ]
     ],
     "rule": [
      "T-While"
     ],
     "why": []
    },
    {
     "env": {
      "r": 1,
      "s": 0
     },
     "gamma": [
      [
       [
        "q[0]"
       ],
       "Had",
       "0.x₀x₁"
      ],
      [
       [
        "q[1]"
       ],
       "Nor",
       "x₁"
      ],
      [
       [
        "q[2]"
       ],
       "Nor",
       "x₂"
      ]
     ],
     "rule": [
      "T-While"
     ],
     "why": []
    },
    {
     "env": {
      "r": 0,
      "s": 1
     },
     "gamma": [
      [
       [
        "q[0]"
       ],
       "Had",
       "0.x₀x₁x₂"
      ],
      [
       [
        "q[1]"
       ],
       "Had",
       "0.x₁"
      ],
      [
       [
        "q[2]"
       ],
       "Nor",
       "x₂"
      ]
     ],
     "rule": [
      "T-While"
     ],
     "why": []
    }
   ],
   "6": [
    {
     "env": {
      "r": 0,
      "s": 0
     },
     "gamma": [
      [
       [
        "q[0]"
       ],
       "Had",
       "0.x₀x₁"
      ],
      [
       [
        "q[1]"
       ],
       "Nor",
       "x₁"
      ],
      [
       [
        "q[2]"
       ],
       "Nor",
       "x₂"
      ]
     ],
     "rule": [
      "G-Ctrl",
      "G-One"
     ],
     "why": [
      "q[1] is Nor(x₁) and a control of the gate, so it stays Nor(x₁)",
      "q[0] goes from Had(0.x₀) to Had(0.x₀x₁): the gate maps basis states to basis states"
     ]
    },
    {
     "env": {
      "r": 1,
      "s": 0
     },
     "gamma": [
      [
       [
        "q[0]"
       ],
       "Had",
       "0.x₀x₁x₂"
      ],
      [
       [
        "q[1]"
       ],
       "Nor",
       "x₁"
      ],
      [
       [
        "q[2]"
       ],
       "Nor",
       "x₂"
      ]
     ],
     "rule": [
      "G-Ctrl",
      "G-One"
     ],
     "why": [
      "q[2] is Nor(x₂) and a control of the gate, so it stays Nor(x₂)",
      "q[0] goes from Had(0.x₀x₁) to Had(0.x₀x₁x₂): the gate maps basis states to basis states"
     ]
    },
    {
     "env": {
      "r": 0,
      "s": 1
     },
     "gamma": [
      [
       [
        "q[0]"
       ],
       "Had",
       "0.x₀x₁x₂"
      ],
      [
       [
        "q[1]"
       ],
       "Had",
       "0.x₁x₂"
      ],
      [
       [
        "q[2]"
       ],
       "Nor",
       "x₂"
      ]
     ],
     "rule": [
      "G-Ctrl",
      "G-One"
     ],
     "why": [
      "q[2] is Nor(x₂) and a control of the gate, so it stays Nor(x₂)",
      "q[1] goes from Had(0.x₁) to Had(0.x₁x₂): the gate maps basis states to basis states"
     ]
    }
   ],
   "7": [
    {
     "env": {
      "r": 1,
      "s": 0
     },
     "gamma": [
      [
       [
        "q[0]"
       ],
       "Had",
       "0.x₀x₁"
      ],
      [
       [
        "q[1]"
       ],
       "Nor",
       "x₁"
      ],
      [
       [
        "q[2]"
       ],
       "Nor",
       "x₂"
      ]
     ],
     "rule": [
      "T-Assign"
     ],
     "why": []
    },
    {
     "env": {
      "r": 2,
      "s": 0
     },
     "gamma": [
      [
       [
        "q[0]"
       ],
       "Had",
       "0.x₀x₁x₂"
      ],
      [
       [
        "q[1]"
       ],
       "Nor",
       "x₁"
      ],
      [
       [
        "q[2]"
       ],
       "Nor",
       "x₂"
      ]
     ],
     "rule": [
      "T-Assign"
     ],
     "why": []
    },
    {
     "env": {
      "r": 1,
      "s": 1
     },
     "gamma": [
      [
       [
        "q[0]"
       ],
       "Had",
       "0.x₀x₁x₂"
      ],
      [
       [
        "q[1]"
       ],
       "Had",
       "0.x₁x₂"
      ],
      [
       [
        "q[2]"
       ],
       "Nor",
       "x₂"
      ]
     ],
     "rule": [
      "T-Assign"
     ],
     "why": []
    }
   ],
   "8": [
    {
     "env": {
      "r": 2,
      "s": 0
     },
     "gamma": [
      [
       [
        "q[0]"
       ],
       "Had",
       "0.x₀x₁x₂"
      ],
      [
       [
        "q[1]"
       ],
       "Nor",
       "x₁"
      ],
      [
       [
        "q[2]"
       ],
       "Nor",
       "x₂"
      ]
     ]
    },
    {
     "env": {
      "r": 1,
      "s": 1
     },
     "gamma": [
      [
       [
        "q[0]"
       ],
       "Had",
       "0.x₀x₁x₂"
      ],
      [
       [
        "q[1]"
       ],
       "Had",
       "0.x₁x₂"
      ],
      [
       [
        "q[2]"
       ],
       "Nor",
       "x₂"
      ]
     ]
    },
    {
     "env": {
      "r": 0,
      "s": 2
     },
     "gamma": [
      [
       [
        "q[0]"
       ],
       "Had",
       "0.x₀x₁x₂"
      ],
      [
       [
        "q[1]"
       ],
       "Had",
       "0.x₁x₂"
      ],
      [
       [
        "q[2]"
       ],
       "Had",
       "0.x₂"
      ]
     ]
    }
   ],
   "9": [
    {
     "env": {
      "r": 2,
      "s": 1
     },
     "gamma": [
      [
       [
        "q[0]"
       ],
       "Had",
       "0.x₀x₁x₂"
      ],
      [
       [
        "q[1]"
       ],
       "Nor",
       "x₁"
      ],
      [
       [
        "q[2]"
       ],
       "Nor",
       "x₂"
      ]
     ],
     "rule": [
      "T-Assign"
     ],
     "why": []
    },
    {
     "env": {
      "r": 1,
      "s": 2
     },
     "gamma": [
      [
       [
        "q[0]"
       ],
       "Had",
       "0.x₀x₁x₂"
      ],
      [
       [
        "q[1]"
       ],
       "Had",
       "0.x₁x₂"
      ],
      [
       [
        "q[2]"
       ],
       "Nor",
       "x₂"
      ]
     ],
     "rule": [
      "T-Assign"
     ],
     "why": []
    },
    {
     "env": {
      "r": 0,
      "s": 3
     },
     "gamma": [
      [
       [
        "q[0]"
       ],
       "Had",
       "0.x₀x₁x₂"
      ],
      [
       [
        "q[1]"
       ],
       "Had",
       "0.x₁x₂"
      ],
      [
       [
        "q[2]"
       ],
       "Had",
       "0.x₂"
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
    "11": {
     "status": "agree",
     "coarse": []
    },
    "12": {
     "status": "agree",
     "coarse": []
    },
    "13": {
     "status": "agree",
     "coarse": []
    },
    "14": {
     "status": "agree",
     "coarse": []
    },
    "15": {
     "status": "agree",
     "coarse": []
    },
    "post": {
     "status": "agree",
     "coarse": []
    }
   },
   "agree": 17,
   "conservative": 0
  }
 },
 "evo": {
  "3": "q[0] : |<span class=\"nm\" data-def=\"x\">x₀</span>⟩, q[1] : |<span class=\"nm\" data-def=\"x\">x₁</span>⟩, q[2] : |<span class=\"nm\" data-def=\"x\">x₂</span>⟩ ↦ q[0] : <span class=\"nm\" data-def=\"ph\">ph</span>(0.x₀), q[1] : |<span class=\"nm\" data-def=\"x\">x₁</span>⟩, q[2] : |<span class=\"nm\" data-def=\"x\">x₂</span>⟩",
  "6": "q[0] : <span class=\"nm\" data-def=\"ph\">ph</span>(0.x₀), q[1] : |<span class=\"nm\" data-def=\"x\">x₁</span>⟩, q[2] : |<span class=\"nm\" data-def=\"x\">x₂</span>⟩ ↦ q[0] : <span class=\"nm\" data-def=\"ph\">ph</span>(0.x₀x₁), q[1] : |<span class=\"nm\" data-def=\"x\">x₁</span>⟩, q[2] : |<span class=\"nm\" data-def=\"x\">x₂</span>⟩",
  "13": "q[0] : <span class=\"nm\" data-def=\"ph\">ph</span>(0.x₀x₁x₂), q[1] : <span class=\"nm\" data-def=\"ph\">ph</span>(0.x₁x₂), q[2] : <span class=\"nm\" data-def=\"ph\">ph</span>(0.x₂) ↦ q[0] : <span class=\"nm\" data-def=\"ph\">ph</span>(0.x₂), q[1] : <span class=\"nm\" data-def=\"ph\">ph</span>(0.x₁x₂), q[2] : <span class=\"nm\" data-def=\"ph\">ph</span>(0.x₀x₁x₂)"
 },
 "probs": {},
 "statesNote": "computed by symbolic simulation",
 "group": "QEDIA"
};
