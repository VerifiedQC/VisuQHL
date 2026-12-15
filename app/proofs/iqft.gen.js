(window.QHL_EXAMPLES = window.QHL_EXAMPLES || {})["iqft"] = {
 "title": "Inverse QFT with loops (QEDIA, n = 3)",
 "source": [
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
  "x": "x = x<sub>0</sub>x<sub>1</sub>x<sub>2</sub>, the bits that the inverse QFT recovers: the program starts in |QFT x⟩ and ends in |x<sub>0</sub>⟩|x<sub>1</sub>⟩|x<sub>2</sub>⟩, with x<sub>0</sub> the most significant. They are classical, the program never changes them, and the derivation holds for every x",
  "ph": "ph(t) = (|0⟩ + e<sup>2πi·t</sup>|1⟩)/√2, one qubit with the relative phase 2πt (QEDIA phaseKet, Phase.lean:59). Here t is a binary fraction of the bits of x: 0.x<sub>0</sub>x<sub>1</sub>x<sub>2</sub> = x<sub>0</sub>/2 + x<sub>1</sub>/4 + x<sub>2</sub>/8. The program undoes the phases: C(R<sub>k</sub><sup>−1</sup>)[a, b] with b back in |x<sub>t</sub>⟩ takes x<sub>t</sub>/2<sup>k</sup> off the phase of a, and H turns ph(0.x<sub>i</sub>) back into |x<sub>i</sub>⟩",
  "Out": "|QFT x⟩ = 2<sup>−3/2</sup> Σ<sub>y</sub> e<sup>2πi·xy/8</sup> |y⟩, the Fourier state of x = x<sub>0</sub>x<sub>1</sub>x<sub>2</sub> (QEDIA fourierState, Fourier.lean:245)",
  "Stage": "Stage(m): wire i &lt; m carries ph(0.x<sub>i</sub>…x<sub>2</sub>), the others |x<sub>i</sub>⟩ (QEDIA qftStageFam, Fourier.lean:430). The stage loop runs it backwards, Stage(3 − s). ph(t) = (|0⟩ + e<sup>2πi·t</sup>|1⟩)/√2",
  "Lad": "Ladder(k, j): Stage(k) with wire k at ph(0.x<sub>k</sub> + Σ<sub>i&lt;j</sub> x<sub>k+1+i</sub>/2<sup>i+2</sup>) (QEDIA qftLadderFamN, Fourier.lean:672). The rung loop reads it backwards, Ladder(2 − s, s − r)",
  "IRev": "IRev(s): the Fourier state in product form, wire i at ph(0.x<sub>2−i</sub>…x<sub>2</sub>), with the outer s pairs of wires swapped (QEDIA iqftRevFamN, Fourier.lean:968)",
  "CRi": "C(R<sub>k</sub><sup>−1</sup>)[a, b]: inverse controlled phase, |11⟩ ↦ e<sup>−2πi/2<sup>k</sup></sup>|11⟩ (QEDIA cphase(−2π/2<sup>k</sup>))",
  "SWAP": "SWAP[a, b] exchanges the two qubits"
 },
 "program": {
  "sid": "s1",
  "line": 1,
  "node": "n69_seqconseq",
  "text": "s := 0; <b>while</b> s &lt; 1 <b>do</b> <span class=\"sub\"><span class=\"nm\" data-def=\"SWAP\">SWAP</span>[q[s], q[2 − s]]; s := s + 1</span> <b>od</b>; s := 0; <b>while</b> s &lt; 3 <b>do</b> <span class=\"sub\">r := 0; <b>while</b> r &lt; s <b>do</b> <span class=\"sub\"><span class=\"nm\" data-def=\"CRi\">C(R<sub>s − r + 1</sub><sup>−1</sup>)</span>[q[2 − s], q[2 − r]]; r := r + 1</span> <b>od</b>; H[q[2 − s]]; s := s + 1</span> <b>od</b>",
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
    "end": 5,
    "body": {
     "sid": "s4",
     "line": 3,
     "node": "n55_seqconseq",
     "text": "<span class=\"nm\" data-def=\"SWAP\">SWAP</span>[q[s], q[2 − s]]; s := s + 1",
     "kind": "seq",
     "items": [
      {
       "sid": "s5",
       "line": 3,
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
       "sid": "s6",
       "line": 4,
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
    "sid": "s7",
    "line": 6,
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
    "sid": "s8",
    "line": 7,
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
    "end": 15,
    "body": {
     "sid": "s9",
     "line": 8,
     "node": "n22_seqconseq",
     "text": "r := 0; <b>while</b> r &lt; s <b>do</b> <span class=\"sub\"><span class=\"nm\" data-def=\"CRi\">C(R<sub>s − r + 1</sub><sup>−1</sup>)</span>[q[2 − s], q[2 − r]]; r := r + 1</span> <b>od</b>; H[q[2 − s]]; s := s + 1",
     "kind": "seq",
     "items": [
      {
       "sid": "s10",
       "line": 8,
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
       "sid": "s11",
       "line": 9,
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
       "end": 12,
       "body": {
        "sid": "s12",
        "line": 10,
        "node": "n8_seqconseq",
        "text": "<span class=\"nm\" data-def=\"CRi\">C(R<sub>s − r + 1</sub><sup>−1</sup>)</span>[q[2 − s], q[2 − r]]; r := r + 1",
        "kind": "seq",
        "items": [
         {
          "sid": "s13",
          "line": 10,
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
          "sid": "s14",
          "line": 11,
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
       "sid": "s15",
       "line": 13,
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
   "|<span class=\"nm\" data-def=\"Out\">QFT x</span>⟩⟨QFT x|"
  ],
  "post": [
   "true",
   "|<span class=\"nm\" data-def=\"x\">x</span>⟩⟨x|"
  ],
  "prog": "s := 0; <b>while</b> s &lt; 1 <b>do</b> <span class=\"sub\"><span class=\"nm\" data-def=\"SWAP\">SWAP</span>[q[s], q[2 − s]]; s := s + 1</span> <b>od</b>; s := 0; <b>while</b> s &lt; 3 <b>do</b> <span class=\"sub\">r := 0; <b>while</b> r &lt; s <b>do</b> <span class=\"sub\"><span class=\"nm\" data-def=\"CRi\">C(R<sub>s − r + 1</sub><sup>−1</sup>)</span>[q[2 − s], q[2 − r]]; r := r + 1</span> <b>od</b>; H[q[2 − s]]; s := s + 1</span> <b>od</b>",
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
     "|<span class=\"nm\" data-def=\"Out\">QFT x</span>⟩⟨QFT x|"
    ],
    "rhs": [
     "true",
     "<span class=\"nm\" data-def=\"IRev\">IRev</span>(0)"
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
     "<span class=\"nm\" data-def=\"IRev\">IRev</span>(0)"
    ],
    "post": [
     "true",
     "<span class=\"nm\" data-def=\"IRev\">IRev</span>(s)"
    ],
    "prog": "s := 0",
    "lines": [
     1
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
     2,
     3,
     4,
     5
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
       2,
       3,
       4,
       5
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
         3,
         4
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
           3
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
           4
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
         3,
         4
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
           3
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
           4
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
     6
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
     "|<span class=\"nm\" data-def=\"x\">x</span>⟩⟨x|"
    ],
    "prog": "<b>while</b> s &lt; 3 <b>do</b> <span class=\"sub\">r := 0; <b>while</b> r &lt; s <b>do</b> <span class=\"sub\"><span class=\"nm\" data-def=\"CRi\">C(R<sub>s − r + 1</sub><sup>−1</sup>)</span>[q[2 − s], q[2 − r]]; r := r + 1</span> <b>od</b>; H[q[2 − s]]; s := s + 1</span> <b>od</b>",
    "lines": [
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
         8,
         9,
         10,
         11,
         12,
         13,
         14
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
           8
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
           9,
           10,
           11,
           12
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
             9,
             10,
             11,
             12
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
               10,
               11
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
                 10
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
                 11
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
               10,
               11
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
                 10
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
                 11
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
           "<span class=\"nm\" data-def=\"Stage\">Stage</span>(3 − (s + 1))"
          ],
          "post": [
           "true",
           "<span class=\"nm\" data-def=\"Stage\">Stage</span>(3 − s)"
          ],
          "prog": "s := s + 1",
          "lines": [
           14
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
         8,
         9,
         10,
         11,
         12,
         13,
         14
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
           8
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
           9,
           10,
           11,
           12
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
             9,
             10,
             11,
             12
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
               10,
               11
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
                 10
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
                 11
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
               10,
               11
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
                 10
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
                 11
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
           13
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
           14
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
       "|<span class=\"nm\" data-def=\"x\">x</span>⟩⟨x|"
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
   "q[0]": "<span class=\"nm\" data-def=\"ph\">ph</span>(0.x₂)",
   "q[1]": "<span class=\"nm\" data-def=\"ph\">ph</span>(0.x₁x₂)",
   "q[2]": "<span class=\"nm\" data-def=\"ph\">ph</span>(0.x₀x₁x₂)"
  },
  "1": {
   "q[0]": "<span class=\"nm\" data-def=\"ph\">ph</span>(0.x₂)",
   "q[1]": "<span class=\"nm\" data-def=\"ph\">ph</span>(0.x₁x₂)",
   "q[2]": "<span class=\"nm\" data-def=\"ph\">ph</span>(0.x₀x₁x₂)"
  },
  "2": {
   "q[0]": "<span class=\"nm\" data-def=\"ph\">ph</span>(0.x₂)",
   "q[1]": "<span class=\"nm\" data-def=\"ph\">ph</span>(0.x₁x₂)",
   "q[2]": "<span class=\"nm\" data-def=\"ph\">ph</span>(0.x₀x₁x₂)"
  },
  "3": {
   "q[0]": "<span class=\"nm\" data-def=\"ph\">ph</span>(0.x₀x₁x₂)",
   "q[1]": "<span class=\"nm\" data-def=\"ph\">ph</span>(0.x₁x₂)",
   "q[2]": "<span class=\"nm\" data-def=\"ph\">ph</span>(0.x₂)"
  },
  "4": {
   "q[0]": "<span class=\"nm\" data-def=\"ph\">ph</span>(0.x₀x₁x₂)",
   "q[1]": "<span class=\"nm\" data-def=\"ph\">ph</span>(0.x₁x₂)",
   "q[2]": "<span class=\"nm\" data-def=\"ph\">ph</span>(0.x₂)"
  },
  "5": {
   "q[0]": "<span class=\"nm\" data-def=\"ph\">ph</span>(0.x₀x₁x₂)",
   "q[1]": "<span class=\"nm\" data-def=\"ph\">ph</span>(0.x₁x₂)",
   "q[2]": "<span class=\"nm\" data-def=\"ph\">ph</span>(0.x₂)"
  },
  "6": {
   "q[0]": "<span class=\"nm\" data-def=\"ph\">ph</span>(0.x₀x₁x₂)",
   "q[1]": "<span class=\"nm\" data-def=\"ph\">ph</span>(0.x₁x₂)",
   "q[2]": "<span class=\"nm\" data-def=\"ph\">ph</span>(0.x₂)"
  },
  "7": {
   "q[0]": "<span class=\"nm\" data-def=\"ph\">ph</span>(0.x₀x₁x₂)",
   "q[1]": "<span class=\"nm\" data-def=\"ph\">ph</span>(0.x₁x₂)",
   "q[2]": "<span class=\"nm\" data-def=\"ph\">ph</span>(0.x₂)"
  },
  "8": {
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
   "q[0]": "<span class=\"nm\" data-def=\"ph\">ph</span>(0.x₀x₁x₂)",
   "q[1]": "<span class=\"nm\" data-def=\"ph\">ph</span>(0.x₁x₂)",
   "q[2]": "|<span class=\"nm\" data-def=\"x\">x₂</span>⟩"
  },
  "14": {
   "q[0]": "<span class=\"nm\" data-def=\"ph\">ph</span>(0.x₀x₁x₂)",
   "q[1]": "<span class=\"nm\" data-def=\"ph\">ph</span>(0.x₁x₂)",
   "q[2]": "|<span class=\"nm\" data-def=\"x\">x₂</span>⟩"
  },
  "15": {
   "q[0]": "|<span class=\"nm\" data-def=\"x\">x₀</span>⟩",
   "q[1]": "|<span class=\"nm\" data-def=\"x\">x₁</span>⟩",
   "q[2]": "|<span class=\"nm\" data-def=\"x\">x₂</span>⟩"
  },
  "post": {
   "q[0]": "|<span class=\"nm\" data-def=\"x\">x₀</span>⟩",
   "q[1]": "|<span class=\"nm\" data-def=\"x\">x₁</span>⟩",
   "q[2]": "|<span class=\"nm\" data-def=\"x\">x₂</span>⟩"
  },
  "byEnv": {
   "3": [
    {
     "env": {
      "s": 0
     },
     "q[0]": "<span class=\"nm\" data-def=\"ph\">ph</span>(0.x₀x₁x₂)",
     "q[1]": "<span class=\"nm\" data-def=\"ph\">ph</span>(0.x₁x₂)",
     "q[2]": "<span class=\"nm\" data-def=\"ph\">ph</span>(0.x₂)"
    }
   ],
   "13": [
    {
     "env": {
      "r": 0,
      "s": 0
     },
     "q[0]": "<span class=\"nm\" data-def=\"ph\">ph</span>(0.x₀x₁x₂)",
     "q[1]": "<span class=\"nm\" data-def=\"ph\">ph</span>(0.x₁x₂)",
     "q[2]": "|<span class=\"nm\" data-def=\"x\">x₂</span>⟩"
    },
    {
     "env": {
      "r": 1,
      "s": 1
     },
     "q[0]": "<span class=\"nm\" data-def=\"ph\">ph</span>(0.x₀x₁x₂)",
     "q[1]": "|<span class=\"nm\" data-def=\"x\">x₁</span>⟩",
     "q[2]": "|<span class=\"nm\" data-def=\"x\">x₂</span>⟩"
    },
    {
     "env": {
      "r": 2,
      "s": 2
     },
     "q[0]": "|<span class=\"nm\" data-def=\"x\">x₀</span>⟩",
     "q[1]": "|<span class=\"nm\" data-def=\"x\">x₁</span>⟩",
     "q[2]": "|<span class=\"nm\" data-def=\"x\">x₂</span>⟩"
    }
   ],
   "10": [
    {
     "env": {
      "r": 0,
      "s": 1
     },
     "q[0]": "<span class=\"nm\" data-def=\"ph\">ph</span>(0.x₀x₁x₂)",
     "q[1]": "<span class=\"nm\" data-def=\"ph\">ph</span>(0.x₁)",
     "q[2]": "|<span class=\"nm\" data-def=\"x\">x₂</span>⟩"
    },
    {
     "env": {
      "r": 0,
      "s": 2
     },
     "q[0]": "<span class=\"nm\" data-def=\"ph\">ph</span>(0.x₀x₁)",
     "q[1]": "|<span class=\"nm\" data-def=\"x\">x₁</span>⟩",
     "q[2]": "|<span class=\"nm\" data-def=\"x\">x₂</span>⟩"
    },
    {
     "env": {
      "r": 1,
      "s": 2
     },
     "q[0]": "<span class=\"nm\" data-def=\"ph\">ph</span>(0.x₀)",
     "q[1]": "|<span class=\"nm\" data-def=\"x\">x₁</span>⟩",
     "q[2]": "|<span class=\"nm\" data-def=\"x\">x₂</span>⟩"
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
   },
   "1": {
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
     "s": 0
    },
    "rule": [
     "G-Perm"
    ],
    "why": [
     "the gate permutes q[0], q[2]: loci and types move with them"
    ]
   },
   "4": {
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
     "s": 1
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
     "s": 1
    }
   },
   "6": {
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
     "s": 0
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
     "s": 0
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
    "env": {
     "r": 0,
     "s": 1
    },
    "rule": [
     "T-While"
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
    }
   },
   "13": {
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
    "env": {
     "r": 0,
     "s": 0
    },
    "rule": [
     "G-One"
    ],
    "why": [
     "q[2] goes from Had(0.x₂) to Nor(x₂): the input phase plus the relative phase of the first row is 0 or ½ modulo one turn"
    ]
   },
   "14": {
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
    "env": {
     "r": 0,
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
    "env": {
     "r": 0,
     "s": 1
    },
    "rule": [
     "G-Ctrl",
     "G-One"
    ],
    "why": [
     "q[2] is Nor(x₂) and a control of the gate, so it stays Nor(x₂)",
     "q[1] goes from Had(0.x₁x₂) to Had(0.x₁): the gate maps basis states to basis states"
    ]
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
    "env": {
     "r": 1,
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
   "10": "9",
   "11": "10",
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
   "7": [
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
    }
   ],
   "8": [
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
    }
   ],
   "9": [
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
      "T-While"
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
    }
   ],
   "12": [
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
       "0.x₁"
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
      "r": 2,
      "s": 2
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
     ]
    }
   ],
   "13": [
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
      "G-One"
     ],
     "why": [
      "q[2] goes from Had(0.x₂) to Nor(x₂): the input phase plus the relative phase of the first row is 0 or ½ modulo one turn"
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
      "q[1] goes from Had(0.x₁) to Nor(x₁): the input phase plus the relative phase of the first row is 0 or ½ modulo one turn"
     ]
    },
    {
     "env": {
      "r": 2,
      "s": 2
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
      "G-One"
     ],
     "why": [
      "q[0] goes from Had(0.x₀) to Nor(x₀): the input phase plus the relative phase of the first row is 0 or ½ modulo one turn"
     ]
    }
   ],
   "14": [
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
      "s": 3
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
      "T-Assign"
     ],
     "why": []
    }
   ],
   "10": [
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
      "G-Ctrl",
      "G-One"
     ],
     "why": [
      "q[2] is Nor(x₂) and a control of the gate, so it stays Nor(x₂)",
      "q[1] goes from Had(0.x₁x₂) to Had(0.x₁): the gate maps basis states to basis states"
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
      "q[2] is Nor(x₂) and a control of the gate, so it stays Nor(x₂)",
      "q[0] goes from Had(0.x₀x₁x₂) to Had(0.x₀x₁): the gate maps basis states to basis states"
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
      "G-Ctrl",
      "G-One"
     ],
     "why": [
      "q[1] is Nor(x₁) and a control of the gate, so it stays Nor(x₁)",
      "q[0] goes from Had(0.x₀x₁) to Had(0.x₀): the gate maps basis states to basis states"
     ]
    }
   ],
   "11": [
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
      "r": 1,
      "s": 2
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
      "s": 2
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
   "agree": 14,
   "conservative": 0
  }
 },
 "evo": {
  "3": "q[0] : <span class=\"nm\" data-def=\"ph\">ph</span>(0.x₂), q[1] : <span class=\"nm\" data-def=\"ph\">ph</span>(0.x₁x₂), q[2] : <span class=\"nm\" data-def=\"ph\">ph</span>(0.x₀x₁x₂) ↦ q[0] : <span class=\"nm\" data-def=\"ph\">ph</span>(0.x₀x₁x₂), q[1] : <span class=\"nm\" data-def=\"ph\">ph</span>(0.x₁x₂), q[2] : <span class=\"nm\" data-def=\"ph\">ph</span>(0.x₂)",
  "13": "q[0] : <span class=\"nm\" data-def=\"ph\">ph</span>(0.x₀x₁x₂), q[1] : <span class=\"nm\" data-def=\"ph\">ph</span>(0.x₁x₂), q[2] : <span class=\"nm\" data-def=\"ph\">ph</span>(0.x₂) ↦ q[0] : <span class=\"nm\" data-def=\"ph\">ph</span>(0.x₀x₁x₂), q[1] : <span class=\"nm\" data-def=\"ph\">ph</span>(0.x₁x₂), q[2] : |<span class=\"nm\" data-def=\"x\">x₂</span>⟩"
 },
 "probs": {},
 "statesNote": "computed by symbolic simulation",
 "group": "QEDIA"
};
