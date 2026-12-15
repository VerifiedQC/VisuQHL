(window.QHL_EXAMPLES = window.QHL_EXAMPLES || {})["bk"] = {
 "title": "Bravyi–Kitaev basis change, 4 qubits (QEDIA)",
 "source": [
  "l := 0;",
  "while l < 2 do",
  "  k := 0;",
  "  while k < 4 do",
  "    if (k + 1) * 2 ^ (l + 1) <= 4 then",
  "      CNOT[q[k * 2 ^ (l + 1) + 2 ^ l - 1], q[k * 2 ^ (l + 1) + 2 ^ (l + 1) - 1]]",
  "    else",
  "      skip",
  "    fi;",
  "    k := k + 1",
  "  od;",
  "  l := l + 1",
  "od"
 ],
 "qubits": [
  "q[0]",
  "q[1]",
  "q[2]",
  "q[3]"
 ],
 "cvars": {
  "l": [
   0,
   2
  ],
  "k": [
   0,
   4
  ]
 },
 "outcomes": {},
 "defs": {
  "psi": "|ψ⟩: any state of q[0], …, q[3], with 16 symbolic amplitudes c<sub>0</sub>, …, c<sub>15</sub> (QEDIA proves the triple for every normalized input; the basis state |f⟩ is the case of one amplitude 1)",
  "beta": "β: the Bravyi–Kitaev unitary (QEDIA bkUnitary), the permutation |f⟩ ↦ |βf⟩ of the basis, with β the matrix over GF(2) of QEDIA bkMat: rows 1000, 1100, 0010, 1111 for four qubits. On a basis state it gives |f<sub>0</sub>, f<sub>0</sub>⊕f<sub>1</sub>, f<sub>2</sub>, f<sub>0</sub>⊕f<sub>1</sub>⊕f<sub>2</sub>⊕f<sub>3</sub>⟩",
  "net": "N<sub>l</sub>: the first l levels of the network as one operator (QEDIA atOp; coherentAt l = N<sub>l</sub>ψ). N<sub>2</sub> is the whole circuit, and N<sub>2</sub> = β",
  "lev": "L<sub>l,k</sub>: the first k blocks of level l, each a CNOT when (k+1)·2<sup>l+1</sup> ≤ 4 and the identity otherwise (QEDIA midOp; coherentMid l k = L<sub>l,k</sub>N<sub>l</sub>ψ)",
  "CNOT": "CNOT: control first; the block CNOT[q[k·2<sup>l+1</sup> + 2<sup>l</sup> − 1], q[k·2<sup>l+1</sup> + 2<sup>l+1</sup> − 1]] adds the parity of the lower half-block to the block's last cell"
 },
 "program": {
  "sid": "s1",
  "line": 1,
  "node": "n82_seqconseq",
  "text": "l := 0; <b>while</b> l &lt; 2 <b>do</b> <span class=\"sub\">k := 0; <b>while</b> k &lt; 4 <b>do</b> <span class=\"sub\"><b>if</b> (k + 1)·2<sup>l + 1</sup> ≤ 4 <b>then</b> <span class=\"nm\" data-def=\"CNOT\">CNOT</span>[q[k·2<sup>l + 1</sup> + 2<sup>l</sup> − 1], q[k·2<sup>l + 1</sup> + 2<sup>l + 1</sup> − 1]] <b>else</b> <b>skip</b> <b>fi</b>; k := k + 1</span> <b>od</b>; l := l + 1</span> <b>od</b>",
  "kind": "seq",
  "items": [
   {
    "sid": "s2",
    "line": 1,
    "node": "n79_ass",
    "text": "l := 0",
    "kind": "assign",
    "x": "l",
    "e": {
     "t": "num",
     "v": 0
    }
   },
   {
    "sid": "s3",
    "line": 2,
    "node": "n76_looptot",
    "text": "<b>while</b> l &lt; 2 <b>do</b> <span class=\"sub\">k := 0; <b>while</b> k &lt; 4 <b>do</b> <span class=\"sub\"><b>if</b> (k + 1)·2<sup>l + 1</sup> ≤ 4 <b>then</b> <span class=\"nm\" data-def=\"CNOT\">CNOT</span>[q[k·2<sup>l + 1</sup> + 2<sup>l</sup> − 1], q[k·2<sup>l + 1</sup> + 2<sup>l + 1</sup> − 1]] <b>else</b> <b>skip</b> <b>fi</b>; k := k + 1</span> <b>od</b>; l := l + 1</span> <b>od</b>",
    "kind": "while",
    "cond": {
     "t": "bin",
     "op": "<",
     "l": {
      "t": "var",
      "n": "l"
     },
     "r": {
      "t": "num",
      "v": 2
     }
    },
    "condText": "l &lt; 2",
    "end": 13,
    "body": {
     "sid": "s4",
     "line": 3,
     "node": "n37_seqconseq",
     "text": "k := 0; <b>while</b> k &lt; 4 <b>do</b> <span class=\"sub\"><b>if</b> (k + 1)·2<sup>l + 1</sup> ≤ 4 <b>then</b> <span class=\"nm\" data-def=\"CNOT\">CNOT</span>[q[k·2<sup>l + 1</sup> + 2<sup>l</sup> − 1], q[k·2<sup>l + 1</sup> + 2<sup>l + 1</sup> − 1]] <b>else</b> <b>skip</b> <b>fi</b>; k := k + 1</span> <b>od</b>; l := l + 1",
     "kind": "seq",
     "items": [
      {
       "sid": "s5",
       "line": 3,
       "node": "n34_ass",
       "text": "k := 0",
       "kind": "assign",
       "x": "k",
       "e": {
        "t": "num",
        "v": 0
       }
      },
      {
       "sid": "s6",
       "line": 4,
       "node": "n31_looptot",
       "text": "<b>while</b> k &lt; 4 <b>do</b> <span class=\"sub\"><b>if</b> (k + 1)·2<sup>l + 1</sup> ≤ 4 <b>then</b> <span class=\"nm\" data-def=\"CNOT\">CNOT</span>[q[k·2<sup>l + 1</sup> + 2<sup>l</sup> − 1], q[k·2<sup>l + 1</sup> + 2<sup>l + 1</sup> − 1]] <b>else</b> <b>skip</b> <b>fi</b>; k := k + 1</span> <b>od</b>",
       "kind": "while",
       "cond": {
        "t": "bin",
        "op": "<",
        "l": {
         "t": "var",
         "n": "k"
        },
        "r": {
         "t": "num",
         "v": 4
        }
       },
       "condText": "k &lt; 4",
       "end": 11,
       "body": {
        "sid": "s7",
        "line": 5,
        "node": "n15_seqconseq",
        "text": "<b>if</b> (k + 1)·2<sup>l + 1</sup> ≤ 4 <b>then</b> <span class=\"nm\" data-def=\"CNOT\">CNOT</span>[q[k·2<sup>l + 1</sup> + 2<sup>l</sup> − 1], q[k·2<sup>l + 1</sup> + 2<sup>l + 1</sup> − 1]] <b>else</b> <b>skip</b> <b>fi</b>; k := k + 1",
        "kind": "seq",
        "items": [
         {
          "sid": "s8",
          "line": 5,
          "node": "n11_cond",
          "text": "<b>if</b> (k + 1)·2<sup>l + 1</sup> ≤ 4 <b>then</b> <span class=\"nm\" data-def=\"CNOT\">CNOT</span>[q[k·2<sup>l + 1</sup> + 2<sup>l</sup> − 1], q[k·2<sup>l + 1</sup> + 2<sup>l + 1</sup> − 1]] <b>else</b> <b>skip</b> <b>fi</b>",
          "kind": "if",
          "cond": {
           "t": "bin",
           "op": "<=",
           "l": {
            "t": "bin",
            "op": "*",
            "l": {
             "t": "bin",
             "op": "+",
             "l": {
              "t": "var",
              "n": "k"
             },
             "r": {
              "t": "num",
              "v": 1
             }
            },
            "r": {
             "t": "bin",
             "op": "^",
             "l": {
              "t": "num",
              "v": 2
             },
             "r": {
              "t": "bin",
              "op": "+",
              "l": {
               "t": "var",
               "n": "l"
              },
              "r": {
               "t": "num",
               "v": 1
              }
             }
            }
           },
           "r": {
            "t": "num",
            "v": 4
           }
          },
          "condText": "(k + 1)·2<sup>l + 1</sup> ≤ 4",
          "end": 9,
          "s1": {
           "sid": "s9",
           "line": 6,
           "node": "n3_uni",
           "text": "<span class=\"nm\" data-def=\"CNOT\">CNOT</span>[q[k·2<sup>l + 1</sup> + 2<sup>l</sup> − 1], q[k·2<sup>l + 1</sup> + 2<sup>l + 1</sup> − 1]]",
           "kind": "unitary",
           "gate": "CNOT",
           "qs": [
            "q[k·2^(l + 1) + 2^(l) − 1]",
            "q[k·2^(l + 1) + 2^(l + 1) − 1]"
           ],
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
              "t": "bin",
              "op": "-",
              "l": {
               "t": "bin",
               "op": "+",
               "l": {
                "t": "bin",
                "op": "*",
                "l": {
                 "t": "var",
                 "n": "k"
                },
                "r": {
                 "t": "bin",
                 "op": "^",
                 "l": {
                  "t": "num",
                  "v": 2
                 },
                 "r": {
                  "t": "bin",
                  "op": "+",
                  "l": {
                   "t": "var",
                   "n": "l"
                  },
                  "r": {
                   "t": "num",
                   "v": 1
                  }
                 }
                }
               },
               "r": {
                "t": "bin",
                "op": "^",
                "l": {
                 "t": "num",
                 "v": 2
                },
                "r": {
                 "t": "var",
                 "n": "l"
                }
               }
              },
              "r": {
               "t": "num",
               "v": 1
              }
             }
            },
            {
             "arr": "q",
             "idx": {
              "t": "bin",
              "op": "-",
              "l": {
               "t": "bin",
               "op": "+",
               "l": {
                "t": "bin",
                "op": "*",
                "l": {
                 "t": "var",
                 "n": "k"
                },
                "r": {
                 "t": "bin",
                 "op": "^",
                 "l": {
                  "t": "num",
                  "v": 2
                 },
                 "r": {
                  "t": "bin",
                  "op": "+",
                  "l": {
                   "t": "var",
                   "n": "l"
                  },
                  "r": {
                   "t": "num",
                   "v": 1
                  }
                 }
                }
               },
               "r": {
                "t": "bin",
                "op": "^",
                "l": {
                 "t": "num",
                 "v": 2
                },
                "r": {
                 "t": "bin",
                 "op": "+",
                 "l": {
                  "t": "var",
                  "n": "l"
                 },
                 "r": {
                  "t": "num",
                  "v": 1
                 }
                }
               }
              },
              "r": {
               "t": "num",
               "v": 1
              }
             }
            }
           ]
          },
          "s0": {
           "sid": "s10",
           "line": 8,
           "node": "n4_skip",
           "text": "<b>skip</b>",
           "kind": "skip"
          }
         },
         {
          "sid": "s11",
          "line": 10,
          "node": "n2_ass",
          "text": "k := k + 1",
          "kind": "assign",
          "x": "k",
          "e": {
           "t": "bin",
           "op": "+",
           "l": {
            "t": "var",
            "n": "k"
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
       "line": 12,
       "node": "n1_ass",
       "text": "l := l + 1",
       "kind": "assign",
       "x": "l",
       "e": {
        "t": "bin",
        "op": "+",
        "l": {
         "t": "var",
         "n": "l"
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
  "id": "n82_seqconseq",
  "rule": "Seq + Conseq",
  "status": "rule",
  "note": "",
  "pre": [
   "true",
   "|<span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨ψ|"
  ],
  "post": [
   "true",
   "|<span class=\"nm\" data-def=\"beta\">β</span><span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨βψ|"
  ],
  "prog": "l := 0; <b>while</b> l &lt; 2 <b>do</b> <span class=\"sub\">k := 0; <b>while</b> k &lt; 4 <b>do</b> <span class=\"sub\"><b>if</b> (k + 1)·2<sup>l + 1</sup> ≤ 4 <b>then</b> <span class=\"nm\" data-def=\"CNOT\">CNOT</span>[q[k·2<sup>l + 1</sup> + 2<sup>l</sup> − 1], q[k·2<sup>l + 1</sup> + 2<sup>l + 1</sup> − 1]] <b>else</b> <b>skip</b> <b>fi</b>; k := k + 1</span> <b>od</b>; l := l + 1</span> <b>od</b>",
  "lines": [
   1,
   2,
   3,
   4,
   5,
   6,
   8,
   9,
   10,
   11,
   12,
   13
  ],
  "kids": [
   {
    "id": "n81_ent",
    "rule": "Conseq",
    "status": "checked",
    "note": "classical: Z3; quantum: equal (SymPy)",
    "entail": true,
    "lhs": [
     "true",
     "|<span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨ψ|"
    ],
    "rhs": [
     "0 ≤ 0 ∧ 0 ≤ 2",
     "|<span class=\"nm\" data-def=\"net\">N</span><sub>0</sub><span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨⋯|"
    ],
    "lines": [],
    "kids": []
   },
   {
    "id": "n79_ass",
    "rule": "Ass",
    "status": "rule",
    "note": "",
    "pre": [
     "0 ≤ 0 ∧ 0 ≤ 2",
     "|<span class=\"nm\" data-def=\"net\">N</span><sub>0</sub><span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨⋯|"
    ],
    "post": [
     "0 ≤ l ∧ l ≤ 2",
     "|<span class=\"nm\" data-def=\"net\">N</span><sub>l</sub><span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨⋯|"
    ],
    "prog": "l := 0",
    "lines": [
     1
    ],
    "marks": {
     "pre": [
      "0 ≤ <span class=\"sb\">0</span> ∧ <span class=\"sb\">0</span> ≤ 2",
      "|<span class=\"nm\" data-def=\"net\">N</span><sub><span class=\"sb\">0</span></sub><span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨⋯|"
     ],
     "post": [
      "0 ≤ <span class=\"sbx\">l</span> ∧ <span class=\"sbx\">l</span> ≤ 2",
      "|<span class=\"nm\" data-def=\"net\">N</span><sub><span class=\"sbx\">l</span></sub><span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨⋯|"
     ],
     "subst": "[<span class=\"sb\">0</span>/<span class=\"sbx\">l</span>]"
    },
    "kids": []
   },
   {
    "id": "n78_conseq",
    "rule": "Conseq",
    "status": "rule",
    "note": "",
    "pre": [
     "0 ≤ l ∧ l ≤ 2",
     "|<span class=\"nm\" data-def=\"net\">N</span><sub>l</sub><span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨⋯|"
    ],
    "post": [
     "true",
     "|<span class=\"nm\" data-def=\"beta\">β</span><span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨βψ|"
    ],
    "prog": "<b>while</b> l &lt; 2 <b>do</b> <span class=\"sub\">k := 0; <b>while</b> k &lt; 4 <b>do</b> <span class=\"sub\"><b>if</b> (k + 1)·2<sup>l + 1</sup> ≤ 4 <b>then</b> <span class=\"nm\" data-def=\"CNOT\">CNOT</span>[q[k·2<sup>l + 1</sup> + 2<sup>l</sup> − 1], q[k·2<sup>l + 1</sup> + 2<sup>l + 1</sup> − 1]] <b>else</b> <b>skip</b> <b>fi</b>; k := k + 1</span> <b>od</b>; l := l + 1</span> <b>od</b>",
    "lines": [
     2,
     3,
     4,
     5,
     6,
     8,
     9,
     10,
     11,
     12,
     13
    ],
    "kids": [
     {
      "id": "n76_looptot",
      "rule": "Loop-tot",
      "status": "rule",
      "note": "",
      "pre": [
       "0 ≤ l ∧ l ≤ 2",
       "|<span class=\"nm\" data-def=\"net\">N</span><sub>l</sub><span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨⋯|"
      ],
      "post": [
       "0 ≤ l ∧ l ≤ 2 ∧ ¬(l &lt; 2)",
       "|<span class=\"nm\" data-def=\"net\">N</span><sub>l</sub><span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨⋯|"
      ],
      "prog": "<b>while</b> l &lt; 2 <b>do</b> <span class=\"sub\">k := 0; <b>while</b> k &lt; 4 <b>do</b> <span class=\"sub\"><b>if</b> (k + 1)·2<sup>l + 1</sup> ≤ 4 <b>then</b> <span class=\"nm\" data-def=\"CNOT\">CNOT</span>[q[k·2<sup>l + 1</sup> + 2<sup>l</sup> − 1], q[k·2<sup>l + 1</sup> + 2<sup>l + 1</sup> − 1]] <b>else</b> <b>skip</b> <b>fi</b>; k := k + 1</span> <b>od</b>; l := l + 1</span> <b>od</b>",
      "lines": [
       2,
       3,
       4,
       5,
       6,
       8,
       9,
       10,
       11,
       12,
       13
      ],
      "kids": [
       {
        "id": "n37_seqconseq",
        "rule": "Seq + Conseq",
        "status": "rule",
        "note": "",
        "pre": [
         "0 ≤ l ∧ l ≤ 2 ∧ l &lt; 2",
         "|<span class=\"nm\" data-def=\"net\">N</span><sub>l</sub><span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨⋯|"
        ],
        "post": [
         "0 ≤ l ∧ l ≤ 2",
         "|<span class=\"nm\" data-def=\"net\">N</span><sub>l</sub><span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨⋯|"
        ],
        "prog": "k := 0; <b>while</b> k &lt; 4 <b>do</b> <span class=\"sub\"><b>if</b> (k + 1)·2<sup>l + 1</sup> ≤ 4 <b>then</b> <span class=\"nm\" data-def=\"CNOT\">CNOT</span>[q[k·2<sup>l + 1</sup> + 2<sup>l</sup> − 1], q[k·2<sup>l + 1</sup> + 2<sup>l + 1</sup> − 1]] <b>else</b> <b>skip</b> <b>fi</b>; k := k + 1</span> <b>od</b>; l := l + 1",
        "lines": [
         3,
         4,
         5,
         6,
         8,
         9,
         10,
         11,
         12
        ],
        "kids": [
         {
          "id": "n36_ent",
          "rule": "Conseq",
          "status": "checked",
          "note": "classical: Z3; quantum: equal for l=0 (SymPy); equal for l=1 (SymPy)",
          "entail": true,
          "lhs": [
           "0 ≤ l ∧ l ≤ 2 ∧ l &lt; 2",
           "|<span class=\"nm\" data-def=\"net\">N</span><sub>l</sub><span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨⋯|"
          ],
          "rhs": [
           "0 ≤ l ∧ l &lt; 2 ∧ 0 ≤ 0 ∧ 0 ≤ 4",
           "|<span class=\"nm\" data-def=\"lev\">L</span><sub>l,0</sub><span class=\"nm\" data-def=\"net\">N</span><sub>l</sub><span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨⋯|"
          ],
          "lines": [],
          "kids": []
         },
         {
          "id": "n34_ass",
          "rule": "Ass",
          "status": "rule",
          "note": "",
          "pre": [
           "0 ≤ l ∧ l &lt; 2 ∧ 0 ≤ 0 ∧ 0 ≤ 4",
           "|<span class=\"nm\" data-def=\"lev\">L</span><sub>l,0</sub><span class=\"nm\" data-def=\"net\">N</span><sub>l</sub><span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨⋯|"
          ],
          "post": [
           "0 ≤ l ∧ l &lt; 2 ∧ 0 ≤ k ∧ k ≤ 4",
           "|<span class=\"nm\" data-def=\"lev\">L</span><sub>l,k</sub><span class=\"nm\" data-def=\"net\">N</span><sub>l</sub><span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨⋯|"
          ],
          "prog": "k := 0",
          "lines": [
           3
          ],
          "marks": {
           "pre": [
            "0 ≤ l ∧ l &lt; 2 ∧ 0 ≤ <span class=\"sb\">0</span> ∧ <span class=\"sb\">0</span> ≤ 4",
            "|<span class=\"nm\" data-def=\"lev\">L</span><sub>l,<span class=\"sb\">0</span></sub><span class=\"nm\" data-def=\"net\">N</span><sub>l</sub><span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨⋯|"
           ],
           "post": [
            "0 ≤ l ∧ l &lt; 2 ∧ 0 ≤ <span class=\"sbx\">k</span> ∧ <span class=\"sbx\">k</span> ≤ 4",
            "|<span class=\"nm\" data-def=\"lev\">L</span><sub>l,<span class=\"sbx\">k</span></sub><span class=\"nm\" data-def=\"net\">N</span><sub>l</sub><span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨⋯|"
           ],
           "subst": "[<span class=\"sb\">0</span>/<span class=\"sbx\">k</span>]"
          },
          "kids": []
         },
         {
          "id": "n33_conseq",
          "rule": "Conseq",
          "status": "rule",
          "note": "",
          "pre": [
           "0 ≤ l ∧ l &lt; 2 ∧ 0 ≤ k ∧ k ≤ 4",
           "|<span class=\"nm\" data-def=\"lev\">L</span><sub>l,k</sub><span class=\"nm\" data-def=\"net\">N</span><sub>l</sub><span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨⋯|"
          ],
          "post": [
           "0 ≤ l + 1 ∧ l + 1 ≤ 2",
           "|<span class=\"nm\" data-def=\"net\">N</span><sub>l + 1</sub><span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨⋯|"
          ],
          "prog": "<b>while</b> k &lt; 4 <b>do</b> <span class=\"sub\"><b>if</b> (k + 1)·2<sup>l + 1</sup> ≤ 4 <b>then</b> <span class=\"nm\" data-def=\"CNOT\">CNOT</span>[q[k·2<sup>l + 1</sup> + 2<sup>l</sup> − 1], q[k·2<sup>l + 1</sup> + 2<sup>l + 1</sup> − 1]] <b>else</b> <b>skip</b> <b>fi</b>; k := k + 1</span> <b>od</b>",
          "lines": [
           4,
           5,
           6,
           8,
           9,
           10,
           11
          ],
          "kids": [
           {
            "id": "n31_looptot",
            "rule": "Loop-tot",
            "status": "rule",
            "note": "",
            "pre": [
             "0 ≤ l ∧ l &lt; 2 ∧ 0 ≤ k ∧ k ≤ 4",
             "|<span class=\"nm\" data-def=\"lev\">L</span><sub>l,k</sub><span class=\"nm\" data-def=\"net\">N</span><sub>l</sub><span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨⋯|"
            ],
            "post": [
             "0 ≤ l ∧ l &lt; 2 ∧ 0 ≤ k ∧ k ≤ 4 ∧ ¬(k &lt; 4)",
             "|<span class=\"nm\" data-def=\"lev\">L</span><sub>l,k</sub><span class=\"nm\" data-def=\"net\">N</span><sub>l</sub><span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨⋯|"
            ],
            "prog": "<b>while</b> k &lt; 4 <b>do</b> <span class=\"sub\"><b>if</b> (k + 1)·2<sup>l + 1</sup> ≤ 4 <b>then</b> <span class=\"nm\" data-def=\"CNOT\">CNOT</span>[q[k·2<sup>l + 1</sup> + 2<sup>l</sup> − 1], q[k·2<sup>l + 1</sup> + 2<sup>l + 1</sup> − 1]] <b>else</b> <b>skip</b> <b>fi</b>; k := k + 1</span> <b>od</b>",
            "lines": [
             4,
             5,
             6,
             8,
             9,
             10,
             11
            ],
            "kids": [
             {
              "id": "n15_seqconseq",
              "rule": "Seq + Conseq",
              "status": "rule",
              "note": "",
              "pre": [
               "0 ≤ l ∧ l &lt; 2 ∧ 0 ≤ k ∧ k ≤ 4 ∧ k &lt; 4",
               "|<span class=\"nm\" data-def=\"lev\">L</span><sub>l,k</sub><span class=\"nm\" data-def=\"net\">N</span><sub>l</sub><span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨⋯|"
              ],
              "post": [
               "0 ≤ l ∧ l &lt; 2 ∧ 0 ≤ k ∧ k ≤ 4",
               "|<span class=\"nm\" data-def=\"lev\">L</span><sub>l,k</sub><span class=\"nm\" data-def=\"net\">N</span><sub>l</sub><span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨⋯|"
              ],
              "prog": "<b>if</b> (k + 1)·2<sup>l + 1</sup> ≤ 4 <b>then</b> <span class=\"nm\" data-def=\"CNOT\">CNOT</span>[q[k·2<sup>l + 1</sup> + 2<sup>l</sup> − 1], q[k·2<sup>l + 1</sup> + 2<sup>l + 1</sup> − 1]] <b>else</b> <b>skip</b> <b>fi</b>; k := k + 1",
              "lines": [
               5,
               6,
               8,
               9,
               10
              ],
              "kids": [
               {
                "id": "n14_ent",
                "rule": "Conseq",
                "status": "checked",
                "note": "classical: Z3; quantum: equal for k=0, l=0 (SymPy); equal for k=0, l=1 (SymPy); equal for k=1, l=0 (SymPy); equal for k=1, l=1 (SymPy); equal for k=2, l=0 (SymPy); equal for k=2, l=1 (SymPy); equal for k=3, l=0 (SymPy); equal for k=3, l=1 (SymPy)",
                "entail": true,
                "lhs": [
                 "0 ≤ l ∧ l &lt; 2 ∧ 0 ≤ k ∧ k ≤ 4 ∧ k &lt; 4",
                 "|<span class=\"nm\" data-def=\"lev\">L</span><sub>l,k</sub><span class=\"nm\" data-def=\"net\">N</span><sub>l</sub><span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨⋯|"
                ],
                "rhs": [
                 "(k + 1)·2<sup>l + 1</sup> ≤ 4 ∧ 0 ≤ l ∧ l &lt; 2 ∧ 0 ≤ k + 1 ∧ k + 1 ≤ 4 ∨ ¬((k + 1)·2<sup>l + 1</sup> ≤ 4) ∧ 0 ≤ l ∧ l &lt; 2 ∧ 0 ≤ k + 1 ∧ k + 1 ≤ 4",
                 "(<b>if</b> (k + 1)·2<sup>l + 1</sup> ≤ 4 <b>then</b> <span class=\"sub\"><span class=\"nm\" data-def=\"CNOT\">CNOT</span>[q[k·2<sup>l + 1</sup> + 2<sup>l</sup> − 1], q[k·2<sup>l + 1</sup> + 2<sup>l + 1</sup> − 1]]<sup>†</sup>(<span class=\"sub\">|<span class=\"nm\" data-def=\"lev\">L</span><sub>l,k + 1</sub><span class=\"nm\" data-def=\"net\">N</span><sub>l</sub><span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨⋯|</span>)<span class=\"nm\" data-def=\"CNOT\">CNOT</span>[q[k·2<sup>l + 1</sup> + 2<sup>l</sup> − 1], q[k·2<sup>l + 1</sup> + 2<sup>l + 1</sup> − 1]]</span> <b>else</b> <span class=\"sub\">|<span class=\"nm\" data-def=\"lev\">L</span><sub>l,k + 1</sub><span class=\"nm\" data-def=\"net\">N</span><sub>l</sub><span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨⋯|</span>)"
                ],
                "lines": [],
                "kids": []
               },
               {
                "id": "n13_dist",
                "rule": "Dist",
                "status": "checked",
                "note": "different qubits: Z3",
                "entail": true,
                "lhs": [
                 "0 ≤ l ∧ l &lt; 2 ∧ 0 ≤ k ∧ k ≤ 4 ∧ k &lt; 4",
                 ""
                ],
                "rhs": [
                 "(k + 1)·2<sup>l + 1</sup> ≤ 4 ∧ Dist(q[k·2<sup>l + 1</sup> + 2<sup>l</sup> − 1], q[k·2<sup>l + 1</sup> + 2<sup>l + 1</sup> − 1]) ∨ ¬((k + 1)·2<sup>l + 1</sup> ≤ 4)",
                 ""
                ],
                "lines": [],
                "kids": []
               },
               {
                "id": "n11_cond",
                "rule": "Cond",
                "status": "rule",
                "note": "",
                "pre": [
                 "(k + 1)·2<sup>l + 1</sup> ≤ 4 ∧ 0 ≤ l ∧ l &lt; 2 ∧ 0 ≤ k + 1 ∧ k + 1 ≤ 4 ∨ ¬((k + 1)·2<sup>l + 1</sup> ≤ 4) ∧ 0 ≤ l ∧ l &lt; 2 ∧ 0 ≤ k + 1 ∧ k + 1 ≤ 4",
                 "(<b>if</b> (k + 1)·2<sup>l + 1</sup> ≤ 4 <b>then</b> <span class=\"sub\"><span class=\"nm\" data-def=\"CNOT\">CNOT</span>[q[k·2<sup>l + 1</sup> + 2<sup>l</sup> − 1], q[k·2<sup>l + 1</sup> + 2<sup>l + 1</sup> − 1]]<sup>†</sup>(<span class=\"sub\">|<span class=\"nm\" data-def=\"lev\">L</span><sub>l,k + 1</sub><span class=\"nm\" data-def=\"net\">N</span><sub>l</sub><span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨⋯|</span>)<span class=\"nm\" data-def=\"CNOT\">CNOT</span>[q[k·2<sup>l + 1</sup> + 2<sup>l</sup> − 1], q[k·2<sup>l + 1</sup> + 2<sup>l + 1</sup> − 1]]</span> <b>else</b> <span class=\"sub\">|<span class=\"nm\" data-def=\"lev\">L</span><sub>l,k + 1</sub><span class=\"nm\" data-def=\"net\">N</span><sub>l</sub><span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨⋯|</span>)"
                ],
                "post": [
                 "0 ≤ l ∧ l &lt; 2 ∧ 0 ≤ k + 1 ∧ k + 1 ≤ 4",
                 "|<span class=\"nm\" data-def=\"lev\">L</span><sub>l,k + 1</sub><span class=\"nm\" data-def=\"net\">N</span><sub>l</sub><span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨⋯|"
                ],
                "prog": "<b>if</b> (k + 1)·2<sup>l + 1</sup> ≤ 4 <b>then</b> <span class=\"nm\" data-def=\"CNOT\">CNOT</span>[q[k·2<sup>l + 1</sup> + 2<sup>l</sup> − 1], q[k·2<sup>l + 1</sup> + 2<sup>l + 1</sup> − 1]] <b>else</b> <b>skip</b> <b>fi</b>",
                "lines": [
                 5,
                 6,
                 8,
                 9
                ],
                "kids": [
                 {
                  "id": "n7_conseq",
                  "rule": "Conseq",
                  "status": "rule",
                  "note": "",
                  "pre": [
                   "((k + 1)·2<sup>l + 1</sup> ≤ 4 ∧ 0 ≤ l ∧ l &lt; 2 ∧ 0 ≤ k + 1 ∧ k + 1 ≤ 4 ∨ ¬((k + 1)·2<sup>l + 1</sup> ≤ 4) ∧ 0 ≤ l ∧ l &lt; 2 ∧ 0 ≤ k + 1 ∧ k + 1 ≤ 4) ∧ (k + 1)·2<sup>l + 1</sup> ≤ 4",
                   "(<b>if</b> (k + 1)·2<sup>l + 1</sup> ≤ 4 <b>then</b> <span class=\"sub\"><span class=\"nm\" data-def=\"CNOT\">CNOT</span>[q[k·2<sup>l + 1</sup> + 2<sup>l</sup> − 1], q[k·2<sup>l + 1</sup> + 2<sup>l + 1</sup> − 1]]<sup>†</sup>(<span class=\"sub\">|<span class=\"nm\" data-def=\"lev\">L</span><sub>l,k + 1</sub><span class=\"nm\" data-def=\"net\">N</span><sub>l</sub><span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨⋯|</span>)<span class=\"nm\" data-def=\"CNOT\">CNOT</span>[q[k·2<sup>l + 1</sup> + 2<sup>l</sup> − 1], q[k·2<sup>l + 1</sup> + 2<sup>l + 1</sup> − 1]]</span> <b>else</b> <span class=\"sub\">|<span class=\"nm\" data-def=\"lev\">L</span><sub>l,k + 1</sub><span class=\"nm\" data-def=\"net\">N</span><sub>l</sub><span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨⋯|</span>)"
                  ],
                  "post": [
                   "0 ≤ l ∧ l &lt; 2 ∧ 0 ≤ k + 1 ∧ k + 1 ≤ 4",
                   "|<span class=\"nm\" data-def=\"lev\">L</span><sub>l,k + 1</sub><span class=\"nm\" data-def=\"net\">N</span><sub>l</sub><span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨⋯|"
                  ],
                  "prog": "<span class=\"nm\" data-def=\"CNOT\">CNOT</span>[q[k·2<sup>l + 1</sup> + 2<sup>l</sup> − 1], q[k·2<sup>l + 1</sup> + 2<sup>l + 1</sup> − 1]]",
                  "lines": [
                   6
                  ],
                  "kids": [
                   {
                    "id": "n6_ent",
                    "rule": "Conseq",
                    "status": "checked",
                    "note": "classical: Z3; quantum: equal for k=0, l=0 (SymPy); equal for k=0, l=1 (SymPy); equal for k=1, l=0 (SymPy)",
                    "entail": true,
                    "lhs": [
                     "((k + 1)·2<sup>l + 1</sup> ≤ 4 ∧ 0 ≤ l ∧ l &lt; 2 ∧ 0 ≤ k + 1 ∧ k + 1 ≤ 4 ∨ ¬((k + 1)·2<sup>l + 1</sup> ≤ 4) ∧ 0 ≤ l ∧ l &lt; 2 ∧ 0 ≤ k + 1 ∧ k + 1 ≤ 4) ∧ (k + 1)·2<sup>l + 1</sup> ≤ 4",
                     "(<b>if</b> (k + 1)·2<sup>l + 1</sup> ≤ 4 <b>then</b> <span class=\"sub\"><span class=\"nm\" data-def=\"CNOT\">CNOT</span>[q[k·2<sup>l + 1</sup> + 2<sup>l</sup> − 1], q[k·2<sup>l + 1</sup> + 2<sup>l + 1</sup> − 1]]<sup>†</sup>(<span class=\"sub\">|<span class=\"nm\" data-def=\"lev\">L</span><sub>l,k + 1</sub><span class=\"nm\" data-def=\"net\">N</span><sub>l</sub><span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨⋯|</span>)<span class=\"nm\" data-def=\"CNOT\">CNOT</span>[q[k·2<sup>l + 1</sup> + 2<sup>l</sup> − 1], q[k·2<sup>l + 1</sup> + 2<sup>l + 1</sup> − 1]]</span> <b>else</b> <span class=\"sub\">|<span class=\"nm\" data-def=\"lev\">L</span><sub>l,k + 1</sub><span class=\"nm\" data-def=\"net\">N</span><sub>l</sub><span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨⋯|</span>)"
                    ],
                    "rhs": [
                     "0 ≤ l ∧ l &lt; 2 ∧ 0 ≤ k + 1 ∧ k + 1 ≤ 4",
                     "<span class=\"nm\" data-def=\"CNOT\">CNOT</span>[q[k·2<sup>l + 1</sup> + 2<sup>l</sup> − 1], q[k·2<sup>l + 1</sup> + 2<sup>l + 1</sup> − 1]]<sup>†</sup>(<span class=\"sub\">|<span class=\"nm\" data-def=\"lev\">L</span><sub>l,k + 1</sub><span class=\"nm\" data-def=\"net\">N</span><sub>l</sub><span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨⋯|</span>)<span class=\"nm\" data-def=\"CNOT\">CNOT</span>[q[k·2<sup>l + 1</sup> + 2<sup>l</sup> − 1], q[k·2<sup>l + 1</sup> + 2<sup>l + 1</sup> − 1]]"
                    ],
                    "lines": [],
                    "kids": []
                   },
                   {
                    "id": "n5_dist",
                    "rule": "Dist",
                    "status": "checked",
                    "note": "different qubits: Z3",
                    "entail": true,
                    "lhs": [
                     "((k + 1)·2<sup>l + 1</sup> ≤ 4 ∧ 0 ≤ l ∧ l &lt; 2 ∧ 0 ≤ k + 1 ∧ k + 1 ≤ 4 ∨ ¬((k + 1)·2<sup>l + 1</sup> ≤ 4) ∧ 0 ≤ l ∧ l &lt; 2 ∧ 0 ≤ k + 1 ∧ k + 1 ≤ 4) ∧ (k + 1)·2<sup>l + 1</sup> ≤ 4",
                     ""
                    ],
                    "rhs": [
                     "(¬((k + 1)·2<sup>l + 1</sup> ≤ 4 ∧ Dist(q[k·2<sup>l + 1</sup> + 2<sup>l</sup> − 1], q[k·2<sup>l + 1</sup> + 2<sup>l + 1</sup> − 1]) ∨ ¬((k + 1)·2<sup>l + 1</sup> ≤ 4)) ∨ Dist(q[k·2<sup>l + 1</sup> + 2<sup>l</sup> − 1], q[k·2<sup>l + 1</sup> + 2<sup>l + 1</sup> − 1])) ∧ (¬Dist(q[k·2<sup>l + 1</sup> + 2<sup>l</sup> − 1], q[k·2<sup>l + 1</sup> + 2<sup>l + 1</sup> − 1]) ∨ (k + 1)·2<sup>l + 1</sup> ≤ 4 ∧ Dist(q[k·2<sup>l + 1</sup> + 2<sup>l</sup> − 1], q[k·2<sup>l + 1</sup> + 2<sup>l + 1</sup> − 1]) ∨ ¬((k + 1)·2<sup>l + 1</sup> ≤ 4))",
                     ""
                    ],
                    "lines": [],
                    "kids": []
                   },
                   {
                    "id": "n3_uni",
                    "rule": "Uni",
                    "status": "rule",
                    "note": "",
                    "pre": [
                     "0 ≤ l ∧ l &lt; 2 ∧ 0 ≤ k + 1 ∧ k + 1 ≤ 4",
                     "<span class=\"nm\" data-def=\"CNOT\">CNOT</span>[q[k·2<sup>l + 1</sup> + 2<sup>l</sup> − 1], q[k·2<sup>l + 1</sup> + 2<sup>l + 1</sup> − 1]]<sup>†</sup>(<span class=\"sub\">|<span class=\"nm\" data-def=\"lev\">L</span><sub>l,k + 1</sub><span class=\"nm\" data-def=\"net\">N</span><sub>l</sub><span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨⋯|</span>)<span class=\"nm\" data-def=\"CNOT\">CNOT</span>[q[k·2<sup>l + 1</sup> + 2<sup>l</sup> − 1], q[k·2<sup>l + 1</sup> + 2<sup>l + 1</sup> − 1]]"
                    ],
                    "post": [
                     "0 ≤ l ∧ l &lt; 2 ∧ 0 ≤ k + 1 ∧ k + 1 ≤ 4",
                     "|<span class=\"nm\" data-def=\"lev\">L</span><sub>l,k + 1</sub><span class=\"nm\" data-def=\"net\">N</span><sub>l</sub><span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨⋯|"
                    ],
                    "prog": "<span class=\"nm\" data-def=\"CNOT\">CNOT</span>[q[k·2<sup>l + 1</sup> + 2<sup>l</sup> − 1], q[k·2<sup>l + 1</sup> + 2<sup>l + 1</sup> − 1]]",
                    "lines": [
                     6
                    ],
                    "kids": []
                   }
                  ]
                 },
                 {
                  "id": "n10_conseq",
                  "rule": "Conseq",
                  "status": "rule",
                  "note": "",
                  "pre": [
                   "((k + 1)·2<sup>l + 1</sup> ≤ 4 ∧ 0 ≤ l ∧ l &lt; 2 ∧ 0 ≤ k + 1 ∧ k + 1 ≤ 4 ∨ ¬((k + 1)·2<sup>l + 1</sup> ≤ 4) ∧ 0 ≤ l ∧ l &lt; 2 ∧ 0 ≤ k + 1 ∧ k + 1 ≤ 4) ∧ ¬((k + 1)·2<sup>l + 1</sup> ≤ 4)",
                   "(<b>if</b> (k + 1)·2<sup>l + 1</sup> ≤ 4 <b>then</b> <span class=\"sub\"><span class=\"nm\" data-def=\"CNOT\">CNOT</span>[q[k·2<sup>l + 1</sup> + 2<sup>l</sup> − 1], q[k·2<sup>l + 1</sup> + 2<sup>l + 1</sup> − 1]]<sup>†</sup>(<span class=\"sub\">|<span class=\"nm\" data-def=\"lev\">L</span><sub>l,k + 1</sub><span class=\"nm\" data-def=\"net\">N</span><sub>l</sub><span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨⋯|</span>)<span class=\"nm\" data-def=\"CNOT\">CNOT</span>[q[k·2<sup>l + 1</sup> + 2<sup>l</sup> − 1], q[k·2<sup>l + 1</sup> + 2<sup>l + 1</sup> − 1]]</span> <b>else</b> <span class=\"sub\">|<span class=\"nm\" data-def=\"lev\">L</span><sub>l,k + 1</sub><span class=\"nm\" data-def=\"net\">N</span><sub>l</sub><span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨⋯|</span>)"
                  ],
                  "post": [
                   "0 ≤ l ∧ l &lt; 2 ∧ 0 ≤ k + 1 ∧ k + 1 ≤ 4",
                   "|<span class=\"nm\" data-def=\"lev\">L</span><sub>l,k + 1</sub><span class=\"nm\" data-def=\"net\">N</span><sub>l</sub><span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨⋯|"
                  ],
                  "prog": "<b>skip</b>",
                  "lines": [
                   8
                  ],
                  "kids": [
                   {
                    "id": "n9_ent",
                    "rule": "Conseq",
                    "status": "checked",
                    "note": "classical: Z3; quantum: equal for k=1, l=1 (SymPy); equal for k=2, l=0 (SymPy); equal for k=2, l=1 (SymPy); equal for k=3, l=0 (SymPy); equal for k=3, l=1 (SymPy)",
                    "entail": true,
                    "lhs": [
                     "((k + 1)·2<sup>l + 1</sup> ≤ 4 ∧ 0 ≤ l ∧ l &lt; 2 ∧ 0 ≤ k + 1 ∧ k + 1 ≤ 4 ∨ ¬((k + 1)·2<sup>l + 1</sup> ≤ 4) ∧ 0 ≤ l ∧ l &lt; 2 ∧ 0 ≤ k + 1 ∧ k + 1 ≤ 4) ∧ ¬((k + 1)·2<sup>l + 1</sup> ≤ 4)",
                     "(<b>if</b> (k + 1)·2<sup>l + 1</sup> ≤ 4 <b>then</b> <span class=\"sub\"><span class=\"nm\" data-def=\"CNOT\">CNOT</span>[q[k·2<sup>l + 1</sup> + 2<sup>l</sup> − 1], q[k·2<sup>l + 1</sup> + 2<sup>l + 1</sup> − 1]]<sup>†</sup>(<span class=\"sub\">|<span class=\"nm\" data-def=\"lev\">L</span><sub>l,k + 1</sub><span class=\"nm\" data-def=\"net\">N</span><sub>l</sub><span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨⋯|</span>)<span class=\"nm\" data-def=\"CNOT\">CNOT</span>[q[k·2<sup>l + 1</sup> + 2<sup>l</sup> − 1], q[k·2<sup>l + 1</sup> + 2<sup>l + 1</sup> − 1]]</span> <b>else</b> <span class=\"sub\">|<span class=\"nm\" data-def=\"lev\">L</span><sub>l,k + 1</sub><span class=\"nm\" data-def=\"net\">N</span><sub>l</sub><span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨⋯|</span>)"
                    ],
                    "rhs": [
                     "0 ≤ l ∧ l &lt; 2 ∧ 0 ≤ k + 1 ∧ k + 1 ≤ 4",
                     "|<span class=\"nm\" data-def=\"lev\">L</span><sub>l,k + 1</sub><span class=\"nm\" data-def=\"net\">N</span><sub>l</sub><span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨⋯|"
                    ],
                    "lines": [],
                    "kids": []
                   },
                   {
                    "id": "n8_dist",
                    "rule": "Dist",
                    "status": "checked",
                    "note": "different qubits: Z3",
                    "entail": true,
                    "lhs": [
                     "((k + 1)·2<sup>l + 1</sup> ≤ 4 ∧ 0 ≤ l ∧ l &lt; 2 ∧ 0 ≤ k + 1 ∧ k + 1 ≤ 4 ∨ ¬((k + 1)·2<sup>l + 1</sup> ≤ 4) ∧ 0 ≤ l ∧ l &lt; 2 ∧ 0 ≤ k + 1 ∧ k + 1 ≤ 4) ∧ ¬((k + 1)·2<sup>l + 1</sup> ≤ 4)",
                     ""
                    ],
                    "rhs": [
                     "(¬((k + 1)·2<sup>l + 1</sup> ≤ 4 ∧ Dist(q[k·2<sup>l + 1</sup> + 2<sup>l</sup> − 1], q[k·2<sup>l + 1</sup> + 2<sup>l + 1</sup> − 1]) ∨ ¬((k + 1)·2<sup>l + 1</sup> ≤ 4)) ∨ true) ∧ (¬true ∨ (k + 1)·2<sup>l + 1</sup> ≤ 4 ∧ Dist(q[k·2<sup>l + 1</sup> + 2<sup>l</sup> − 1], q[k·2<sup>l + 1</sup> + 2<sup>l + 1</sup> − 1]) ∨ ¬((k + 1)·2<sup>l + 1</sup> ≤ 4))",
                     ""
                    ],
                    "lines": [],
                    "kids": []
                   },
                   {
                    "id": "n4_skip",
                    "rule": "Skip",
                    "status": "rule",
                    "note": "",
                    "pre": [
                     "0 ≤ l ∧ l &lt; 2 ∧ 0 ≤ k + 1 ∧ k + 1 ≤ 4",
                     "|<span class=\"nm\" data-def=\"lev\">L</span><sub>l,k + 1</sub><span class=\"nm\" data-def=\"net\">N</span><sub>l</sub><span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨⋯|"
                    ],
                    "post": [
                     "0 ≤ l ∧ l &lt; 2 ∧ 0 ≤ k + 1 ∧ k + 1 ≤ 4",
                     "|<span class=\"nm\" data-def=\"lev\">L</span><sub>l,k + 1</sub><span class=\"nm\" data-def=\"net\">N</span><sub>l</sub><span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨⋯|"
                    ],
                    "prog": "<b>skip</b>",
                    "lines": [
                     8
                    ],
                    "kids": []
                   }
                  ]
                 }
                ]
               },
               {
                "id": "n2_ass",
                "rule": "Ass",
                "status": "rule",
                "note": "",
                "pre": [
                 "0 ≤ l ∧ l &lt; 2 ∧ 0 ≤ k + 1 ∧ k + 1 ≤ 4",
                 "|<span class=\"nm\" data-def=\"lev\">L</span><sub>l,k + 1</sub><span class=\"nm\" data-def=\"net\">N</span><sub>l</sub><span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨⋯|"
                ],
                "post": [
                 "0 ≤ l ∧ l &lt; 2 ∧ 0 ≤ k ∧ k ≤ 4",
                 "|<span class=\"nm\" data-def=\"lev\">L</span><sub>l,k</sub><span class=\"nm\" data-def=\"net\">N</span><sub>l</sub><span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨⋯|"
                ],
                "prog": "k := k + 1",
                "lines": [
                 10
                ],
                "marks": {
                 "pre": [
                  "0 ≤ l ∧ l &lt; 2 ∧ 0 ≤ <span class=\"sb\">k + 1</span> ∧ <span class=\"sb\">k + 1</span> ≤ 4",
                  "|<span class=\"nm\" data-def=\"lev\">L</span><sub>l,<span class=\"sb\">k + 1</span></sub><span class=\"nm\" data-def=\"net\">N</span><sub>l</sub><span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨⋯|"
                 ],
                 "post": [
                  "0 ≤ l ∧ l &lt; 2 ∧ 0 ≤ <span class=\"sbx\">k</span> ∧ <span class=\"sbx\">k</span> ≤ 4",
                  "|<span class=\"nm\" data-def=\"lev\">L</span><sub>l,<span class=\"sbx\">k</span></sub><span class=\"nm\" data-def=\"net\">N</span><sub>l</sub><span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨⋯|"
                 ],
                 "subst": "[<span class=\"sb\">k + 1</span>/<span class=\"sbx\">k</span>]"
                },
                "kids": []
               }
              ]
             },
             {
              "id": "n29_seqconseq",
              "rule": "Seq + Conseq",
              "status": "rule",
              "note": "",
              "pre": [
               "0 ≤ l ∧ l &lt; 2 ∧ 0 ≤ k ∧ k ≤ 4 ∧ k &lt; 4 ∧ 4 − k = z1",
               "I"
              ],
              "post": [
               "4 − k &lt; z1",
               "I"
              ],
              "prog": "<b>if</b> (k + 1)·2<sup>l + 1</sup> ≤ 4 <b>then</b> <span class=\"nm\" data-def=\"CNOT\">CNOT</span>[q[k·2<sup>l + 1</sup> + 2<sup>l</sup> − 1], q[k·2<sup>l + 1</sup> + 2<sup>l + 1</sup> − 1]] <b>else</b> <b>skip</b> <b>fi</b>; k := k + 1",
              "lines": [
               5,
               6,
               8,
               9,
               10
              ],
              "kids": [
               {
                "id": "n28_ent",
                "rule": "Conseq",
                "status": "checked",
                "note": "classical: Z3; quantum: equal for k=0, l=0 (SymPy); equal for k=0, l=1 (SymPy); equal for k=1, l=0 (SymPy); equal for k=1, l=1 (SymPy); equal for k=2, l=0 (SymPy); equal for k=2, l=1 (SymPy); equal for k=3, l=0 (SymPy); equal for k=3, l=1 (SymPy)",
                "entail": true,
                "lhs": [
                 "0 ≤ l ∧ l &lt; 2 ∧ 0 ≤ k ∧ k ≤ 4 ∧ k &lt; 4 ∧ 4 − k = z1",
                 "I"
                ],
                "rhs": [
                 "(k + 1)·2<sup>l + 1</sup> ≤ 4 ∧ 4 − (k + 1) &lt; z1 ∧ k + 1 ≤ 4 ∨ ¬((k + 1)·2<sup>l + 1</sup> ≤ 4) ∧ 4 − (k + 1) &lt; z1 ∧ k + 1 ≤ 4",
                 "(<b>if</b> (k + 1)·2<sup>l + 1</sup> ≤ 4 <b>then</b> <span class=\"sub\"><span class=\"nm\" data-def=\"CNOT\">CNOT</span>[q[k·2<sup>l + 1</sup> + 2<sup>l</sup> − 1], q[k·2<sup>l + 1</sup> + 2<sup>l + 1</sup> − 1]]<sup>†</sup>I<span class=\"nm\" data-def=\"CNOT\">CNOT</span>[q[k·2<sup>l + 1</sup> + 2<sup>l</sup> − 1], q[k·2<sup>l + 1</sup> + 2<sup>l + 1</sup> − 1]]</span> <b>else</b> <span class=\"sub\">I</span>)"
                ],
                "lines": [],
                "kids": []
               },
               {
                "id": "n27_dist",
                "rule": "Dist",
                "status": "checked",
                "note": "different qubits: Z3",
                "entail": true,
                "lhs": [
                 "0 ≤ l ∧ l &lt; 2 ∧ 0 ≤ k ∧ k ≤ 4 ∧ k &lt; 4 ∧ 4 − k = z1",
                 ""
                ],
                "rhs": [
                 "(k + 1)·2<sup>l + 1</sup> ≤ 4 ∧ Dist(q[k·2<sup>l + 1</sup> + 2<sup>l</sup> − 1], q[k·2<sup>l + 1</sup> + 2<sup>l + 1</sup> − 1]) ∨ ¬((k + 1)·2<sup>l + 1</sup> ≤ 4)",
                 ""
                ],
                "lines": [],
                "kids": []
               },
               {
                "id": "n25_cond",
                "rule": "Cond",
                "status": "rule",
                "note": "",
                "pre": [
                 "(k + 1)·2<sup>l + 1</sup> ≤ 4 ∧ 4 − (k + 1) &lt; z1 ∧ k + 1 ≤ 4 ∨ ¬((k + 1)·2<sup>l + 1</sup> ≤ 4) ∧ 4 − (k + 1) &lt; z1 ∧ k + 1 ≤ 4",
                 "(<b>if</b> (k + 1)·2<sup>l + 1</sup> ≤ 4 <b>then</b> <span class=\"sub\"><span class=\"nm\" data-def=\"CNOT\">CNOT</span>[q[k·2<sup>l + 1</sup> + 2<sup>l</sup> − 1], q[k·2<sup>l + 1</sup> + 2<sup>l + 1</sup> − 1]]<sup>†</sup>I<span class=\"nm\" data-def=\"CNOT\">CNOT</span>[q[k·2<sup>l + 1</sup> + 2<sup>l</sup> − 1], q[k·2<sup>l + 1</sup> + 2<sup>l + 1</sup> − 1]]</span> <b>else</b> <span class=\"sub\">I</span>)"
                ],
                "post": [
                 "4 − (k + 1) &lt; z1 ∧ k + 1 ≤ 4",
                 "I"
                ],
                "prog": "<b>if</b> (k + 1)·2<sup>l + 1</sup> ≤ 4 <b>then</b> <span class=\"nm\" data-def=\"CNOT\">CNOT</span>[q[k·2<sup>l + 1</sup> + 2<sup>l</sup> − 1], q[k·2<sup>l + 1</sup> + 2<sup>l + 1</sup> − 1]] <b>else</b> <b>skip</b> <b>fi</b>",
                "lines": [
                 5,
                 6,
                 8,
                 9
                ],
                "kids": [
                 {
                  "id": "n21_conseq",
                  "rule": "Conseq",
                  "status": "rule",
                  "note": "",
                  "pre": [
                   "((k + 1)·2<sup>l + 1</sup> ≤ 4 ∧ 4 − (k + 1) &lt; z1 ∧ k + 1 ≤ 4 ∨ ¬((k + 1)·2<sup>l + 1</sup> ≤ 4) ∧ 4 − (k + 1) &lt; z1 ∧ k + 1 ≤ 4) ∧ (k + 1)·2<sup>l + 1</sup> ≤ 4",
                   "(<b>if</b> (k + 1)·2<sup>l + 1</sup> ≤ 4 <b>then</b> <span class=\"sub\"><span class=\"nm\" data-def=\"CNOT\">CNOT</span>[q[k·2<sup>l + 1</sup> + 2<sup>l</sup> − 1], q[k·2<sup>l + 1</sup> + 2<sup>l + 1</sup> − 1]]<sup>†</sup>I<span class=\"nm\" data-def=\"CNOT\">CNOT</span>[q[k·2<sup>l + 1</sup> + 2<sup>l</sup> − 1], q[k·2<sup>l + 1</sup> + 2<sup>l + 1</sup> − 1]]</span> <b>else</b> <span class=\"sub\">I</span>)"
                  ],
                  "post": [
                   "4 − (k + 1) &lt; z1 ∧ k + 1 ≤ 4",
                   "I"
                  ],
                  "prog": "<span class=\"nm\" data-def=\"CNOT\">CNOT</span>[q[k·2<sup>l + 1</sup> + 2<sup>l</sup> − 1], q[k·2<sup>l + 1</sup> + 2<sup>l + 1</sup> − 1]]",
                  "lines": [
                   6
                  ],
                  "kids": [
                   {
                    "id": "n20_ent",
                    "rule": "Conseq",
                    "status": "checked",
                    "note": "classical: Z3; quantum: equal for k=0, l=0 (SymPy); equal for k=0, l=1 (SymPy); equal for k=1, l=0 (SymPy)",
                    "entail": true,
                    "lhs": [
                     "((k + 1)·2<sup>l + 1</sup> ≤ 4 ∧ 4 − (k + 1) &lt; z1 ∧ k + 1 ≤ 4 ∨ ¬((k + 1)·2<sup>l + 1</sup> ≤ 4) ∧ 4 − (k + 1) &lt; z1 ∧ k + 1 ≤ 4) ∧ (k + 1)·2<sup>l + 1</sup> ≤ 4",
                     "(<b>if</b> (k + 1)·2<sup>l + 1</sup> ≤ 4 <b>then</b> <span class=\"sub\"><span class=\"nm\" data-def=\"CNOT\">CNOT</span>[q[k·2<sup>l + 1</sup> + 2<sup>l</sup> − 1], q[k·2<sup>l + 1</sup> + 2<sup>l + 1</sup> − 1]]<sup>†</sup>I<span class=\"nm\" data-def=\"CNOT\">CNOT</span>[q[k·2<sup>l + 1</sup> + 2<sup>l</sup> − 1], q[k·2<sup>l + 1</sup> + 2<sup>l + 1</sup> − 1]]</span> <b>else</b> <span class=\"sub\">I</span>)"
                    ],
                    "rhs": [
                     "4 − (k + 1) &lt; z1 ∧ k + 1 ≤ 4",
                     "<span class=\"nm\" data-def=\"CNOT\">CNOT</span>[q[k·2<sup>l + 1</sup> + 2<sup>l</sup> − 1], q[k·2<sup>l + 1</sup> + 2<sup>l + 1</sup> − 1]]<sup>†</sup>I<span class=\"nm\" data-def=\"CNOT\">CNOT</span>[q[k·2<sup>l + 1</sup> + 2<sup>l</sup> − 1], q[k·2<sup>l + 1</sup> + 2<sup>l + 1</sup> − 1]]"
                    ],
                    "lines": [],
                    "kids": []
                   },
                   {
                    "id": "n19_dist",
                    "rule": "Dist",
                    "status": "checked",
                    "note": "different qubits: Z3",
                    "entail": true,
                    "lhs": [
                     "((k + 1)·2<sup>l + 1</sup> ≤ 4 ∧ 4 − (k + 1) &lt; z1 ∧ k + 1 ≤ 4 ∨ ¬((k + 1)·2<sup>l + 1</sup> ≤ 4) ∧ 4 − (k + 1) &lt; z1 ∧ k + 1 ≤ 4) ∧ (k + 1)·2<sup>l + 1</sup> ≤ 4",
                     ""
                    ],
                    "rhs": [
                     "(¬((k + 1)·2<sup>l + 1</sup> ≤ 4 ∧ Dist(q[k·2<sup>l + 1</sup> + 2<sup>l</sup> − 1], q[k·2<sup>l + 1</sup> + 2<sup>l + 1</sup> − 1]) ∨ ¬((k + 1)·2<sup>l + 1</sup> ≤ 4)) ∨ Dist(q[k·2<sup>l + 1</sup> + 2<sup>l</sup> − 1], q[k·2<sup>l + 1</sup> + 2<sup>l + 1</sup> − 1])) ∧ (¬Dist(q[k·2<sup>l + 1</sup> + 2<sup>l</sup> − 1], q[k·2<sup>l + 1</sup> + 2<sup>l + 1</sup> − 1]) ∨ (k + 1)·2<sup>l + 1</sup> ≤ 4 ∧ Dist(q[k·2<sup>l + 1</sup> + 2<sup>l</sup> − 1], q[k·2<sup>l + 1</sup> + 2<sup>l + 1</sup> − 1]) ∨ ¬((k + 1)·2<sup>l + 1</sup> ≤ 4))",
                     ""
                    ],
                    "lines": [],
                    "kids": []
                   },
                   {
                    "id": "n17_uni",
                    "rule": "Uni",
                    "status": "rule",
                    "note": "",
                    "pre": [
                     "4 − (k + 1) &lt; z1 ∧ k + 1 ≤ 4",
                     "<span class=\"nm\" data-def=\"CNOT\">CNOT</span>[q[k·2<sup>l + 1</sup> + 2<sup>l</sup> − 1], q[k·2<sup>l + 1</sup> + 2<sup>l + 1</sup> − 1]]<sup>†</sup>I<span class=\"nm\" data-def=\"CNOT\">CNOT</span>[q[k·2<sup>l + 1</sup> + 2<sup>l</sup> − 1], q[k·2<sup>l + 1</sup> + 2<sup>l + 1</sup> − 1]]"
                    ],
                    "post": [
                     "4 − (k + 1) &lt; z1 ∧ k + 1 ≤ 4",
                     "I"
                    ],
                    "prog": "<span class=\"nm\" data-def=\"CNOT\">CNOT</span>[q[k·2<sup>l + 1</sup> + 2<sup>l</sup> − 1], q[k·2<sup>l + 1</sup> + 2<sup>l + 1</sup> − 1]]",
                    "lines": [
                     6
                    ],
                    "kids": []
                   }
                  ]
                 },
                 {
                  "id": "n24_conseq",
                  "rule": "Conseq",
                  "status": "rule",
                  "note": "",
                  "pre": [
                   "((k + 1)·2<sup>l + 1</sup> ≤ 4 ∧ 4 − (k + 1) &lt; z1 ∧ k + 1 ≤ 4 ∨ ¬((k + 1)·2<sup>l + 1</sup> ≤ 4) ∧ 4 − (k + 1) &lt; z1 ∧ k + 1 ≤ 4) ∧ ¬((k + 1)·2<sup>l + 1</sup> ≤ 4)",
                   "(<b>if</b> (k + 1)·2<sup>l + 1</sup> ≤ 4 <b>then</b> <span class=\"sub\"><span class=\"nm\" data-def=\"CNOT\">CNOT</span>[q[k·2<sup>l + 1</sup> + 2<sup>l</sup> − 1], q[k·2<sup>l + 1</sup> + 2<sup>l + 1</sup> − 1]]<sup>†</sup>I<span class=\"nm\" data-def=\"CNOT\">CNOT</span>[q[k·2<sup>l + 1</sup> + 2<sup>l</sup> − 1], q[k·2<sup>l + 1</sup> + 2<sup>l + 1</sup> − 1]]</span> <b>else</b> <span class=\"sub\">I</span>)"
                  ],
                  "post": [
                   "4 − (k + 1) &lt; z1 ∧ k + 1 ≤ 4",
                   "I"
                  ],
                  "prog": "<b>skip</b>",
                  "lines": [
                   8
                  ],
                  "kids": [
                   {
                    "id": "n23_ent",
                    "rule": "Conseq",
                    "status": "checked",
                    "note": "classical: Z3; quantum: equal for k=0, l=2 (SymPy); equal for k=1, l=1 (SymPy); equal for k=1, l=2 (SymPy); equal for k=2, l=0 (SymPy); equal for k=2, l=1 (SymPy); equal for k=2, l=2 (SymPy); equal for k=3, l=0 (SymPy); equal for k=3, l=1 (SymPy); equal for k=3, l=2 (SymPy)",
                    "entail": true,
                    "lhs": [
                     "((k + 1)·2<sup>l + 1</sup> ≤ 4 ∧ 4 − (k + 1) &lt; z1 ∧ k + 1 ≤ 4 ∨ ¬((k + 1)·2<sup>l + 1</sup> ≤ 4) ∧ 4 − (k + 1) &lt; z1 ∧ k + 1 ≤ 4) ∧ ¬((k + 1)·2<sup>l + 1</sup> ≤ 4)",
                     "(<b>if</b> (k + 1)·2<sup>l + 1</sup> ≤ 4 <b>then</b> <span class=\"sub\"><span class=\"nm\" data-def=\"CNOT\">CNOT</span>[q[k·2<sup>l + 1</sup> + 2<sup>l</sup> − 1], q[k·2<sup>l + 1</sup> + 2<sup>l + 1</sup> − 1]]<sup>†</sup>I<span class=\"nm\" data-def=\"CNOT\">CNOT</span>[q[k·2<sup>l + 1</sup> + 2<sup>l</sup> − 1], q[k·2<sup>l + 1</sup> + 2<sup>l + 1</sup> − 1]]</span> <b>else</b> <span class=\"sub\">I</span>)"
                    ],
                    "rhs": [
                     "4 − (k + 1) &lt; z1 ∧ k + 1 ≤ 4",
                     "I"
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
                     "((k + 1)·2<sup>l + 1</sup> ≤ 4 ∧ 4 − (k + 1) &lt; z1 ∧ k + 1 ≤ 4 ∨ ¬((k + 1)·2<sup>l + 1</sup> ≤ 4) ∧ 4 − (k + 1) &lt; z1 ∧ k + 1 ≤ 4) ∧ ¬((k + 1)·2<sup>l + 1</sup> ≤ 4)",
                     ""
                    ],
                    "rhs": [
                     "(¬((k + 1)·2<sup>l + 1</sup> ≤ 4 ∧ Dist(q[k·2<sup>l + 1</sup> + 2<sup>l</sup> − 1], q[k·2<sup>l + 1</sup> + 2<sup>l + 1</sup> − 1]) ∨ ¬((k + 1)·2<sup>l + 1</sup> ≤ 4)) ∨ true) ∧ (¬true ∨ (k + 1)·2<sup>l + 1</sup> ≤ 4 ∧ Dist(q[k·2<sup>l + 1</sup> + 2<sup>l</sup> − 1], q[k·2<sup>l + 1</sup> + 2<sup>l + 1</sup> − 1]) ∨ ¬((k + 1)·2<sup>l + 1</sup> ≤ 4))",
                     ""
                    ],
                    "lines": [],
                    "kids": []
                   },
                   {
                    "id": "n18_skip",
                    "rule": "Skip",
                    "status": "rule",
                    "note": "",
                    "pre": [
                     "4 − (k + 1) &lt; z1 ∧ k + 1 ≤ 4",
                     "I"
                    ],
                    "post": [
                     "4 − (k + 1) &lt; z1 ∧ k + 1 ≤ 4",
                     "I"
                    ],
                    "prog": "<b>skip</b>",
                    "lines": [
                     8
                    ],
                    "kids": []
                   }
                  ]
                 }
                ]
               },
               {
                "id": "n16_ass",
                "rule": "Ass",
                "status": "rule",
                "note": "",
                "pre": [
                 "4 − (k + 1) &lt; z1 ∧ k + 1 ≤ 4",
                 "I"
                ],
                "post": [
                 "4 − k &lt; z1",
                 "I"
                ],
                "prog": "k := k + 1",
                "lines": [
                 10
                ],
                "marks": {
                 "pre": [
                  "4 − <span class=\"sb\">(k + 1)</span> &lt; z1 ∧ <span class=\"sb\">k + 1</span> ≤ 4",
                  "I"
                 ],
                 "post": [
                  "4 − <span class=\"sbx\">k</span> &lt; z1",
                  "I"
                 ],
                 "subst": "[<span class=\"sb\">k + 1</span>/<span class=\"sbx\">k</span>]"
                },
                "kids": []
               }
              ]
             },
             {
              "id": "n30_ent",
              "rule": "arith",
              "status": "checked",
              "note": "classical: Z3; quantum: same predicate",
              "entail": true,
              "lhs": [
               "0 ≤ l ∧ l &lt; 2 ∧ 0 ≤ k ∧ k ≤ 4",
               "I"
              ],
              "rhs": [
               "4 − k ≥ 0",
               "I"
              ],
              "lines": [],
              "kids": []
             }
            ]
           },
           {
            "id": "n32_ent",
            "rule": "Conseq",
            "status": "checked",
            "note": "classical: Z3; quantum: equal for k=4, l=0 (SymPy); equal for k=4, l=1 (SymPy)",
            "entail": true,
            "lhs": [
             "0 ≤ l ∧ l &lt; 2 ∧ 0 ≤ k ∧ k ≤ 4 ∧ ¬(k &lt; 4)",
             "|<span class=\"nm\" data-def=\"lev\">L</span><sub>l,k</sub><span class=\"nm\" data-def=\"net\">N</span><sub>l</sub><span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨⋯|"
            ],
            "rhs": [
             "0 ≤ l + 1 ∧ l + 1 ≤ 2",
             "|<span class=\"nm\" data-def=\"net\">N</span><sub>l + 1</sub><span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨⋯|"
            ],
            "lines": [],
            "kids": []
           }
          ]
         },
         {
          "id": "n1_ass",
          "rule": "Ass",
          "status": "rule",
          "note": "",
          "pre": [
           "0 ≤ l + 1 ∧ l + 1 ≤ 2",
           "|<span class=\"nm\" data-def=\"net\">N</span><sub>l + 1</sub><span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨⋯|"
          ],
          "post": [
           "0 ≤ l ∧ l ≤ 2",
           "|<span class=\"nm\" data-def=\"net\">N</span><sub>l</sub><span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨⋯|"
          ],
          "prog": "l := l + 1",
          "lines": [
           12
          ],
          "marks": {
           "pre": [
            "0 ≤ <span class=\"sb\">l + 1</span> ∧ <span class=\"sb\">l + 1</span> ≤ 2",
            "|<span class=\"nm\" data-def=\"net\">N</span><sub><span class=\"sb\">l + 1</span></sub><span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨⋯|"
           ],
           "post": [
            "0 ≤ <span class=\"sbx\">l</span> ∧ <span class=\"sbx\">l</span> ≤ 2",
            "|<span class=\"nm\" data-def=\"net\">N</span><sub><span class=\"sbx\">l</span></sub><span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨⋯|"
           ],
           "subst": "[<span class=\"sb\">l + 1</span>/<span class=\"sbx\">l</span>]"
          },
          "kids": []
         }
        ]
       },
       {
        "id": "n74_seqconseq",
        "rule": "Seq + Conseq",
        "status": "rule",
        "note": "",
        "pre": [
         "0 ≤ l ∧ l ≤ 2 ∧ l &lt; 2 ∧ 2 − l = z2",
         "I"
        ],
        "post": [
         "2 − l &lt; z2",
         "I"
        ],
        "prog": "k := 0; <b>while</b> k &lt; 4 <b>do</b> <span class=\"sub\"><b>if</b> (k + 1)·2<sup>l + 1</sup> ≤ 4 <b>then</b> <span class=\"nm\" data-def=\"CNOT\">CNOT</span>[q[k·2<sup>l + 1</sup> + 2<sup>l</sup> − 1], q[k·2<sup>l + 1</sup> + 2<sup>l + 1</sup> − 1]] <b>else</b> <b>skip</b> <b>fi</b>; k := k + 1</span> <b>od</b>; l := l + 1",
        "lines": [
         3,
         4,
         5,
         6,
         8,
         9,
         10,
         11,
         12
        ],
        "kids": [
         {
          "id": "n73_ent",
          "rule": "Conseq",
          "status": "checked",
          "note": "classical: Z3; quantum: same predicate",
          "entail": true,
          "lhs": [
           "0 ≤ l ∧ l ≤ 2 ∧ l &lt; 2 ∧ 2 − l = z2",
           "I"
          ],
          "rhs": [
           "0 ≤ l ∧ l &lt; 2 ∧ 0 ≤ 0 ∧ 0 ≤ 4 ∧ 2 − (l + 1) &lt; z2 ∧ l + 1 ≤ 2",
           "I"
          ],
          "lines": [],
          "kids": []
         },
         {
          "id": "n71_ass",
          "rule": "Ass",
          "status": "rule",
          "note": "",
          "pre": [
           "0 ≤ l ∧ l &lt; 2 ∧ 0 ≤ 0 ∧ 0 ≤ 4 ∧ 2 − (l + 1) &lt; z2 ∧ l + 1 ≤ 2",
           "I"
          ],
          "post": [
           "0 ≤ l ∧ l &lt; 2 ∧ 0 ≤ k ∧ k ≤ 4 ∧ 2 − (l + 1) &lt; z2 ∧ l + 1 ≤ 2",
           "I"
          ],
          "prog": "k := 0",
          "lines": [
           3
          ],
          "marks": {
           "pre": [
            "0 ≤ l ∧ l &lt; 2 ∧ 0 ≤ <span class=\"sb\">0</span> ∧ <span class=\"sb\">0</span> ≤ 4 ∧ 2 − (l + 1) &lt; z2 ∧ l + 1 ≤ 2",
            "I"
           ],
           "post": [
            "0 ≤ l ∧ l &lt; 2 ∧ 0 ≤ <span class=\"sbx\">k</span> ∧ <span class=\"sbx\">k</span> ≤ 4 ∧ 2 − (l + 1) &lt; z2 ∧ l + 1 ≤ 2",
            "I"
           ],
           "subst": "[<span class=\"sb\">0</span>/<span class=\"sbx\">k</span>]"
          },
          "kids": []
         },
         {
          "id": "n70_conseq",
          "rule": "Conseq",
          "status": "rule",
          "note": "",
          "pre": [
           "0 ≤ l ∧ l &lt; 2 ∧ 0 ≤ k ∧ k ≤ 4 ∧ 2 − (l + 1) &lt; z2 ∧ l + 1 ≤ 2",
           "I"
          ],
          "post": [
           "2 − (l + 1) &lt; z2 ∧ l + 1 ≤ 2",
           "I"
          ],
          "prog": "<b>while</b> k &lt; 4 <b>do</b> <span class=\"sub\"><b>if</b> (k + 1)·2<sup>l + 1</sup> ≤ 4 <b>then</b> <span class=\"nm\" data-def=\"CNOT\">CNOT</span>[q[k·2<sup>l + 1</sup> + 2<sup>l</sup> − 1], q[k·2<sup>l + 1</sup> + 2<sup>l + 1</sup> − 1]] <b>else</b> <b>skip</b> <b>fi</b>; k := k + 1</span> <b>od</b>",
          "lines": [
           4,
           5,
           6,
           8,
           9,
           10,
           11
          ],
          "kids": [
           {
            "id": "n68_looptot",
            "rule": "Loop-tot",
            "status": "rule",
            "note": "",
            "pre": [
             "0 ≤ l ∧ l &lt; 2 ∧ 0 ≤ k ∧ k ≤ 4 ∧ 2 − (l + 1) &lt; z2 ∧ l + 1 ≤ 2",
             "I"
            ],
            "post": [
             "0 ≤ l ∧ l &lt; 2 ∧ 0 ≤ k ∧ k ≤ 4 ∧ 2 − (l + 1) &lt; z2 ∧ l + 1 ≤ 2 ∧ ¬(k &lt; 4)",
             "I"
            ],
            "prog": "<b>while</b> k &lt; 4 <b>do</b> <span class=\"sub\"><b>if</b> (k + 1)·2<sup>l + 1</sup> ≤ 4 <b>then</b> <span class=\"nm\" data-def=\"CNOT\">CNOT</span>[q[k·2<sup>l + 1</sup> + 2<sup>l</sup> − 1], q[k·2<sup>l + 1</sup> + 2<sup>l + 1</sup> − 1]] <b>else</b> <b>skip</b> <b>fi</b>; k := k + 1</span> <b>od</b>",
            "lines": [
             4,
             5,
             6,
             8,
             9,
             10,
             11
            ],
            "kids": [
             {
              "id": "n52_seqconseq",
              "rule": "Seq + Conseq",
              "status": "rule",
              "note": "",
              "pre": [
               "0 ≤ l ∧ l &lt; 2 ∧ 0 ≤ k ∧ k ≤ 4 ∧ 2 − (l + 1) &lt; z2 ∧ l + 1 ≤ 2 ∧ k &lt; 4",
               "I"
              ],
              "post": [
               "0 ≤ l ∧ l &lt; 2 ∧ 0 ≤ k ∧ k ≤ 4 ∧ 2 − (l + 1) &lt; z2 ∧ l + 1 ≤ 2",
               "I"
              ],
              "prog": "<b>if</b> (k + 1)·2<sup>l + 1</sup> ≤ 4 <b>then</b> <span class=\"nm\" data-def=\"CNOT\">CNOT</span>[q[k·2<sup>l + 1</sup> + 2<sup>l</sup> − 1], q[k·2<sup>l + 1</sup> + 2<sup>l + 1</sup> − 1]] <b>else</b> <b>skip</b> <b>fi</b>; k := k + 1",
              "lines": [
               5,
               6,
               8,
               9,
               10
              ],
              "kids": [
               {
                "id": "n51_ent",
                "rule": "Conseq",
                "status": "checked",
                "note": "classical: Z3; quantum: equal for k=0, l=0 (SymPy); equal for k=0, l=1 (SymPy); equal for k=1, l=0 (SymPy); equal for k=1, l=1 (SymPy); equal for k=2, l=0 (SymPy); equal for k=2, l=1 (SymPy); equal for k=3, l=0 (SymPy); equal for k=3, l=1 (SymPy)",
                "entail": true,
                "lhs": [
                 "0 ≤ l ∧ l &lt; 2 ∧ 0 ≤ k ∧ k ≤ 4 ∧ 2 − (l + 1) &lt; z2 ∧ l + 1 ≤ 2 ∧ k &lt; 4",
                 "I"
                ],
                "rhs": [
                 "(k + 1)·2<sup>l + 1</sup> ≤ 4 ∧ 0 ≤ l ∧ l &lt; 2 ∧ 0 ≤ k + 1 ∧ k + 1 ≤ 4 ∧ 2 − (l + 1) &lt; z2 ∧ l + 1 ≤ 2 ∨ ¬((k + 1)·2<sup>l + 1</sup> ≤ 4) ∧ 0 ≤ l ∧ l &lt; 2 ∧ 0 ≤ k + 1 ∧ k + 1 ≤ 4 ∧ 2 − (l + 1) &lt; z2 ∧ l + 1 ≤ 2",
                 "(<b>if</b> (k + 1)·2<sup>l + 1</sup> ≤ 4 <b>then</b> <span class=\"sub\"><span class=\"nm\" data-def=\"CNOT\">CNOT</span>[q[k·2<sup>l + 1</sup> + 2<sup>l</sup> − 1], q[k·2<sup>l + 1</sup> + 2<sup>l + 1</sup> − 1]]<sup>†</sup>I<span class=\"nm\" data-def=\"CNOT\">CNOT</span>[q[k·2<sup>l + 1</sup> + 2<sup>l</sup> − 1], q[k·2<sup>l + 1</sup> + 2<sup>l + 1</sup> − 1]]</span> <b>else</b> <span class=\"sub\">I</span>)"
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
                 "0 ≤ l ∧ l &lt; 2 ∧ 0 ≤ k ∧ k ≤ 4 ∧ 2 − (l + 1) &lt; z2 ∧ l + 1 ≤ 2 ∧ k &lt; 4",
                 ""
                ],
                "rhs": [
                 "(k + 1)·2<sup>l + 1</sup> ≤ 4 ∧ Dist(q[k·2<sup>l + 1</sup> + 2<sup>l</sup> − 1], q[k·2<sup>l + 1</sup> + 2<sup>l + 1</sup> − 1]) ∨ ¬((k + 1)·2<sup>l + 1</sup> ≤ 4)",
                 ""
                ],
                "lines": [],
                "kids": []
               },
               {
                "id": "n48_cond",
                "rule": "Cond",
                "status": "rule",
                "note": "",
                "pre": [
                 "(k + 1)·2<sup>l + 1</sup> ≤ 4 ∧ 0 ≤ l ∧ l &lt; 2 ∧ 0 ≤ k + 1 ∧ k + 1 ≤ 4 ∧ 2 − (l + 1) &lt; z2 ∧ l + 1 ≤ 2 ∨ ¬((k + 1)·2<sup>l + 1</sup> ≤ 4) ∧ 0 ≤ l ∧ l &lt; 2 ∧ 0 ≤ k + 1 ∧ k + 1 ≤ 4 ∧ 2 − (l + 1) &lt; z2 ∧ l + 1 ≤ 2",
                 "(<b>if</b> (k + 1)·2<sup>l + 1</sup> ≤ 4 <b>then</b> <span class=\"sub\"><span class=\"nm\" data-def=\"CNOT\">CNOT</span>[q[k·2<sup>l + 1</sup> + 2<sup>l</sup> − 1], q[k·2<sup>l + 1</sup> + 2<sup>l + 1</sup> − 1]]<sup>†</sup>I<span class=\"nm\" data-def=\"CNOT\">CNOT</span>[q[k·2<sup>l + 1</sup> + 2<sup>l</sup> − 1], q[k·2<sup>l + 1</sup> + 2<sup>l + 1</sup> − 1]]</span> <b>else</b> <span class=\"sub\">I</span>)"
                ],
                "post": [
                 "0 ≤ l ∧ l &lt; 2 ∧ 0 ≤ k + 1 ∧ k + 1 ≤ 4 ∧ 2 − (l + 1) &lt; z2 ∧ l + 1 ≤ 2",
                 "I"
                ],
                "prog": "<b>if</b> (k + 1)·2<sup>l + 1</sup> ≤ 4 <b>then</b> <span class=\"nm\" data-def=\"CNOT\">CNOT</span>[q[k·2<sup>l + 1</sup> + 2<sup>l</sup> − 1], q[k·2<sup>l + 1</sup> + 2<sup>l + 1</sup> − 1]] <b>else</b> <b>skip</b> <b>fi</b>",
                "lines": [
                 5,
                 6,
                 8,
                 9
                ],
                "kids": [
                 {
                  "id": "n44_conseq",
                  "rule": "Conseq",
                  "status": "rule",
                  "note": "",
                  "pre": [
                   "((k + 1)·2<sup>l + 1</sup> ≤ 4 ∧ 0 ≤ l ∧ l &lt; 2 ∧ 0 ≤ k + 1 ∧ k + 1 ≤ 4 ∧ 2 − (l + 1) &lt; z2 ∧ l + 1 ≤ 2 ∨ ¬((k + 1)·2<sup>l + 1</sup> ≤ 4) ∧ 0 ≤ l ∧ l &lt; 2 ∧ 0 ≤ k + 1 ∧ k + 1 ≤ 4 ∧ 2 − (l + 1) &lt; z2 ∧ l + 1 ≤ 2) ∧ (k + 1)·2<sup>l + 1</sup> ≤ 4",
                   "(<b>if</b> (k + 1)·2<sup>l + 1</sup> ≤ 4 <b>then</b> <span class=\"sub\"><span class=\"nm\" data-def=\"CNOT\">CNOT</span>[q[k·2<sup>l + 1</sup> + 2<sup>l</sup> − 1], q[k·2<sup>l + 1</sup> + 2<sup>l + 1</sup> − 1]]<sup>†</sup>I<span class=\"nm\" data-def=\"CNOT\">CNOT</span>[q[k·2<sup>l + 1</sup> + 2<sup>l</sup> − 1], q[k·2<sup>l + 1</sup> + 2<sup>l + 1</sup> − 1]]</span> <b>else</b> <span class=\"sub\">I</span>)"
                  ],
                  "post": [
                   "0 ≤ l ∧ l &lt; 2 ∧ 0 ≤ k + 1 ∧ k + 1 ≤ 4 ∧ 2 − (l + 1) &lt; z2 ∧ l + 1 ≤ 2",
                   "I"
                  ],
                  "prog": "<span class=\"nm\" data-def=\"CNOT\">CNOT</span>[q[k·2<sup>l + 1</sup> + 2<sup>l</sup> − 1], q[k·2<sup>l + 1</sup> + 2<sup>l + 1</sup> − 1]]",
                  "lines": [
                   6
                  ],
                  "kids": [
                   {
                    "id": "n43_ent",
                    "rule": "Conseq",
                    "status": "checked",
                    "note": "classical: Z3; quantum: equal for k=0, l=0 (SymPy); equal for k=0, l=1 (SymPy); equal for k=1, l=0 (SymPy)",
                    "entail": true,
                    "lhs": [
                     "((k + 1)·2<sup>l + 1</sup> ≤ 4 ∧ 0 ≤ l ∧ l &lt; 2 ∧ 0 ≤ k + 1 ∧ k + 1 ≤ 4 ∧ 2 − (l + 1) &lt; z2 ∧ l + 1 ≤ 2 ∨ ¬((k + 1)·2<sup>l + 1</sup> ≤ 4) ∧ 0 ≤ l ∧ l &lt; 2 ∧ 0 ≤ k + 1 ∧ k + 1 ≤ 4 ∧ 2 − (l + 1) &lt; z2 ∧ l + 1 ≤ 2) ∧ (k + 1)·2<sup>l + 1</sup> ≤ 4",
                     "(<b>if</b> (k + 1)·2<sup>l + 1</sup> ≤ 4 <b>then</b> <span class=\"sub\"><span class=\"nm\" data-def=\"CNOT\">CNOT</span>[q[k·2<sup>l + 1</sup> + 2<sup>l</sup> − 1], q[k·2<sup>l + 1</sup> + 2<sup>l + 1</sup> − 1]]<sup>†</sup>I<span class=\"nm\" data-def=\"CNOT\">CNOT</span>[q[k·2<sup>l + 1</sup> + 2<sup>l</sup> − 1], q[k·2<sup>l + 1</sup> + 2<sup>l + 1</sup> − 1]]</span> <b>else</b> <span class=\"sub\">I</span>)"
                    ],
                    "rhs": [
                     "0 ≤ l ∧ l &lt; 2 ∧ 0 ≤ k + 1 ∧ k + 1 ≤ 4 ∧ 2 − (l + 1) &lt; z2 ∧ l + 1 ≤ 2",
                     "<span class=\"nm\" data-def=\"CNOT\">CNOT</span>[q[k·2<sup>l + 1</sup> + 2<sup>l</sup> − 1], q[k·2<sup>l + 1</sup> + 2<sup>l + 1</sup> − 1]]<sup>†</sup>I<span class=\"nm\" data-def=\"CNOT\">CNOT</span>[q[k·2<sup>l + 1</sup> + 2<sup>l</sup> − 1], q[k·2<sup>l + 1</sup> + 2<sup>l + 1</sup> − 1]]"
                    ],
                    "lines": [],
                    "kids": []
                   },
                   {
                    "id": "n42_dist",
                    "rule": "Dist",
                    "status": "checked",
                    "note": "different qubits: Z3",
                    "entail": true,
                    "lhs": [
                     "((k + 1)·2<sup>l + 1</sup> ≤ 4 ∧ 0 ≤ l ∧ l &lt; 2 ∧ 0 ≤ k + 1 ∧ k + 1 ≤ 4 ∧ 2 − (l + 1) &lt; z2 ∧ l + 1 ≤ 2 ∨ ¬((k + 1)·2<sup>l + 1</sup> ≤ 4) ∧ 0 ≤ l ∧ l &lt; 2 ∧ 0 ≤ k + 1 ∧ k + 1 ≤ 4 ∧ 2 − (l + 1) &lt; z2 ∧ l + 1 ≤ 2) ∧ (k + 1)·2<sup>l + 1</sup> ≤ 4",
                     ""
                    ],
                    "rhs": [
                     "(¬((k + 1)·2<sup>l + 1</sup> ≤ 4 ∧ Dist(q[k·2<sup>l + 1</sup> + 2<sup>l</sup> − 1], q[k·2<sup>l + 1</sup> + 2<sup>l + 1</sup> − 1]) ∨ ¬((k + 1)·2<sup>l + 1</sup> ≤ 4)) ∨ Dist(q[k·2<sup>l + 1</sup> + 2<sup>l</sup> − 1], q[k·2<sup>l + 1</sup> + 2<sup>l + 1</sup> − 1])) ∧ (¬Dist(q[k·2<sup>l + 1</sup> + 2<sup>l</sup> − 1], q[k·2<sup>l + 1</sup> + 2<sup>l + 1</sup> − 1]) ∨ (k + 1)·2<sup>l + 1</sup> ≤ 4 ∧ Dist(q[k·2<sup>l + 1</sup> + 2<sup>l</sup> − 1], q[k·2<sup>l + 1</sup> + 2<sup>l + 1</sup> − 1]) ∨ ¬((k + 1)·2<sup>l + 1</sup> ≤ 4))",
                     ""
                    ],
                    "lines": [],
                    "kids": []
                   },
                   {
                    "id": "n40_uni",
                    "rule": "Uni",
                    "status": "rule",
                    "note": "",
                    "pre": [
                     "0 ≤ l ∧ l &lt; 2 ∧ 0 ≤ k + 1 ∧ k + 1 ≤ 4 ∧ 2 − (l + 1) &lt; z2 ∧ l + 1 ≤ 2",
                     "<span class=\"nm\" data-def=\"CNOT\">CNOT</span>[q[k·2<sup>l + 1</sup> + 2<sup>l</sup> − 1], q[k·2<sup>l + 1</sup> + 2<sup>l + 1</sup> − 1]]<sup>†</sup>I<span class=\"nm\" data-def=\"CNOT\">CNOT</span>[q[k·2<sup>l + 1</sup> + 2<sup>l</sup> − 1], q[k·2<sup>l + 1</sup> + 2<sup>l + 1</sup> − 1]]"
                    ],
                    "post": [
                     "0 ≤ l ∧ l &lt; 2 ∧ 0 ≤ k + 1 ∧ k + 1 ≤ 4 ∧ 2 − (l + 1) &lt; z2 ∧ l + 1 ≤ 2",
                     "I"
                    ],
                    "prog": "<span class=\"nm\" data-def=\"CNOT\">CNOT</span>[q[k·2<sup>l + 1</sup> + 2<sup>l</sup> − 1], q[k·2<sup>l + 1</sup> + 2<sup>l + 1</sup> − 1]]",
                    "lines": [
                     6
                    ],
                    "kids": []
                   }
                  ]
                 },
                 {
                  "id": "n47_conseq",
                  "rule": "Conseq",
                  "status": "rule",
                  "note": "",
                  "pre": [
                   "((k + 1)·2<sup>l + 1</sup> ≤ 4 ∧ 0 ≤ l ∧ l &lt; 2 ∧ 0 ≤ k + 1 ∧ k + 1 ≤ 4 ∧ 2 − (l + 1) &lt; z2 ∧ l + 1 ≤ 2 ∨ ¬((k + 1)·2<sup>l + 1</sup> ≤ 4) ∧ 0 ≤ l ∧ l &lt; 2 ∧ 0 ≤ k + 1 ∧ k + 1 ≤ 4 ∧ 2 − (l + 1) &lt; z2 ∧ l + 1 ≤ 2) ∧ ¬((k + 1)·2<sup>l + 1</sup> ≤ 4)",
                   "(<b>if</b> (k + 1)·2<sup>l + 1</sup> ≤ 4 <b>then</b> <span class=\"sub\"><span class=\"nm\" data-def=\"CNOT\">CNOT</span>[q[k·2<sup>l + 1</sup> + 2<sup>l</sup> − 1], q[k·2<sup>l + 1</sup> + 2<sup>l + 1</sup> − 1]]<sup>†</sup>I<span class=\"nm\" data-def=\"CNOT\">CNOT</span>[q[k·2<sup>l + 1</sup> + 2<sup>l</sup> − 1], q[k·2<sup>l + 1</sup> + 2<sup>l + 1</sup> − 1]]</span> <b>else</b> <span class=\"sub\">I</span>)"
                  ],
                  "post": [
                   "0 ≤ l ∧ l &lt; 2 ∧ 0 ≤ k + 1 ∧ k + 1 ≤ 4 ∧ 2 − (l + 1) &lt; z2 ∧ l + 1 ≤ 2",
                   "I"
                  ],
                  "prog": "<b>skip</b>",
                  "lines": [
                   8
                  ],
                  "kids": [
                   {
                    "id": "n46_ent",
                    "rule": "Conseq",
                    "status": "checked",
                    "note": "classical: Z3; quantum: equal for k=1, l=1 (SymPy); equal for k=2, l=0 (SymPy); equal for k=2, l=1 (SymPy); equal for k=3, l=0 (SymPy); equal for k=3, l=1 (SymPy)",
                    "entail": true,
                    "lhs": [
                     "((k + 1)·2<sup>l + 1</sup> ≤ 4 ∧ 0 ≤ l ∧ l &lt; 2 ∧ 0 ≤ k + 1 ∧ k + 1 ≤ 4 ∧ 2 − (l + 1) &lt; z2 ∧ l + 1 ≤ 2 ∨ ¬((k + 1)·2<sup>l + 1</sup> ≤ 4) ∧ 0 ≤ l ∧ l &lt; 2 ∧ 0 ≤ k + 1 ∧ k + 1 ≤ 4 ∧ 2 − (l + 1) &lt; z2 ∧ l + 1 ≤ 2) ∧ ¬((k + 1)·2<sup>l + 1</sup> ≤ 4)",
                     "(<b>if</b> (k + 1)·2<sup>l + 1</sup> ≤ 4 <b>then</b> <span class=\"sub\"><span class=\"nm\" data-def=\"CNOT\">CNOT</span>[q[k·2<sup>l + 1</sup> + 2<sup>l</sup> − 1], q[k·2<sup>l + 1</sup> + 2<sup>l + 1</sup> − 1]]<sup>†</sup>I<span class=\"nm\" data-def=\"CNOT\">CNOT</span>[q[k·2<sup>l + 1</sup> + 2<sup>l</sup> − 1], q[k·2<sup>l + 1</sup> + 2<sup>l + 1</sup> − 1]]</span> <b>else</b> <span class=\"sub\">I</span>)"
                    ],
                    "rhs": [
                     "0 ≤ l ∧ l &lt; 2 ∧ 0 ≤ k + 1 ∧ k + 1 ≤ 4 ∧ 2 − (l + 1) &lt; z2 ∧ l + 1 ≤ 2",
                     "I"
                    ],
                    "lines": [],
                    "kids": []
                   },
                   {
                    "id": "n45_dist",
                    "rule": "Dist",
                    "status": "checked",
                    "note": "different qubits: Z3",
                    "entail": true,
                    "lhs": [
                     "((k + 1)·2<sup>l + 1</sup> ≤ 4 ∧ 0 ≤ l ∧ l &lt; 2 ∧ 0 ≤ k + 1 ∧ k + 1 ≤ 4 ∧ 2 − (l + 1) &lt; z2 ∧ l + 1 ≤ 2 ∨ ¬((k + 1)·2<sup>l + 1</sup> ≤ 4) ∧ 0 ≤ l ∧ l &lt; 2 ∧ 0 ≤ k + 1 ∧ k + 1 ≤ 4 ∧ 2 − (l + 1) &lt; z2 ∧ l + 1 ≤ 2) ∧ ¬((k + 1)·2<sup>l + 1</sup> ≤ 4)",
                     ""
                    ],
                    "rhs": [
                     "(¬((k + 1)·2<sup>l + 1</sup> ≤ 4 ∧ Dist(q[k·2<sup>l + 1</sup> + 2<sup>l</sup> − 1], q[k·2<sup>l + 1</sup> + 2<sup>l + 1</sup> − 1]) ∨ ¬((k + 1)·2<sup>l + 1</sup> ≤ 4)) ∨ true) ∧ (¬true ∨ (k + 1)·2<sup>l + 1</sup> ≤ 4 ∧ Dist(q[k·2<sup>l + 1</sup> + 2<sup>l</sup> − 1], q[k·2<sup>l + 1</sup> + 2<sup>l + 1</sup> − 1]) ∨ ¬((k + 1)·2<sup>l + 1</sup> ≤ 4))",
                     ""
                    ],
                    "lines": [],
                    "kids": []
                   },
                   {
                    "id": "n41_skip",
                    "rule": "Skip",
                    "status": "rule",
                    "note": "",
                    "pre": [
                     "0 ≤ l ∧ l &lt; 2 ∧ 0 ≤ k + 1 ∧ k + 1 ≤ 4 ∧ 2 − (l + 1) &lt; z2 ∧ l + 1 ≤ 2",
                     "I"
                    ],
                    "post": [
                     "0 ≤ l ∧ l &lt; 2 ∧ 0 ≤ k + 1 ∧ k + 1 ≤ 4 ∧ 2 − (l + 1) &lt; z2 ∧ l + 1 ≤ 2",
                     "I"
                    ],
                    "prog": "<b>skip</b>",
                    "lines": [
                     8
                    ],
                    "kids": []
                   }
                  ]
                 }
                ]
               },
               {
                "id": "n39_ass",
                "rule": "Ass",
                "status": "rule",
                "note": "",
                "pre": [
                 "0 ≤ l ∧ l &lt; 2 ∧ 0 ≤ k + 1 ∧ k + 1 ≤ 4 ∧ 2 − (l + 1) &lt; z2 ∧ l + 1 ≤ 2",
                 "I"
                ],
                "post": [
                 "0 ≤ l ∧ l &lt; 2 ∧ 0 ≤ k ∧ k ≤ 4 ∧ 2 − (l + 1) &lt; z2 ∧ l + 1 ≤ 2",
                 "I"
                ],
                "prog": "k := k + 1",
                "lines": [
                 10
                ],
                "marks": {
                 "pre": [
                  "0 ≤ l ∧ l &lt; 2 ∧ 0 ≤ <span class=\"sb\">k + 1</span> ∧ <span class=\"sb\">k + 1</span> ≤ 4 ∧ 2 − (l + 1) &lt; z2 ∧ l + 1 ≤ 2",
                  "I"
                 ],
                 "post": [
                  "0 ≤ l ∧ l &lt; 2 ∧ 0 ≤ <span class=\"sbx\">k</span> ∧ <span class=\"sbx\">k</span> ≤ 4 ∧ 2 − (l + 1) &lt; z2 ∧ l + 1 ≤ 2",
                  "I"
                 ],
                 "subst": "[<span class=\"sb\">k + 1</span>/<span class=\"sbx\">k</span>]"
                },
                "kids": []
               }
              ]
             },
             {
              "id": "n66_seqconseq",
              "rule": "Seq + Conseq",
              "status": "rule",
              "note": "",
              "pre": [
               "0 ≤ l ∧ l &lt; 2 ∧ 0 ≤ k ∧ k ≤ 4 ∧ 2 − (l + 1) &lt; z2 ∧ l + 1 ≤ 2 ∧ k &lt; 4 ∧ 4 − k = z3",
               "I"
              ],
              "post": [
               "4 − k &lt; z3",
               "I"
              ],
              "prog": "<b>if</b> (k + 1)·2<sup>l + 1</sup> ≤ 4 <b>then</b> <span class=\"nm\" data-def=\"CNOT\">CNOT</span>[q[k·2<sup>l + 1</sup> + 2<sup>l</sup> − 1], q[k·2<sup>l + 1</sup> + 2<sup>l + 1</sup> − 1]] <b>else</b> <b>skip</b> <b>fi</b>; k := k + 1",
              "lines": [
               5,
               6,
               8,
               9,
               10
              ],
              "kids": [
               {
                "id": "n65_ent",
                "rule": "Conseq",
                "status": "checked",
                "note": "classical: Z3; quantum: equal for k=0, l=0 (SymPy); equal for k=0, l=1 (SymPy); equal for k=1, l=0 (SymPy); equal for k=1, l=1 (SymPy); equal for k=2, l=0 (SymPy); equal for k=2, l=1 (SymPy); equal for k=3, l=0 (SymPy); equal for k=3, l=1 (SymPy)",
                "entail": true,
                "lhs": [
                 "0 ≤ l ∧ l &lt; 2 ∧ 0 ≤ k ∧ k ≤ 4 ∧ 2 − (l + 1) &lt; z2 ∧ l + 1 ≤ 2 ∧ k &lt; 4 ∧ 4 − k = z3",
                 "I"
                ],
                "rhs": [
                 "(k + 1)·2<sup>l + 1</sup> ≤ 4 ∧ 4 − (k + 1) &lt; z3 ∧ k + 1 ≤ 4 ∨ ¬((k + 1)·2<sup>l + 1</sup> ≤ 4) ∧ 4 − (k + 1) &lt; z3 ∧ k + 1 ≤ 4",
                 "(<b>if</b> (k + 1)·2<sup>l + 1</sup> ≤ 4 <b>then</b> <span class=\"sub\"><span class=\"nm\" data-def=\"CNOT\">CNOT</span>[q[k·2<sup>l + 1</sup> + 2<sup>l</sup> − 1], q[k·2<sup>l + 1</sup> + 2<sup>l + 1</sup> − 1]]<sup>†</sup>I<span class=\"nm\" data-def=\"CNOT\">CNOT</span>[q[k·2<sup>l + 1</sup> + 2<sup>l</sup> − 1], q[k·2<sup>l + 1</sup> + 2<sup>l + 1</sup> − 1]]</span> <b>else</b> <span class=\"sub\">I</span>)"
                ],
                "lines": [],
                "kids": []
               },
               {
                "id": "n64_dist",
                "rule": "Dist",
                "status": "checked",
                "note": "different qubits: Z3",
                "entail": true,
                "lhs": [
                 "0 ≤ l ∧ l &lt; 2 ∧ 0 ≤ k ∧ k ≤ 4 ∧ 2 − (l + 1) &lt; z2 ∧ l + 1 ≤ 2 ∧ k &lt; 4 ∧ 4 − k = z3",
                 ""
                ],
                "rhs": [
                 "(k + 1)·2<sup>l + 1</sup> ≤ 4 ∧ Dist(q[k·2<sup>l + 1</sup> + 2<sup>l</sup> − 1], q[k·2<sup>l + 1</sup> + 2<sup>l + 1</sup> − 1]) ∨ ¬((k + 1)·2<sup>l + 1</sup> ≤ 4)",
                 ""
                ],
                "lines": [],
                "kids": []
               },
               {
                "id": "n62_cond",
                "rule": "Cond",
                "status": "rule",
                "note": "",
                "pre": [
                 "(k + 1)·2<sup>l + 1</sup> ≤ 4 ∧ 4 − (k + 1) &lt; z3 ∧ k + 1 ≤ 4 ∨ ¬((k + 1)·2<sup>l + 1</sup> ≤ 4) ∧ 4 − (k + 1) &lt; z3 ∧ k + 1 ≤ 4",
                 "(<b>if</b> (k + 1)·2<sup>l + 1</sup> ≤ 4 <b>then</b> <span class=\"sub\"><span class=\"nm\" data-def=\"CNOT\">CNOT</span>[q[k·2<sup>l + 1</sup> + 2<sup>l</sup> − 1], q[k·2<sup>l + 1</sup> + 2<sup>l + 1</sup> − 1]]<sup>†</sup>I<span class=\"nm\" data-def=\"CNOT\">CNOT</span>[q[k·2<sup>l + 1</sup> + 2<sup>l</sup> − 1], q[k·2<sup>l + 1</sup> + 2<sup>l + 1</sup> − 1]]</span> <b>else</b> <span class=\"sub\">I</span>)"
                ],
                "post": [
                 "4 − (k + 1) &lt; z3 ∧ k + 1 ≤ 4",
                 "I"
                ],
                "prog": "<b>if</b> (k + 1)·2<sup>l + 1</sup> ≤ 4 <b>then</b> <span class=\"nm\" data-def=\"CNOT\">CNOT</span>[q[k·2<sup>l + 1</sup> + 2<sup>l</sup> − 1], q[k·2<sup>l + 1</sup> + 2<sup>l + 1</sup> − 1]] <b>else</b> <b>skip</b> <b>fi</b>",
                "lines": [
                 5,
                 6,
                 8,
                 9
                ],
                "kids": [
                 {
                  "id": "n58_conseq",
                  "rule": "Conseq",
                  "status": "rule",
                  "note": "",
                  "pre": [
                   "((k + 1)·2<sup>l + 1</sup> ≤ 4 ∧ 4 − (k + 1) &lt; z3 ∧ k + 1 ≤ 4 ∨ ¬((k + 1)·2<sup>l + 1</sup> ≤ 4) ∧ 4 − (k + 1) &lt; z3 ∧ k + 1 ≤ 4) ∧ (k + 1)·2<sup>l + 1</sup> ≤ 4",
                   "(<b>if</b> (k + 1)·2<sup>l + 1</sup> ≤ 4 <b>then</b> <span class=\"sub\"><span class=\"nm\" data-def=\"CNOT\">CNOT</span>[q[k·2<sup>l + 1</sup> + 2<sup>l</sup> − 1], q[k·2<sup>l + 1</sup> + 2<sup>l + 1</sup> − 1]]<sup>†</sup>I<span class=\"nm\" data-def=\"CNOT\">CNOT</span>[q[k·2<sup>l + 1</sup> + 2<sup>l</sup> − 1], q[k·2<sup>l + 1</sup> + 2<sup>l + 1</sup> − 1]]</span> <b>else</b> <span class=\"sub\">I</span>)"
                  ],
                  "post": [
                   "4 − (k + 1) &lt; z3 ∧ k + 1 ≤ 4",
                   "I"
                  ],
                  "prog": "<span class=\"nm\" data-def=\"CNOT\">CNOT</span>[q[k·2<sup>l + 1</sup> + 2<sup>l</sup> − 1], q[k·2<sup>l + 1</sup> + 2<sup>l + 1</sup> − 1]]",
                  "lines": [
                   6
                  ],
                  "kids": [
                   {
                    "id": "n57_ent",
                    "rule": "Conseq",
                    "status": "checked",
                    "note": "classical: Z3; quantum: equal for k=0, l=0 (SymPy); equal for k=0, l=1 (SymPy); equal for k=1, l=0 (SymPy)",
                    "entail": true,
                    "lhs": [
                     "((k + 1)·2<sup>l + 1</sup> ≤ 4 ∧ 4 − (k + 1) &lt; z3 ∧ k + 1 ≤ 4 ∨ ¬((k + 1)·2<sup>l + 1</sup> ≤ 4) ∧ 4 − (k + 1) &lt; z3 ∧ k + 1 ≤ 4) ∧ (k + 1)·2<sup>l + 1</sup> ≤ 4",
                     "(<b>if</b> (k + 1)·2<sup>l + 1</sup> ≤ 4 <b>then</b> <span class=\"sub\"><span class=\"nm\" data-def=\"CNOT\">CNOT</span>[q[k·2<sup>l + 1</sup> + 2<sup>l</sup> − 1], q[k·2<sup>l + 1</sup> + 2<sup>l + 1</sup> − 1]]<sup>†</sup>I<span class=\"nm\" data-def=\"CNOT\">CNOT</span>[q[k·2<sup>l + 1</sup> + 2<sup>l</sup> − 1], q[k·2<sup>l + 1</sup> + 2<sup>l + 1</sup> − 1]]</span> <b>else</b> <span class=\"sub\">I</span>)"
                    ],
                    "rhs": [
                     "4 − (k + 1) &lt; z3 ∧ k + 1 ≤ 4",
                     "<span class=\"nm\" data-def=\"CNOT\">CNOT</span>[q[k·2<sup>l + 1</sup> + 2<sup>l</sup> − 1], q[k·2<sup>l + 1</sup> + 2<sup>l + 1</sup> − 1]]<sup>†</sup>I<span class=\"nm\" data-def=\"CNOT\">CNOT</span>[q[k·2<sup>l + 1</sup> + 2<sup>l</sup> − 1], q[k·2<sup>l + 1</sup> + 2<sup>l + 1</sup> − 1]]"
                    ],
                    "lines": [],
                    "kids": []
                   },
                   {
                    "id": "n56_dist",
                    "rule": "Dist",
                    "status": "checked",
                    "note": "different qubits: Z3",
                    "entail": true,
                    "lhs": [
                     "((k + 1)·2<sup>l + 1</sup> ≤ 4 ∧ 4 − (k + 1) &lt; z3 ∧ k + 1 ≤ 4 ∨ ¬((k + 1)·2<sup>l + 1</sup> ≤ 4) ∧ 4 − (k + 1) &lt; z3 ∧ k + 1 ≤ 4) ∧ (k + 1)·2<sup>l + 1</sup> ≤ 4",
                     ""
                    ],
                    "rhs": [
                     "(¬((k + 1)·2<sup>l + 1</sup> ≤ 4 ∧ Dist(q[k·2<sup>l + 1</sup> + 2<sup>l</sup> − 1], q[k·2<sup>l + 1</sup> + 2<sup>l + 1</sup> − 1]) ∨ ¬((k + 1)·2<sup>l + 1</sup> ≤ 4)) ∨ Dist(q[k·2<sup>l + 1</sup> + 2<sup>l</sup> − 1], q[k·2<sup>l + 1</sup> + 2<sup>l + 1</sup> − 1])) ∧ (¬Dist(q[k·2<sup>l + 1</sup> + 2<sup>l</sup> − 1], q[k·2<sup>l + 1</sup> + 2<sup>l + 1</sup> − 1]) ∨ (k + 1)·2<sup>l + 1</sup> ≤ 4 ∧ Dist(q[k·2<sup>l + 1</sup> + 2<sup>l</sup> − 1], q[k·2<sup>l + 1</sup> + 2<sup>l + 1</sup> − 1]) ∨ ¬((k + 1)·2<sup>l + 1</sup> ≤ 4))",
                     ""
                    ],
                    "lines": [],
                    "kids": []
                   },
                   {
                    "id": "n54_uni",
                    "rule": "Uni",
                    "status": "rule",
                    "note": "",
                    "pre": [
                     "4 − (k + 1) &lt; z3 ∧ k + 1 ≤ 4",
                     "<span class=\"nm\" data-def=\"CNOT\">CNOT</span>[q[k·2<sup>l + 1</sup> + 2<sup>l</sup> − 1], q[k·2<sup>l + 1</sup> + 2<sup>l + 1</sup> − 1]]<sup>†</sup>I<span class=\"nm\" data-def=\"CNOT\">CNOT</span>[q[k·2<sup>l + 1</sup> + 2<sup>l</sup> − 1], q[k·2<sup>l + 1</sup> + 2<sup>l + 1</sup> − 1]]"
                    ],
                    "post": [
                     "4 − (k + 1) &lt; z3 ∧ k + 1 ≤ 4",
                     "I"
                    ],
                    "prog": "<span class=\"nm\" data-def=\"CNOT\">CNOT</span>[q[k·2<sup>l + 1</sup> + 2<sup>l</sup> − 1], q[k·2<sup>l + 1</sup> + 2<sup>l + 1</sup> − 1]]",
                    "lines": [
                     6
                    ],
                    "kids": []
                   }
                  ]
                 },
                 {
                  "id": "n61_conseq",
                  "rule": "Conseq",
                  "status": "rule",
                  "note": "",
                  "pre": [
                   "((k + 1)·2<sup>l + 1</sup> ≤ 4 ∧ 4 − (k + 1) &lt; z3 ∧ k + 1 ≤ 4 ∨ ¬((k + 1)·2<sup>l + 1</sup> ≤ 4) ∧ 4 − (k + 1) &lt; z3 ∧ k + 1 ≤ 4) ∧ ¬((k + 1)·2<sup>l + 1</sup> ≤ 4)",
                   "(<b>if</b> (k + 1)·2<sup>l + 1</sup> ≤ 4 <b>then</b> <span class=\"sub\"><span class=\"nm\" data-def=\"CNOT\">CNOT</span>[q[k·2<sup>l + 1</sup> + 2<sup>l</sup> − 1], q[k·2<sup>l + 1</sup> + 2<sup>l + 1</sup> − 1]]<sup>†</sup>I<span class=\"nm\" data-def=\"CNOT\">CNOT</span>[q[k·2<sup>l + 1</sup> + 2<sup>l</sup> − 1], q[k·2<sup>l + 1</sup> + 2<sup>l + 1</sup> − 1]]</span> <b>else</b> <span class=\"sub\">I</span>)"
                  ],
                  "post": [
                   "4 − (k + 1) &lt; z3 ∧ k + 1 ≤ 4",
                   "I"
                  ],
                  "prog": "<b>skip</b>",
                  "lines": [
                   8
                  ],
                  "kids": [
                   {
                    "id": "n60_ent",
                    "rule": "Conseq",
                    "status": "checked",
                    "note": "classical: Z3; quantum: equal for k=0, l=2 (SymPy); equal for k=1, l=1 (SymPy); equal for k=1, l=2 (SymPy); equal for k=2, l=0 (SymPy); equal for k=2, l=1 (SymPy); equal for k=2, l=2 (SymPy); equal for k=3, l=0 (SymPy); equal for k=3, l=1 (SymPy); equal for k=3, l=2 (SymPy)",
                    "entail": true,
                    "lhs": [
                     "((k + 1)·2<sup>l + 1</sup> ≤ 4 ∧ 4 − (k + 1) &lt; z3 ∧ k + 1 ≤ 4 ∨ ¬((k + 1)·2<sup>l + 1</sup> ≤ 4) ∧ 4 − (k + 1) &lt; z3 ∧ k + 1 ≤ 4) ∧ ¬((k + 1)·2<sup>l + 1</sup> ≤ 4)",
                     "(<b>if</b> (k + 1)·2<sup>l + 1</sup> ≤ 4 <b>then</b> <span class=\"sub\"><span class=\"nm\" data-def=\"CNOT\">CNOT</span>[q[k·2<sup>l + 1</sup> + 2<sup>l</sup> − 1], q[k·2<sup>l + 1</sup> + 2<sup>l + 1</sup> − 1]]<sup>†</sup>I<span class=\"nm\" data-def=\"CNOT\">CNOT</span>[q[k·2<sup>l + 1</sup> + 2<sup>l</sup> − 1], q[k·2<sup>l + 1</sup> + 2<sup>l + 1</sup> − 1]]</span> <b>else</b> <span class=\"sub\">I</span>)"
                    ],
                    "rhs": [
                     "4 − (k + 1) &lt; z3 ∧ k + 1 ≤ 4",
                     "I"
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
                     "((k + 1)·2<sup>l + 1</sup> ≤ 4 ∧ 4 − (k + 1) &lt; z3 ∧ k + 1 ≤ 4 ∨ ¬((k + 1)·2<sup>l + 1</sup> ≤ 4) ∧ 4 − (k + 1) &lt; z3 ∧ k + 1 ≤ 4) ∧ ¬((k + 1)·2<sup>l + 1</sup> ≤ 4)",
                     ""
                    ],
                    "rhs": [
                     "(¬((k + 1)·2<sup>l + 1</sup> ≤ 4 ∧ Dist(q[k·2<sup>l + 1</sup> + 2<sup>l</sup> − 1], q[k·2<sup>l + 1</sup> + 2<sup>l + 1</sup> − 1]) ∨ ¬((k + 1)·2<sup>l + 1</sup> ≤ 4)) ∨ true) ∧ (¬true ∨ (k + 1)·2<sup>l + 1</sup> ≤ 4 ∧ Dist(q[k·2<sup>l + 1</sup> + 2<sup>l</sup> − 1], q[k·2<sup>l + 1</sup> + 2<sup>l + 1</sup> − 1]) ∨ ¬((k + 1)·2<sup>l + 1</sup> ≤ 4))",
                     ""
                    ],
                    "lines": [],
                    "kids": []
                   },
                   {
                    "id": "n55_skip",
                    "rule": "Skip",
                    "status": "rule",
                    "note": "",
                    "pre": [
                     "4 − (k + 1) &lt; z3 ∧ k + 1 ≤ 4",
                     "I"
                    ],
                    "post": [
                     "4 − (k + 1) &lt; z3 ∧ k + 1 ≤ 4",
                     "I"
                    ],
                    "prog": "<b>skip</b>",
                    "lines": [
                     8
                    ],
                    "kids": []
                   }
                  ]
                 }
                ]
               },
               {
                "id": "n53_ass",
                "rule": "Ass",
                "status": "rule",
                "note": "",
                "pre": [
                 "4 − (k + 1) &lt; z3 ∧ k + 1 ≤ 4",
                 "I"
                ],
                "post": [
                 "4 − k &lt; z3",
                 "I"
                ],
                "prog": "k := k + 1",
                "lines": [
                 10
                ],
                "marks": {
                 "pre": [
                  "4 − <span class=\"sb\">(k + 1)</span> &lt; z3 ∧ <span class=\"sb\">k + 1</span> ≤ 4",
                  "I"
                 ],
                 "post": [
                  "4 − <span class=\"sbx\">k</span> &lt; z3",
                  "I"
                 ],
                 "subst": "[<span class=\"sb\">k + 1</span>/<span class=\"sbx\">k</span>]"
                },
                "kids": []
               }
              ]
             },
             {
              "id": "n67_ent",
              "rule": "arith",
              "status": "checked",
              "note": "classical: Z3; quantum: same predicate",
              "entail": true,
              "lhs": [
               "0 ≤ l ∧ l &lt; 2 ∧ 0 ≤ k ∧ k ≤ 4 ∧ 2 − (l + 1) &lt; z2 ∧ l + 1 ≤ 2",
               "I"
              ],
              "rhs": [
               "4 − k ≥ 0",
               "I"
              ],
              "lines": [],
              "kids": []
             }
            ]
           },
           {
            "id": "n69_ent",
            "rule": "Conseq",
            "status": "checked",
            "note": "classical: Z3; quantum: same predicate",
            "entail": true,
            "lhs": [
             "0 ≤ l ∧ l &lt; 2 ∧ 0 ≤ k ∧ k ≤ 4 ∧ 2 − (l + 1) &lt; z2 ∧ l + 1 ≤ 2 ∧ ¬(k &lt; 4)",
             "I"
            ],
            "rhs": [
             "2 − (l + 1) &lt; z2 ∧ l + 1 ≤ 2",
             "I"
            ],
            "lines": [],
            "kids": []
           }
          ]
         },
         {
          "id": "n38_ass",
          "rule": "Ass",
          "status": "rule",
          "note": "",
          "pre": [
           "2 − (l + 1) &lt; z2 ∧ l + 1 ≤ 2",
           "I"
          ],
          "post": [
           "2 − l &lt; z2",
           "I"
          ],
          "prog": "l := l + 1",
          "lines": [
           12
          ],
          "marks": {
           "pre": [
            "2 − <span class=\"sb\">(l + 1)</span> &lt; z2 ∧ <span class=\"sb\">l + 1</span> ≤ 2",
            "I"
           ],
           "post": [
            "2 − <span class=\"sbx\">l</span> &lt; z2",
            "I"
           ],
           "subst": "[<span class=\"sb\">l + 1</span>/<span class=\"sbx\">l</span>]"
          },
          "kids": []
         }
        ]
       },
       {
        "id": "n75_ent",
        "rule": "arith",
        "status": "checked",
        "note": "classical: Z3; quantum: same predicate",
        "entail": true,
        "lhs": [
         "0 ≤ l ∧ l ≤ 2",
         "I"
        ],
        "rhs": [
         "2 − l ≥ 0",
         "I"
        ],
        "lines": [],
        "kids": []
       }
      ]
     },
     {
      "id": "n77_ent",
      "rule": "Conseq",
      "status": "checked",
      "note": "classical: Z3; quantum: equal for l=2 (SymPy)",
      "entail": true,
      "lhs": [
       "0 ≤ l ∧ l ≤ 2 ∧ ¬(l &lt; 2)",
       "|<span class=\"nm\" data-def=\"net\">N</span><sub>l</sub><span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨⋯|"
      ],
      "rhs": [
       "true",
       "|<span class=\"nm\" data-def=\"beta\">β</span><span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨βψ|"
      ],
      "lines": [],
      "kids": []
     }
    ]
   }
  ]
 },
 "counts": {
  "rule": 42,
  "checked": 33
 },
 "matrixNotes": [
  "Predicate Ac: Hermitian proved; positive semidefinite only tested on random samples (numeric evidence); at most I only tested on random samples (numeric evidence), 12 samples, for Ac(0, 0), Ac(0, 1), Ac(0, 2), Ac(0, 3) and 6 more.",
  "Predicate J: Hermitian proved; positive semidefinite only tested on random samples (numeric evidence); at most I only tested on random samples (numeric evidence), 12 samples, for J(0), J(1), J(2).",
  "Predicate Post: Hermitian proved; positive semidefinite only tested on random samples (numeric evidence); at most I only tested on random samples (numeric evidence), 12 samples.",
  "Predicate Pre: Hermitian proved; positive semidefinite only tested on random samples (numeric evidence); at most I only tested on random samples (numeric evidence), 12 samples."
 ],
 "states": {
  "pre": {
   "q[0],q[1],q[2],q[3]": "|<span class=\"nm\" data-def=\"psi\">ψ</span>⟩"
  },
  "1": {
   "q[0],q[1],q[2],q[3]": "|<span class=\"nm\" data-def=\"psi\">ψ</span>⟩"
  },
  "2": {
   "q[0],q[1],q[2],q[3]": "|<span class=\"nm\" data-def=\"psi\">ψ</span>⟩"
  },
  "3": {
   "q[0],q[1],q[2],q[3]": "|<span class=\"nm\" data-def=\"psi\">ψ</span>⟩"
  },
  "4": {
   "q[0],q[1],q[2],q[3]": "|<span class=\"nm\" data-def=\"psi\">ψ</span>⟩"
  },
  "5": {
   "q[0],q[1],q[2],q[3]": "|<span class=\"nm\" data-def=\"psi\">ψ</span>⟩"
  },
  "6": {
   "q[0],q[1],q[2],q[3]": "<span class=\"nm\" data-def=\"lev\">L<sub>0,1</sub></span>|<span class=\"nm\" data-def=\"psi\">ψ</span>⟩"
  },
  "9": {
   "q[0],q[1],q[2],q[3]": "<span class=\"nm\" data-def=\"lev\">L<sub>0,1</sub></span>|<span class=\"nm\" data-def=\"psi\">ψ</span>⟩"
  },
  "10": {
   "q[0],q[1],q[2],q[3]": "<span class=\"nm\" data-def=\"lev\">L<sub>0,1</sub></span>|<span class=\"nm\" data-def=\"psi\">ψ</span>⟩"
  },
  "11": {
   "q[0],q[1],q[2],q[3]": "<span class=\"nm\" data-def=\"net\">N<sub>1</sub></span>|<span class=\"nm\" data-def=\"psi\">ψ</span>⟩"
  },
  "12": {
   "q[0],q[1],q[2],q[3]": "<span class=\"nm\" data-def=\"net\">N<sub>1</sub></span>|<span class=\"nm\" data-def=\"psi\">ψ</span>⟩"
  },
  "13": {
   "q[0],q[1],q[2],q[3]": "<span class=\"nm\" data-def=\"beta\">β</span>|<span class=\"nm\" data-def=\"psi\">ψ</span>⟩"
  },
  "post": {
   "q[0],q[1],q[2],q[3]": "<span class=\"nm\" data-def=\"beta\">β</span>|<span class=\"nm\" data-def=\"psi\">ψ</span>⟩"
  },
  "byEnv": {
   "6": [
    {
     "env": {
      "k": 0,
      "l": 0
     },
     "q[0],q[1],q[2],q[3]": "<span class=\"nm\" data-def=\"lev\">L<sub>0,1</sub></span>|<span class=\"nm\" data-def=\"psi\">ψ</span>⟩"
    },
    {
     "env": {
      "k": 1,
      "l": 0
     },
     "q[0],q[1],q[2],q[3]": "<span class=\"nm\" data-def=\"net\">N<sub>1</sub></span>|<span class=\"nm\" data-def=\"psi\">ψ</span>⟩"
    },
    {
     "env": {
      "k": 0,
      "l": 1
     },
     "q[0],q[1],q[2],q[3]": "<span class=\"nm\" data-def=\"beta\">β</span>|<span class=\"nm\" data-def=\"psi\">ψ</span>⟩"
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
       "q[0]",
       "q[1]",
       "q[2]",
       "q[3]"
      ],
      "EN",
      null
     ]
    ]
   },
   "1": {
    "gamma": [
     [
      [
       "q[0]",
       "q[1]",
       "q[2]",
       "q[3]"
      ],
      "EN",
      null
     ]
    ],
    "env": {
     "l": 0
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
       "q[0]",
       "q[1]",
       "q[2]",
       "q[3]"
      ],
      "EN",
      null
     ]
    ],
    "env": {
     "l": 0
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
       "q[0]",
       "q[1]",
       "q[2]",
       "q[3]"
      ],
      "EN",
      null
     ]
    ],
    "env": {
     "k": 0,
     "l": 0
    },
    "rule": [
     "T-Assign"
    ],
    "why": []
   },
   "4": {
    "gamma": [
     [
      [
       "q[0]",
       "q[1]",
       "q[2]",
       "q[3]"
      ],
      "EN",
      null
     ]
    ],
    "env": {
     "k": 0,
     "l": 0
    },
    "rule": [
     "T-While"
    ],
    "why": []
   },
   "5": {
    "gamma": [
     [
      [
       "q[0]",
       "q[1]",
       "q[2]",
       "q[3]"
      ],
      "EN",
      null
     ]
    ],
    "env": {
     "k": 0,
     "l": 0
    },
    "rule": [
     "T-If"
    ],
    "why": []
   },
   "6": {
    "gamma": [
     [
      [
       "q[0]",
       "q[1]",
       "q[2]",
       "q[3]"
      ],
      "EN",
      null
     ]
    ],
    "env": {
     "k": 0,
     "l": 0
    },
    "rule": [
     "G-Merge"
    ],
    "why": [
     "no case above applies to q[0], q[1], so their loci merge into one EN locus"
    ]
   },
   "9": {
    "gamma": [
     [
      [
       "q[0]",
       "q[1]",
       "q[2]",
       "q[3]"
      ],
      "EN",
      null
     ]
    ],
    "env": {
     "k": 0,
     "l": 0
    }
   },
   "10": {
    "gamma": [
     [
      [
       "q[0]",
       "q[1]",
       "q[2]",
       "q[3]"
      ],
      "EN",
      null
     ]
    ],
    "env": {
     "k": 1,
     "l": 0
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
       "q[0]",
       "q[1]",
       "q[2]",
       "q[3]"
      ],
      "EN",
      null
     ]
    ],
    "env": {
     "k": 2,
     "l": 0
    },
    "rule": [
     "T-Skip"
    ],
    "why": []
   },
   "11": {
    "gamma": [
     [
      [
       "q[0]",
       "q[1]",
       "q[2]",
       "q[3]"
      ],
      "EN",
      null
     ]
    ],
    "env": {
     "k": 4,
     "l": 0
    }
   },
   "12": {
    "gamma": [
     [
      [
       "q[0]",
       "q[1]",
       "q[2]",
       "q[3]"
      ],
      "EN",
      null
     ]
    ],
    "env": {
     "k": 4,
     "l": 1
    },
    "rule": [
     "T-Assign"
    ],
    "why": []
   },
   "13": {
    "gamma": [
     [
      [
       "q[0]",
       "q[1]",
       "q[2]",
       "q[3]"
      ],
      "EN",
      null
     ]
    ],
    "env": {
     "k": 4,
     "l": 2
    }
   },
   "post": {
    "gamma": [
     [
      [
       "q[0]",
       "q[1]",
       "q[2]",
       "q[3]"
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
   "5": "4",
   "6": "5",
   "8": "5",
   "10": "9",
   "12": "11"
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
   "6": [
    {
     "env": {
      "k": 0,
      "l": 0
     },
     "gamma": [
      [
       [
        "q[0]",
        "q[1]",
        "q[2]",
        "q[3]"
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
     ]
    },
    {
     "env": {
      "k": 1,
      "l": 0
     },
     "gamma": [
      [
       [
        "q[0]",
        "q[1]",
        "q[2]",
        "q[3]"
       ],
       "EN",
       null
      ]
     ],
     "rule": [
      "G-Merge"
     ],
     "why": [
      "no case above applies to q[2], q[3], so their loci merge into one EN locus"
     ]
    },
    {
     "env": {
      "k": 0,
      "l": 1
     },
     "gamma": [
      [
       [
        "q[0]",
        "q[1]",
        "q[2]",
        "q[3]"
       ],
       "EN",
       null
      ]
     ],
     "rule": [
      "G-Merge"
     ],
     "why": [
      "no case above applies to q[1], q[3], so their loci merge into one EN locus"
     ]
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
    "post": {
     "status": "agree",
     "coarse": []
    }
   },
   "agree": 13,
   "conservative": 0
  }
 },
 "evo": {
  "6": "(q[0], q[1], q[2], q[3]) : |<span class=\"nm\" data-def=\"psi\">ψ</span>⟩ ↦ (q[0], q[1], q[2], q[3]) : <span class=\"nm\" data-def=\"lev\">L<sub>0,1</sub></span>|<span class=\"nm\" data-def=\"psi\">ψ</span>⟩"
 },
 "probs": {},
 "statesNote": "computed by symbolic simulation",
 "group": "QEDIA"
};
