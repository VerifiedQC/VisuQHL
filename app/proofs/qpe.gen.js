(window.QHL_EXAMPLES = window.QHL_EXAMPLES || {})["qpe"] = {
 "title": "Phase estimation (QEDIA, 3 counting qubits)",
 "source": [
  "c := 0;",
  "while c < 3 do",
  "  H[q[c]];",
  "  c := c + 1",
  "od;",
  "c := 0;",
  "while c < 3 do",
  "  CU(2 - c)[q[c], q[3]];",
  "  c := c + 1",
  "od;",
  "s := 0;",
  "while s < 1 do",
  "  SWAP[q[s], q[2 - s]];",
  "  s := s + 1",
  "od;",
  "s := 0;",
  "while s < 3 do",
  "  r := 0;",
  "  while r < s do",
  "    CRi(s - r + 1)[q[2 - s], q[2 - r]];",
  "    r := r + 1",
  "  od;",
  "  H[q[2 - s]];",
  "  s := s + 1",
  "od"
 ],
 "qubits": [
  "q[0]",
  "q[1]",
  "q[2]",
  "q[3]"
 ],
 "cvars": {
  "x0": "bit",
  "x1": "bit",
  "x2": "bit",
  "c": [
   0,
   3
  ],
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
  "x": "x = x<sub>0</sub>x<sub>1</sub>x<sub>2</sub> = 101, the phase 5/8 = 0.101 in binary, which the counting qubits q[0], q[1], q[2] end in",
  "ph": "ph(t) = (|0⟩ + e<sup>2πi·t</sup>|1⟩)/√2, one qubit with the relative phase 2πt (QEDIA phaseKet). t is written in binary: ph(0.101) has t = 1/2 + 0/4 + 1/8 = 5/8",
  "psi": "|ψ⟩ = |1⟩ on the target q[3], an eigenvector of U = diag(1, e<sup>2πi·5/8</sup>) with phase 5/8 = 0.101",
  "CU": "C(U<sup>2<sup>k</sup></sup>)[c, t]: U<sup>2<sup>k</sup></sup> on t when c is 1, with U = diag(1, e<sup>2πi·5/8</sup>) (QEDIA kickGate, QPETriple.lean:162)",
  "Had": "Had(c): the first c counting qubits are |+⟩, the rest |0⟩, the target |ψ⟩ (QEDIA QPETriple.phDeriv)",
  "Kick": "Kick(c): counting wire i &lt; c carries ph(0.x<sub>2−i</sub>…x<sub>2</sub>), the others |+⟩, the target |ψ⟩ (QEDIA qpeKickFam, Fourier.lean:1459). ph(t) = (|0⟩ + e<sup>2πi·t</sup>|1⟩)/√2",
  "IRev": "IRev(s) ⊗ |ψ⟩: the Fourier state of x in product form with the outer s pairs of counting wires swapped (QEDIA iqftRevFamN, Fourier.lean:968)",
  "Stage": "Stage(m) ⊗ |ψ⟩: counting wire i &lt; m carries ph(0.x<sub>i</sub>…x<sub>2</sub>), the others |x<sub>i</sub>⟩ (QEDIA qftStageFam, Fourier.lean:430)",
  "Lad": "Ladder(k, j) ⊗ |ψ⟩: Stage(k) with wire k at ph(0.x<sub>k</sub> + Σ<sub>i&lt;j</sub> x<sub>k+1+i</sub>/2<sup>i+2</sup>) (QEDIA qftLadderFamN, Fourier.lean:672)",
  "CRi": "C(R<sub>k</sub><sup>−1</sup>)[a, b]: |11⟩ ↦ e<sup>−2πi/2<sup>k</sup></sup>|11⟩ (QEDIA cphase(−2π/2<sup>k</sup>))",
  "SWAP": "SWAP[a, b] exchanges the two qubits"
 },
 "program": {
  "sid": "s1",
  "line": 1,
  "node": "n101_seqconseq",
  "text": "c := 0; <b>while</b> c &lt; 3 <b>do</b> <span class=\"sub\">H[q[c]]; c := c + 1</span> <b>od</b>; c := 0; <b>while</b> c &lt; 3 <b>do</b> <span class=\"sub\"><span class=\"nm\" data-def=\"CU\">C(U<sup>2<sup>2 − c</sup></sup>)</span>[q[c], q[3]]; c := c + 1</span> <b>od</b>; s := 0; <b>while</b> s &lt; 1 <b>do</b> <span class=\"sub\"><span class=\"nm\" data-def=\"SWAP\">SWAP</span>[q[s], q[2 − s]]; s := s + 1</span> <b>od</b>; s := 0; <b>while</b> s &lt; 3 <b>do</b> <span class=\"sub\">r := 0; <b>while</b> r &lt; s <b>do</b> <span class=\"sub\"><span class=\"nm\" data-def=\"CRi\">C(R<sub>s − r + 1</sub><sup>−1</sup>)</span>[q[2 − s], q[2 − r]]; r := r + 1</span> <b>od</b>; H[q[2 − s]]; s := s + 1</span> <b>od</b>",
  "kind": "seq",
  "items": [
   {
    "sid": "s2",
    "line": 1,
    "node": "n98_ass",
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
    "node": "n95_looptot",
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
     "node": "n88_seqconseq",
     "text": "H[q[c]]; c := c + 1",
     "kind": "seq",
     "items": [
      {
       "sid": "s5",
       "line": 3,
       "node": "n85_uni",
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
       "node": "n84_ass",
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
    "node": "n83_ass",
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
    "node": "n80_looptot",
    "text": "<b>while</b> c &lt; 3 <b>do</b> <span class=\"sub\"><span class=\"nm\" data-def=\"CU\">C(U<sup>2<sup>2 − c</sup></sup>)</span>[q[c], q[3]]; c := c + 1</span> <b>od</b>",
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
    "end": 10,
    "body": {
     "sid": "s9",
     "line": 8,
     "node": "n72_seqconseq",
     "text": "<span class=\"nm\" data-def=\"CU\">C(U<sup>2<sup>2 − c</sup></sup>)</span>[q[c], q[3]]; c := c + 1",
     "kind": "seq",
     "items": [
      {
       "sid": "s10",
       "line": 8,
       "node": "n68_uni",
       "text": "<span class=\"nm\" data-def=\"CU\">C(U<sup>2<sup>2 − c</sup></sup>)</span>[q[c], q[3]]",
       "kind": "unitary",
       "gate": "CU",
       "qs": [
        "q[c]",
        "q[3]"
       ],
       "params": [
        {
         "t": "bin",
         "op": "-",
         "l": {
          "t": "num",
          "v": 2
         },
         "r": {
          "t": "var",
          "n": "c"
         }
        }
       ],
       "glabel": "CU(2 − c)",
       "dyn": true,
       "may": [
        "q[0]",
        "q[1]",
        "q[2]",
        "q[3]"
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
         "q": "q[3]"
        }
       ]
      },
      {
       "sid": "s11",
       "line": 9,
       "node": "n67_ass",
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
    "sid": "s12",
    "line": 11,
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
    "sid": "s13",
    "line": 12,
    "node": "n63_looptot",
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
     "node": "n55_seqconseq",
     "text": "<span class=\"nm\" data-def=\"SWAP\">SWAP</span>[q[s], q[2 − s]]; s := s + 1",
     "kind": "seq",
     "items": [
      {
       "sid": "s15",
       "line": 13,
       "node": "n51_uni",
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
       "node": "n50_ass",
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
    "sid": "s17",
    "line": 16,
    "node": "n49_ass",
    "text": "s := 0",
    "kind": "assign",
    "x": "s",
    "e": {
     "t": "num",
     "v": 0
    }
   },
   {
    "sid": "s18",
    "line": 17,
    "node": "n46_looptot",
    "text": "<b>while</b> s &lt; 3 <b>do</b> <span class=\"sub\">r := 0; <b>while</b> r &lt; s <b>do</b> <span class=\"sub\"><span class=\"nm\" data-def=\"CRi\">C(R<sub>s − r + 1</sub><sup>−1</sup>)</span>[q[2 − s], q[2 − r]]; r := r + 1</span> <b>od</b>; H[q[2 − s]]; s := s + 1</span> <b>od</b>",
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
    "end": 25,
    "body": {
     "sid": "s19",
     "line": 18,
     "node": "n22_seqconseq",
     "text": "r := 0; <b>while</b> r &lt; s <b>do</b> <span class=\"sub\"><span class=\"nm\" data-def=\"CRi\">C(R<sub>s − r + 1</sub><sup>−1</sup>)</span>[q[2 − s], q[2 − r]]; r := r + 1</span> <b>od</b>; H[q[2 − s]]; s := s + 1",
     "kind": "seq",
     "items": [
      {
       "sid": "s20",
       "line": 18,
       "node": "n19_ass",
       "text": "r := 0",
       "kind": "assign",
       "x": "r",
       "e": {
        "t": "num",
        "v": 0
       }
      },
      {
       "sid": "s21",
       "line": 19,
       "node": "n16_looptot",
       "text": "<b>while</b> r &lt; s <b>do</b> <span class=\"sub\"><span class=\"nm\" data-def=\"CRi\">C(R<sub>s − r + 1</sub><sup>−1</sup>)</span>[q[2 − s], q[2 − r]]; r := r + 1</span> <b>od</b>",
       "kind": "while",
       "cond": {
        "t": "bin",
        "op": "<",
        "l": {
         "t": "var",
         "n": "r"
        },
        "r": {
         "t": "var",
         "n": "s"
        }
       },
       "condText": "r &lt; s",
       "end": 22,
       "body": {
        "sid": "s22",
        "line": 20,
        "node": "n8_seqconseq",
        "text": "<span class=\"nm\" data-def=\"CRi\">C(R<sub>s − r + 1</sub><sup>−1</sup>)</span>[q[2 − s], q[2 − r]]; r := r + 1",
        "kind": "seq",
        "items": [
         {
          "sid": "s23",
          "line": 20,
          "node": "n4_uni",
          "text": "<span class=\"nm\" data-def=\"CRi\">C(R<sub>s − r + 1</sub><sup>−1</sup>)</span>[q[2 − s], q[2 − r]]",
          "kind": "unitary",
          "gate": "CRi",
          "qs": [
           "q[2 − s]",
           "q[2 − r]"
          ],
          "params": [
           {
            "t": "bin",
            "op": "+",
            "l": {
             "t": "bin",
             "op": "-",
             "l": {
              "t": "var",
              "n": "s"
             },
             "r": {
              "t": "var",
              "n": "r"
             }
            },
            "r": {
             "t": "num",
             "v": 1
            }
           }
          ],
          "glabel": "CRi(s − r + 1)",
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
              "n": "r"
             }
            }
           }
          ]
         },
         {
          "sid": "s24",
          "line": 21,
          "node": "n3_ass",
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
       "sid": "s25",
       "line": 23,
       "node": "n2_uni",
       "text": "H[q[2 − s]]",
       "kind": "unitary",
       "gate": "H",
       "qs": [
        "q[2 − s]"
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
       "sid": "s26",
       "line": 24,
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
  "id": "n101_seqconseq",
  "rule": "Seq + Conseq",
  "status": "rule",
  "note": "",
  "pre": [
   "4·x0 + 2·x1 + x2 = 5",
   "|000⟩⟨000| ⊗ |<span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨ψ|<sub>3</sub>"
  ],
  "post": [
   "true",
   "|<span class=\"nm\" data-def=\"x\">x</span>⟩⟨x| ⊗ |<span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨ψ|<sub>3</sub>"
  ],
  "prog": "c := 0; <b>while</b> c &lt; 3 <b>do</b> <span class=\"sub\">H[q[c]]; c := c + 1</span> <b>od</b>; c := 0; <b>while</b> c &lt; 3 <b>do</b> <span class=\"sub\"><span class=\"nm\" data-def=\"CU\">C(U<sup>2<sup>2 − c</sup></sup>)</span>[q[c], q[3]]; c := c + 1</span> <b>od</b>; s := 0; <b>while</b> s &lt; 1 <b>do</b> <span class=\"sub\"><span class=\"nm\" data-def=\"SWAP\">SWAP</span>[q[s], q[2 − s]]; s := s + 1</span> <b>od</b>; s := 0; <b>while</b> s &lt; 3 <b>do</b> <span class=\"sub\">r := 0; <b>while</b> r &lt; s <b>do</b> <span class=\"sub\"><span class=\"nm\" data-def=\"CRi\">C(R<sub>s − r + 1</sub><sup>−1</sup>)</span>[q[2 − s], q[2 − r]]; r := r + 1</span> <b>od</b>; H[q[2 − s]]; s := s + 1</span> <b>od</b>",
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
   15,
   16,
   17,
   18,
   19,
   20,
   21,
   22,
   23,
   24,
   25
  ],
  "kids": [
   {
    "id": "n100_ent",
    "rule": "Conseq",
    "status": "checked",
    "note": "classical: Z3; quantum: equal (SymPy)",
    "entail": true,
    "lhs": [
     "4·x0 + 2·x1 + x2 = 5",
     "|000⟩⟨000| ⊗ |<span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨ψ|<sub>3</sub>"
    ],
    "rhs": [
     "4·x0 + 2·x1 + x2 = 5",
     "<span class=\"nm\" data-def=\"Had\">Had</span>(0)"
    ],
    "lines": [],
    "kids": []
   },
   {
    "id": "n98_ass",
    "rule": "Ass",
    "status": "rule",
    "note": "",
    "pre": [
     "4·x0 + 2·x1 + x2 = 5",
     "<span class=\"nm\" data-def=\"Had\">Had</span>(0)"
    ],
    "post": [
     "4·x0 + 2·x1 + x2 = 5",
     "<span class=\"nm\" data-def=\"Had\">Had</span>(c)"
    ],
    "prog": "c := 0",
    "lines": [
     1
    ],
    "marks": {
     "pre": [
      "4·x0 + 2·x1 + x2 = 5",
      "<span class=\"nm\" data-def=\"Had\">Had</span>(<span class=\"sb\">0</span>)"
     ],
     "post": [
      "4·x0 + 2·x1 + x2 = 5",
      "<span class=\"nm\" data-def=\"Had\">Had</span>(<span class=\"sbx\">c</span>)"
     ],
     "subst": "[<span class=\"sb\">0</span>/<span class=\"sbx\">c</span>]"
    },
    "kids": []
   },
   {
    "id": "n97_conseq",
    "rule": "Conseq",
    "status": "rule",
    "note": "",
    "pre": [
     "4·x0 + 2·x1 + x2 = 5",
     "<span class=\"nm\" data-def=\"Had\">Had</span>(c)"
    ],
    "post": [
     "4·x0 + 2·x1 + x2 = 5",
     "<span class=\"nm\" data-def=\"Kick\">Kick</span>(0)"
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
      "id": "n95_looptot",
      "rule": "Loop-tot",
      "status": "rule",
      "note": "",
      "pre": [
       "4·x0 + 2·x1 + x2 = 5",
       "<span class=\"nm\" data-def=\"Had\">Had</span>(c)"
      ],
      "post": [
       "4·x0 + 2·x1 + x2 = 5 ∧ ¬(c &lt; 3)",
       "<span class=\"nm\" data-def=\"Had\">Had</span>(c)"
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
        "id": "n88_seqconseq",
        "rule": "Seq + Conseq",
        "status": "rule",
        "note": "",
        "pre": [
         "4·x0 + 2·x1 + x2 = 5 ∧ c &lt; 3",
         "<span class=\"nm\" data-def=\"Had\">Had</span>(c)"
        ],
        "post": [
         "4·x0 + 2·x1 + x2 = 5",
         "<span class=\"nm\" data-def=\"Had\">Had</span>(c)"
        ],
        "prog": "H[q[c]]; c := c + 1",
        "lines": [
         3,
         4
        ],
        "kids": [
         {
          "id": "n87_ent",
          "rule": "Conseq",
          "status": "checked",
          "note": "classical: Z3; quantum: equal for c=0 (SymPy); equal for c=1 (SymPy); equal for c=2 (SymPy)",
          "entail": true,
          "lhs": [
           "4·x0 + 2·x1 + x2 = 5 ∧ c &lt; 3",
           "<span class=\"nm\" data-def=\"Had\">Had</span>(c)"
          ],
          "rhs": [
           "4·x0 + 2·x1 + x2 = 5 ∧ c + 1 ≤ 3",
           "H[q[c]]<sup>†</sup>(<span class=\"sub\"><span class=\"nm\" data-def=\"Had\">Had</span>(c + 1)</span>)H[q[c]]"
          ],
          "lines": [],
          "kids": []
         },
         {
          "id": "n85_uni",
          "rule": "Uni",
          "status": "rule",
          "note": "",
          "pre": [
           "4·x0 + 2·x1 + x2 = 5 ∧ c + 1 ≤ 3",
           "H[q[c]]<sup>†</sup>(<span class=\"sub\"><span class=\"nm\" data-def=\"Had\">Had</span>(c + 1)</span>)H[q[c]]"
          ],
          "post": [
           "4·x0 + 2·x1 + x2 = 5 ∧ c + 1 ≤ 3",
           "<span class=\"nm\" data-def=\"Had\">Had</span>(c + 1)"
          ],
          "prog": "H[q[c]]",
          "lines": [
           3
          ],
          "kids": []
         },
         {
          "id": "n84_ass",
          "rule": "Ass",
          "status": "rule",
          "note": "",
          "pre": [
           "4·x0 + 2·x1 + x2 = 5 ∧ c + 1 ≤ 3",
           "<span class=\"nm\" data-def=\"Had\">Had</span>(c + 1)"
          ],
          "post": [
           "4·x0 + 2·x1 + x2 = 5",
           "<span class=\"nm\" data-def=\"Had\">Had</span>(c)"
          ],
          "prog": "c := c + 1",
          "lines": [
           4
          ],
          "marks": {
           "pre": [
            "4·x0 + 2·x1 + x2 = 5 ∧ <span class=\"sb\">c + 1</span> ≤ 3",
            "<span class=\"nm\" data-def=\"Had\">Had</span>(<span class=\"sb\">c + 1</span>)"
           ],
           "post": [
            "4·x0 + 2·x1 + x2 = 5",
            "<span class=\"nm\" data-def=\"Had\">Had</span>(<span class=\"sbx\">c</span>)"
           ],
           "subst": "[<span class=\"sb\">c + 1</span>/<span class=\"sbx\">c</span>]"
          },
          "kids": []
         }
        ]
       },
       {
        "id": "n93_seqconseq",
        "rule": "Seq + Conseq",
        "status": "rule",
        "note": "",
        "pre": [
         "4·x0 + 2·x1 + x2 = 5 ∧ c &lt; 3 ∧ 3 ∸ c = z6",
         "I"
        ],
        "post": [
         "3 ∸ c &lt; z6",
         "I"
        ],
        "prog": "H[q[c]]; c := c + 1",
        "lines": [
         3,
         4
        ],
        "kids": [
         {
          "id": "n92_ent",
          "rule": "Conseq",
          "status": "checked",
          "note": "classical: Z3; quantum: equal for c=0 (SymPy); equal for c=1 (SymPy); equal for c=2 (SymPy)",
          "entail": true,
          "lhs": [
           "4·x0 + 2·x1 + x2 = 5 ∧ c &lt; 3 ∧ 3 ∸ c = z6",
           "I"
          ],
          "rhs": [
           "3 ∸ (c + 1) &lt; z6 ∧ c + 1 ≤ 3",
           "H[q[c]]<sup>†</sup>IH[q[c]]"
          ],
          "lines": [],
          "kids": []
         },
         {
          "id": "n90_uni",
          "rule": "Uni",
          "status": "rule",
          "note": "",
          "pre": [
           "3 ∸ (c + 1) &lt; z6 ∧ c + 1 ≤ 3",
           "H[q[c]]<sup>†</sup>IH[q[c]]"
          ],
          "post": [
           "3 ∸ (c + 1) &lt; z6 ∧ c + 1 ≤ 3",
           "I"
          ],
          "prog": "H[q[c]]",
          "lines": [
           3
          ],
          "kids": []
         },
         {
          "id": "n89_ass",
          "rule": "Ass",
          "status": "rule",
          "note": "",
          "pre": [
           "3 ∸ (c + 1) &lt; z6 ∧ c + 1 ≤ 3",
           "I"
          ],
          "post": [
           "3 ∸ c &lt; z6",
           "I"
          ],
          "prog": "c := c + 1",
          "lines": [
           4
          ],
          "marks": {
           "pre": [
            "3 ∸ <span class=\"sb\">(c + 1)</span> &lt; z6 ∧ <span class=\"sb\">c + 1</span> ≤ 3",
            "I"
           ],
           "post": [
            "3 ∸ <span class=\"sbx\">c</span> &lt; z6",
            "I"
           ],
           "subst": "[<span class=\"sb\">c + 1</span>/<span class=\"sbx\">c</span>]"
          },
          "kids": []
         }
        ]
       },
       {
        "id": "n94_ent",
        "rule": "arith",
        "status": "checked",
        "note": "classical: Z3; quantum: same predicate",
        "entail": true,
        "lhs": [
         "4·x0 + 2·x1 + x2 = 5",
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
      "id": "n96_ent",
      "rule": "Conseq",
      "status": "checked",
      "note": "classical: Z3; quantum: equal for c=3, x0=1, x1=0, x2=1 (SymPy)",
      "entail": true,
      "lhs": [
       "4·x0 + 2·x1 + x2 = 5 ∧ ¬(c &lt; 3)",
       "<span class=\"nm\" data-def=\"Had\">Had</span>(c)"
      ],
      "rhs": [
       "4·x0 + 2·x1 + x2 = 5",
       "<span class=\"nm\" data-def=\"Kick\">Kick</span>(0)"
      ],
      "lines": [],
      "kids": []
     }
    ]
   },
   {
    "id": "n83_ass",
    "rule": "Ass",
    "status": "rule",
    "note": "",
    "pre": [
     "4·x0 + 2·x1 + x2 = 5",
     "<span class=\"nm\" data-def=\"Kick\">Kick</span>(0)"
    ],
    "post": [
     "4·x0 + 2·x1 + x2 = 5",
     "<span class=\"nm\" data-def=\"Kick\">Kick</span>(c)"
    ],
    "prog": "c := 0",
    "lines": [
     6
    ],
    "marks": {
     "pre": [
      "4·x0 + 2·x1 + x2 = 5",
      "<span class=\"nm\" data-def=\"Kick\">Kick</span>(<span class=\"sb\">0</span>)"
     ],
     "post": [
      "4·x0 + 2·x1 + x2 = 5",
      "<span class=\"nm\" data-def=\"Kick\">Kick</span>(<span class=\"sbx\">c</span>)"
     ],
     "subst": "[<span class=\"sb\">0</span>/<span class=\"sbx\">c</span>]"
    },
    "kids": []
   },
   {
    "id": "n82_conseq",
    "rule": "Conseq",
    "status": "rule",
    "note": "",
    "pre": [
     "4·x0 + 2·x1 + x2 = 5",
     "<span class=\"nm\" data-def=\"Kick\">Kick</span>(c)"
    ],
    "post": [
     "true",
     "<span class=\"nm\" data-def=\"IRev\">IRev</span>(0)"
    ],
    "prog": "<b>while</b> c &lt; 3 <b>do</b> <span class=\"sub\"><span class=\"nm\" data-def=\"CU\">C(U<sup>2<sup>2 − c</sup></sup>)</span>[q[c], q[3]]; c := c + 1</span> <b>od</b>",
    "lines": [
     7,
     8,
     9,
     10
    ],
    "kids": [
     {
      "id": "n80_looptot",
      "rule": "Loop-tot",
      "status": "rule",
      "note": "",
      "pre": [
       "4·x0 + 2·x1 + x2 = 5",
       "<span class=\"nm\" data-def=\"Kick\">Kick</span>(c)"
      ],
      "post": [
       "4·x0 + 2·x1 + x2 = 5 ∧ ¬(c &lt; 3)",
       "<span class=\"nm\" data-def=\"Kick\">Kick</span>(c)"
      ],
      "prog": "<b>while</b> c &lt; 3 <b>do</b> <span class=\"sub\"><span class=\"nm\" data-def=\"CU\">C(U<sup>2<sup>2 − c</sup></sup>)</span>[q[c], q[3]]; c := c + 1</span> <b>od</b>",
      "lines": [
       7,
       8,
       9,
       10
      ],
      "kids": [
       {
        "id": "n72_seqconseq",
        "rule": "Seq + Conseq",
        "status": "rule",
        "note": "",
        "pre": [
         "4·x0 + 2·x1 + x2 = 5 ∧ c &lt; 3",
         "<span class=\"nm\" data-def=\"Kick\">Kick</span>(c)"
        ],
        "post": [
         "4·x0 + 2·x1 + x2 = 5",
         "<span class=\"nm\" data-def=\"Kick\">Kick</span>(c)"
        ],
        "prog": "<span class=\"nm\" data-def=\"CU\">C(U<sup>2<sup>2 − c</sup></sup>)</span>[q[c], q[3]]; c := c + 1",
        "lines": [
         8,
         9
        ],
        "kids": [
         {
          "id": "n71_ent",
          "rule": "Conseq",
          "status": "checked",
          "note": "classical: Z3; quantum: equal for c=0, x0=1, x1=0, x2=1 (SymPy); equal for c=1, x0=1, x1=0, x2=1 (SymPy); equal for c=2, x0=1, x1=0, x2=1 (SymPy)",
          "entail": true,
          "lhs": [
           "4·x0 + 2·x1 + x2 = 5 ∧ c &lt; 3",
           "<span class=\"nm\" data-def=\"Kick\">Kick</span>(c)"
          ],
          "rhs": [
           "4·x0 + 2·x1 + x2 = 5 ∧ c + 1 ≤ 3",
           "<span class=\"nm\" data-def=\"CU\">C(U<sup>2<sup>2 − c</sup></sup>)</span>[q[c], q[3]]<sup>†</sup>(<span class=\"sub\"><span class=\"nm\" data-def=\"Kick\">Kick</span>(c + 1)</span>)<span class=\"nm\" data-def=\"CU\">C(U<sup>2<sup>2 − c</sup></sup>)</span>[q[c], q[3]]"
          ],
          "lines": [],
          "kids": []
         },
         {
          "id": "n70_dist",
          "rule": "Dist",
          "status": "checked",
          "note": "different qubits: Z3",
          "entail": true,
          "lhs": [
           "4·x0 + 2·x1 + x2 = 5 ∧ c &lt; 3",
           ""
          ],
          "rhs": [
           "Dist(q[c], q[3])",
           ""
          ],
          "lines": [],
          "kids": []
         },
         {
          "id": "n68_uni",
          "rule": "Uni",
          "status": "rule",
          "note": "",
          "pre": [
           "4·x0 + 2·x1 + x2 = 5 ∧ c + 1 ≤ 3",
           "<span class=\"nm\" data-def=\"CU\">C(U<sup>2<sup>2 − c</sup></sup>)</span>[q[c], q[3]]<sup>†</sup>(<span class=\"sub\"><span class=\"nm\" data-def=\"Kick\">Kick</span>(c + 1)</span>)<span class=\"nm\" data-def=\"CU\">C(U<sup>2<sup>2 − c</sup></sup>)</span>[q[c], q[3]]"
          ],
          "post": [
           "4·x0 + 2·x1 + x2 = 5 ∧ c + 1 ≤ 3",
           "<span class=\"nm\" data-def=\"Kick\">Kick</span>(c + 1)"
          ],
          "prog": "<span class=\"nm\" data-def=\"CU\">C(U<sup>2<sup>2 − c</sup></sup>)</span>[q[c], q[3]]",
          "lines": [
           8
          ],
          "kids": []
         },
         {
          "id": "n67_ass",
          "rule": "Ass",
          "status": "rule",
          "note": "",
          "pre": [
           "4·x0 + 2·x1 + x2 = 5 ∧ c + 1 ≤ 3",
           "<span class=\"nm\" data-def=\"Kick\">Kick</span>(c + 1)"
          ],
          "post": [
           "4·x0 + 2·x1 + x2 = 5",
           "<span class=\"nm\" data-def=\"Kick\">Kick</span>(c)"
          ],
          "prog": "c := c + 1",
          "lines": [
           9
          ],
          "marks": {
           "pre": [
            "4·x0 + 2·x1 + x2 = 5 ∧ <span class=\"sb\">c + 1</span> ≤ 3",
            "<span class=\"nm\" data-def=\"Kick\">Kick</span>(<span class=\"sb\">c + 1</span>)"
           ],
           "post": [
            "4·x0 + 2·x1 + x2 = 5",
            "<span class=\"nm\" data-def=\"Kick\">Kick</span>(<span class=\"sbx\">c</span>)"
           ],
           "subst": "[<span class=\"sb\">c + 1</span>/<span class=\"sbx\">c</span>]"
          },
          "kids": []
         }
        ]
       },
       {
        "id": "n78_seqconseq",
        "rule": "Seq + Conseq",
        "status": "rule",
        "note": "",
        "pre": [
         "4·x0 + 2·x1 + x2 = 5 ∧ c &lt; 3 ∧ 3 ∸ c = z5",
         "I"
        ],
        "post": [
         "3 ∸ c &lt; z5",
         "I"
        ],
        "prog": "<span class=\"nm\" data-def=\"CU\">C(U<sup>2<sup>2 − c</sup></sup>)</span>[q[c], q[3]]; c := c + 1",
        "lines": [
         8,
         9
        ],
        "kids": [
         {
          "id": "n77_ent",
          "rule": "Conseq",
          "status": "checked",
          "note": "classical: Z3; quantum: equal for c=0 (SymPy); equal for c=1 (SymPy); equal for c=2 (SymPy)",
          "entail": true,
          "lhs": [
           "4·x0 + 2·x1 + x2 = 5 ∧ c &lt; 3 ∧ 3 ∸ c = z5",
           "I"
          ],
          "rhs": [
           "3 ∸ (c + 1) &lt; z5 ∧ c + 1 ≤ 3",
           "<span class=\"nm\" data-def=\"CU\">C(U<sup>2<sup>2 − c</sup></sup>)</span>[q[c], q[3]]<sup>†</sup>I<span class=\"nm\" data-def=\"CU\">C(U<sup>2<sup>2 − c</sup></sup>)</span>[q[c], q[3]]"
          ],
          "lines": [],
          "kids": []
         },
         {
          "id": "n76_dist",
          "rule": "Dist",
          "status": "checked",
          "note": "different qubits: Z3",
          "entail": true,
          "lhs": [
           "4·x0 + 2·x1 + x2 = 5 ∧ c &lt; 3 ∧ 3 ∸ c = z5",
           ""
          ],
          "rhs": [
           "Dist(q[c], q[3])",
           ""
          ],
          "lines": [],
          "kids": []
         },
         {
          "id": "n74_uni",
          "rule": "Uni",
          "status": "rule",
          "note": "",
          "pre": [
           "3 ∸ (c + 1) &lt; z5 ∧ c + 1 ≤ 3",
           "<span class=\"nm\" data-def=\"CU\">C(U<sup>2<sup>2 − c</sup></sup>)</span>[q[c], q[3]]<sup>†</sup>I<span class=\"nm\" data-def=\"CU\">C(U<sup>2<sup>2 − c</sup></sup>)</span>[q[c], q[3]]"
          ],
          "post": [
           "3 ∸ (c + 1) &lt; z5 ∧ c + 1 ≤ 3",
           "I"
          ],
          "prog": "<span class=\"nm\" data-def=\"CU\">C(U<sup>2<sup>2 − c</sup></sup>)</span>[q[c], q[3]]",
          "lines": [
           8
          ],
          "kids": []
         },
         {
          "id": "n73_ass",
          "rule": "Ass",
          "status": "rule",
          "note": "",
          "pre": [
           "3 ∸ (c + 1) &lt; z5 ∧ c + 1 ≤ 3",
           "I"
          ],
          "post": [
           "3 ∸ c &lt; z5",
           "I"
          ],
          "prog": "c := c + 1",
          "lines": [
           9
          ],
          "marks": {
           "pre": [
            "3 ∸ <span class=\"sb\">(c + 1)</span> &lt; z5 ∧ <span class=\"sb\">c + 1</span> ≤ 3",
            "I"
           ],
           "post": [
            "3 ∸ <span class=\"sbx\">c</span> &lt; z5",
            "I"
           ],
           "subst": "[<span class=\"sb\">c + 1</span>/<span class=\"sbx\">c</span>]"
          },
          "kids": []
         }
        ]
       },
       {
        "id": "n79_ent",
        "rule": "arith",
        "status": "checked",
        "note": "classical: Z3; quantum: same predicate",
        "entail": true,
        "lhs": [
         "4·x0 + 2·x1 + x2 = 5",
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
      "id": "n81_ent",
      "rule": "Conseq",
      "status": "checked",
      "note": "classical: Z3; quantum: equal for c=3, x0=1, x1=0, x2=1 (SymPy)",
      "entail": true,
      "lhs": [
       "4·x0 + 2·x1 + x2 = 5 ∧ ¬(c &lt; 3)",
       "<span class=\"nm\" data-def=\"Kick\">Kick</span>(c)"
      ],
      "rhs": [
       "true",
       "<span class=\"nm\" data-def=\"IRev\">IRev</span>(0)"
      ],
      "lines": [],
      "kids": []
     }
    ]
   },
   {
    "id": "n66_ass",
    "rule": "Ass",
    "status": "rule",
    "note": "",
    "pre": [
     "true",
     "<span class=\"nm\" data-def=\"IRev\">IRev</span>(0)"
    ],
    "post": [
     "true",
     "<span class=\"nm\" data-def=\"IRev\">IRev</span>(s)"
    ],
    "prog": "s := 0",
    "lines": [
     11
    ],
    "marks": {
     "pre": [
      "true",
      "<span class=\"nm\" data-def=\"IRev\">IRev</span>(<span class=\"sb\">0</span>)"
     ],
     "post": [
      "true",
      "<span class=\"nm\" data-def=\"IRev\">IRev</span>(<span class=\"sbx\">s</span>)"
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
     "<span class=\"nm\" data-def=\"IRev\">IRev</span>(s)"
    ],
    "post": [
     "true",
     "<span class=\"nm\" data-def=\"Stage\">Stage</span>(3 − 0)"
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
      "id": "n63_looptot",
      "rule": "Loop-tot",
      "status": "rule",
      "note": "",
      "pre": [
       "true",
       "<span class=\"nm\" data-def=\"IRev\">IRev</span>(s)"
      ],
      "post": [
       "¬(s &lt; 1)",
       "<span class=\"nm\" data-def=\"IRev\">IRev</span>(s)"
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
        "id": "n55_seqconseq",
        "rule": "Seq + Conseq",
        "status": "rule",
        "note": "",
        "pre": [
         "s &lt; 1",
         "<span class=\"nm\" data-def=\"IRev\">IRev</span>(s)"
        ],
        "post": [
         "true",
         "<span class=\"nm\" data-def=\"IRev\">IRev</span>(s)"
        ],
        "prog": "<span class=\"nm\" data-def=\"SWAP\">SWAP</span>[q[s], q[2 − s]]; s := s + 1",
        "lines": [
         13,
         14
        ],
        "kids": [
         {
          "id": "n54_ent",
          "rule": "Conseq",
          "status": "checked",
          "note": "classical: Z3; quantum: equal for s=0, x0=0, x1=0, x2=0 (SymPy); equal for s=0, x0=0, x1=0, x2=1 (SymPy); equal for s=0, x0=0, x1=1, x2=0 (SymPy); equal for s=0, x0=0, x1=1, x2=1 (SymPy); equal for s=0, x0=1, x1=0, x2=0 (SymPy); equal for s=0, x0=1, x1=0, x2=1 (SymPy); equal for s=0, x0=1, x1=1, x2=0 (SymPy); equal for s=0, x0=1, x1=1, x2=1 (SymPy)",
          "entail": true,
          "lhs": [
           "s &lt; 1",
           "<span class=\"nm\" data-def=\"IRev\">IRev</span>(s)"
          ],
          "rhs": [
           "s + 1 ≤ 3",
           "<span class=\"nm\" data-def=\"SWAP\">SWAP</span>[q[s], q[2 − s]]<sup>†</sup>(<span class=\"sub\"><span class=\"nm\" data-def=\"IRev\">IRev</span>(s + 1)</span>)<span class=\"nm\" data-def=\"SWAP\">SWAP</span>[q[s], q[2 − s]]"
          ],
          "lines": [],
          "kids": []
         },
         {
          "id": "n53_dist",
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
          "id": "n51_uni",
          "rule": "Uni",
          "status": "rule",
          "note": "",
          "pre": [
           "s + 1 ≤ 3",
           "<span class=\"nm\" data-def=\"SWAP\">SWAP</span>[q[s], q[2 − s]]<sup>†</sup>(<span class=\"sub\"><span class=\"nm\" data-def=\"IRev\">IRev</span>(s + 1)</span>)<span class=\"nm\" data-def=\"SWAP\">SWAP</span>[q[s], q[2 − s]]"
          ],
          "post": [
           "s + 1 ≤ 3",
           "<span class=\"nm\" data-def=\"IRev\">IRev</span>(s + 1)"
          ],
          "prog": "<span class=\"nm\" data-def=\"SWAP\">SWAP</span>[q[s], q[2 − s]]",
          "lines": [
           13
          ],
          "kids": []
         },
         {
          "id": "n50_ass",
          "rule": "Ass",
          "status": "rule",
          "note": "",
          "pre": [
           "s + 1 ≤ 3",
           "<span class=\"nm\" data-def=\"IRev\">IRev</span>(s + 1)"
          ],
          "post": [
           "true",
           "<span class=\"nm\" data-def=\"IRev\">IRev</span>(s)"
          ],
          "prog": "s := s + 1",
          "lines": [
           14
          ],
          "marks": {
           "pre": [
            "<span class=\"sb\">s + 1</span> ≤ 3",
            "<span class=\"nm\" data-def=\"IRev\">IRev</span>(<span class=\"sb\">s + 1</span>)"
           ],
           "post": [
            "true",
            "<span class=\"nm\" data-def=\"IRev\">IRev</span>(<span class=\"sbx\">s</span>)"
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
         "s &lt; 1 ∧ 1 ∸ s = z4",
         "I"
        ],
        "post": [
         "1 ∸ s &lt; z4",
         "I"
        ],
        "prog": "<span class=\"nm\" data-def=\"SWAP\">SWAP</span>[q[s], q[2 − s]]; s := s + 1",
        "lines": [
         13,
         14
        ],
        "kids": [
         {
          "id": "n60_ent",
          "rule": "Conseq",
          "status": "checked",
          "note": "classical: Z3; quantum: equal for s=0 (SymPy)",
          "entail": true,
          "lhs": [
           "s &lt; 1 ∧ 1 ∸ s = z4",
           "I"
          ],
          "rhs": [
           "1 ∸ (s + 1) &lt; z4 ∧ s + 1 ≤ 3",
           "<span class=\"nm\" data-def=\"SWAP\">SWAP</span>[q[s], q[2 − s]]<sup>†</sup>I<span class=\"nm\" data-def=\"SWAP\">SWAP</span>[q[s], q[2 − s]]"
          ],
          "lines": [],
          "kids": []
         },
         {
          "id": "n59_dist",
          "rule": "Dist",
          "status": "checked",
          "note": "different qubits: Z3",
          "entail": true,
          "lhs": [
           "s &lt; 1 ∧ 1 ∸ s = z4",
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
          "id": "n57_uni",
          "rule": "Uni",
          "status": "rule",
          "note": "",
          "pre": [
           "1 ∸ (s + 1) &lt; z4 ∧ s + 1 ≤ 3",
           "<span class=\"nm\" data-def=\"SWAP\">SWAP</span>[q[s], q[2 − s]]<sup>†</sup>I<span class=\"nm\" data-def=\"SWAP\">SWAP</span>[q[s], q[2 − s]]"
          ],
          "post": [
           "1 ∸ (s + 1) &lt; z4 ∧ s + 1 ≤ 3",
           "I"
          ],
          "prog": "<span class=\"nm\" data-def=\"SWAP\">SWAP</span>[q[s], q[2 − s]]",
          "lines": [
           13
          ],
          "kids": []
         },
         {
          "id": "n56_ass",
          "rule": "Ass",
          "status": "rule",
          "note": "",
          "pre": [
           "1 ∸ (s + 1) &lt; z4 ∧ s + 1 ≤ 3",
           "I"
          ],
          "post": [
           "1 ∸ s &lt; z4",
           "I"
          ],
          "prog": "s := s + 1",
          "lines": [
           14
          ],
          "marks": {
           "pre": [
            "1 ∸ <span class=\"sb\">(s + 1)</span> &lt; z4 ∧ <span class=\"sb\">s + 1</span> ≤ 3",
            "I"
           ],
           "post": [
            "1 ∸ <span class=\"sbx\">s</span> &lt; z4",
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
         "1 ∸ s ≥ 0",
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
      "note": "classical: Z3; quantum: equal for s=1, x0=0, x1=0, x2=0 (SymPy); equal for s=1, x0=0, x1=0, x2=1 (SymPy); equal for s=1, x0=0, x1=1, x2=0 (SymPy); equal for s=1, x0=0, x1=1, x2=1 (SymPy); equal for s=1, x0=1, x1=0, x2=0 (SymPy); equal for s=1, x0=1, x1=0, x2=1 (SymPy); equal for s=1, x0=1, x1=1, x2=0 (SymPy); equal for s=1, x0=1, x1=1, x2=1 (SymPy); equal for s=2, x0=0, x1=0, x2=0 (SymPy); equal for s=2, x0=0, x1=0, x2=1 (SymPy); equal for s=2, x0=0, x1=1, x2=0 (SymPy); equal for s=2, x0=0, x1=1, x2=1 (SymPy); equal for s=2, x0=1, x1=0, x2=0 (SymPy); equal for s=2, x0=1, x1=0, x2=1 (SymPy); equal for s=2, x0=1, x1=1, x2=0 (SymPy); equal for s=2, x0=1, x1=1, x2=1 (SymPy); equal for s=3, x0=0, x1=0, x2=0 (SymPy); equal for s=3, x0=0, x1=0, x2=1 (SymPy); equal for s=3, x0=0, x1=1, x2=0 (SymPy); equal for s=3, x0=0, x1=1, x2=1 (SymPy); equal for s=3, x0=1, x1=0, x2=0 (SymPy); equal for s=3, x0=1, x1=0, x2=1 (SymPy); equal for s=3, x0=1, x1=1, x2=0 (SymPy); equal for s=3, x0=1, x1=1, x2=1 (SymPy)",
      "entail": true,
      "lhs": [
       "¬(s &lt; 1)",
       "<span class=\"nm\" data-def=\"IRev\">IRev</span>(s)"
      ],
      "rhs": [
       "true",
       "<span class=\"nm\" data-def=\"Stage\">Stage</span>(3 − 0)"
      ],
      "lines": [],
      "kids": []
     }
    ]
   },
   {
    "id": "n49_ass",
    "rule": "Ass",
    "status": "rule",
    "note": "",
    "pre": [
     "true",
     "<span class=\"nm\" data-def=\"Stage\">Stage</span>(3 − 0)"
    ],
    "post": [
     "true",
     "<span class=\"nm\" data-def=\"Stage\">Stage</span>(3 − s)"
    ],
    "prog": "s := 0",
    "lines": [
     16
    ],
    "marks": {
     "pre": [
      "true",
      "<span class=\"nm\" data-def=\"Stage\">Stage</span>(3 − <span class=\"sb\">0</span>)"
     ],
     "post": [
      "true",
      "<span class=\"nm\" data-def=\"Stage\">Stage</span>(3 − <span class=\"sbx\">s</span>)"
     ],
     "subst": "[<span class=\"sb\">0</span>/<span class=\"sbx\">s</span>]"
    },
    "kids": []
   },
   {
    "id": "n48_conseq",
    "rule": "Conseq",
    "status": "rule",
    "note": "",
    "pre": [
     "true",
     "<span class=\"nm\" data-def=\"Stage\">Stage</span>(3 − s)"
    ],
    "post": [
     "true",
     "|<span class=\"nm\" data-def=\"x\">x</span>⟩⟨x| ⊗ |<span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨ψ|<sub>3</sub>"
    ],
    "prog": "<b>while</b> s &lt; 3 <b>do</b> <span class=\"sub\">r := 0; <b>while</b> r &lt; s <b>do</b> <span class=\"sub\"><span class=\"nm\" data-def=\"CRi\">C(R<sub>s − r + 1</sub><sup>−1</sup>)</span>[q[2 − s], q[2 − r]]; r := r + 1</span> <b>od</b>; H[q[2 − s]]; s := s + 1</span> <b>od</b>",
    "lines": [
     17,
     18,
     19,
     20,
     21,
     22,
     23,
     24,
     25
    ],
    "kids": [
     {
      "id": "n46_looptot",
      "rule": "Loop-tot",
      "status": "rule",
      "note": "",
      "pre": [
       "true",
       "<span class=\"nm\" data-def=\"Stage\">Stage</span>(3 − s)"
      ],
      "post": [
       "¬(s &lt; 3)",
       "<span class=\"nm\" data-def=\"Stage\">Stage</span>(3 − s)"
      ],
      "prog": "<b>while</b> s &lt; 3 <b>do</b> <span class=\"sub\">r := 0; <b>while</b> r &lt; s <b>do</b> <span class=\"sub\"><span class=\"nm\" data-def=\"CRi\">C(R<sub>s − r + 1</sub><sup>−1</sup>)</span>[q[2 − s], q[2 − r]]; r := r + 1</span> <b>od</b>; H[q[2 − s]]; s := s + 1</span> <b>od</b>",
      "lines": [
       17,
       18,
       19,
       20,
       21,
       22,
       23,
       24,
       25
      ],
      "kids": [
       {
        "id": "n22_seqconseq",
        "rule": "Seq + Conseq",
        "status": "rule",
        "note": "",
        "pre": [
         "s &lt; 3",
         "<span class=\"nm\" data-def=\"Stage\">Stage</span>(3 − s)"
        ],
        "post": [
         "true",
         "<span class=\"nm\" data-def=\"Stage\">Stage</span>(3 − s)"
        ],
        "prog": "r := 0; <b>while</b> r &lt; s <b>do</b> <span class=\"sub\"><span class=\"nm\" data-def=\"CRi\">C(R<sub>s − r + 1</sub><sup>−1</sup>)</span>[q[2 − s], q[2 − r]]; r := r + 1</span> <b>od</b>; H[q[2 − s]]; s := s + 1",
        "lines": [
         18,
         19,
         20,
         21,
         22,
         23,
         24
        ],
        "kids": [
         {
          "id": "n21_ent",
          "rule": "Conseq",
          "status": "checked",
          "note": "classical: Z3; quantum: equal for s=0, x0=0, x1=0, x2=0 (SymPy); equal for s=0, x0=0, x1=0, x2=1 (SymPy); equal for s=0, x0=0, x1=1, x2=0 (SymPy); equal for s=0, x0=0, x1=1, x2=1 (SymPy); equal for s=0, x0=1, x1=0, x2=0 (SymPy); equal for s=0, x0=1, x1=0, x2=1 (SymPy); equal for s=0, x0=1, x1=1, x2=0 (SymPy); equal for s=0, x0=1, x1=1, x2=1 (SymPy); equal for s=1, x0=0, x1=0, x2=0 (SymPy); equal for s=1, x0=0, x1=0, x2=1 (SymPy); equal for s=1, x0=0, x1=1, x2=0 (SymPy); equal for s=1, x0=0, x1=1, x2=1 (SymPy); equal for s=1, x0=1, x1=0, x2=0 (SymPy); equal for s=1, x0=1, x1=0, x2=1 (SymPy); equal for s=1, x0=1, x1=1, x2=0 (SymPy); equal for s=1, x0=1, x1=1, x2=1 (SymPy); equal for s=2, x0=0, x1=0, x2=0 (SymPy); equal for s=2, x0=0, x1=0, x2=1 (SymPy); equal for s=2, x0=0, x1=1, x2=0 (SymPy); equal for s=2, x0=0, x1=1, x2=1 (SymPy); equal for s=2, x0=1, x1=0, x2=0 (SymPy); equal for s=2, x0=1, x1=0, x2=1 (SymPy); equal for s=2, x0=1, x1=1, x2=0 (SymPy); equal for s=2, x0=1, x1=1, x2=1 (SymPy)",
          "entail": true,
          "lhs": [
           "s &lt; 3",
           "<span class=\"nm\" data-def=\"Stage\">Stage</span>(3 − s)"
          ],
          "rhs": [
           "s &lt; 3",
           "<span class=\"nm\" data-def=\"Lad\">Ladder</span>(2 − s, s − 0)"
          ],
          "lines": [],
          "kids": []
         },
         {
          "id": "n19_ass",
          "rule": "Ass",
          "status": "rule",
          "note": "",
          "pre": [
           "s &lt; 3",
           "<span class=\"nm\" data-def=\"Lad\">Ladder</span>(2 − s, s − 0)"
          ],
          "post": [
           "s &lt; 3",
           "<span class=\"nm\" data-def=\"Lad\">Ladder</span>(2 − s, s − r)"
          ],
          "prog": "r := 0",
          "lines": [
           18
          ],
          "marks": {
           "pre": [
            "s &lt; 3",
            "<span class=\"nm\" data-def=\"Lad\">Ladder</span>(2 − s, s − <span class=\"sb\">0</span>)"
           ],
           "post": [
            "s &lt; 3",
            "<span class=\"nm\" data-def=\"Lad\">Ladder</span>(2 − s, s − <span class=\"sbx\">r</span>)"
           ],
           "subst": "[<span class=\"sb\">0</span>/<span class=\"sbx\">r</span>]"
          },
          "kids": []
         },
         {
          "id": "n18_conseq",
          "rule": "Conseq",
          "status": "rule",
          "note": "",
          "pre": [
           "s &lt; 3",
           "<span class=\"nm\" data-def=\"Lad\">Ladder</span>(2 − s, s − r)"
          ],
          "post": [
           "s + 1 ≤ 3",
           "H[q[2 − s]]<sup>†</sup>(<span class=\"sub\"><span class=\"nm\" data-def=\"Stage\">Stage</span>(3 − (s + 1))</span>)H[q[2 − s]]"
          ],
          "prog": "<b>while</b> r &lt; s <b>do</b> <span class=\"sub\"><span class=\"nm\" data-def=\"CRi\">C(R<sub>s − r + 1</sub><sup>−1</sup>)</span>[q[2 − s], q[2 − r]]; r := r + 1</span> <b>od</b>",
          "lines": [
           19,
           20,
           21,
           22
          ],
          "kids": [
           {
            "id": "n16_looptot",
            "rule": "Loop-tot",
            "status": "rule",
            "note": "",
            "pre": [
             "s &lt; 3",
             "<span class=\"nm\" data-def=\"Lad\">Ladder</span>(2 − s, s − r)"
            ],
            "post": [
             "s &lt; 3 ∧ ¬(r &lt; s)",
             "<span class=\"nm\" data-def=\"Lad\">Ladder</span>(2 − s, s − r)"
            ],
            "prog": "<b>while</b> r &lt; s <b>do</b> <span class=\"sub\"><span class=\"nm\" data-def=\"CRi\">C(R<sub>s − r + 1</sub><sup>−1</sup>)</span>[q[2 − s], q[2 − r]]; r := r + 1</span> <b>od</b>",
            "lines": [
             19,
             20,
             21,
             22
            ],
            "kids": [
             {
              "id": "n8_seqconseq",
              "rule": "Seq + Conseq",
              "status": "rule",
              "note": "",
              "pre": [
               "s &lt; 3 ∧ r &lt; s",
               "<span class=\"nm\" data-def=\"Lad\">Ladder</span>(2 − s, s − r)"
              ],
              "post": [
               "s &lt; 3",
               "<span class=\"nm\" data-def=\"Lad\">Ladder</span>(2 − s, s − r)"
              ],
              "prog": "<span class=\"nm\" data-def=\"CRi\">C(R<sub>s − r + 1</sub><sup>−1</sup>)</span>[q[2 − s], q[2 − r]]; r := r + 1",
              "lines": [
               20,
               21
              ],
              "kids": [
               {
                "id": "n7_ent",
                "rule": "Conseq",
                "status": "checked",
                "note": "classical: Z3; quantum: equal for r=0, s=1, x0=0, x1=0, x2=0 (SymPy); equal for r=0, s=1, x0=0, x1=0, x2=1 (SymPy); equal for r=0, s=1, x0=0, x1=1, x2=0 (SymPy); equal for r=0, s=1, x0=0, x1=1, x2=1 (SymPy); equal for r=0, s=1, x0=1, x1=0, x2=0 (SymPy); equal for r=0, s=1, x0=1, x1=0, x2=1 (SymPy); equal for r=0, s=1, x0=1, x1=1, x2=0 (SymPy); equal for r=0, s=1, x0=1, x1=1, x2=1 (SymPy); equal for r=0, s=2, x0=0, x1=0, x2=0 (SymPy); equal for r=0, s=2, x0=0, x1=0, x2=1 (SymPy); equal for r=0, s=2, x0=0, x1=1, x2=0 (SymPy); equal for r=0, s=2, x0=0, x1=1, x2=1 (SymPy); equal for r=0, s=2, x0=1, x1=0, x2=0 (SymPy); equal for r=0, s=2, x0=1, x1=0, x2=1 (SymPy); equal for r=0, s=2, x0=1, x1=1, x2=0 (SymPy); equal for r=0, s=2, x0=1, x1=1, x2=1 (SymPy); equal for r=1, s=2, x0=0, x1=0, x2=0 (SymPy); equal for r=1, s=2, x0=0, x1=0, x2=1 (SymPy); equal for r=1, s=2, x0=0, x1=1, x2=0 (SymPy); equal for r=1, s=2, x0=0, x1=1, x2=1 (SymPy); equal for r=1, s=2, x0=1, x1=0, x2=0 (SymPy); equal for r=1, s=2, x0=1, x1=0, x2=1 (SymPy); equal for r=1, s=2, x0=1, x1=1, x2=0 (SymPy); equal for r=1, s=2, x0=1, x1=1, x2=1 (SymPy)",
                "entail": true,
                "lhs": [
                 "s &lt; 3 ∧ r &lt; s",
                 "<span class=\"nm\" data-def=\"Lad\">Ladder</span>(2 − s, s − r)"
                ],
                "rhs": [
                 "s &lt; 3 ∧ r + 1 ≤ 2",
                 "<span class=\"nm\" data-def=\"CRi\">C(R<sub>s − r + 1</sub><sup>−1</sup>)</span>[q[2 − s], q[2 − r]]<sup>†</sup>(<span class=\"sub\"><span class=\"nm\" data-def=\"Lad\">Ladder</span>(2 − s, s − (r + 1))</span>)<span class=\"nm\" data-def=\"CRi\">C(R<sub>s − r + 1</sub><sup>−1</sup>)</span>[q[2 − s], q[2 − r]]"
                ],
                "lines": [],
                "kids": []
               },
               {
                "id": "n6_dist",
                "rule": "Dist",
                "status": "checked",
                "note": "different qubits: Z3",
                "entail": true,
                "lhs": [
                 "s &lt; 3 ∧ r &lt; s",
                 ""
                ],
                "rhs": [
                 "Dist(q[2 − s], q[2 − r])",
                 ""
                ],
                "lines": [],
                "kids": []
               },
               {
                "id": "n4_uni",
                "rule": "Uni",
                "status": "rule",
                "note": "",
                "pre": [
                 "s &lt; 3 ∧ r + 1 ≤ 2",
                 "<span class=\"nm\" data-def=\"CRi\">C(R<sub>s − r + 1</sub><sup>−1</sup>)</span>[q[2 − s], q[2 − r]]<sup>†</sup>(<span class=\"sub\"><span class=\"nm\" data-def=\"Lad\">Ladder</span>(2 − s, s − (r + 1))</span>)<span class=\"nm\" data-def=\"CRi\">C(R<sub>s − r + 1</sub><sup>−1</sup>)</span>[q[2 − s], q[2 − r]]"
                ],
                "post": [
                 "s &lt; 3 ∧ r + 1 ≤ 2",
                 "<span class=\"nm\" data-def=\"Lad\">Ladder</span>(2 − s, s − (r + 1))"
                ],
                "prog": "<span class=\"nm\" data-def=\"CRi\">C(R<sub>s − r + 1</sub><sup>−1</sup>)</span>[q[2 − s], q[2 − r]]",
                "lines": [
                 20
                ],
                "kids": []
               },
               {
                "id": "n3_ass",
                "rule": "Ass",
                "status": "rule",
                "note": "",
                "pre": [
                 "s &lt; 3 ∧ r + 1 ≤ 2",
                 "<span class=\"nm\" data-def=\"Lad\">Ladder</span>(2 − s, s − (r + 1))"
                ],
                "post": [
                 "s &lt; 3",
                 "<span class=\"nm\" data-def=\"Lad\">Ladder</span>(2 − s, s − r)"
                ],
                "prog": "r := r + 1",
                "lines": [
                 21
                ],
                "marks": {
                 "pre": [
                  "s &lt; 3 ∧ <span class=\"sb\">r + 1</span> ≤ 2",
                  "<span class=\"nm\" data-def=\"Lad\">Ladder</span>(2 − s, s − <span class=\"sb\">(r + 1)</span>)"
                 ],
                 "post": [
                  "s &lt; 3",
                  "<span class=\"nm\" data-def=\"Lad\">Ladder</span>(2 − s, s − <span class=\"sbx\">r</span>)"
                 ],
                 "subst": "[<span class=\"sb\">r + 1</span>/<span class=\"sbx\">r</span>]"
                },
                "kids": []
               }
              ]
             },
             {
              "id": "n14_seqconseq",
              "rule": "Seq + Conseq",
              "status": "rule",
              "note": "",
              "pre": [
               "s &lt; 3 ∧ r &lt; s ∧ s ∸ r = z1",
               "I"
              ],
              "post": [
               "s ∸ r &lt; z1",
               "I"
              ],
              "prog": "<span class=\"nm\" data-def=\"CRi\">C(R<sub>s − r + 1</sub><sup>−1</sup>)</span>[q[2 − s], q[2 − r]]; r := r + 1",
              "lines": [
               20,
               21
              ],
              "kids": [
               {
                "id": "n13_ent",
                "rule": "Conseq",
                "status": "checked",
                "note": "classical: Z3; quantum: equal for r=0, s=1 (SymPy); equal for r=0, s=2 (SymPy); equal for r=1, s=2 (SymPy)",
                "entail": true,
                "lhs": [
                 "s &lt; 3 ∧ r &lt; s ∧ s ∸ r = z1",
                 "I"
                ],
                "rhs": [
                 "s ∸ (r + 1) &lt; z1 ∧ r + 1 ≤ 2",
                 "<span class=\"nm\" data-def=\"CRi\">C(R<sub>s − r + 1</sub><sup>−1</sup>)</span>[q[2 − s], q[2 − r]]<sup>†</sup>I<span class=\"nm\" data-def=\"CRi\">C(R<sub>s − r + 1</sub><sup>−1</sup>)</span>[q[2 − s], q[2 − r]]"
                ],
                "lines": [],
                "kids": []
               },
               {
                "id": "n12_dist",
                "rule": "Dist",
                "status": "checked",
                "note": "different qubits: Z3",
                "entail": true,
                "lhs": [
                 "s &lt; 3 ∧ r &lt; s ∧ s ∸ r = z1",
                 ""
                ],
                "rhs": [
                 "Dist(q[2 − s], q[2 − r])",
                 ""
                ],
                "lines": [],
                "kids": []
               },
               {
                "id": "n10_uni",
                "rule": "Uni",
                "status": "rule",
                "note": "",
                "pre": [
                 "s ∸ (r + 1) &lt; z1 ∧ r + 1 ≤ 2",
                 "<span class=\"nm\" data-def=\"CRi\">C(R<sub>s − r + 1</sub><sup>−1</sup>)</span>[q[2 − s], q[2 − r]]<sup>†</sup>I<span class=\"nm\" data-def=\"CRi\">C(R<sub>s − r + 1</sub><sup>−1</sup>)</span>[q[2 − s], q[2 − r]]"
                ],
                "post": [
                 "s ∸ (r + 1) &lt; z1 ∧ r + 1 ≤ 2",
                 "I"
                ],
                "prog": "<span class=\"nm\" data-def=\"CRi\">C(R<sub>s − r + 1</sub><sup>−1</sup>)</span>[q[2 − s], q[2 − r]]",
                "lines": [
                 20
                ],
                "kids": []
               },
               {
                "id": "n9_ass",
                "rule": "Ass",
                "status": "rule",
                "note": "",
                "pre": [
                 "s ∸ (r + 1) &lt; z1 ∧ r + 1 ≤ 2",
                 "I"
                ],
                "post": [
                 "s ∸ r &lt; z1",
                 "I"
                ],
                "prog": "r := r + 1",
                "lines": [
                 21
                ],
                "marks": {
                 "pre": [
                  "s ∸ <span class=\"sb\">(r + 1)</span> &lt; z1 ∧ <span class=\"sb\">r + 1</span> ≤ 2",
                  "I"
                 ],
                 "post": [
                  "s ∸ <span class=\"sbx\">r</span> &lt; z1",
                  "I"
                 ],
                 "subst": "[<span class=\"sb\">r + 1</span>/<span class=\"sbx\">r</span>]"
                },
                "kids": []
               }
              ]
             },
             {
              "id": "n15_ent",
              "rule": "arith",
              "status": "checked",
              "note": "classical: Z3; quantum: same predicate",
              "entail": true,
              "lhs": [
               "s &lt; 3",
               "I"
              ],
              "rhs": [
               "s ∸ r ≥ 0",
               "I"
              ],
              "lines": [],
              "kids": []
             }
            ]
           },
           {
            "id": "n17_ent",
            "rule": "Conseq",
            "status": "checked",
            "note": "classical: Z3; quantum: equal for r=0, s=0, x0=0, x1=0, x2=0 (SymPy); equal for r=0, s=0, x0=0, x1=0, x2=1 (SymPy); equal for r=0, s=0, x0=0, x1=1, x2=0 (SymPy); equal for r=0, s=0, x0=0, x1=1, x2=1 (SymPy); equal for r=0, s=0, x0=1, x1=0, x2=0 (SymPy); equal for r=0, s=0, x0=1, x1=0, x2=1 (SymPy); equal for r=0, s=0, x0=1, x1=1, x2=0 (SymPy); equal for r=0, s=0, x0=1, x1=1, x2=1 (SymPy); equal for r=1, s=0, x0=0, x1=0, x2=0 (SymPy); equal for r=1, s=0, x0=0, x1=0, x2=1 (SymPy); equal for r=1, s=0, x0=0, x1=1, x2=0 (SymPy); equal for r=1, s=0, x0=0, x1=1, x2=1 (SymPy); equal for r=1, s=0, x0=1, x1=0, x2=0 (SymPy); equal for r=1, s=0, x0=1, x1=0, x2=1 (SymPy); equal for r=1, s=0, x0=1, x1=1, x2=0 (SymPy); equal for r=1, s=0, x0=1, x1=1, x2=1 (SymPy); equal for r=1, s=1, x0=0, x1=0, x2=0 (SymPy); equal for r=1, s=1, x0=0, x1=0, x2=1 (SymPy); equal for r=1, s=1, x0=0, x1=1, x2=0 (SymPy); equal for r=1, s=1, x0=0, x1=1, x2=1 (SymPy); equal for r=1, s=1, x0=1, x1=0, x2=0 (SymPy); equal for r=1, s=1, x0=1, x1=0, x2=1 (SymPy); equal for r=1, s=1, x0=1, x1=1, x2=0 (SymPy); equal for r=1, s=1, x0=1, x1=1, x2=1 (SymPy); equal for r=2, s=0, x0=0, x1=0, x2=0 (SymPy); equal for r=2, s=0, x0=0, x1=0, x2=1 (SymPy); equal for r=2, s=0, x0=0, x1=1, x2=0 (SymPy); equal for r=2, s=0, x0=0, x1=1, x2=1 (SymPy); equal for r=2, s=0, x0=1, x1=0, x2=0 (SymPy); equal for r=2, s=0, x0=1, x1=0, x2=1 (SymPy); equal for r=2, s=0, x0=1, x1=1, x2=0 (SymPy); equal for r=2, s=0, x0=1, x1=1, x2=1 (SymPy); equal for r=2, s=1, x0=0, x1=0, x2=0 (SymPy); equal for r=2, s=1, x0=0, x1=0, x2=1 (SymPy); equal for r=2, s=1, x0=0, x1=1, x2=0 (SymPy); equal for r=2, s=1, x0=0, x1=1, x2=1 (SymPy); equal for r=2, s=1, x0=1, x1=0, x2=0 (SymPy); equal for r=2, s=1, x0=1, x1=0, x2=1 (SymPy); equal for r=2, s=1, x0=1, x1=1, x2=0 (SymPy); equal for r=2, s=1, x0=1, x1=1, x2=1 (SymPy); equal for r=2, s=2, x0=0, x1=0, x2=0 (SymPy); equal for r=2, s=2, x0=0, x1=0, x2=1 (SymPy); equal for r=2, s=2, x0=0, x1=1, x2=0 (SymPy); equal for r=2, s=2, x0=0, x1=1, x2=1 (SymPy); equal for r=2, s=2, x0=1, x1=0, x2=0 (SymPy); equal for r=2, s=2, x0=1, x1=0, x2=1 (SymPy); equal for r=2, s=2, x0=1, x1=1, x2=0 (SymPy); equal for r=2, s=2, x0=1, x1=1, x2=1 (SymPy)",
            "entail": true,
            "lhs": [
             "s &lt; 3 ∧ ¬(r &lt; s)",
             "<span class=\"nm\" data-def=\"Lad\">Ladder</span>(2 − s, s − r)"
            ],
            "rhs": [
             "s + 1 ≤ 3",
             "H[q[2 − s]]<sup>†</sup>(<span class=\"sub\"><span class=\"nm\" data-def=\"Stage\">Stage</span>(3 − (s + 1))</span>)H[q[2 − s]]"
            ],
            "lines": [],
            "kids": []
           }
          ]
         },
         {
          "id": "n2_uni",
          "rule": "Uni",
          "status": "rule",
          "note": "",
          "pre": [
           "s + 1 ≤ 3",
           "H[q[2 − s]]<sup>†</sup>(<span class=\"sub\"><span class=\"nm\" data-def=\"Stage\">Stage</span>(3 − (s + 1))</span>)H[q[2 − s]]"
          ],
          "post": [
           "s + 1 ≤ 3",
           "<span class=\"nm\" data-def=\"Stage\">Stage</span>(3 − (s + 1))"
          ],
          "prog": "H[q[2 − s]]",
          "lines": [
           23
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
           "<span class=\"nm\" data-def=\"Stage\">Stage</span>(3 − (s + 1))"
          ],
          "post": [
           "true",
           "<span class=\"nm\" data-def=\"Stage\">Stage</span>(3 − s)"
          ],
          "prog": "s := s + 1",
          "lines": [
           24
          ],
          "marks": {
           "pre": [
            "<span class=\"sb\">s + 1</span> ≤ 3",
            "<span class=\"nm\" data-def=\"Stage\">Stage</span>(3 − <span class=\"sb\">(s + 1)</span>)"
           ],
           "post": [
            "true",
            "<span class=\"nm\" data-def=\"Stage\">Stage</span>(3 − <span class=\"sbx\">s</span>)"
           ],
           "subst": "[<span class=\"sb\">s + 1</span>/<span class=\"sbx\">s</span>]"
          },
          "kids": []
         }
        ]
       },
       {
        "id": "n44_seqconseq",
        "rule": "Seq + Conseq",
        "status": "rule",
        "note": "",
        "pre": [
         "s &lt; 3 ∧ 3 ∸ s = z2",
         "I"
        ],
        "post": [
         "3 ∸ s &lt; z2",
         "I"
        ],
        "prog": "r := 0; <b>while</b> r &lt; s <b>do</b> <span class=\"sub\"><span class=\"nm\" data-def=\"CRi\">C(R<sub>s − r + 1</sub><sup>−1</sup>)</span>[q[2 − s], q[2 − r]]; r := r + 1</span> <b>od</b>; H[q[2 − s]]; s := s + 1",
        "lines": [
         18,
         19,
         20,
         21,
         22,
         23,
         24
        ],
        "kids": [
         {
          "id": "n43_ent",
          "rule": "Conseq",
          "status": "checked",
          "note": "classical: Z3; quantum: same predicate",
          "entail": true,
          "lhs": [
           "s &lt; 3 ∧ 3 ∸ s = z2",
           "I"
          ],
          "rhs": [
           "s &lt; 3 ∧ 3 ∸ (s + 1) &lt; z2 ∧ s + 1 ≤ 3",
           "I"
          ],
          "lines": [],
          "kids": []
         },
         {
          "id": "n41_ass",
          "rule": "Ass",
          "status": "rule",
          "note": "",
          "pre": [
           "s &lt; 3 ∧ 3 ∸ (s + 1) &lt; z2 ∧ s + 1 ≤ 3",
           "I"
          ],
          "post": [
           "s &lt; 3 ∧ 3 ∸ (s + 1) &lt; z2 ∧ s + 1 ≤ 3",
           "I"
          ],
          "prog": "r := 0",
          "lines": [
           18
          ],
          "kids": []
         },
         {
          "id": "n40_conseq",
          "rule": "Conseq",
          "status": "rule",
          "note": "",
          "pre": [
           "s &lt; 3 ∧ 3 ∸ (s + 1) &lt; z2 ∧ s + 1 ≤ 3",
           "I"
          ],
          "post": [
           "3 ∸ (s + 1) &lt; z2 ∧ s + 1 ≤ 3",
           "H[q[2 − s]]<sup>†</sup>IH[q[2 − s]]"
          ],
          "prog": "<b>while</b> r &lt; s <b>do</b> <span class=\"sub\"><span class=\"nm\" data-def=\"CRi\">C(R<sub>s − r + 1</sub><sup>−1</sup>)</span>[q[2 − s], q[2 − r]]; r := r + 1</span> <b>od</b>",
          "lines": [
           19,
           20,
           21,
           22
          ],
          "kids": [
           {
            "id": "n38_looptot",
            "rule": "Loop-tot",
            "status": "rule",
            "note": "",
            "pre": [
             "s &lt; 3 ∧ 3 ∸ (s + 1) &lt; z2 ∧ s + 1 ≤ 3",
             "I"
            ],
            "post": [
             "s &lt; 3 ∧ 3 ∸ (s + 1) &lt; z2 ∧ s + 1 ≤ 3 ∧ ¬(r &lt; s)",
             "I"
            ],
            "prog": "<b>while</b> r &lt; s <b>do</b> <span class=\"sub\"><span class=\"nm\" data-def=\"CRi\">C(R<sub>s − r + 1</sub><sup>−1</sup>)</span>[q[2 − s], q[2 − r]]; r := r + 1</span> <b>od</b>",
            "lines": [
             19,
             20,
             21,
             22
            ],
            "kids": [
             {
              "id": "n30_seqconseq",
              "rule": "Seq + Conseq",
              "status": "rule",
              "note": "",
              "pre": [
               "s &lt; 3 ∧ 3 ∸ (s + 1) &lt; z2 ∧ s + 1 ≤ 3 ∧ r &lt; s",
               "I"
              ],
              "post": [
               "s &lt; 3 ∧ 3 ∸ (s + 1) &lt; z2 ∧ s + 1 ≤ 3",
               "I"
              ],
              "prog": "<span class=\"nm\" data-def=\"CRi\">C(R<sub>s − r + 1</sub><sup>−1</sup>)</span>[q[2 − s], q[2 − r]]; r := r + 1",
              "lines": [
               20,
               21
              ],
              "kids": [
               {
                "id": "n29_ent",
                "rule": "Conseq",
                "status": "checked",
                "note": "classical: Z3; quantum: equal for r=0, s=1 (SymPy); equal for r=0, s=2 (SymPy); equal for r=1, s=2 (SymPy)",
                "entail": true,
                "lhs": [
                 "s &lt; 3 ∧ 3 ∸ (s + 1) &lt; z2 ∧ s + 1 ≤ 3 ∧ r &lt; s",
                 "I"
                ],
                "rhs": [
                 "s &lt; 3 ∧ 3 ∸ (s + 1) &lt; z2 ∧ s + 1 ≤ 3 ∧ r + 1 ≤ 2",
                 "<span class=\"nm\" data-def=\"CRi\">C(R<sub>s − r + 1</sub><sup>−1</sup>)</span>[q[2 − s], q[2 − r]]<sup>†</sup>I<span class=\"nm\" data-def=\"CRi\">C(R<sub>s − r + 1</sub><sup>−1</sup>)</span>[q[2 − s], q[2 − r]]"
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
                 "s &lt; 3 ∧ 3 ∸ (s + 1) &lt; z2 ∧ s + 1 ≤ 3 ∧ r &lt; s",
                 ""
                ],
                "rhs": [
                 "Dist(q[2 − s], q[2 − r])",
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
                 "s &lt; 3 ∧ 3 ∸ (s + 1) &lt; z2 ∧ s + 1 ≤ 3 ∧ r + 1 ≤ 2",
                 "<span class=\"nm\" data-def=\"CRi\">C(R<sub>s − r + 1</sub><sup>−1</sup>)</span>[q[2 − s], q[2 − r]]<sup>†</sup>I<span class=\"nm\" data-def=\"CRi\">C(R<sub>s − r + 1</sub><sup>−1</sup>)</span>[q[2 − s], q[2 − r]]"
                ],
                "post": [
                 "s &lt; 3 ∧ 3 ∸ (s + 1) &lt; z2 ∧ s + 1 ≤ 3 ∧ r + 1 ≤ 2",
                 "I"
                ],
                "prog": "<span class=\"nm\" data-def=\"CRi\">C(R<sub>s − r + 1</sub><sup>−1</sup>)</span>[q[2 − s], q[2 − r]]",
                "lines": [
                 20
                ],
                "kids": []
               },
               {
                "id": "n25_ass",
                "rule": "Ass",
                "status": "rule",
                "note": "",
                "pre": [
                 "s &lt; 3 ∧ 3 ∸ (s + 1) &lt; z2 ∧ s + 1 ≤ 3 ∧ r + 1 ≤ 2",
                 "I"
                ],
                "post": [
                 "s &lt; 3 ∧ 3 ∸ (s + 1) &lt; z2 ∧ s + 1 ≤ 3",
                 "I"
                ],
                "prog": "r := r + 1",
                "lines": [
                 21
                ],
                "kids": []
               }
              ]
             },
             {
              "id": "n36_seqconseq",
              "rule": "Seq + Conseq",
              "status": "rule",
              "note": "",
              "pre": [
               "s &lt; 3 ∧ 3 ∸ (s + 1) &lt; z2 ∧ s + 1 ≤ 3 ∧ r &lt; s ∧ s ∸ r = z3",
               "I"
              ],
              "post": [
               "s ∸ r &lt; z3",
               "I"
              ],
              "prog": "<span class=\"nm\" data-def=\"CRi\">C(R<sub>s − r + 1</sub><sup>−1</sup>)</span>[q[2 − s], q[2 − r]]; r := r + 1",
              "lines": [
               20,
               21
              ],
              "kids": [
               {
                "id": "n35_ent",
                "rule": "Conseq",
                "status": "checked",
                "note": "classical: Z3; quantum: equal for r=0, s=1 (SymPy); equal for r=0, s=2 (SymPy); equal for r=1, s=2 (SymPy)",
                "entail": true,
                "lhs": [
                 "s &lt; 3 ∧ 3 ∸ (s + 1) &lt; z2 ∧ s + 1 ≤ 3 ∧ r &lt; s ∧ s ∸ r = z3",
                 "I"
                ],
                "rhs": [
                 "s ∸ (r + 1) &lt; z3 ∧ r + 1 ≤ 2",
                 "<span class=\"nm\" data-def=\"CRi\">C(R<sub>s − r + 1</sub><sup>−1</sup>)</span>[q[2 − s], q[2 − r]]<sup>†</sup>I<span class=\"nm\" data-def=\"CRi\">C(R<sub>s − r + 1</sub><sup>−1</sup>)</span>[q[2 − s], q[2 − r]]"
                ],
                "lines": [],
                "kids": []
               },
               {
                "id": "n34_dist",
                "rule": "Dist",
                "status": "checked",
                "note": "different qubits: Z3",
                "entail": true,
                "lhs": [
                 "s &lt; 3 ∧ 3 ∸ (s + 1) &lt; z2 ∧ s + 1 ≤ 3 ∧ r &lt; s ∧ s ∸ r = z3",
                 ""
                ],
                "rhs": [
                 "Dist(q[2 − s], q[2 − r])",
                 ""
                ],
                "lines": [],
                "kids": []
               },
               {
                "id": "n32_uni",
                "rule": "Uni",
                "status": "rule",
                "note": "",
                "pre": [
                 "s ∸ (r + 1) &lt; z3 ∧ r + 1 ≤ 2",
                 "<span class=\"nm\" data-def=\"CRi\">C(R<sub>s − r + 1</sub><sup>−1</sup>)</span>[q[2 − s], q[2 − r]]<sup>†</sup>I<span class=\"nm\" data-def=\"CRi\">C(R<sub>s − r + 1</sub><sup>−1</sup>)</span>[q[2 − s], q[2 − r]]"
                ],
                "post": [
                 "s ∸ (r + 1) &lt; z3 ∧ r + 1 ≤ 2",
                 "I"
                ],
                "prog": "<span class=\"nm\" data-def=\"CRi\">C(R<sub>s − r + 1</sub><sup>−1</sup>)</span>[q[2 − s], q[2 − r]]",
                "lines": [
                 20
                ],
                "kids": []
               },
               {
                "id": "n31_ass",
                "rule": "Ass",
                "status": "rule",
                "note": "",
                "pre": [
                 "s ∸ (r + 1) &lt; z3 ∧ r + 1 ≤ 2",
                 "I"
                ],
                "post": [
                 "s ∸ r &lt; z3",
                 "I"
                ],
                "prog": "r := r + 1",
                "lines": [
                 21
                ],
                "marks": {
                 "pre": [
                  "s ∸ <span class=\"sb\">(r + 1)</span> &lt; z3 ∧ <span class=\"sb\">r + 1</span> ≤ 2",
                  "I"
                 ],
                 "post": [
                  "s ∸ <span class=\"sbx\">r</span> &lt; z3",
                  "I"
                 ],
                 "subst": "[<span class=\"sb\">r + 1</span>/<span class=\"sbx\">r</span>]"
                },
                "kids": []
               }
              ]
             },
             {
              "id": "n37_ent",
              "rule": "arith",
              "status": "checked",
              "note": "classical: Z3; quantum: same predicate",
              "entail": true,
              "lhs": [
               "s &lt; 3 ∧ 3 ∸ (s + 1) &lt; z2 ∧ s + 1 ≤ 3",
               "I"
              ],
              "rhs": [
               "s ∸ r ≥ 0",
               "I"
              ],
              "lines": [],
              "kids": []
             }
            ]
           },
           {
            "id": "n39_ent",
            "rule": "Conseq",
            "status": "checked",
            "note": "classical: Z3; quantum: equal for s=0 (SymPy); equal for s=1 (SymPy); equal for s=2 (SymPy)",
            "entail": true,
            "lhs": [
             "s &lt; 3 ∧ 3 ∸ (s + 1) &lt; z2 ∧ s + 1 ≤ 3 ∧ ¬(r &lt; s)",
             "I"
            ],
            "rhs": [
             "3 ∸ (s + 1) &lt; z2 ∧ s + 1 ≤ 3",
             "H[q[2 − s]]<sup>†</sup>IH[q[2 − s]]"
            ],
            "lines": [],
            "kids": []
           }
          ]
         },
         {
          "id": "n24_uni",
          "rule": "Uni",
          "status": "rule",
          "note": "",
          "pre": [
           "3 ∸ (s + 1) &lt; z2 ∧ s + 1 ≤ 3",
           "H[q[2 − s]]<sup>†</sup>IH[q[2 − s]]"
          ],
          "post": [
           "3 ∸ (s + 1) &lt; z2 ∧ s + 1 ≤ 3",
           "I"
          ],
          "prog": "H[q[2 − s]]",
          "lines": [
           23
          ],
          "kids": []
         },
         {
          "id": "n23_ass",
          "rule": "Ass",
          "status": "rule",
          "note": "",
          "pre": [
           "3 ∸ (s + 1) &lt; z2 ∧ s + 1 ≤ 3",
           "I"
          ],
          "post": [
           "3 ∸ s &lt; z2",
           "I"
          ],
          "prog": "s := s + 1",
          "lines": [
           24
          ],
          "marks": {
           "pre": [
            "3 ∸ <span class=\"sb\">(s + 1)</span> &lt; z2 ∧ <span class=\"sb\">s + 1</span> ≤ 3",
            "I"
           ],
           "post": [
            "3 ∸ <span class=\"sbx\">s</span> &lt; z2",
            "I"
           ],
           "subst": "[<span class=\"sb\">s + 1</span>/<span class=\"sbx\">s</span>]"
          },
          "kids": []
         }
        ]
       },
       {
        "id": "n45_ent",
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
      "id": "n47_ent",
      "rule": "Conseq",
      "status": "checked",
      "note": "classical: Z3; quantum: equal for s=3, x0=0, x1=0, x2=0 (SymPy); equal for s=3, x0=0, x1=0, x2=1 (SymPy); equal for s=3, x0=0, x1=1, x2=0 (SymPy); equal for s=3, x0=0, x1=1, x2=1 (SymPy); equal for s=3, x0=1, x1=0, x2=0 (SymPy); equal for s=3, x0=1, x1=0, x2=1 (SymPy); equal for s=3, x0=1, x1=1, x2=0 (SymPy); equal for s=3, x0=1, x1=1, x2=1 (SymPy)",
      "entail": true,
      "lhs": [
       "¬(s &lt; 3)",
       "<span class=\"nm\" data-def=\"Stage\">Stage</span>(3 − s)"
      ],
      "rhs": [
       "true",
       "|<span class=\"nm\" data-def=\"x\">x</span>⟩⟨x| ⊗ |<span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨ψ|<sub>3</sub>"
      ],
      "lines": [],
      "kids": []
     }
    ]
   }
  ]
 },
 "counts": {
  "rule": 55,
  "checked": 33
 },
 "matrixNotes": [],
 "states": {
  "pre": {
   "q[0]": "|0⟩",
   "q[1]": "|0⟩",
   "q[2]": "|0⟩",
   "q[3]": "|1⟩"
  },
  "1": {
   "q[0]": "|0⟩",
   "q[1]": "|0⟩",
   "q[2]": "|0⟩",
   "q[3]": "|1⟩"
  },
  "2": {
   "q[0]": "|0⟩",
   "q[1]": "|0⟩",
   "q[2]": "|0⟩",
   "q[3]": "|1⟩"
  },
  "3": {
   "q[0]": "|+⟩",
   "q[1]": "|0⟩",
   "q[2]": "|0⟩",
   "q[3]": "|1⟩"
  },
  "4": {
   "q[0]": "|+⟩",
   "q[1]": "|0⟩",
   "q[2]": "|0⟩",
   "q[3]": "|1⟩"
  },
  "5": {
   "q[0]": "|+⟩",
   "q[1]": "|+⟩",
   "q[2]": "|+⟩",
   "q[3]": "|1⟩"
  },
  "6": {
   "q[0]": "|+⟩",
   "q[1]": "|+⟩",
   "q[2]": "|+⟩",
   "q[3]": "|1⟩"
  },
  "7": {
   "q[0]": "|+⟩",
   "q[1]": "|+⟩",
   "q[2]": "|+⟩",
   "q[3]": "|1⟩"
  },
  "8": {
   "q[0]": "<span class=\"nm\" data-def=\"ph\">ph</span>(0.100)",
   "q[1]": "|+⟩",
   "q[2]": "|+⟩",
   "q[3]": "|1⟩"
  },
  "9": {
   "q[0]": "<span class=\"nm\" data-def=\"ph\">ph</span>(0.100)",
   "q[1]": "|+⟩",
   "q[2]": "|+⟩",
   "q[3]": "|1⟩"
  },
  "10": {
   "q[0]": "<span class=\"nm\" data-def=\"ph\">ph</span>(0.100)",
   "q[1]": "<span class=\"nm\" data-def=\"ph\">ph</span>(0.010)",
   "q[2]": "<span class=\"nm\" data-def=\"ph\">ph</span>(0.101)",
   "q[3]": "|1⟩"
  },
  "11": {
   "q[0]": "<span class=\"nm\" data-def=\"ph\">ph</span>(0.100)",
   "q[1]": "<span class=\"nm\" data-def=\"ph\">ph</span>(0.010)",
   "q[2]": "<span class=\"nm\" data-def=\"ph\">ph</span>(0.101)",
   "q[3]": "|1⟩"
  },
  "12": {
   "q[0]": "<span class=\"nm\" data-def=\"ph\">ph</span>(0.100)",
   "q[1]": "<span class=\"nm\" data-def=\"ph\">ph</span>(0.010)",
   "q[2]": "<span class=\"nm\" data-def=\"ph\">ph</span>(0.101)",
   "q[3]": "|1⟩"
  },
  "13": {
   "q[0]": "<span class=\"nm\" data-def=\"ph\">ph</span>(0.101)",
   "q[1]": "<span class=\"nm\" data-def=\"ph\">ph</span>(0.010)",
   "q[2]": "<span class=\"nm\" data-def=\"ph\">ph</span>(0.100)",
   "q[3]": "|1⟩"
  },
  "14": {
   "q[0]": "<span class=\"nm\" data-def=\"ph\">ph</span>(0.101)",
   "q[1]": "<span class=\"nm\" data-def=\"ph\">ph</span>(0.010)",
   "q[2]": "<span class=\"nm\" data-def=\"ph\">ph</span>(0.100)",
   "q[3]": "|1⟩"
  },
  "15": {
   "q[0]": "<span class=\"nm\" data-def=\"ph\">ph</span>(0.101)",
   "q[1]": "<span class=\"nm\" data-def=\"ph\">ph</span>(0.010)",
   "q[2]": "<span class=\"nm\" data-def=\"ph\">ph</span>(0.100)",
   "q[3]": "|1⟩"
  },
  "16": {
   "q[0]": "<span class=\"nm\" data-def=\"ph\">ph</span>(0.101)",
   "q[1]": "<span class=\"nm\" data-def=\"ph\">ph</span>(0.010)",
   "q[2]": "<span class=\"nm\" data-def=\"ph\">ph</span>(0.100)",
   "q[3]": "|1⟩"
  },
  "17": {
   "q[0]": "<span class=\"nm\" data-def=\"ph\">ph</span>(0.101)",
   "q[1]": "<span class=\"nm\" data-def=\"ph\">ph</span>(0.010)",
   "q[2]": "<span class=\"nm\" data-def=\"ph\">ph</span>(0.100)",
   "q[3]": "|1⟩"
  },
  "18": {
   "q[0]": "<span class=\"nm\" data-def=\"ph\">ph</span>(0.101)",
   "q[1]": "<span class=\"nm\" data-def=\"ph\">ph</span>(0.010)",
   "q[2]": "<span class=\"nm\" data-def=\"ph\">ph</span>(0.100)",
   "q[3]": "|1⟩"
  },
  "22": {
   "q[0]": "<span class=\"nm\" data-def=\"ph\">ph</span>(0.101)",
   "q[1]": "<span class=\"nm\" data-def=\"ph\">ph</span>(0.010)",
   "q[2]": "<span class=\"nm\" data-def=\"ph\">ph</span>(0.100)",
   "q[3]": "|1⟩"
  },
  "23": {
   "q[0]": "<span class=\"nm\" data-def=\"ph\">ph</span>(0.101)",
   "q[1]": "<span class=\"nm\" data-def=\"ph\">ph</span>(0.010)",
   "q[2]": "|1⟩",
   "q[3]": "|1⟩"
  },
  "24": {
   "q[0]": "<span class=\"nm\" data-def=\"ph\">ph</span>(0.101)",
   "q[1]": "<span class=\"nm\" data-def=\"ph\">ph</span>(0.010)",
   "q[2]": "|1⟩",
   "q[3]": "|1⟩"
  },
  "25": {
   "q[0]": "|1⟩",
   "q[1]": "|0⟩",
   "q[2]": "|1⟩",
   "q[3]": "|1⟩"
  },
  "post": {
   "q[0]": "|1⟩",
   "q[1]": "|0⟩",
   "q[2]": "|1⟩",
   "q[3]": "|1⟩"
  },
  "byEnv": {
   "3": [
    {
     "env": {
      "c": 0,
      "x0": 1,
      "x1": 0,
      "x2": 1
     },
     "q[0]": "|+⟩",
     "q[1]": "|0⟩",
     "q[2]": "|0⟩",
     "q[3]": "|1⟩"
    },
    {
     "env": {
      "c": 1,
      "x0": 1,
      "x1": 0,
      "x2": 1
     },
     "q[0]": "|+⟩",
     "q[1]": "|+⟩",
     "q[2]": "|0⟩",
     "q[3]": "|1⟩"
    },
    {
     "env": {
      "c": 2,
      "x0": 1,
      "x1": 0,
      "x2": 1
     },
     "q[0]": "|+⟩",
     "q[1]": "|+⟩",
     "q[2]": "|+⟩",
     "q[3]": "|1⟩"
    }
   ],
   "8": [
    {
     "env": {
      "c": 0,
      "x0": 1,
      "x1": 0,
      "x2": 1
     },
     "q[0]": "<span class=\"nm\" data-def=\"ph\">ph</span>(0.100)",
     "q[1]": "|+⟩",
     "q[2]": "|+⟩",
     "q[3]": "|1⟩"
    },
    {
     "env": {
      "c": 1,
      "x0": 1,
      "x1": 0,
      "x2": 1
     },
     "q[0]": "<span class=\"nm\" data-def=\"ph\">ph</span>(0.100)",
     "q[1]": "<span class=\"nm\" data-def=\"ph\">ph</span>(0.010)",
     "q[2]": "|+⟩",
     "q[3]": "|1⟩"
    },
    {
     "env": {
      "c": 2,
      "x0": 1,
      "x1": 0,
      "x2": 1
     },
     "q[0]": "<span class=\"nm\" data-def=\"ph\">ph</span>(0.100)",
     "q[1]": "<span class=\"nm\" data-def=\"ph\">ph</span>(0.010)",
     "q[2]": "<span class=\"nm\" data-def=\"ph\">ph</span>(0.101)",
     "q[3]": "|1⟩"
    }
   ],
   "13": [
    {
     "env": {
      "c": 3,
      "s": 0,
      "x0": 1,
      "x1": 0,
      "x2": 1
     },
     "q[0]": "<span class=\"nm\" data-def=\"ph\">ph</span>(0.101)",
     "q[1]": "<span class=\"nm\" data-def=\"ph\">ph</span>(0.010)",
     "q[2]": "<span class=\"nm\" data-def=\"ph\">ph</span>(0.100)",
     "q[3]": "|1⟩"
    }
   ],
   "23": [
    {
     "env": {
      "c": 3,
      "r": 0,
      "s": 0,
      "x0": 1,
      "x1": 0,
      "x2": 1
     },
     "q[0]": "<span class=\"nm\" data-def=\"ph\">ph</span>(0.101)",
     "q[1]": "<span class=\"nm\" data-def=\"ph\">ph</span>(0.010)",
     "q[2]": "|1⟩",
     "q[3]": "|1⟩"
    },
    {
     "env": {
      "c": 3,
      "r": 1,
      "s": 1,
      "x0": 1,
      "x1": 0,
      "x2": 1
     },
     "q[0]": "<span class=\"nm\" data-def=\"ph\">ph</span>(0.101)",
     "q[1]": "|0⟩",
     "q[2]": "|1⟩",
     "q[3]": "|1⟩"
    },
    {
     "env": {
      "c": 3,
      "r": 2,
      "s": 2,
      "x0": 1,
      "x1": 0,
      "x2": 1
     },
     "q[0]": "|1⟩",
     "q[1]": "|0⟩",
     "q[2]": "|1⟩",
     "q[3]": "|1⟩"
    }
   ],
   "20": [
    {
     "env": {
      "c": 3,
      "r": 0,
      "s": 1,
      "x0": 1,
      "x1": 0,
      "x2": 1
     },
     "q[0]": "<span class=\"nm\" data-def=\"ph\">ph</span>(0.101)",
     "q[1]": "|+⟩",
     "q[2]": "|1⟩",
     "q[3]": "|1⟩"
    },
    {
     "env": {
      "c": 3,
      "r": 0,
      "s": 2,
      "x0": 1,
      "x1": 0,
      "x2": 1
     },
     "q[0]": "<span class=\"nm\" data-def=\"ph\">ph</span>(0.100)",
     "q[1]": "|0⟩",
     "q[2]": "|1⟩",
     "q[3]": "|1⟩"
    },
    {
     "env": {
      "c": 3,
      "r": 1,
      "s": 2,
      "x0": 1,
      "x1": 0,
      "x2": 1
     },
     "q[0]": "<span class=\"nm\" data-def=\"ph\">ph</span>(0.100)",
     "q[1]": "|0⟩",
     "q[2]": "|1⟩",
     "q[3]": "|1⟩"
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
     ],
     [
      [
       "q[3]"
      ],
      "Nor",
      "1"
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
     ],
     [
      [
       "q[3]"
      ],
      "Nor",
      "1"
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
     ],
     [
      [
       "q[3]"
      ],
      "Nor",
      "1"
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
     ],
     [
      [
       "q[3]"
      ],
      "Nor",
      "1"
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
     ],
     [
      [
       "q[3]"
      ],
      "Nor",
      "1"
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
     ],
     [
      [
       "q[3]"
      ],
      "Nor",
      "1"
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
     ],
     [
      [
       "q[3]"
      ],
      "Nor",
      "1"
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
     ],
     [
      [
       "q[3]"
      ],
      "Nor",
      "1"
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
       "q[0]"
      ],
      "Had",
      "0.1"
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
     ],
     [
      [
       "q[3]"
      ],
      "Nor",
      "1"
     ]
    ],
    "env": {
     "c": 0
    },
    "rule": [
     "G-Ctrl",
     "G-One"
    ],
    "why": [
     "q[3] is Nor(1) and a control of the gate, so it stays Nor(1)",
     "q[0] goes from Had(0) to Had(0.1): the gate maps basis states to basis states"
    ]
   },
   "9": {
    "gamma": [
     [
      [
       "q[0]"
      ],
      "Had",
      "0.1"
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
     ],
     [
      [
       "q[3]"
      ],
      "Nor",
      "1"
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
       "q[0]"
      ],
      "Had",
      "0.1"
     ],
     [
      [
       "q[1]"
      ],
      "Had",
      "0.01"
     ],
     [
      [
       "q[2]"
      ],
      "Had",
      "0.101"
     ],
     [
      [
       "q[3]"
      ],
      "Nor",
      "1"
     ]
    ],
    "env": {
     "c": 3
    }
   },
   "11": {
    "gamma": [
     [
      [
       "q[0]"
      ],
      "Had",
      "0.1"
     ],
     [
      [
       "q[1]"
      ],
      "Had",
      "0.01"
     ],
     [
      [
       "q[2]"
      ],
      "Had",
      "0.101"
     ],
     [
      [
       "q[3]"
      ],
      "Nor",
      "1"
     ]
    ],
    "env": {
     "c": 3,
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
      "0.1"
     ],
     [
      [
       "q[1]"
      ],
      "Had",
      "0.01"
     ],
     [
      [
       "q[2]"
      ],
      "Had",
      "0.101"
     ],
     [
      [
       "q[3]"
      ],
      "Nor",
      "1"
     ]
    ],
    "env": {
     "c": 3,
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
      "0.101"
     ],
     [
      [
       "q[1]"
      ],
      "Had",
      "0.01"
     ],
     [
      [
       "q[2]"
      ],
      "Had",
      "0.1"
     ],
     [
      [
       "q[3]"
      ],
      "Nor",
      "1"
     ]
    ],
    "env": {
     "c": 3,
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
      "0.101"
     ],
     [
      [
       "q[1]"
      ],
      "Had",
      "0.01"
     ],
     [
      [
       "q[2]"
      ],
      "Had",
      "0.1"
     ],
     [
      [
       "q[3]"
      ],
      "Nor",
      "1"
     ]
    ],
    "env": {
     "c": 3,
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
      "0.101"
     ],
     [
      [
       "q[1]"
      ],
      "Had",
      "0.01"
     ],
     [
      [
       "q[2]"
      ],
      "Had",
      "0.1"
     ],
     [
      [
       "q[3]"
      ],
      "Nor",
      "1"
     ]
    ],
    "env": {
     "c": 3,
     "s": 1
    }
   },
   "16": {
    "gamma": [
     [
      [
       "q[0]"
      ],
      "Had",
      "0.101"
     ],
     [
      [
       "q[1]"
      ],
      "Had",
      "0.01"
     ],
     [
      [
       "q[2]"
      ],
      "Had",
      "0.1"
     ],
     [
      [
       "q[3]"
      ],
      "Nor",
      "1"
     ]
    ],
    "env": {
     "c": 3,
     "s": 0
    },
    "rule": [
     "T-Assign"
    ],
    "why": []
   },
   "17": {
    "gamma": [
     [
      [
       "q[0]"
      ],
      "Had",
      "0.101"
     ],
     [
      [
       "q[1]"
      ],
      "Had",
      "0.01"
     ],
     [
      [
       "q[2]"
      ],
      "Had",
      "0.1"
     ],
     [
      [
       "q[3]"
      ],
      "Nor",
      "1"
     ]
    ],
    "env": {
     "c": 3,
     "s": 0
    },
    "rule": [
     "T-While"
    ],
    "why": []
   },
   "18": {
    "gamma": [
     [
      [
       "q[0]"
      ],
      "Had",
      "0.101"
     ],
     [
      [
       "q[1]"
      ],
      "Had",
      "0.01"
     ],
     [
      [
       "q[2]"
      ],
      "Had",
      "0.1"
     ],
     [
      [
       "q[3]"
      ],
      "Nor",
      "1"
     ]
    ],
    "env": {
     "c": 3,
     "r": 0,
     "s": 0
    },
    "rule": [
     "T-Assign"
    ],
    "why": []
   },
   "19": {
    "gamma": [
     [
      [
       "q[0]"
      ],
      "Had",
      "0.101"
     ],
     [
      [
       "q[1]"
      ],
      "Had",
      "0.01"
     ],
     [
      [
       "q[2]"
      ],
      "Nor",
      "1"
     ],
     [
      [
       "q[3]"
      ],
      "Nor",
      "1"
     ]
    ],
    "env": {
     "c": 3,
     "r": 0,
     "s": 1
    },
    "rule": [
     "T-While"
    ],
    "why": []
   },
   "22": {
    "gamma": [
     [
      [
       "q[0]"
      ],
      "Had",
      "0.101"
     ],
     [
      [
       "q[1]"
      ],
      "Had",
      "0.01"
     ],
     [
      [
       "q[2]"
      ],
      "Had",
      "0.1"
     ],
     [
      [
       "q[3]"
      ],
      "Nor",
      "1"
     ]
    ],
    "env": {
     "c": 3,
     "r": 0,
     "s": 0
    }
   },
   "23": {
    "gamma": [
     [
      [
       "q[0]"
      ],
      "Had",
      "0.101"
     ],
     [
      [
       "q[1]"
      ],
      "Had",
      "0.01"
     ],
     [
      [
       "q[2]"
      ],
      "Nor",
      "1"
     ],
     [
      [
       "q[3]"
      ],
      "Nor",
      "1"
     ]
    ],
    "env": {
     "c": 3,
     "r": 0,
     "s": 0
    },
    "rule": [
     "G-One"
    ],
    "why": [
     "q[2] goes from Had(0.1) to Nor(1): the input phase plus the relative phase of the first row is 0 or ½ modulo one turn"
    ]
   },
   "24": {
    "gamma": [
     [
      [
       "q[0]"
      ],
      "Had",
      "0.101"
     ],
     [
      [
       "q[1]"
      ],
      "Had",
      "0.01"
     ],
     [
      [
       "q[2]"
      ],
      "Nor",
      "1"
     ],
     [
      [
       "q[3]"
      ],
      "Nor",
      "1"
     ]
    ],
    "env": {
     "c": 3,
     "r": 0,
     "s": 1
    },
    "rule": [
     "T-Assign"
    ],
    "why": []
   },
   "20": {
    "gamma": [
     [
      [
       "q[0]"
      ],
      "Had",
      "0.101"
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
      "1"
     ],
     [
      [
       "q[3]"
      ],
      "Nor",
      "1"
     ]
    ],
    "env": {
     "c": 3,
     "r": 0,
     "s": 1
    },
    "rule": [
     "G-Ctrl",
     "G-One"
    ],
    "why": [
     "q[2] is Nor(1) and a control of the gate, so it stays Nor(1)",
     "q[1] goes from Had(0.01) to Had(0): the gate maps basis states to basis states"
    ]
   },
   "21": {
    "gamma": [
     [
      [
       "q[0]"
      ],
      "Had",
      "0.101"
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
      "1"
     ],
     [
      [
       "q[3]"
      ],
      "Nor",
      "1"
     ]
    ],
    "env": {
     "c": 3,
     "r": 1,
     "s": 1
    },
    "rule": [
     "T-Assign"
    ],
    "why": []
   },
   "25": {
    "gamma": [
     [
      [
       "q[0]"
      ],
      "Nor",
      "1"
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
      "1"
     ],
     [
      [
       "q[3]"
      ],
      "Nor",
      "1"
     ]
    ],
    "env": {
     "c": 3,
     "r": 2,
     "s": 3
    }
   },
   "post": {
    "gamma": [
     [
      [
       "q[0]"
      ],
      "Nor",
      "1"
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
      "1"
     ],
     [
      [
       "q[3]"
      ],
      "Nor",
      "1"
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
   "9": "8",
   "11": "10",
   "12": "11",
   "13": "12",
   "14": "13",
   "16": "15",
   "17": "16",
   "18": "17",
   "19": "18",
   "20": "19",
   "21": "20",
   "23": "22",
   "24": "23"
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
      ],
      [
       [
        "q[3]"
       ],
       "Nor",
       "1"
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
      ],
      [
       [
        "q[3]"
       ],
       "Nor",
       "1"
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
      ],
      [
       [
        "q[3]"
       ],
       "Nor",
       "1"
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
      ],
      [
       [
        "q[3]"
       ],
       "Nor",
       "1"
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
      ],
      [
       [
        "q[3]"
       ],
       "Nor",
       "1"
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
      ],
      [
       [
        "q[3]"
       ],
       "Nor",
       "1"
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
      ],
      [
       [
        "q[3]"
       ],
       "Nor",
       "1"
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
      ],
      [
       [
        "q[3]"
       ],
       "Nor",
       "1"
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
      ],
      [
       [
        "q[3]"
       ],
       "Nor",
       "1"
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
      ],
      [
       [
        "q[3]"
       ],
       "Nor",
       "1"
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
       "0.1"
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
      ],
      [
       [
        "q[3]"
       ],
       "Nor",
       "1"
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
       "0.1"
      ],
      [
       [
        "q[1]"
       ],
       "Had",
       "0.01"
      ],
      [
       [
        "q[2]"
       ],
       "Had",
       "0"
      ],
      [
       [
        "q[3]"
       ],
       "Nor",
       "1"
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
        "q[0]"
       ],
       "Had",
       "0.1"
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
      ],
      [
       [
        "q[3]"
       ],
       "Nor",
       "1"
      ]
     ],
     "rule": [
      "G-Ctrl",
      "G-One"
     ],
     "why": [
      "q[3] is Nor(1) and a control of the gate, so it stays Nor(1)",
      "q[0] goes from Had(0) to Had(0.1): the gate maps basis states to basis states"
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
       "0.1"
      ],
      [
       [
        "q[1]"
       ],
       "Had",
       "0.01"
      ],
      [
       [
        "q[2]"
       ],
       "Had",
       "0"
      ],
      [
       [
        "q[3]"
       ],
       "Nor",
       "1"
      ]
     ],
     "rule": [
      "G-Ctrl",
      "G-One"
     ],
     "why": [
      "q[3] is Nor(1) and a control of the gate, so it stays Nor(1)",
      "q[1] goes from Had(0) to Had(0.01): the gate maps basis states to basis states"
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
       "0.1"
      ],
      [
       [
        "q[1]"
       ],
       "Had",
       "0.01"
      ],
      [
       [
        "q[2]"
       ],
       "Had",
       "0.101"
      ],
      [
       [
        "q[3]"
       ],
       "Nor",
       "1"
      ]
     ],
     "rule": [
      "G-Ctrl",
      "G-One"
     ],
     "why": [
      "q[3] is Nor(1) and a control of the gate, so it stays Nor(1)",
      "q[2] goes from Had(0) to Had(0.101): the gate maps basis states to basis states"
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
        "q[0]"
       ],
       "Had",
       "0.1"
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
      ],
      [
       [
        "q[3]"
       ],
       "Nor",
       "1"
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
       "0.1"
      ],
      [
       [
        "q[1]"
       ],
       "Had",
       "0.01"
      ],
      [
       [
        "q[2]"
       ],
       "Had",
       "0"
      ],
      [
       [
        "q[3]"
       ],
       "Nor",
       "1"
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
       "0.1"
      ],
      [
       [
        "q[1]"
       ],
       "Had",
       "0.01"
      ],
      [
       [
        "q[2]"
       ],
       "Had",
       "0.101"
      ],
      [
       [
        "q[3]"
       ],
       "Nor",
       "1"
      ]
     ],
     "rule": [
      "T-Assign"
     ],
     "why": []
    }
   ],
   "17": [
    {
     "env": {
      "c": 3,
      "s": 0
     },
     "gamma": [
      [
       [
        "q[0]"
       ],
       "Had",
       "0.101"
      ],
      [
       [
        "q[1]"
       ],
       "Had",
       "0.01"
      ],
      [
       [
        "q[2]"
       ],
       "Had",
       "0.1"
      ],
      [
       [
        "q[3]"
       ],
       "Nor",
       "1"
      ]
     ],
     "rule": [
      "T-While"
     ],
     "why": []
    },
    {
     "env": {
      "c": 3,
      "r": 0,
      "s": 1
     },
     "gamma": [
      [
       [
        "q[0]"
       ],
       "Had",
       "0.101"
      ],
      [
       [
        "q[1]"
       ],
       "Had",
       "0.01"
      ],
      [
       [
        "q[2]"
       ],
       "Nor",
       "1"
      ],
      [
       [
        "q[3]"
       ],
       "Nor",
       "1"
      ]
     ],
     "rule": [
      "T-While"
     ],
     "why": []
    },
    {
     "env": {
      "c": 3,
      "r": 1,
      "s": 2
     },
     "gamma": [
      [
       [
        "q[0]"
       ],
       "Had",
       "0.101"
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
       "1"
      ],
      [
       [
        "q[3]"
       ],
       "Nor",
       "1"
      ]
     ],
     "rule": [
      "T-While"
     ],
     "why": []
    }
   ],
   "18": [
    {
     "env": {
      "c": 3,
      "r": 0,
      "s": 0
     },
     "gamma": [
      [
       [
        "q[0]"
       ],
       "Had",
       "0.101"
      ],
      [
       [
        "q[1]"
       ],
       "Had",
       "0.01"
      ],
      [
       [
        "q[2]"
       ],
       "Had",
       "0.1"
      ],
      [
       [
        "q[3]"
       ],
       "Nor",
       "1"
      ]
     ],
     "rule": [
      "T-Assign"
     ],
     "why": []
    },
    {
     "env": {
      "c": 3,
      "r": 0,
      "s": 1
     },
     "gamma": [
      [
       [
        "q[0]"
       ],
       "Had",
       "0.101"
      ],
      [
       [
        "q[1]"
       ],
       "Had",
       "0.01"
      ],
      [
       [
        "q[2]"
       ],
       "Nor",
       "1"
      ],
      [
       [
        "q[3]"
       ],
       "Nor",
       "1"
      ]
     ],
     "rule": [
      "T-Assign"
     ],
     "why": []
    },
    {
     "env": {
      "c": 3,
      "r": 0,
      "s": 2
     },
     "gamma": [
      [
       [
        "q[0]"
       ],
       "Had",
       "0.101"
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
       "1"
      ],
      [
       [
        "q[3]"
       ],
       "Nor",
       "1"
      ]
     ],
     "rule": [
      "T-Assign"
     ],
     "why": []
    }
   ],
   "19": [
    {
     "env": {
      "c": 3,
      "r": 0,
      "s": 1
     },
     "gamma": [
      [
       [
        "q[0]"
       ],
       "Had",
       "0.101"
      ],
      [
       [
        "q[1]"
       ],
       "Had",
       "0.01"
      ],
      [
       [
        "q[2]"
       ],
       "Nor",
       "1"
      ],
      [
       [
        "q[3]"
       ],
       "Nor",
       "1"
      ]
     ],
     "rule": [
      "T-While"
     ],
     "why": []
    },
    {
     "env": {
      "c": 3,
      "r": 0,
      "s": 2
     },
     "gamma": [
      [
       [
        "q[0]"
       ],
       "Had",
       "0.101"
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
       "1"
      ],
      [
       [
        "q[3]"
       ],
       "Nor",
       "1"
      ]
     ],
     "rule": [
      "T-While"
     ],
     "why": []
    },
    {
     "env": {
      "c": 3,
      "r": 1,
      "s": 2
     },
     "gamma": [
      [
       [
        "q[0]"
       ],
       "Had",
       "0.1"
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
       "1"
      ],
      [
       [
        "q[3]"
       ],
       "Nor",
       "1"
      ]
     ],
     "rule": [
      "T-While"
     ],
     "why": []
    }
   ],
   "22": [
    {
     "env": {
      "c": 3,
      "r": 0,
      "s": 0
     },
     "gamma": [
      [
       [
        "q[0]"
       ],
       "Had",
       "0.101"
      ],
      [
       [
        "q[1]"
       ],
       "Had",
       "0.01"
      ],
      [
       [
        "q[2]"
       ],
       "Had",
       "0.1"
      ],
      [
       [
        "q[3]"
       ],
       "Nor",
       "1"
      ]
     ]
    },
    {
     "env": {
      "c": 3,
      "r": 1,
      "s": 1
     },
     "gamma": [
      [
       [
        "q[0]"
       ],
       "Had",
       "0.101"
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
       "1"
      ],
      [
       [
        "q[3]"
       ],
       "Nor",
       "1"
      ]
     ]
    },
    {
     "env": {
      "c": 3,
      "r": 2,
      "s": 2
     },
     "gamma": [
      [
       [
        "q[0]"
       ],
       "Had",
       "0.1"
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
       "1"
      ],
      [
       [
        "q[3]"
       ],
       "Nor",
       "1"
      ]
     ]
    }
   ],
   "23": [
    {
     "env": {
      "c": 3,
      "r": 0,
      "s": 0
     },
     "gamma": [
      [
       [
        "q[0]"
       ],
       "Had",
       "0.101"
      ],
      [
       [
        "q[1]"
       ],
       "Had",
       "0.01"
      ],
      [
       [
        "q[2]"
       ],
       "Nor",
       "1"
      ],
      [
       [
        "q[3]"
       ],
       "Nor",
       "1"
      ]
     ],
     "rule": [
      "G-One"
     ],
     "why": [
      "q[2] goes from Had(0.1) to Nor(1): the input phase plus the relative phase of the first row is 0 or ½ modulo one turn"
     ]
    },
    {
     "env": {
      "c": 3,
      "r": 1,
      "s": 1
     },
     "gamma": [
      [
       [
        "q[0]"
       ],
       "Had",
       "0.101"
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
       "1"
      ],
      [
       [
        "q[3]"
       ],
       "Nor",
       "1"
      ]
     ],
     "rule": [
      "G-One"
     ],
     "why": [
      "q[1] goes from Had(0) to Nor(0): the input phase plus the relative phase of the first row is 0 or ½ modulo one turn"
     ]
    },
    {
     "env": {
      "c": 3,
      "r": 2,
      "s": 2
     },
     "gamma": [
      [
       [
        "q[0]"
       ],
       "Nor",
       "1"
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
       "1"
      ],
      [
       [
        "q[3]"
       ],
       "Nor",
       "1"
      ]
     ],
     "rule": [
      "G-One"
     ],
     "why": [
      "q[0] goes from Had(0.1) to Nor(1): the input phase plus the relative phase of the first row is 0 or ½ modulo one turn"
     ]
    }
   ],
   "24": [
    {
     "env": {
      "c": 3,
      "r": 0,
      "s": 1
     },
     "gamma": [
      [
       [
        "q[0]"
       ],
       "Had",
       "0.101"
      ],
      [
       [
        "q[1]"
       ],
       "Had",
       "0.01"
      ],
      [
       [
        "q[2]"
       ],
       "Nor",
       "1"
      ],
      [
       [
        "q[3]"
       ],
       "Nor",
       "1"
      ]
     ],
     "rule": [
      "T-Assign"
     ],
     "why": []
    },
    {
     "env": {
      "c": 3,
      "r": 1,
      "s": 2
     },
     "gamma": [
      [
       [
        "q[0]"
       ],
       "Had",
       "0.101"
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
       "1"
      ],
      [
       [
        "q[3]"
       ],
       "Nor",
       "1"
      ]
     ],
     "rule": [
      "T-Assign"
     ],
     "why": []
    },
    {
     "env": {
      "c": 3,
      "r": 2,
      "s": 3
     },
     "gamma": [
      [
       [
        "q[0]"
       ],
       "Nor",
       "1"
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
       "1"
      ],
      [
       [
        "q[3]"
       ],
       "Nor",
       "1"
      ]
     ],
     "rule": [
      "T-Assign"
     ],
     "why": []
    }
   ],
   "20": [
    {
     "env": {
      "c": 3,
      "r": 0,
      "s": 1
     },
     "gamma": [
      [
       [
        "q[0]"
       ],
       "Had",
       "0.101"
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
       "1"
      ],
      [
       [
        "q[3]"
       ],
       "Nor",
       "1"
      ]
     ],
     "rule": [
      "G-Ctrl",
      "G-One"
     ],
     "why": [
      "q[2] is Nor(1) and a control of the gate, so it stays Nor(1)",
      "q[1] goes from Had(0.01) to Had(0): the gate maps basis states to basis states"
     ]
    },
    {
     "env": {
      "c": 3,
      "r": 0,
      "s": 2
     },
     "gamma": [
      [
       [
        "q[0]"
       ],
       "Had",
       "0.1"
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
       "1"
      ],
      [
       [
        "q[3]"
       ],
       "Nor",
       "1"
      ]
     ],
     "rule": [
      "G-Ctrl",
      "G-One"
     ],
     "why": [
      "q[2] is Nor(1) and a control of the gate, so it stays Nor(1)",
      "q[0] goes from Had(0.101) to Had(0.1): the gate maps basis states to basis states"
     ]
    },
    {
     "env": {
      "c": 3,
      "r": 1,
      "s": 2
     },
     "gamma": [
      [
       [
        "q[0]"
       ],
       "Had",
       "0.1"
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
       "1"
      ],
      [
       [
        "q[3]"
       ],
       "Nor",
       "1"
      ]
     ],
     "rule": [
      "G-Ctrl",
      "G-One"
     ],
     "why": [
      "q[1] is Nor(0) and a control of the gate, so it stays Nor(0)",
      "q[0] stays Had(0.1)"
     ]
    }
   ],
   "21": [
    {
     "env": {
      "c": 3,
      "r": 1,
      "s": 1
     },
     "gamma": [
      [
       [
        "q[0]"
       ],
       "Had",
       "0.101"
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
       "1"
      ],
      [
       [
        "q[3]"
       ],
       "Nor",
       "1"
      ]
     ],
     "rule": [
      "T-Assign"
     ],
     "why": []
    },
    {
     "env": {
      "c": 3,
      "r": 1,
      "s": 2
     },
     "gamma": [
      [
       [
        "q[0]"
       ],
       "Had",
       "0.1"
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
       "1"
      ],
      [
       [
        "q[3]"
       ],
       "Nor",
       "1"
      ]
     ],
     "rule": [
      "T-Assign"
     ],
     "why": []
    },
    {
     "env": {
      "c": 3,
      "r": 2,
      "s": 2
     },
     "gamma": [
      [
       [
        "q[0]"
       ],
       "Had",
       "0.1"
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
       "1"
      ],
      [
       [
        "q[3]"
       ],
       "Nor",
       "1"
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
    "16": {
     "status": "agree",
     "coarse": []
    },
    "17": {
     "status": "agree",
     "coarse": []
    },
    "18": {
     "status": "agree",
     "coarse": []
    },
    "22": {
     "status": "agree",
     "coarse": []
    },
    "23": {
     "status": "agree",
     "coarse": []
    },
    "24": {
     "status": "agree",
     "coarse": []
    },
    "25": {
     "status": "agree",
     "coarse": []
    },
    "post": {
     "status": "agree",
     "coarse": []
    }
   },
   "agree": 24,
   "conservative": 0
  }
 },
 "evo": {
  "3": "q[0] : |0⟩, q[1] : |0⟩, q[2] : |0⟩, q[3] : |1⟩ ↦ q[0] : |+⟩, q[1] : |0⟩, q[2] : |0⟩, q[3] : |1⟩",
  "8": "q[0] : |+⟩, q[1] : |+⟩, q[2] : |+⟩, q[3] : |1⟩ ↦ q[0] : <span class=\"nm\" data-def=\"ph\">ph</span>(0.100), q[1] : |+⟩, q[2] : |+⟩, q[3] : |1⟩",
  "13": "q[0] : <span class=\"nm\" data-def=\"ph\">ph</span>(0.100), q[1] : <span class=\"nm\" data-def=\"ph\">ph</span>(0.010), q[2] : <span class=\"nm\" data-def=\"ph\">ph</span>(0.101), q[3] : |1⟩ ↦ q[0] : <span class=\"nm\" data-def=\"ph\">ph</span>(0.101), q[1] : <span class=\"nm\" data-def=\"ph\">ph</span>(0.010), q[2] : <span class=\"nm\" data-def=\"ph\">ph</span>(0.100), q[3] : |1⟩",
  "23": "q[0] : <span class=\"nm\" data-def=\"ph\">ph</span>(0.101), q[1] : <span class=\"nm\" data-def=\"ph\">ph</span>(0.010), q[2] : <span class=\"nm\" data-def=\"ph\">ph</span>(0.100), q[3] : |1⟩ ↦ q[0] : <span class=\"nm\" data-def=\"ph\">ph</span>(0.101), q[1] : <span class=\"nm\" data-def=\"ph\">ph</span>(0.010), q[2] : |1⟩, q[3] : |1⟩"
 },
 "probs": {},
 "statesNote": "computed by symbolic simulation, x = 101",
 "group": "QEDIA"
};
