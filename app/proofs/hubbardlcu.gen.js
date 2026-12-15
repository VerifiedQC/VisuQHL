(window.QHL_EXAMPLES = window.QHL_EXAMPLES || {})["hubbardlcu"] = {
 "title": "Fermi–Hubbard LCU block encoding, 2 modes (QEDIA)",
 "source": [
  "X[a[0]];",
  "c := 0;",
  "while c < 5 do",
  "  G(c)[a[c], a[c + 1]];",
  "  c := c + 1",
  "od;",
  "c := 0;",
  "while c < 6 do",
  "  SGN(c)[a[c]];",
  "  i := 0;",
  "  while i < 2 do",
  "    CP(c, i)[a[c], s[i]];",
  "    i := i + 1",
  "  od;",
  "  c := c + 1",
  "od;",
  "c := 0;",
  "while c < 5 do",
  "  GI(4 - c)[a[4 - c], a[5 - c]];",
  "  c := c + 1",
  "od;",
  "X[a[0]]"
 ],
 "qubits": [
  "s[0]",
  "s[1]",
  "a[0]",
  "a[1]",
  "a[2]",
  "a[3]",
  "a[4]",
  "a[5]"
 ],
 "cvars": {
  "c": [
   0,
   6
  ],
  "i": [
   0,
   2
  ]
 },
 "outcomes": {},
 "defs": {
  "psi": "|ψ⟩: any unit state of the two system qubits s[0], s[1] (random in the numeric tests)",
  "out": "Φ<sub>out</sub>: QEDIA outSt, X on a[0] after UNPREPARE; its ancilla-vacuum block applies H/λ to ψ",
  "prep": "prep<sub>c</sub>: QEDIA prepSt, the one-hot ancilla superposition with the first c amplitudes a<sub>l</sub> = √(|c<sub>l</sub>|/λ) planted and the remaining weight on a[c]; the system holds ψ",
  "sel": "sel<sub>c</sub>: QEDIA selSt, branch l (ancilla one-hot at l, amplitude a<sub>l</sub>) carries sg<sub>l</sub>·P<sub>l</sub>ψ for l &lt; c and ψ otherwise; sel<sub>c, i</sub> (selMid) is the same inside rung c, after its sign gate and the first i letters of P<sub>c</sub>",
  "mid": "sel<sub>c, i</sub>: QEDIA selMid, inside rung c after its sign gate and the first i letters of P<sub>c</sub>",
  "unprep": "unprep<sub>c</sub>: QEDIA unprepSt, the first c inverse Givens gates applied to sel<sub>6</sub>",
  "G": "G(θ): Givens rotation on two ancillas, |10⟩ ↦ cos θ|10⟩ + sin θ|01⟩; θ<sub>c</sub> = arccos(a<sub>c</sub>/tail<sub>c</sub>) is computed from the coefficients (t, U) in the classical store",
  "SGN": "sgn(c<sub>c</sub>) = diag(1, ±1): the sign of term c on its ancilla",
  "CP": "C-(P<sub>c</sub>)<sub>i</sub>: letter i of the Pauli string P<sub>c</sub> on s[i], controlled by a[c]. P = X⊗Z, X⊗I, I⊗I, Z⊗I, Z⊗Z, I⊗Z with c = t/2, −t/2, U/4, −U/4, −U/4, U/4"
 },
 "program": {
  "sid": "s1",
  "line": 1,
  "node": "n84_seqconseq",
  "text": "X[a[0]]; c := 0; <b>while</b> c &lt; 5 <b>do</b> <span class=\"sub\"><span class=\"nm\" data-def=\"G\">G(θ<sub>c</sub>)</span>[a[c], a[c + 1]]; c := c + 1</span> <b>od</b>; c := 0; <b>while</b> c &lt; 6 <b>do</b> <span class=\"sub\"><span class=\"nm\" data-def=\"SGN\">sgn(c<sub>c</sub>)</span>[a[c]]; i := 0; <b>while</b> i &lt; 2 <b>do</b> <span class=\"sub\"><span class=\"nm\" data-def=\"CP\">C-(P<sub>c</sub>)<sub>i</sub></span>[a[c], s[i]]; i := i + 1</span> <b>od</b>; c := c + 1</span> <b>od</b>; c := 0; <b>while</b> c &lt; 5 <b>do</b> <span class=\"sub\"><span class=\"nm\" data-def=\"G\">G(−θ<sub>4 − c</sub>)</span>[a[4 − c], a[5 − c]]; c := c + 1</span> <b>od</b>; X[a[0]]",
  "kind": "seq",
  "items": [
   {
    "sid": "s2",
    "line": 1,
    "node": "n81_uni",
    "text": "X[a[0]]",
    "kind": "unitary",
    "gate": "X",
    "qs": [
     "a[0]"
    ]
   },
   {
    "sid": "s3",
    "line": 2,
    "node": "n80_ass",
    "text": "c := 0",
    "kind": "assign",
    "x": "c",
    "e": {
     "t": "num",
     "v": 0
    }
   },
   {
    "sid": "s4",
    "line": 3,
    "node": "n77_looptot",
    "text": "<b>while</b> c &lt; 5 <b>do</b> <span class=\"sub\"><span class=\"nm\" data-def=\"G\">G(θ<sub>c</sub>)</span>[a[c], a[c + 1]]; c := c + 1</span> <b>od</b>",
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
      "v": 5
     }
    },
    "condText": "c &lt; 5",
    "end": 6,
    "body": {
     "sid": "s5",
     "line": 4,
     "node": "n69_seqconseq",
     "text": "<span class=\"nm\" data-def=\"G\">G(θ<sub>c</sub>)</span>[a[c], a[c + 1]]; c := c + 1",
     "kind": "seq",
     "items": [
      {
       "sid": "s6",
       "line": 4,
       "node": "n65_uni",
       "text": "<span class=\"nm\" data-def=\"G\">G(θ<sub>c</sub>)</span>[a[c], a[c + 1]]",
       "kind": "unitary",
       "gate": "G",
       "qs": [
        "a[c]",
        "a[c + 1]"
       ],
       "params": [
        {
         "t": "var",
         "n": "c"
        }
       ],
       "glabel": "G(c)",
       "dyn": true,
       "may": [
        "a[0]",
        "a[1]",
        "a[2]",
        "a[3]",
        "a[4]",
        "a[5]"
       ],
       "refs": [
        {
         "arr": "a",
         "idx": {
          "t": "var",
          "n": "c"
         }
        },
        {
         "arr": "a",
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
       "sid": "s7",
       "line": 5,
       "node": "n64_ass",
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
    "sid": "s8",
    "line": 7,
    "node": "n63_ass",
    "text": "c := 0",
    "kind": "assign",
    "x": "c",
    "e": {
     "t": "num",
     "v": 0
    }
   },
   {
    "sid": "s9",
    "line": 8,
    "node": "n60_looptot",
    "text": "<b>while</b> c &lt; 6 <b>do</b> <span class=\"sub\"><span class=\"nm\" data-def=\"SGN\">sgn(c<sub>c</sub>)</span>[a[c]]; i := 0; <b>while</b> i &lt; 2 <b>do</b> <span class=\"sub\"><span class=\"nm\" data-def=\"CP\">C-(P<sub>c</sub>)<sub>i</sub></span>[a[c], s[i]]; i := i + 1</span> <b>od</b>; c := c + 1</span> <b>od</b>",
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
      "v": 6
     }
    },
    "condText": "c &lt; 6",
    "end": 16,
    "body": {
     "sid": "s10",
     "line": 9,
     "node": "n38_seqconseq",
     "text": "<span class=\"nm\" data-def=\"SGN\">sgn(c<sub>c</sub>)</span>[a[c]]; i := 0; <b>while</b> i &lt; 2 <b>do</b> <span class=\"sub\"><span class=\"nm\" data-def=\"CP\">C-(P<sub>c</sub>)<sub>i</sub></span>[a[c], s[i]]; i := i + 1</span> <b>od</b>; c := c + 1",
     "kind": "seq",
     "items": [
      {
       "sid": "s11",
       "line": 9,
       "node": "n35_uni",
       "text": "<span class=\"nm\" data-def=\"SGN\">sgn(c<sub>c</sub>)</span>[a[c]]",
       "kind": "unitary",
       "gate": "SGN",
       "qs": [
        "a[c]"
       ],
       "params": [
        {
         "t": "var",
         "n": "c"
        }
       ],
       "glabel": "SGN(c)",
       "dyn": true,
       "may": [
        "a[0]",
        "a[1]",
        "a[2]",
        "a[3]",
        "a[4]",
        "a[5]"
       ],
       "refs": [
        {
         "arr": "a",
         "idx": {
          "t": "var",
          "n": "c"
         }
        }
       ]
      },
      {
       "sid": "s12",
       "line": 10,
       "node": "n34_ass",
       "text": "i := 0",
       "kind": "assign",
       "x": "i",
       "e": {
        "t": "num",
        "v": 0
       }
      },
      {
       "sid": "s13",
       "line": 11,
       "node": "n31_looptot",
       "text": "<b>while</b> i &lt; 2 <b>do</b> <span class=\"sub\"><span class=\"nm\" data-def=\"CP\">C-(P<sub>c</sub>)<sub>i</sub></span>[a[c], s[i]]; i := i + 1</span> <b>od</b>",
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
         "v": 2
        }
       },
       "condText": "i &lt; 2",
       "end": 14,
       "body": {
        "sid": "s14",
        "line": 12,
        "node": "n24_seqconseq",
        "text": "<span class=\"nm\" data-def=\"CP\">C-(P<sub>c</sub>)<sub>i</sub></span>[a[c], s[i]]; i := i + 1",
        "kind": "seq",
        "items": [
         {
          "sid": "s15",
          "line": 12,
          "node": "n21_uni",
          "text": "<span class=\"nm\" data-def=\"CP\">C-(P<sub>c</sub>)<sub>i</sub></span>[a[c], s[i]]",
          "kind": "unitary",
          "gate": "CP",
          "qs": [
           "a[c]",
           "s[i]"
          ],
          "params": [
           {
            "t": "var",
            "n": "c"
           },
           {
            "t": "var",
            "n": "i"
           }
          ],
          "glabel": "CP(c, i)",
          "dyn": true,
          "may": [
           "s[0]",
           "s[1]",
           "a[0]",
           "a[1]",
           "a[2]",
           "a[3]",
           "a[4]",
           "a[5]"
          ],
          "refs": [
           {
            "arr": "a",
            "idx": {
             "t": "var",
             "n": "c"
            }
           },
           {
            "arr": "s",
            "idx": {
             "t": "var",
             "n": "i"
            }
           }
          ]
         },
         {
          "sid": "s16",
          "line": 13,
          "node": "n20_ass",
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
      },
      {
       "sid": "s17",
       "line": 15,
       "node": "n19_ass",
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
    "sid": "s18",
    "line": 17,
    "node": "n18_ass",
    "text": "c := 0",
    "kind": "assign",
    "x": "c",
    "e": {
     "t": "num",
     "v": 0
    }
   },
   {
    "sid": "s19",
    "line": 18,
    "node": "n15_looptot",
    "text": "<b>while</b> c &lt; 5 <b>do</b> <span class=\"sub\"><span class=\"nm\" data-def=\"G\">G(−θ<sub>4 − c</sub>)</span>[a[4 − c], a[5 − c]]; c := c + 1</span> <b>od</b>",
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
      "v": 5
     }
    },
    "condText": "c &lt; 5",
    "end": 21,
    "body": {
     "sid": "s20",
     "line": 19,
     "node": "n7_seqconseq",
     "text": "<span class=\"nm\" data-def=\"G\">G(−θ<sub>4 − c</sub>)</span>[a[4 − c], a[5 − c]]; c := c + 1",
     "kind": "seq",
     "items": [
      {
       "sid": "s21",
       "line": 19,
       "node": "n3_uni",
       "text": "<span class=\"nm\" data-def=\"G\">G(−θ<sub>4 − c</sub>)</span>[a[4 − c], a[5 − c]]",
       "kind": "unitary",
       "gate": "GI",
       "qs": [
        "a[4 − c]",
        "a[5 − c]"
       ],
       "params": [
        {
         "t": "bin",
         "op": "-",
         "l": {
          "t": "num",
          "v": 4
         },
         "r": {
          "t": "var",
          "n": "c"
         }
        }
       ],
       "glabel": "GI(4 − c)",
       "dyn": true,
       "may": [
        "a[0]",
        "a[1]",
        "a[2]",
        "a[3]",
        "a[4]",
        "a[5]"
       ],
       "refs": [
        {
         "arr": "a",
         "idx": {
          "t": "bin",
          "op": "-",
          "l": {
           "t": "num",
           "v": 4
          },
          "r": {
           "t": "var",
           "n": "c"
          }
         }
        },
        {
         "arr": "a",
         "idx": {
          "t": "bin",
          "op": "-",
          "l": {
           "t": "num",
           "v": 5
          },
          "r": {
           "t": "var",
           "n": "c"
          }
         }
        }
       ]
      },
      {
       "sid": "s22",
       "line": 20,
       "node": "n2_ass",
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
    "sid": "s23",
    "line": 22,
    "node": "n1_uni",
    "text": "X[a[0]]",
    "kind": "unitary",
    "gate": "X",
    "qs": [
     "a[0]"
    ]
   }
  ]
 },
 "tree": {
  "id": "n84_seqconseq",
  "rule": "Seq + Conseq",
  "status": "rule",
  "note": "",
  "pre": [
   "true",
   "|0⟩<sub>a</sub> ⊗ |<span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨⋯|"
  ],
  "post": [
   "true",
   "|<span class=\"nm\" data-def=\"out\">Φ</span><sub>out</sub>⟩⟨Φ<sub>out</sub>|"
  ],
  "prog": "X[a[0]]; c := 0; <b>while</b> c &lt; 5 <b>do</b> <span class=\"sub\"><span class=\"nm\" data-def=\"G\">G(θ<sub>c</sub>)</span>[a[c], a[c + 1]]; c := c + 1</span> <b>od</b>; c := 0; <b>while</b> c &lt; 6 <b>do</b> <span class=\"sub\"><span class=\"nm\" data-def=\"SGN\">sgn(c<sub>c</sub>)</span>[a[c]]; i := 0; <b>while</b> i &lt; 2 <b>do</b> <span class=\"sub\"><span class=\"nm\" data-def=\"CP\">C-(P<sub>c</sub>)<sub>i</sub></span>[a[c], s[i]]; i := i + 1</span> <b>od</b>; c := c + 1</span> <b>od</b>; c := 0; <b>while</b> c &lt; 5 <b>do</b> <span class=\"sub\"><span class=\"nm\" data-def=\"G\">G(−θ<sub>4 − c</sub>)</span>[a[4 − c], a[5 − c]]; c := c + 1</span> <b>od</b>; X[a[0]]",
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
   22
  ],
  "kids": [
   {
    "id": "n83_ent",
    "rule": "Conseq",
    "status": "tested",
    "note": "classical: Z3; quantum: numeric only: 256-dimensional, 3 random samples in each of 1 classical state(s), floating point (lowest eigenvalue 0.0e+00)",
    "entail": true,
    "lhs": [
     "true",
     "|0⟩<sub>a</sub> ⊗ |<span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨⋯|"
    ],
    "rhs": [
     "0 ≤ 0 ∧ 0 ≤ 5",
     "X[a[0]]<sup>†</sup>(<span class=\"sub\">|<span class=\"nm\" data-def=\"prep\">prep</span><sub>0</sub>⟩⟨⋯|</span>)X[a[0]]"
    ],
    "lines": [],
    "kids": []
   },
   {
    "id": "n81_uni",
    "rule": "Uni",
    "status": "rule",
    "note": "",
    "pre": [
     "0 ≤ 0 ∧ 0 ≤ 5",
     "X[a[0]]<sup>†</sup>(<span class=\"sub\">|<span class=\"nm\" data-def=\"prep\">prep</span><sub>0</sub>⟩⟨⋯|</span>)X[a[0]]"
    ],
    "post": [
     "0 ≤ 0 ∧ 0 ≤ 5",
     "|<span class=\"nm\" data-def=\"prep\">prep</span><sub>0</sub>⟩⟨⋯|"
    ],
    "prog": "X[a[0]]",
    "lines": [
     1
    ],
    "kids": []
   },
   {
    "id": "n80_ass",
    "rule": "Ass",
    "status": "rule",
    "note": "",
    "pre": [
     "0 ≤ 0 ∧ 0 ≤ 5",
     "|<span class=\"nm\" data-def=\"prep\">prep</span><sub>0</sub>⟩⟨⋯|"
    ],
    "post": [
     "0 ≤ c ∧ c ≤ 5",
     "|<span class=\"nm\" data-def=\"prep\">prep</span><sub>c</sub>⟩⟨⋯|"
    ],
    "prog": "c := 0",
    "lines": [
     2
    ],
    "marks": {
     "pre": [
      "0 ≤ <span class=\"sb\">0</span> ∧ <span class=\"sb\">0</span> ≤ 5",
      "|<span class=\"nm\" data-def=\"prep\">prep</span><sub><span class=\"sb\">0</span></sub>⟩⟨⋯|"
     ],
     "post": [
      "0 ≤ <span class=\"sbx\">c</span> ∧ <span class=\"sbx\">c</span> ≤ 5",
      "|<span class=\"nm\" data-def=\"prep\">prep</span><sub><span class=\"sbx\">c</span></sub>⟩⟨⋯|"
     ],
     "subst": "[<span class=\"sb\">0</span>/<span class=\"sbx\">c</span>]"
    },
    "kids": []
   },
   {
    "id": "n79_conseq",
    "rule": "Conseq",
    "status": "rule",
    "note": "",
    "pre": [
     "0 ≤ c ∧ c ≤ 5",
     "|<span class=\"nm\" data-def=\"prep\">prep</span><sub>c</sub>⟩⟨⋯|"
    ],
    "post": [
     "0 ≤ 0 ∧ 0 ≤ 6",
     "|<span class=\"nm\" data-def=\"sel\">sel</span><sub>0</sub>⟩⟨⋯|"
    ],
    "prog": "<b>while</b> c &lt; 5 <b>do</b> <span class=\"sub\"><span class=\"nm\" data-def=\"G\">G(θ<sub>c</sub>)</span>[a[c], a[c + 1]]; c := c + 1</span> <b>od</b>",
    "lines": [
     3,
     4,
     5,
     6
    ],
    "kids": [
     {
      "id": "n77_looptot",
      "rule": "Loop-tot",
      "status": "rule",
      "note": "",
      "pre": [
       "0 ≤ c ∧ c ≤ 5",
       "|<span class=\"nm\" data-def=\"prep\">prep</span><sub>c</sub>⟩⟨⋯|"
      ],
      "post": [
       "0 ≤ c ∧ c ≤ 5 ∧ ¬(c &lt; 5)",
       "|<span class=\"nm\" data-def=\"prep\">prep</span><sub>c</sub>⟩⟨⋯|"
      ],
      "prog": "<b>while</b> c &lt; 5 <b>do</b> <span class=\"sub\"><span class=\"nm\" data-def=\"G\">G(θ<sub>c</sub>)</span>[a[c], a[c + 1]]; c := c + 1</span> <b>od</b>",
      "lines": [
       3,
       4,
       5,
       6
      ],
      "kids": [
       {
        "id": "n69_seqconseq",
        "rule": "Seq + Conseq",
        "status": "rule",
        "note": "",
        "pre": [
         "0 ≤ c ∧ c ≤ 5 ∧ c &lt; 5",
         "|<span class=\"nm\" data-def=\"prep\">prep</span><sub>c</sub>⟩⟨⋯|"
        ],
        "post": [
         "0 ≤ c ∧ c ≤ 5",
         "|<span class=\"nm\" data-def=\"prep\">prep</span><sub>c</sub>⟩⟨⋯|"
        ],
        "prog": "<span class=\"nm\" data-def=\"G\">G(θ<sub>c</sub>)</span>[a[c], a[c + 1]]; c := c + 1",
        "lines": [
         4,
         5
        ],
        "kids": [
         {
          "id": "n68_ent",
          "rule": "Conseq",
          "status": "tested",
          "note": "classical: Z3; quantum: numeric only: 256-dimensional, 3 random samples in each of 5 classical state(s), floating point (lowest eigenvalue -2.7e-16)",
          "entail": true,
          "lhs": [
           "0 ≤ c ∧ c ≤ 5 ∧ c &lt; 5",
           "|<span class=\"nm\" data-def=\"prep\">prep</span><sub>c</sub>⟩⟨⋯|"
          ],
          "rhs": [
           "0 ≤ c + 1 ∧ c + 1 ≤ 5 ∧ c + 1 ≤ 6",
           "<span class=\"nm\" data-def=\"G\">G(θ<sub>c</sub>)</span>[a[c], a[c + 1]]<sup>†</sup>(<span class=\"sub\">|<span class=\"nm\" data-def=\"prep\">prep</span><sub>c + 1</sub>⟩⟨⋯|</span>)<span class=\"nm\" data-def=\"G\">G(θ<sub>c</sub>)</span>[a[c], a[c + 1]]"
          ],
          "lines": [],
          "kids": []
         },
         {
          "id": "n67_dist",
          "rule": "Dist",
          "status": "checked",
          "note": "different qubits: Z3",
          "entail": true,
          "lhs": [
           "0 ≤ c ∧ c ≤ 5 ∧ c &lt; 5",
           ""
          ],
          "rhs": [
           "Dist(a[c], a[c + 1])",
           ""
          ],
          "lines": [],
          "kids": []
         },
         {
          "id": "n65_uni",
          "rule": "Uni",
          "status": "rule",
          "note": "",
          "pre": [
           "0 ≤ c + 1 ∧ c + 1 ≤ 5 ∧ c + 1 ≤ 6",
           "<span class=\"nm\" data-def=\"G\">G(θ<sub>c</sub>)</span>[a[c], a[c + 1]]<sup>†</sup>(<span class=\"sub\">|<span class=\"nm\" data-def=\"prep\">prep</span><sub>c + 1</sub>⟩⟨⋯|</span>)<span class=\"nm\" data-def=\"G\">G(θ<sub>c</sub>)</span>[a[c], a[c + 1]]"
          ],
          "post": [
           "0 ≤ c + 1 ∧ c + 1 ≤ 5 ∧ c + 1 ≤ 6",
           "|<span class=\"nm\" data-def=\"prep\">prep</span><sub>c + 1</sub>⟩⟨⋯|"
          ],
          "prog": "<span class=\"nm\" data-def=\"G\">G(θ<sub>c</sub>)</span>[a[c], a[c + 1]]",
          "lines": [
           4
          ],
          "kids": []
         },
         {
          "id": "n64_ass",
          "rule": "Ass",
          "status": "rule",
          "note": "",
          "pre": [
           "0 ≤ c + 1 ∧ c + 1 ≤ 5 ∧ c + 1 ≤ 6",
           "|<span class=\"nm\" data-def=\"prep\">prep</span><sub>c + 1</sub>⟩⟨⋯|"
          ],
          "post": [
           "0 ≤ c ∧ c ≤ 5",
           "|<span class=\"nm\" data-def=\"prep\">prep</span><sub>c</sub>⟩⟨⋯|"
          ],
          "prog": "c := c + 1",
          "lines": [
           5
          ],
          "marks": {
           "pre": [
            "0 ≤ <span class=\"sb\">c + 1</span> ∧ <span class=\"sb\">c + 1</span> ≤ 5 ∧ <span class=\"sb\">c + 1</span> ≤ 6",
            "|<span class=\"nm\" data-def=\"prep\">prep</span><sub><span class=\"sb\">c + 1</span></sub>⟩⟨⋯|"
           ],
           "post": [
            "0 ≤ <span class=\"sbx\">c</span> ∧ <span class=\"sbx\">c</span> ≤ 5",
            "|<span class=\"nm\" data-def=\"prep\">prep</span><sub><span class=\"sbx\">c</span></sub>⟩⟨⋯|"
           ],
           "subst": "[<span class=\"sb\">c + 1</span>/<span class=\"sbx\">c</span>]"
          },
          "kids": []
         }
        ]
       },
       {
        "id": "n75_seqconseq",
        "rule": "Seq + Conseq",
        "status": "rule",
        "note": "",
        "pre": [
         "0 ≤ c ∧ c ≤ 5 ∧ c &lt; 5 ∧ 5 − c = z5",
         "I"
        ],
        "post": [
         "5 − c &lt; z5",
         "I"
        ],
        "prog": "<span class=\"nm\" data-def=\"G\">G(θ<sub>c</sub>)</span>[a[c], a[c + 1]]; c := c + 1",
        "lines": [
         4,
         5
        ],
        "kids": [
         {
          "id": "n74_ent",
          "rule": "Conseq",
          "status": "tested",
          "note": "classical: Z3; quantum: numeric only: 256-dimensional, 3 random samples in each of 5 classical state(s), floating point (lowest eigenvalue -1.2e-16)",
          "entail": true,
          "lhs": [
           "0 ≤ c ∧ c ≤ 5 ∧ c &lt; 5 ∧ 5 − c = z5",
           "I"
          ],
          "rhs": [
           "5 − (c + 1) &lt; z5 ∧ c + 1 ≤ 6",
           "<span class=\"nm\" data-def=\"G\">G(θ<sub>c</sub>)</span>[a[c], a[c + 1]]<sup>†</sup>I<span class=\"nm\" data-def=\"G\">G(θ<sub>c</sub>)</span>[a[c], a[c + 1]]"
          ],
          "lines": [],
          "kids": []
         },
         {
          "id": "n73_dist",
          "rule": "Dist",
          "status": "checked",
          "note": "different qubits: Z3",
          "entail": true,
          "lhs": [
           "0 ≤ c ∧ c ≤ 5 ∧ c &lt; 5 ∧ 5 − c = z5",
           ""
          ],
          "rhs": [
           "Dist(a[c], a[c + 1])",
           ""
          ],
          "lines": [],
          "kids": []
         },
         {
          "id": "n71_uni",
          "rule": "Uni",
          "status": "rule",
          "note": "",
          "pre": [
           "5 − (c + 1) &lt; z5 ∧ c + 1 ≤ 6",
           "<span class=\"nm\" data-def=\"G\">G(θ<sub>c</sub>)</span>[a[c], a[c + 1]]<sup>†</sup>I<span class=\"nm\" data-def=\"G\">G(θ<sub>c</sub>)</span>[a[c], a[c + 1]]"
          ],
          "post": [
           "5 − (c + 1) &lt; z5 ∧ c + 1 ≤ 6",
           "I"
          ],
          "prog": "<span class=\"nm\" data-def=\"G\">G(θ<sub>c</sub>)</span>[a[c], a[c + 1]]",
          "lines": [
           4
          ],
          "kids": []
         },
         {
          "id": "n70_ass",
          "rule": "Ass",
          "status": "rule",
          "note": "",
          "pre": [
           "5 − (c + 1) &lt; z5 ∧ c + 1 ≤ 6",
           "I"
          ],
          "post": [
           "5 − c &lt; z5",
           "I"
          ],
          "prog": "c := c + 1",
          "lines": [
           5
          ],
          "marks": {
           "pre": [
            "5 − <span class=\"sb\">(c + 1)</span> &lt; z5 ∧ <span class=\"sb\">c + 1</span> ≤ 6",
            "I"
           ],
           "post": [
            "5 − <span class=\"sbx\">c</span> &lt; z5",
            "I"
           ],
           "subst": "[<span class=\"sb\">c + 1</span>/<span class=\"sbx\">c</span>]"
          },
          "kids": []
         }
        ]
       },
       {
        "id": "n76_ent",
        "rule": "arith",
        "status": "checked",
        "note": "classical: Z3; quantum: same predicate",
        "entail": true,
        "lhs": [
         "0 ≤ c ∧ c ≤ 5",
         "I"
        ],
        "rhs": [
         "5 − c ≥ 0",
         "I"
        ],
        "lines": [],
        "kids": []
       }
      ]
     },
     {
      "id": "n78_ent",
      "rule": "Conseq",
      "status": "tested",
      "note": "classical: Z3; quantum: numeric only: 256-dimensional, 3 random samples in each of 1 classical state(s), floating point (lowest eigenvalue 0.0e+00)",
      "entail": true,
      "lhs": [
       "0 ≤ c ∧ c ≤ 5 ∧ ¬(c &lt; 5)",
       "|<span class=\"nm\" data-def=\"prep\">prep</span><sub>c</sub>⟩⟨⋯|"
      ],
      "rhs": [
       "0 ≤ 0 ∧ 0 ≤ 6",
       "|<span class=\"nm\" data-def=\"sel\">sel</span><sub>0</sub>⟩⟨⋯|"
      ],
      "lines": [],
      "kids": []
     }
    ]
   },
   {
    "id": "n63_ass",
    "rule": "Ass",
    "status": "rule",
    "note": "",
    "pre": [
     "0 ≤ 0 ∧ 0 ≤ 6",
     "|<span class=\"nm\" data-def=\"sel\">sel</span><sub>0</sub>⟩⟨⋯|"
    ],
    "post": [
     "0 ≤ c ∧ c ≤ 6",
     "|<span class=\"nm\" data-def=\"sel\">sel</span><sub>c</sub>⟩⟨⋯|"
    ],
    "prog": "c := 0",
    "lines": [
     7
    ],
    "marks": {
     "pre": [
      "0 ≤ <span class=\"sb\">0</span> ∧ <span class=\"sb\">0</span> ≤ 6",
      "|<span class=\"nm\" data-def=\"sel\">sel</span><sub><span class=\"sb\">0</span></sub>⟩⟨⋯|"
     ],
     "post": [
      "0 ≤ <span class=\"sbx\">c</span> ∧ <span class=\"sbx\">c</span> ≤ 6",
      "|<span class=\"nm\" data-def=\"sel\">sel</span><sub><span class=\"sbx\">c</span></sub>⟩⟨⋯|"
     ],
     "subst": "[<span class=\"sb\">0</span>/<span class=\"sbx\">c</span>]"
    },
    "kids": []
   },
   {
    "id": "n62_conseq",
    "rule": "Conseq",
    "status": "rule",
    "note": "",
    "pre": [
     "0 ≤ c ∧ c ≤ 6",
     "|<span class=\"nm\" data-def=\"sel\">sel</span><sub>c</sub>⟩⟨⋯|"
    ],
    "post": [
     "0 ≤ 0 ∧ 0 ≤ 5",
     "|<span class=\"nm\" data-def=\"unprep\">unprep</span><sub>0</sub>⟩⟨⋯|"
    ],
    "prog": "<b>while</b> c &lt; 6 <b>do</b> <span class=\"sub\"><span class=\"nm\" data-def=\"SGN\">sgn(c<sub>c</sub>)</span>[a[c]]; i := 0; <b>while</b> i &lt; 2 <b>do</b> <span class=\"sub\"><span class=\"nm\" data-def=\"CP\">C-(P<sub>c</sub>)<sub>i</sub></span>[a[c], s[i]]; i := i + 1</span> <b>od</b>; c := c + 1</span> <b>od</b>",
    "lines": [
     8,
     9,
     10,
     11,
     12,
     13,
     14,
     15,
     16
    ],
    "kids": [
     {
      "id": "n60_looptot",
      "rule": "Loop-tot",
      "status": "rule",
      "note": "",
      "pre": [
       "0 ≤ c ∧ c ≤ 6",
       "|<span class=\"nm\" data-def=\"sel\">sel</span><sub>c</sub>⟩⟨⋯|"
      ],
      "post": [
       "0 ≤ c ∧ c ≤ 6 ∧ ¬(c &lt; 6)",
       "|<span class=\"nm\" data-def=\"sel\">sel</span><sub>c</sub>⟩⟨⋯|"
      ],
      "prog": "<b>while</b> c &lt; 6 <b>do</b> <span class=\"sub\"><span class=\"nm\" data-def=\"SGN\">sgn(c<sub>c</sub>)</span>[a[c]]; i := 0; <b>while</b> i &lt; 2 <b>do</b> <span class=\"sub\"><span class=\"nm\" data-def=\"CP\">C-(P<sub>c</sub>)<sub>i</sub></span>[a[c], s[i]]; i := i + 1</span> <b>od</b>; c := c + 1</span> <b>od</b>",
      "lines": [
       8,
       9,
       10,
       11,
       12,
       13,
       14,
       15,
       16
      ],
      "kids": [
       {
        "id": "n38_seqconseq",
        "rule": "Seq + Conseq",
        "status": "rule",
        "note": "",
        "pre": [
         "0 ≤ c ∧ c ≤ 6 ∧ c &lt; 6",
         "|<span class=\"nm\" data-def=\"sel\">sel</span><sub>c</sub>⟩⟨⋯|"
        ],
        "post": [
         "0 ≤ c ∧ c ≤ 6",
         "|<span class=\"nm\" data-def=\"sel\">sel</span><sub>c</sub>⟩⟨⋯|"
        ],
        "prog": "<span class=\"nm\" data-def=\"SGN\">sgn(c<sub>c</sub>)</span>[a[c]]; i := 0; <b>while</b> i &lt; 2 <b>do</b> <span class=\"sub\"><span class=\"nm\" data-def=\"CP\">C-(P<sub>c</sub>)<sub>i</sub></span>[a[c], s[i]]; i := i + 1</span> <b>od</b>; c := c + 1",
        "lines": [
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
          "id": "n37_ent",
          "rule": "Conseq",
          "status": "tested",
          "note": "classical: Z3; quantum: numeric only: 256-dimensional, 3 random samples in each of 6 classical state(s), floating point (lowest eigenvalue 0.0e+00)",
          "entail": true,
          "lhs": [
           "0 ≤ c ∧ c ≤ 6 ∧ c &lt; 6",
           "|<span class=\"nm\" data-def=\"sel\">sel</span><sub>c</sub>⟩⟨⋯|"
          ],
          "rhs": [
           "0 ≤ c ∧ c &lt; 6 ∧ 0 ≤ 0 ∧ 0 ≤ 2",
           "<span class=\"nm\" data-def=\"SGN\">sgn(c<sub>c</sub>)</span>[a[c]]<sup>†</sup>(<span class=\"sub\">|<span class=\"nm\" data-def=\"mid\">sel</span><sub>c, 0</sub>⟩⟨⋯|</span>)<span class=\"nm\" data-def=\"SGN\">sgn(c<sub>c</sub>)</span>[a[c]]"
          ],
          "lines": [],
          "kids": []
         },
         {
          "id": "n35_uni",
          "rule": "Uni",
          "status": "rule",
          "note": "",
          "pre": [
           "0 ≤ c ∧ c &lt; 6 ∧ 0 ≤ 0 ∧ 0 ≤ 2",
           "<span class=\"nm\" data-def=\"SGN\">sgn(c<sub>c</sub>)</span>[a[c]]<sup>†</sup>(<span class=\"sub\">|<span class=\"nm\" data-def=\"mid\">sel</span><sub>c, 0</sub>⟩⟨⋯|</span>)<span class=\"nm\" data-def=\"SGN\">sgn(c<sub>c</sub>)</span>[a[c]]"
          ],
          "post": [
           "0 ≤ c ∧ c &lt; 6 ∧ 0 ≤ 0 ∧ 0 ≤ 2",
           "|<span class=\"nm\" data-def=\"mid\">sel</span><sub>c, 0</sub>⟩⟨⋯|"
          ],
          "prog": "<span class=\"nm\" data-def=\"SGN\">sgn(c<sub>c</sub>)</span>[a[c]]",
          "lines": [
           9
          ],
          "kids": []
         },
         {
          "id": "n34_ass",
          "rule": "Ass",
          "status": "rule",
          "note": "",
          "pre": [
           "0 ≤ c ∧ c &lt; 6 ∧ 0 ≤ 0 ∧ 0 ≤ 2",
           "|<span class=\"nm\" data-def=\"mid\">sel</span><sub>c, 0</sub>⟩⟨⋯|"
          ],
          "post": [
           "0 ≤ c ∧ c &lt; 6 ∧ 0 ≤ i ∧ i ≤ 2",
           "|<span class=\"nm\" data-def=\"mid\">sel</span><sub>c, i</sub>⟩⟨⋯|"
          ],
          "prog": "i := 0",
          "lines": [
           10
          ],
          "marks": {
           "pre": [
            "0 ≤ c ∧ c &lt; 6 ∧ 0 ≤ <span class=\"sb\">0</span> ∧ <span class=\"sb\">0</span> ≤ 2",
            "|<span class=\"nm\" data-def=\"mid\">sel</span><sub>c, <span class=\"sb\">0</span></sub>⟩⟨⋯|"
           ],
           "post": [
            "0 ≤ c ∧ c &lt; 6 ∧ 0 ≤ <span class=\"sbx\">i</span> ∧ <span class=\"sbx\">i</span> ≤ 2",
            "|<span class=\"nm\" data-def=\"mid\">sel</span><sub>c, <span class=\"sbx\">i</span></sub>⟩⟨⋯|"
           ],
           "subst": "[<span class=\"sb\">0</span>/<span class=\"sbx\">i</span>]"
          },
          "kids": []
         },
         {
          "id": "n33_conseq",
          "rule": "Conseq",
          "status": "rule",
          "note": "",
          "pre": [
           "0 ≤ c ∧ c &lt; 6 ∧ 0 ≤ i ∧ i ≤ 2",
           "|<span class=\"nm\" data-def=\"mid\">sel</span><sub>c, i</sub>⟩⟨⋯|"
          ],
          "post": [
           "0 ≤ c + 1 ∧ c + 1 ≤ 6",
           "|<span class=\"nm\" data-def=\"sel\">sel</span><sub>c + 1</sub>⟩⟨⋯|"
          ],
          "prog": "<b>while</b> i &lt; 2 <b>do</b> <span class=\"sub\"><span class=\"nm\" data-def=\"CP\">C-(P<sub>c</sub>)<sub>i</sub></span>[a[c], s[i]]; i := i + 1</span> <b>od</b>",
          "lines": [
           11,
           12,
           13,
           14
          ],
          "kids": [
           {
            "id": "n31_looptot",
            "rule": "Loop-tot",
            "status": "rule",
            "note": "",
            "pre": [
             "0 ≤ c ∧ c &lt; 6 ∧ 0 ≤ i ∧ i ≤ 2",
             "|<span class=\"nm\" data-def=\"mid\">sel</span><sub>c, i</sub>⟩⟨⋯|"
            ],
            "post": [
             "0 ≤ c ∧ c &lt; 6 ∧ 0 ≤ i ∧ i ≤ 2 ∧ ¬(i &lt; 2)",
             "|<span class=\"nm\" data-def=\"mid\">sel</span><sub>c, i</sub>⟩⟨⋯|"
            ],
            "prog": "<b>while</b> i &lt; 2 <b>do</b> <span class=\"sub\"><span class=\"nm\" data-def=\"CP\">C-(P<sub>c</sub>)<sub>i</sub></span>[a[c], s[i]]; i := i + 1</span> <b>od</b>",
            "lines": [
             11,
             12,
             13,
             14
            ],
            "kids": [
             {
              "id": "n24_seqconseq",
              "rule": "Seq + Conseq",
              "status": "rule",
              "note": "",
              "pre": [
               "0 ≤ c ∧ c &lt; 6 ∧ 0 ≤ i ∧ i ≤ 2 ∧ i &lt; 2",
               "|<span class=\"nm\" data-def=\"mid\">sel</span><sub>c, i</sub>⟩⟨⋯|"
              ],
              "post": [
               "0 ≤ c ∧ c &lt; 6 ∧ 0 ≤ i ∧ i ≤ 2",
               "|<span class=\"nm\" data-def=\"mid\">sel</span><sub>c, i</sub>⟩⟨⋯|"
              ],
              "prog": "<span class=\"nm\" data-def=\"CP\">C-(P<sub>c</sub>)<sub>i</sub></span>[a[c], s[i]]; i := i + 1",
              "lines": [
               12,
               13
              ],
              "kids": [
               {
                "id": "n23_ent",
                "rule": "Conseq",
                "status": "tested",
                "note": "classical: Z3; quantum: numeric only: 256-dimensional, 3 random samples in each of 12 classical state(s), floating point (lowest eigenvalue 0.0e+00)",
                "entail": true,
                "lhs": [
                 "0 ≤ c ∧ c &lt; 6 ∧ 0 ≤ i ∧ i ≤ 2 ∧ i &lt; 2",
                 "|<span class=\"nm\" data-def=\"mid\">sel</span><sub>c, i</sub>⟩⟨⋯|"
                ],
                "rhs": [
                 "0 ≤ c ∧ c &lt; 6 ∧ 0 ≤ i + 1 ∧ i + 1 ≤ 2",
                 "<span class=\"nm\" data-def=\"CP\">C-(P<sub>c</sub>)<sub>i</sub></span>[a[c], s[i]]<sup>†</sup>(<span class=\"sub\">|<span class=\"nm\" data-def=\"mid\">sel</span><sub>c, i + 1</sub>⟩⟨⋯|</span>)<span class=\"nm\" data-def=\"CP\">C-(P<sub>c</sub>)<sub>i</sub></span>[a[c], s[i]]"
                ],
                "lines": [],
                "kids": []
               },
               {
                "id": "n21_uni",
                "rule": "Uni",
                "status": "rule",
                "note": "",
                "pre": [
                 "0 ≤ c ∧ c &lt; 6 ∧ 0 ≤ i + 1 ∧ i + 1 ≤ 2",
                 "<span class=\"nm\" data-def=\"CP\">C-(P<sub>c</sub>)<sub>i</sub></span>[a[c], s[i]]<sup>†</sup>(<span class=\"sub\">|<span class=\"nm\" data-def=\"mid\">sel</span><sub>c, i + 1</sub>⟩⟨⋯|</span>)<span class=\"nm\" data-def=\"CP\">C-(P<sub>c</sub>)<sub>i</sub></span>[a[c], s[i]]"
                ],
                "post": [
                 "0 ≤ c ∧ c &lt; 6 ∧ 0 ≤ i + 1 ∧ i + 1 ≤ 2",
                 "|<span class=\"nm\" data-def=\"mid\">sel</span><sub>c, i + 1</sub>⟩⟨⋯|"
                ],
                "prog": "<span class=\"nm\" data-def=\"CP\">C-(P<sub>c</sub>)<sub>i</sub></span>[a[c], s[i]]",
                "lines": [
                 12
                ],
                "kids": []
               },
               {
                "id": "n20_ass",
                "rule": "Ass",
                "status": "rule",
                "note": "",
                "pre": [
                 "0 ≤ c ∧ c &lt; 6 ∧ 0 ≤ i + 1 ∧ i + 1 ≤ 2",
                 "|<span class=\"nm\" data-def=\"mid\">sel</span><sub>c, i + 1</sub>⟩⟨⋯|"
                ],
                "post": [
                 "0 ≤ c ∧ c &lt; 6 ∧ 0 ≤ i ∧ i ≤ 2",
                 "|<span class=\"nm\" data-def=\"mid\">sel</span><sub>c, i</sub>⟩⟨⋯|"
                ],
                "prog": "i := i + 1",
                "lines": [
                 13
                ],
                "marks": {
                 "pre": [
                  "0 ≤ c ∧ c &lt; 6 ∧ 0 ≤ <span class=\"sb\">i + 1</span> ∧ <span class=\"sb\">i + 1</span> ≤ 2",
                  "|<span class=\"nm\" data-def=\"mid\">sel</span><sub>c, <span class=\"sb\">i + 1</span></sub>⟩⟨⋯|"
                 ],
                 "post": [
                  "0 ≤ c ∧ c &lt; 6 ∧ 0 ≤ <span class=\"sbx\">i</span> ∧ <span class=\"sbx\">i</span> ≤ 2",
                  "|<span class=\"nm\" data-def=\"mid\">sel</span><sub>c, <span class=\"sbx\">i</span></sub>⟩⟨⋯|"
                 ],
                 "subst": "[<span class=\"sb\">i + 1</span>/<span class=\"sbx\">i</span>]"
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
               "0 ≤ c ∧ c &lt; 6 ∧ 0 ≤ i ∧ i ≤ 2 ∧ i &lt; 2 ∧ 2 − i = z2",
               "I"
              ],
              "post": [
               "2 − i &lt; z2",
               "I"
              ],
              "prog": "<span class=\"nm\" data-def=\"CP\">C-(P<sub>c</sub>)<sub>i</sub></span>[a[c], s[i]]; i := i + 1",
              "lines": [
               12,
               13
              ],
              "kids": [
               {
                "id": "n28_ent",
                "rule": "Conseq",
                "status": "tested",
                "note": "classical: Z3; quantum: numeric only: 256-dimensional, 3 random samples in each of 12 classical state(s), floating point (lowest eigenvalue 0.0e+00)",
                "entail": true,
                "lhs": [
                 "0 ≤ c ∧ c &lt; 6 ∧ 0 ≤ i ∧ i ≤ 2 ∧ i &lt; 2 ∧ 2 − i = z2",
                 "I"
                ],
                "rhs": [
                 "2 − (i + 1) &lt; z2 ∧ i + 1 ≤ 2",
                 "<span class=\"nm\" data-def=\"CP\">C-(P<sub>c</sub>)<sub>i</sub></span>[a[c], s[i]]<sup>†</sup>I<span class=\"nm\" data-def=\"CP\">C-(P<sub>c</sub>)<sub>i</sub></span>[a[c], s[i]]"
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
                 "2 − (i + 1) &lt; z2 ∧ i + 1 ≤ 2",
                 "<span class=\"nm\" data-def=\"CP\">C-(P<sub>c</sub>)<sub>i</sub></span>[a[c], s[i]]<sup>†</sup>I<span class=\"nm\" data-def=\"CP\">C-(P<sub>c</sub>)<sub>i</sub></span>[a[c], s[i]]"
                ],
                "post": [
                 "2 − (i + 1) &lt; z2 ∧ i + 1 ≤ 2",
                 "I"
                ],
                "prog": "<span class=\"nm\" data-def=\"CP\">C-(P<sub>c</sub>)<sub>i</sub></span>[a[c], s[i]]",
                "lines": [
                 12
                ],
                "kids": []
               },
               {
                "id": "n25_ass",
                "rule": "Ass",
                "status": "rule",
                "note": "",
                "pre": [
                 "2 − (i + 1) &lt; z2 ∧ i + 1 ≤ 2",
                 "I"
                ],
                "post": [
                 "2 − i &lt; z2",
                 "I"
                ],
                "prog": "i := i + 1",
                "lines": [
                 13
                ],
                "marks": {
                 "pre": [
                  "2 − <span class=\"sb\">(i + 1)</span> &lt; z2 ∧ <span class=\"sb\">i + 1</span> ≤ 2",
                  "I"
                 ],
                 "post": [
                  "2 − <span class=\"sbx\">i</span> &lt; z2",
                  "I"
                 ],
                 "subst": "[<span class=\"sb\">i + 1</span>/<span class=\"sbx\">i</span>]"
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
               "0 ≤ c ∧ c &lt; 6 ∧ 0 ≤ i ∧ i ≤ 2",
               "I"
              ],
              "rhs": [
               "2 − i ≥ 0",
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
            "status": "tested",
            "note": "classical: Z3; quantum: numeric only: 256-dimensional, 3 random samples in each of 6 classical state(s), floating point (lowest eigenvalue 0.0e+00)",
            "entail": true,
            "lhs": [
             "0 ≤ c ∧ c &lt; 6 ∧ 0 ≤ i ∧ i ≤ 2 ∧ ¬(i &lt; 2)",
             "|<span class=\"nm\" data-def=\"mid\">sel</span><sub>c, i</sub>⟩⟨⋯|"
            ],
            "rhs": [
             "0 ≤ c + 1 ∧ c + 1 ≤ 6",
             "|<span class=\"nm\" data-def=\"sel\">sel</span><sub>c + 1</sub>⟩⟨⋯|"
            ],
            "lines": [],
            "kids": []
           }
          ]
         },
         {
          "id": "n19_ass",
          "rule": "Ass",
          "status": "rule",
          "note": "",
          "pre": [
           "0 ≤ c + 1 ∧ c + 1 ≤ 6",
           "|<span class=\"nm\" data-def=\"sel\">sel</span><sub>c + 1</sub>⟩⟨⋯|"
          ],
          "post": [
           "0 ≤ c ∧ c ≤ 6",
           "|<span class=\"nm\" data-def=\"sel\">sel</span><sub>c</sub>⟩⟨⋯|"
          ],
          "prog": "c := c + 1",
          "lines": [
           15
          ],
          "marks": {
           "pre": [
            "0 ≤ <span class=\"sb\">c + 1</span> ∧ <span class=\"sb\">c + 1</span> ≤ 6",
            "|<span class=\"nm\" data-def=\"sel\">sel</span><sub><span class=\"sb\">c + 1</span></sub>⟩⟨⋯|"
           ],
           "post": [
            "0 ≤ <span class=\"sbx\">c</span> ∧ <span class=\"sbx\">c</span> ≤ 6",
            "|<span class=\"nm\" data-def=\"sel\">sel</span><sub><span class=\"sbx\">c</span></sub>⟩⟨⋯|"
           ],
           "subst": "[<span class=\"sb\">c + 1</span>/<span class=\"sbx\">c</span>]"
          },
          "kids": []
         }
        ]
       },
       {
        "id": "n58_seqconseq",
        "rule": "Seq + Conseq",
        "status": "rule",
        "note": "",
        "pre": [
         "0 ≤ c ∧ c ≤ 6 ∧ c &lt; 6 ∧ 6 − c = z3",
         "I"
        ],
        "post": [
         "6 − c &lt; z3",
         "I"
        ],
        "prog": "<span class=\"nm\" data-def=\"SGN\">sgn(c<sub>c</sub>)</span>[a[c]]; i := 0; <b>while</b> i &lt; 2 <b>do</b> <span class=\"sub\"><span class=\"nm\" data-def=\"CP\">C-(P<sub>c</sub>)<sub>i</sub></span>[a[c], s[i]]; i := i + 1</span> <b>od</b>; c := c + 1",
        "lines": [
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
          "id": "n57_ent",
          "rule": "Conseq",
          "status": "tested",
          "note": "classical: Z3; quantum: numeric only: 256-dimensional, 3 random samples in each of 6 classical state(s), floating point (lowest eigenvalue 0.0e+00)",
          "entail": true,
          "lhs": [
           "0 ≤ c ∧ c ≤ 6 ∧ c &lt; 6 ∧ 6 − c = z3",
           "I"
          ],
          "rhs": [
           "0 ≤ c ∧ c &lt; 6 ∧ 0 ≤ 0 ∧ 0 ≤ 2 ∧ 6 − (c + 1) &lt; z3 ∧ c + 1 ≤ 6",
           "<span class=\"nm\" data-def=\"SGN\">sgn(c<sub>c</sub>)</span>[a[c]]<sup>†</sup>I<span class=\"nm\" data-def=\"SGN\">sgn(c<sub>c</sub>)</span>[a[c]]"
          ],
          "lines": [],
          "kids": []
         },
         {
          "id": "n55_uni",
          "rule": "Uni",
          "status": "rule",
          "note": "",
          "pre": [
           "0 ≤ c ∧ c &lt; 6 ∧ 0 ≤ 0 ∧ 0 ≤ 2 ∧ 6 − (c + 1) &lt; z3 ∧ c + 1 ≤ 6",
           "<span class=\"nm\" data-def=\"SGN\">sgn(c<sub>c</sub>)</span>[a[c]]<sup>†</sup>I<span class=\"nm\" data-def=\"SGN\">sgn(c<sub>c</sub>)</span>[a[c]]"
          ],
          "post": [
           "0 ≤ c ∧ c &lt; 6 ∧ 0 ≤ 0 ∧ 0 ≤ 2 ∧ 6 − (c + 1) &lt; z3 ∧ c + 1 ≤ 6",
           "I"
          ],
          "prog": "<span class=\"nm\" data-def=\"SGN\">sgn(c<sub>c</sub>)</span>[a[c]]",
          "lines": [
           9
          ],
          "kids": []
         },
         {
          "id": "n54_ass",
          "rule": "Ass",
          "status": "rule",
          "note": "",
          "pre": [
           "0 ≤ c ∧ c &lt; 6 ∧ 0 ≤ 0 ∧ 0 ≤ 2 ∧ 6 − (c + 1) &lt; z3 ∧ c + 1 ≤ 6",
           "I"
          ],
          "post": [
           "0 ≤ c ∧ c &lt; 6 ∧ 0 ≤ i ∧ i ≤ 2 ∧ 6 − (c + 1) &lt; z3 ∧ c + 1 ≤ 6",
           "I"
          ],
          "prog": "i := 0",
          "lines": [
           10
          ],
          "marks": {
           "pre": [
            "0 ≤ c ∧ c &lt; 6 ∧ 0 ≤ <span class=\"sb\">0</span> ∧ <span class=\"sb\">0</span> ≤ 2 ∧ 6 − (c + 1) &lt; z3 ∧ c + 1 ≤ 6",
            "I"
           ],
           "post": [
            "0 ≤ c ∧ c &lt; 6 ∧ 0 ≤ <span class=\"sbx\">i</span> ∧ <span class=\"sbx\">i</span> ≤ 2 ∧ 6 − (c + 1) &lt; z3 ∧ c + 1 ≤ 6",
            "I"
           ],
           "subst": "[<span class=\"sb\">0</span>/<span class=\"sbx\">i</span>]"
          },
          "kids": []
         },
         {
          "id": "n53_conseq",
          "rule": "Conseq",
          "status": "rule",
          "note": "",
          "pre": [
           "0 ≤ c ∧ c &lt; 6 ∧ 0 ≤ i ∧ i ≤ 2 ∧ 6 − (c + 1) &lt; z3 ∧ c + 1 ≤ 6",
           "I"
          ],
          "post": [
           "6 − (c + 1) &lt; z3 ∧ c + 1 ≤ 6",
           "I"
          ],
          "prog": "<b>while</b> i &lt; 2 <b>do</b> <span class=\"sub\"><span class=\"nm\" data-def=\"CP\">C-(P<sub>c</sub>)<sub>i</sub></span>[a[c], s[i]]; i := i + 1</span> <b>od</b>",
          "lines": [
           11,
           12,
           13,
           14
          ],
          "kids": [
           {
            "id": "n51_looptot",
            "rule": "Loop-tot",
            "status": "rule",
            "note": "",
            "pre": [
             "0 ≤ c ∧ c &lt; 6 ∧ 0 ≤ i ∧ i ≤ 2 ∧ 6 − (c + 1) &lt; z3 ∧ c + 1 ≤ 6",
             "I"
            ],
            "post": [
             "0 ≤ c ∧ c &lt; 6 ∧ 0 ≤ i ∧ i ≤ 2 ∧ 6 − (c + 1) &lt; z3 ∧ c + 1 ≤ 6 ∧ ¬(i &lt; 2)",
             "I"
            ],
            "prog": "<b>while</b> i &lt; 2 <b>do</b> <span class=\"sub\"><span class=\"nm\" data-def=\"CP\">C-(P<sub>c</sub>)<sub>i</sub></span>[a[c], s[i]]; i := i + 1</span> <b>od</b>",
            "lines": [
             11,
             12,
             13,
             14
            ],
            "kids": [
             {
              "id": "n44_seqconseq",
              "rule": "Seq + Conseq",
              "status": "rule",
              "note": "",
              "pre": [
               "0 ≤ c ∧ c &lt; 6 ∧ 0 ≤ i ∧ i ≤ 2 ∧ 6 − (c + 1) &lt; z3 ∧ c + 1 ≤ 6 ∧ i &lt; 2",
               "I"
              ],
              "post": [
               "0 ≤ c ∧ c &lt; 6 ∧ 0 ≤ i ∧ i ≤ 2 ∧ 6 − (c + 1) &lt; z3 ∧ c + 1 ≤ 6",
               "I"
              ],
              "prog": "<span class=\"nm\" data-def=\"CP\">C-(P<sub>c</sub>)<sub>i</sub></span>[a[c], s[i]]; i := i + 1",
              "lines": [
               12,
               13
              ],
              "kids": [
               {
                "id": "n43_ent",
                "rule": "Conseq",
                "status": "tested",
                "note": "classical: Z3; quantum: numeric only: 256-dimensional, 3 random samples in each of 12 classical state(s), floating point (lowest eigenvalue 0.0e+00)",
                "entail": true,
                "lhs": [
                 "0 ≤ c ∧ c &lt; 6 ∧ 0 ≤ i ∧ i ≤ 2 ∧ 6 − (c + 1) &lt; z3 ∧ c + 1 ≤ 6 ∧ i &lt; 2",
                 "I"
                ],
                "rhs": [
                 "0 ≤ c ∧ c &lt; 6 ∧ 0 ≤ i + 1 ∧ i + 1 ≤ 2 ∧ 6 − (c + 1) &lt; z3 ∧ c + 1 ≤ 6",
                 "<span class=\"nm\" data-def=\"CP\">C-(P<sub>c</sub>)<sub>i</sub></span>[a[c], s[i]]<sup>†</sup>I<span class=\"nm\" data-def=\"CP\">C-(P<sub>c</sub>)<sub>i</sub></span>[a[c], s[i]]"
                ],
                "lines": [],
                "kids": []
               },
               {
                "id": "n41_uni",
                "rule": "Uni",
                "status": "rule",
                "note": "",
                "pre": [
                 "0 ≤ c ∧ c &lt; 6 ∧ 0 ≤ i + 1 ∧ i + 1 ≤ 2 ∧ 6 − (c + 1) &lt; z3 ∧ c + 1 ≤ 6",
                 "<span class=\"nm\" data-def=\"CP\">C-(P<sub>c</sub>)<sub>i</sub></span>[a[c], s[i]]<sup>†</sup>I<span class=\"nm\" data-def=\"CP\">C-(P<sub>c</sub>)<sub>i</sub></span>[a[c], s[i]]"
                ],
                "post": [
                 "0 ≤ c ∧ c &lt; 6 ∧ 0 ≤ i + 1 ∧ i + 1 ≤ 2 ∧ 6 − (c + 1) &lt; z3 ∧ c + 1 ≤ 6",
                 "I"
                ],
                "prog": "<span class=\"nm\" data-def=\"CP\">C-(P<sub>c</sub>)<sub>i</sub></span>[a[c], s[i]]",
                "lines": [
                 12
                ],
                "kids": []
               },
               {
                "id": "n40_ass",
                "rule": "Ass",
                "status": "rule",
                "note": "",
                "pre": [
                 "0 ≤ c ∧ c &lt; 6 ∧ 0 ≤ i + 1 ∧ i + 1 ≤ 2 ∧ 6 − (c + 1) &lt; z3 ∧ c + 1 ≤ 6",
                 "I"
                ],
                "post": [
                 "0 ≤ c ∧ c &lt; 6 ∧ 0 ≤ i ∧ i ≤ 2 ∧ 6 − (c + 1) &lt; z3 ∧ c + 1 ≤ 6",
                 "I"
                ],
                "prog": "i := i + 1",
                "lines": [
                 13
                ],
                "marks": {
                 "pre": [
                  "0 ≤ c ∧ c &lt; 6 ∧ 0 ≤ <span class=\"sb\">i + 1</span> ∧ <span class=\"sb\">i + 1</span> ≤ 2 ∧ 6 − (c + 1) &lt; z3 ∧ c + 1 ≤ 6",
                  "I"
                 ],
                 "post": [
                  "0 ≤ c ∧ c &lt; 6 ∧ 0 ≤ <span class=\"sbx\">i</span> ∧ <span class=\"sbx\">i</span> ≤ 2 ∧ 6 − (c + 1) &lt; z3 ∧ c + 1 ≤ 6",
                  "I"
                 ],
                 "subst": "[<span class=\"sb\">i + 1</span>/<span class=\"sbx\">i</span>]"
                },
                "kids": []
               }
              ]
             },
             {
              "id": "n49_seqconseq",
              "rule": "Seq + Conseq",
              "status": "rule",
              "note": "",
              "pre": [
               "0 ≤ c ∧ c &lt; 6 ∧ 0 ≤ i ∧ i ≤ 2 ∧ 6 − (c + 1) &lt; z3 ∧ c + 1 ≤ 6 ∧ i &lt; 2 ∧ 2 − i = z4",
               "I"
              ],
              "post": [
               "2 − i &lt; z4",
               "I"
              ],
              "prog": "<span class=\"nm\" data-def=\"CP\">C-(P<sub>c</sub>)<sub>i</sub></span>[a[c], s[i]]; i := i + 1",
              "lines": [
               12,
               13
              ],
              "kids": [
               {
                "id": "n48_ent",
                "rule": "Conseq",
                "status": "tested",
                "note": "classical: Z3; quantum: numeric only: 256-dimensional, 3 random samples in each of 12 classical state(s), floating point (lowest eigenvalue 0.0e+00)",
                "entail": true,
                "lhs": [
                 "0 ≤ c ∧ c &lt; 6 ∧ 0 ≤ i ∧ i ≤ 2 ∧ 6 − (c + 1) &lt; z3 ∧ c + 1 ≤ 6 ∧ i &lt; 2 ∧ 2 − i = z4",
                 "I"
                ],
                "rhs": [
                 "2 − (i + 1) &lt; z4 ∧ i + 1 ≤ 2",
                 "<span class=\"nm\" data-def=\"CP\">C-(P<sub>c</sub>)<sub>i</sub></span>[a[c], s[i]]<sup>†</sup>I<span class=\"nm\" data-def=\"CP\">C-(P<sub>c</sub>)<sub>i</sub></span>[a[c], s[i]]"
                ],
                "lines": [],
                "kids": []
               },
               {
                "id": "n46_uni",
                "rule": "Uni",
                "status": "rule",
                "note": "",
                "pre": [
                 "2 − (i + 1) &lt; z4 ∧ i + 1 ≤ 2",
                 "<span class=\"nm\" data-def=\"CP\">C-(P<sub>c</sub>)<sub>i</sub></span>[a[c], s[i]]<sup>†</sup>I<span class=\"nm\" data-def=\"CP\">C-(P<sub>c</sub>)<sub>i</sub></span>[a[c], s[i]]"
                ],
                "post": [
                 "2 − (i + 1) &lt; z4 ∧ i + 1 ≤ 2",
                 "I"
                ],
                "prog": "<span class=\"nm\" data-def=\"CP\">C-(P<sub>c</sub>)<sub>i</sub></span>[a[c], s[i]]",
                "lines": [
                 12
                ],
                "kids": []
               },
               {
                "id": "n45_ass",
                "rule": "Ass",
                "status": "rule",
                "note": "",
                "pre": [
                 "2 − (i + 1) &lt; z4 ∧ i + 1 ≤ 2",
                 "I"
                ],
                "post": [
                 "2 − i &lt; z4",
                 "I"
                ],
                "prog": "i := i + 1",
                "lines": [
                 13
                ],
                "marks": {
                 "pre": [
                  "2 − <span class=\"sb\">(i + 1)</span> &lt; z4 ∧ <span class=\"sb\">i + 1</span> ≤ 2",
                  "I"
                 ],
                 "post": [
                  "2 − <span class=\"sbx\">i</span> &lt; z4",
                  "I"
                 ],
                 "subst": "[<span class=\"sb\">i + 1</span>/<span class=\"sbx\">i</span>]"
                },
                "kids": []
               }
              ]
             },
             {
              "id": "n50_ent",
              "rule": "arith",
              "status": "checked",
              "note": "classical: Z3; quantum: same predicate",
              "entail": true,
              "lhs": [
               "0 ≤ c ∧ c &lt; 6 ∧ 0 ≤ i ∧ i ≤ 2 ∧ 6 − (c + 1) &lt; z3 ∧ c + 1 ≤ 6",
               "I"
              ],
              "rhs": [
               "2 − i ≥ 0",
               "I"
              ],
              "lines": [],
              "kids": []
             }
            ]
           },
           {
            "id": "n52_ent",
            "rule": "Conseq",
            "status": "checked",
            "note": "classical: Z3; quantum: same predicate",
            "entail": true,
            "lhs": [
             "0 ≤ c ∧ c &lt; 6 ∧ 0 ≤ i ∧ i ≤ 2 ∧ 6 − (c + 1) &lt; z3 ∧ c + 1 ≤ 6 ∧ ¬(i &lt; 2)",
             "I"
            ],
            "rhs": [
             "6 − (c + 1) &lt; z3 ∧ c + 1 ≤ 6",
             "I"
            ],
            "lines": [],
            "kids": []
           }
          ]
         },
         {
          "id": "n39_ass",
          "rule": "Ass",
          "status": "rule",
          "note": "",
          "pre": [
           "6 − (c + 1) &lt; z3 ∧ c + 1 ≤ 6",
           "I"
          ],
          "post": [
           "6 − c &lt; z3",
           "I"
          ],
          "prog": "c := c + 1",
          "lines": [
           15
          ],
          "marks": {
           "pre": [
            "6 − <span class=\"sb\">(c + 1)</span> &lt; z3 ∧ <span class=\"sb\">c + 1</span> ≤ 6",
            "I"
           ],
           "post": [
            "6 − <span class=\"sbx\">c</span> &lt; z3",
            "I"
           ],
           "subst": "[<span class=\"sb\">c + 1</span>/<span class=\"sbx\">c</span>]"
          },
          "kids": []
         }
        ]
       },
       {
        "id": "n59_ent",
        "rule": "arith",
        "status": "checked",
        "note": "classical: Z3; quantum: same predicate",
        "entail": true,
        "lhs": [
         "0 ≤ c ∧ c ≤ 6",
         "I"
        ],
        "rhs": [
         "6 − c ≥ 0",
         "I"
        ],
        "lines": [],
        "kids": []
       }
      ]
     },
     {
      "id": "n61_ent",
      "rule": "Conseq",
      "status": "tested",
      "note": "classical: Z3; quantum: numeric only: 256-dimensional, 3 random samples in each of 1 classical state(s), floating point (lowest eigenvalue 0.0e+00)",
      "entail": true,
      "lhs": [
       "0 ≤ c ∧ c ≤ 6 ∧ ¬(c &lt; 6)",
       "|<span class=\"nm\" data-def=\"sel\">sel</span><sub>c</sub>⟩⟨⋯|"
      ],
      "rhs": [
       "0 ≤ 0 ∧ 0 ≤ 5",
       "|<span class=\"nm\" data-def=\"unprep\">unprep</span><sub>0</sub>⟩⟨⋯|"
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
     "0 ≤ 0 ∧ 0 ≤ 5",
     "|<span class=\"nm\" data-def=\"unprep\">unprep</span><sub>0</sub>⟩⟨⋯|"
    ],
    "post": [
     "0 ≤ c ∧ c ≤ 5",
     "|<span class=\"nm\" data-def=\"unprep\">unprep</span><sub>c</sub>⟩⟨⋯|"
    ],
    "prog": "c := 0",
    "lines": [
     17
    ],
    "marks": {
     "pre": [
      "0 ≤ <span class=\"sb\">0</span> ∧ <span class=\"sb\">0</span> ≤ 5",
      "|<span class=\"nm\" data-def=\"unprep\">unprep</span><sub><span class=\"sb\">0</span></sub>⟩⟨⋯|"
     ],
     "post": [
      "0 ≤ <span class=\"sbx\">c</span> ∧ <span class=\"sbx\">c</span> ≤ 5",
      "|<span class=\"nm\" data-def=\"unprep\">unprep</span><sub><span class=\"sbx\">c</span></sub>⟩⟨⋯|"
     ],
     "subst": "[<span class=\"sb\">0</span>/<span class=\"sbx\">c</span>]"
    },
    "kids": []
   },
   {
    "id": "n17_conseq",
    "rule": "Conseq",
    "status": "rule",
    "note": "",
    "pre": [
     "0 ≤ c ∧ c ≤ 5",
     "|<span class=\"nm\" data-def=\"unprep\">unprep</span><sub>c</sub>⟩⟨⋯|"
    ],
    "post": [
     "true",
     "X[a[0]]<sup>†</sup>(<span class=\"sub\">|<span class=\"nm\" data-def=\"out\">Φ</span><sub>out</sub>⟩⟨Φ<sub>out</sub>|</span>)X[a[0]]"
    ],
    "prog": "<b>while</b> c &lt; 5 <b>do</b> <span class=\"sub\"><span class=\"nm\" data-def=\"G\">G(−θ<sub>4 − c</sub>)</span>[a[4 − c], a[5 − c]]; c := c + 1</span> <b>od</b>",
    "lines": [
     18,
     19,
     20,
     21
    ],
    "kids": [
     {
      "id": "n15_looptot",
      "rule": "Loop-tot",
      "status": "rule",
      "note": "",
      "pre": [
       "0 ≤ c ∧ c ≤ 5",
       "|<span class=\"nm\" data-def=\"unprep\">unprep</span><sub>c</sub>⟩⟨⋯|"
      ],
      "post": [
       "0 ≤ c ∧ c ≤ 5 ∧ ¬(c &lt; 5)",
       "|<span class=\"nm\" data-def=\"unprep\">unprep</span><sub>c</sub>⟩⟨⋯|"
      ],
      "prog": "<b>while</b> c &lt; 5 <b>do</b> <span class=\"sub\"><span class=\"nm\" data-def=\"G\">G(−θ<sub>4 − c</sub>)</span>[a[4 − c], a[5 − c]]; c := c + 1</span> <b>od</b>",
      "lines": [
       18,
       19,
       20,
       21
      ],
      "kids": [
       {
        "id": "n7_seqconseq",
        "rule": "Seq + Conseq",
        "status": "rule",
        "note": "",
        "pre": [
         "0 ≤ c ∧ c ≤ 5 ∧ c &lt; 5",
         "|<span class=\"nm\" data-def=\"unprep\">unprep</span><sub>c</sub>⟩⟨⋯|"
        ],
        "post": [
         "0 ≤ c ∧ c ≤ 5",
         "|<span class=\"nm\" data-def=\"unprep\">unprep</span><sub>c</sub>⟩⟨⋯|"
        ],
        "prog": "<span class=\"nm\" data-def=\"G\">G(−θ<sub>4 − c</sub>)</span>[a[4 − c], a[5 − c]]; c := c + 1",
        "lines": [
         19,
         20
        ],
        "kids": [
         {
          "id": "n6_ent",
          "rule": "Conseq",
          "status": "tested",
          "note": "classical: Z3; quantum: numeric only: 256-dimensional, 3 random samples in each of 5 classical state(s), floating point (lowest eigenvalue -2.1e-16)",
          "entail": true,
          "lhs": [
           "0 ≤ c ∧ c ≤ 5 ∧ c &lt; 5",
           "|<span class=\"nm\" data-def=\"unprep\">unprep</span><sub>c</sub>⟩⟨⋯|"
          ],
          "rhs": [
           "0 ≤ c + 1 ∧ c + 1 ≤ 5 ∧ c + 1 ≤ 6",
           "<span class=\"nm\" data-def=\"G\">G(−θ<sub>4 − c</sub>)</span>[a[4 − c], a[5 − c]]<sup>†</sup>(<span class=\"sub\">|<span class=\"nm\" data-def=\"unprep\">unprep</span><sub>c + 1</sub>⟩⟨⋯|</span>)<span class=\"nm\" data-def=\"G\">G(−θ<sub>4 − c</sub>)</span>[a[4 − c], a[5 − c]]"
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
           "0 ≤ c ∧ c ≤ 5 ∧ c &lt; 5",
           ""
          ],
          "rhs": [
           "Dist(a[4 − c], a[5 − c])",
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
           "0 ≤ c + 1 ∧ c + 1 ≤ 5 ∧ c + 1 ≤ 6",
           "<span class=\"nm\" data-def=\"G\">G(−θ<sub>4 − c</sub>)</span>[a[4 − c], a[5 − c]]<sup>†</sup>(<span class=\"sub\">|<span class=\"nm\" data-def=\"unprep\">unprep</span><sub>c + 1</sub>⟩⟨⋯|</span>)<span class=\"nm\" data-def=\"G\">G(−θ<sub>4 − c</sub>)</span>[a[4 − c], a[5 − c]]"
          ],
          "post": [
           "0 ≤ c + 1 ∧ c + 1 ≤ 5 ∧ c + 1 ≤ 6",
           "|<span class=\"nm\" data-def=\"unprep\">unprep</span><sub>c + 1</sub>⟩⟨⋯|"
          ],
          "prog": "<span class=\"nm\" data-def=\"G\">G(−θ<sub>4 − c</sub>)</span>[a[4 − c], a[5 − c]]",
          "lines": [
           19
          ],
          "kids": []
         },
         {
          "id": "n2_ass",
          "rule": "Ass",
          "status": "rule",
          "note": "",
          "pre": [
           "0 ≤ c + 1 ∧ c + 1 ≤ 5 ∧ c + 1 ≤ 6",
           "|<span class=\"nm\" data-def=\"unprep\">unprep</span><sub>c + 1</sub>⟩⟨⋯|"
          ],
          "post": [
           "0 ≤ c ∧ c ≤ 5",
           "|<span class=\"nm\" data-def=\"unprep\">unprep</span><sub>c</sub>⟩⟨⋯|"
          ],
          "prog": "c := c + 1",
          "lines": [
           20
          ],
          "marks": {
           "pre": [
            "0 ≤ <span class=\"sb\">c + 1</span> ∧ <span class=\"sb\">c + 1</span> ≤ 5 ∧ <span class=\"sb\">c + 1</span> ≤ 6",
            "|<span class=\"nm\" data-def=\"unprep\">unprep</span><sub><span class=\"sb\">c + 1</span></sub>⟩⟨⋯|"
           ],
           "post": [
            "0 ≤ <span class=\"sbx\">c</span> ∧ <span class=\"sbx\">c</span> ≤ 5",
            "|<span class=\"nm\" data-def=\"unprep\">unprep</span><sub><span class=\"sbx\">c</span></sub>⟩⟨⋯|"
           ],
           "subst": "[<span class=\"sb\">c + 1</span>/<span class=\"sbx\">c</span>]"
          },
          "kids": []
         }
        ]
       },
       {
        "id": "n13_seqconseq",
        "rule": "Seq + Conseq",
        "status": "rule",
        "note": "",
        "pre": [
         "0 ≤ c ∧ c ≤ 5 ∧ c &lt; 5 ∧ 5 − c = z1",
         "I"
        ],
        "post": [
         "5 − c &lt; z1",
         "I"
        ],
        "prog": "<span class=\"nm\" data-def=\"G\">G(−θ<sub>4 − c</sub>)</span>[a[4 − c], a[5 − c]]; c := c + 1",
        "lines": [
         19,
         20
        ],
        "kids": [
         {
          "id": "n12_ent",
          "rule": "Conseq",
          "status": "tested",
          "note": "classical: Z3; quantum: numeric only: 256-dimensional, 3 random samples in each of 5 classical state(s), floating point (lowest eigenvalue -1.2e-16)",
          "entail": true,
          "lhs": [
           "0 ≤ c ∧ c ≤ 5 ∧ c &lt; 5 ∧ 5 − c = z1",
           "I"
          ],
          "rhs": [
           "5 − (c + 1) &lt; z1 ∧ c + 1 ≤ 6",
           "<span class=\"nm\" data-def=\"G\">G(−θ<sub>4 − c</sub>)</span>[a[4 − c], a[5 − c]]<sup>†</sup>I<span class=\"nm\" data-def=\"G\">G(−θ<sub>4 − c</sub>)</span>[a[4 − c], a[5 − c]]"
          ],
          "lines": [],
          "kids": []
         },
         {
          "id": "n11_dist",
          "rule": "Dist",
          "status": "checked",
          "note": "different qubits: Z3",
          "entail": true,
          "lhs": [
           "0 ≤ c ∧ c ≤ 5 ∧ c &lt; 5 ∧ 5 − c = z1",
           ""
          ],
          "rhs": [
           "Dist(a[4 − c], a[5 − c])",
           ""
          ],
          "lines": [],
          "kids": []
         },
         {
          "id": "n9_uni",
          "rule": "Uni",
          "status": "rule",
          "note": "",
          "pre": [
           "5 − (c + 1) &lt; z1 ∧ c + 1 ≤ 6",
           "<span class=\"nm\" data-def=\"G\">G(−θ<sub>4 − c</sub>)</span>[a[4 − c], a[5 − c]]<sup>†</sup>I<span class=\"nm\" data-def=\"G\">G(−θ<sub>4 − c</sub>)</span>[a[4 − c], a[5 − c]]"
          ],
          "post": [
           "5 − (c + 1) &lt; z1 ∧ c + 1 ≤ 6",
           "I"
          ],
          "prog": "<span class=\"nm\" data-def=\"G\">G(−θ<sub>4 − c</sub>)</span>[a[4 − c], a[5 − c]]",
          "lines": [
           19
          ],
          "kids": []
         },
         {
          "id": "n8_ass",
          "rule": "Ass",
          "status": "rule",
          "note": "",
          "pre": [
           "5 − (c + 1) &lt; z1 ∧ c + 1 ≤ 6",
           "I"
          ],
          "post": [
           "5 − c &lt; z1",
           "I"
          ],
          "prog": "c := c + 1",
          "lines": [
           20
          ],
          "marks": {
           "pre": [
            "5 − <span class=\"sb\">(c + 1)</span> &lt; z1 ∧ <span class=\"sb\">c + 1</span> ≤ 6",
            "I"
           ],
           "post": [
            "5 − <span class=\"sbx\">c</span> &lt; z1",
            "I"
           ],
           "subst": "[<span class=\"sb\">c + 1</span>/<span class=\"sbx\">c</span>]"
          },
          "kids": []
         }
        ]
       },
       {
        "id": "n14_ent",
        "rule": "arith",
        "status": "checked",
        "note": "classical: Z3; quantum: same predicate",
        "entail": true,
        "lhs": [
         "0 ≤ c ∧ c ≤ 5",
         "I"
        ],
        "rhs": [
         "5 − c ≥ 0",
         "I"
        ],
        "lines": [],
        "kids": []
       }
      ]
     },
     {
      "id": "n16_ent",
      "rule": "Conseq",
      "status": "tested",
      "note": "classical: Z3; quantum: numeric only: 256-dimensional, 3 random samples in each of 1 classical state(s), floating point (lowest eigenvalue 0.0e+00)",
      "entail": true,
      "lhs": [
       "0 ≤ c ∧ c ≤ 5 ∧ ¬(c &lt; 5)",
       "|<span class=\"nm\" data-def=\"unprep\">unprep</span><sub>c</sub>⟩⟨⋯|"
      ],
      "rhs": [
       "true",
       "X[a[0]]<sup>†</sup>(<span class=\"sub\">|<span class=\"nm\" data-def=\"out\">Φ</span><sub>out</sub>⟩⟨Φ<sub>out</sub>|</span>)X[a[0]]"
      ],
      "lines": [],
      "kids": []
     }
    ]
   },
   {
    "id": "n1_uni",
    "rule": "Uni",
    "status": "rule",
    "note": "",
    "pre": [
     "true",
     "X[a[0]]<sup>†</sup>(<span class=\"sub\">|<span class=\"nm\" data-def=\"out\">Φ</span><sub>out</sub>⟩⟨Φ<sub>out</sub>|</span>)X[a[0]]"
    ],
    "post": [
     "true",
     "|<span class=\"nm\" data-def=\"out\">Φ</span><sub>out</sub>⟩⟨Φ<sub>out</sub>|"
    ],
    "prog": "X[a[0]]",
    "lines": [
     22
    ],
    "kids": []
   }
  ]
 },
 "counts": {
  "rule": 48,
  "tested": 15,
  "checked": 10
 },
 "matrixNotes": [
  "Predicate Mid: Hermitian, positive semidefinite and at most I only tested on random samples (numeric evidence), 3 samples, for Mid(0, 0), Mid(0, 1), Mid(0, 2), Mid(1, 0) and 14 more.",
  "Predicate Post: Hermitian, positive semidefinite and at most I only tested on random samples (numeric evidence), 3 samples.",
  "Predicate Pre: Hermitian, positive semidefinite and at most I only tested on random samples (numeric evidence), 3 samples.",
  "Predicate Prep: Hermitian, positive semidefinite and at most I only tested on random samples (numeric evidence), 3 samples, for Prep(0), Prep(1), Prep(2), Prep(3) and 2 more.",
  "Predicate Sel: Hermitian, positive semidefinite and at most I only tested on random samples (numeric evidence), 3 samples, for Sel(0), Sel(1), Sel(2), Sel(3) and 3 more.",
  "Predicate Unprep: Hermitian, positive semidefinite and at most I only tested on random samples (numeric evidence), 3 samples, for Unprep(0), Unprep(1), Unprep(2), Unprep(3) and 2 more.",
  "Gate CP: unitary only tested on random samples (numeric evidence), 3 samples, for CP(0, 0), CP(0, 1), CP(1, 0), CP(1, 1) and 8 more.",
  "Gate G: unitary only tested on random samples (numeric evidence), 3 samples, for G(0), G(1), G(2), G(3) and 1 more.",
  "Gate GI: unitary only tested on random samples (numeric evidence), 3 samples, for GI(0), GI(1), GI(2), GI(3) and 1 more.",
  "Gate SGN: unitary only tested on random samples (numeric evidence), 3 samples, for SGN(0), SGN(1), SGN(2), SGN(3) and 2 more.",
  "Gate X: unitary only tested in floating point (numeric evidence).",
  "Γ column: the rule for each gate is chosen on random samples of its matrix, so the loci and types are tested, not proved."
 ],
 "statesNote": "not simulated: 8 qubits",
 "types": {
  "rows": {
   "pre": {
    "gamma": [
     [
      [
       "s[0]",
       "s[1]"
      ],
      "EN",
      null
     ],
     [
      [
       "a[0]"
      ],
      "Nor",
      null
     ],
     [
      [
       "a[1]"
      ],
      "Nor",
      null
     ],
     [
      [
       "a[2]"
      ],
      "Nor",
      null
     ],
     [
      [
       "a[3]"
      ],
      "Nor",
      null
     ],
     [
      [
       "a[4]"
      ],
      "Nor",
      null
     ],
     [
      [
       "a[5]"
      ],
      "Nor",
      null
     ]
    ]
   },
   "1": {
    "gamma": [
     [
      [
       "s[0]",
       "s[1]"
      ],
      "EN",
      null
     ],
     [
      [
       "a[0]"
      ],
      "Nor",
      null
     ],
     [
      [
       "a[1]"
      ],
      "Nor",
      null
     ],
     [
      [
       "a[2]"
      ],
      "Nor",
      null
     ],
     [
      [
       "a[3]"
      ],
      "Nor",
      null
     ],
     [
      [
       "a[4]"
      ],
      "Nor",
      null
     ],
     [
      [
       "a[5]"
      ],
      "Nor",
      null
     ]
    ],
    "rule": [
     "G-One"
    ],
    "why": [
     "a[0] stays Nor"
    ]
   },
   "2": {
    "gamma": [
     [
      [
       "s[0]",
       "s[1]"
      ],
      "EN",
      null
     ],
     [
      [
       "a[0]"
      ],
      "Nor",
      null
     ],
     [
      [
       "a[1]"
      ],
      "Nor",
      null
     ],
     [
      [
       "a[2]"
      ],
      "Nor",
      null
     ],
     [
      [
       "a[3]"
      ],
      "Nor",
      null
     ],
     [
      [
       "a[4]"
      ],
      "Nor",
      null
     ],
     [
      [
       "a[5]"
      ],
      "Nor",
      null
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
   "3": {
    "gamma": [
     [
      [
       "s[0]",
       "s[1]"
      ],
      "EN",
      null
     ],
     [
      [
       "a[0]"
      ],
      "Nor",
      null
     ],
     [
      [
       "a[1]"
      ],
      "Nor",
      null
     ],
     [
      [
       "a[2]"
      ],
      "Nor",
      null
     ],
     [
      [
       "a[3]"
      ],
      "Nor",
      null
     ],
     [
      [
       "a[4]"
      ],
      "Nor",
      null
     ],
     [
      [
       "a[5]"
      ],
      "Nor",
      null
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
   "4": {
    "gamma": [
     [
      [
       "s[0]",
       "s[1]"
      ],
      "EN",
      null
     ],
     [
      [
       "a[0]",
       "a[1]"
      ],
      "EN",
      null
     ],
     [
      [
       "a[2]"
      ],
      "Nor",
      null
     ],
     [
      [
       "a[3]"
      ],
      "Nor",
      null
     ],
     [
      [
       "a[4]"
      ],
      "Nor",
      null
     ],
     [
      [
       "a[5]"
      ],
      "Nor",
      null
     ]
    ],
    "env": {
     "c": 0
    },
    "rule": [
     "G-Merge"
    ],
    "why": [
     "no case above applies to a[0], a[1], so their loci merge into one EN locus"
    ],
    "merge": [
     "a[0]",
     "a[1]"
    ]
   },
   "5": {
    "gamma": [
     [
      [
       "s[0]",
       "s[1]"
      ],
      "EN",
      null
     ],
     [
      [
       "a[0]",
       "a[1]"
      ],
      "EN",
      null
     ],
     [
      [
       "a[2]"
      ],
      "Nor",
      null
     ],
     [
      [
       "a[3]"
      ],
      "Nor",
      null
     ],
     [
      [
       "a[4]"
      ],
      "Nor",
      null
     ],
     [
      [
       "a[5]"
      ],
      "Nor",
      null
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
   "6": {
    "gamma": [
     [
      [
       "s[0]",
       "s[1]"
      ],
      "EN",
      null
     ],
     [
      [
       "a[0]",
       "a[1]",
       "a[2]",
       "a[3]",
       "a[4]",
       "a[5]"
      ],
      "EN",
      null
     ]
    ],
    "env": {
     "c": 5
    }
   },
   "7": {
    "gamma": [
     [
      [
       "s[0]",
       "s[1]"
      ],
      "EN",
      null
     ],
     [
      [
       "a[0]",
       "a[1]",
       "a[2]",
       "a[3]",
       "a[4]",
       "a[5]"
      ],
      "EN",
      null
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
   "8": {
    "gamma": [
     [
      [
       "s[0]",
       "s[1]"
      ],
      "EN",
      null
     ],
     [
      [
       "a[0]",
       "a[1]",
       "a[2]",
       "a[3]",
       "a[4]",
       "a[5]"
      ],
      "EN",
      null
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
   "9": {
    "gamma": [
     [
      [
       "s[0]",
       "s[1]"
      ],
      "EN",
      null
     ],
     [
      [
       "a[0]",
       "a[1]",
       "a[2]",
       "a[3]",
       "a[4]",
       "a[5]"
      ],
      "EN",
      null
     ]
    ],
    "env": {
     "c": 0
    },
    "rule": [
     "G-One"
    ],
    "why": [
     "a one-qubit gate on a[0] leaves its EN locus as it is"
    ]
   },
   "10": {
    "gamma": [
     [
      [
       "s[0]",
       "s[1]"
      ],
      "EN",
      null
     ],
     [
      [
       "a[0]",
       "a[1]",
       "a[2]",
       "a[3]",
       "a[4]",
       "a[5]"
      ],
      "EN",
      null
     ]
    ],
    "env": {
     "c": 0,
     "i": 0
    },
    "rule": [
     "T-Assign"
    ],
    "why": []
   },
   "11": {
    "gamma": [
     [
      [
       "s[0]",
       "s[1]"
      ],
      "EN",
      null
     ],
     [
      [
       "a[0]",
       "a[1]",
       "a[2]",
       "a[3]",
       "a[4]",
       "a[5]"
      ],
      "EN",
      null
     ]
    ],
    "env": {
     "c": 0,
     "i": 0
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
       "s[0]",
       "s[1]",
       "a[0]",
       "a[1]",
       "a[2]",
       "a[3]",
       "a[4]",
       "a[5]"
      ],
      "EN",
      null
     ]
    ],
    "env": {
     "c": 0,
     "i": 0
    },
    "rule": [
     "G-Merge"
    ],
    "why": [
     "no case above applies to a[0], s[0], so their loci merge into one EN locus"
    ],
    "merge": [
     "s[0]",
     "s[1]",
     "a[0]",
     "a[1]",
     "a[2]",
     "a[3]",
     "a[4]",
     "a[5]"
    ]
   },
   "13": {
    "gamma": [
     [
      [
       "s[0]",
       "s[1]",
       "a[0]",
       "a[1]",
       "a[2]",
       "a[3]",
       "a[4]",
       "a[5]"
      ],
      "EN",
      null
     ]
    ],
    "env": {
     "c": 0,
     "i": 1
    },
    "rule": [
     "T-Assign"
    ],
    "why": []
   },
   "14": {
    "gamma": [
     [
      [
       "s[0]",
       "s[1]",
       "a[0]",
       "a[1]",
       "a[2]",
       "a[3]",
       "a[4]",
       "a[5]"
      ],
      "EN",
      null
     ]
    ],
    "env": {
     "c": 0,
     "i": 2
    }
   },
   "15": {
    "gamma": [
     [
      [
       "s[0]",
       "s[1]",
       "a[0]",
       "a[1]",
       "a[2]",
       "a[3]",
       "a[4]",
       "a[5]"
      ],
      "EN",
      null
     ]
    ],
    "env": {
     "c": 1,
     "i": 2
    },
    "rule": [
     "T-Assign"
    ],
    "why": []
   },
   "16": {
    "gamma": [
     [
      [
       "s[0]",
       "s[1]",
       "a[0]",
       "a[1]",
       "a[2]",
       "a[3]",
       "a[4]",
       "a[5]"
      ],
      "EN",
      null
     ]
    ],
    "env": {
     "c": 6,
     "i": 2
    }
   },
   "17": {
    "gamma": [
     [
      [
       "s[0]",
       "s[1]",
       "a[0]",
       "a[1]",
       "a[2]",
       "a[3]",
       "a[4]",
       "a[5]"
      ],
      "EN",
      null
     ]
    ],
    "env": {
     "c": 0,
     "i": 2
    },
    "rule": [
     "T-Assign"
    ],
    "why": []
   },
   "18": {
    "gamma": [
     [
      [
       "s[0]",
       "s[1]",
       "a[0]",
       "a[1]",
       "a[2]",
       "a[3]",
       "a[4]",
       "a[5]"
      ],
      "EN",
      null
     ]
    ],
    "env": {
     "c": 0,
     "i": 2
    },
    "rule": [
     "T-While"
    ],
    "why": []
   },
   "19": {
    "gamma": [
     [
      [
       "s[0]",
       "s[1]",
       "a[0]",
       "a[1]",
       "a[2]",
       "a[3]",
       "a[4]",
       "a[5]"
      ],
      "EN",
      null
     ]
    ],
    "env": {
     "c": 0,
     "i": 2
    },
    "rule": [
     "G-Merge"
    ],
    "why": [
     "no case above applies to a[4], a[5], so their loci merge into one EN locus"
    ]
   },
   "20": {
    "gamma": [
     [
      [
       "s[0]",
       "s[1]",
       "a[0]",
       "a[1]",
       "a[2]",
       "a[3]",
       "a[4]",
       "a[5]"
      ],
      "EN",
      null
     ]
    ],
    "env": {
     "c": 1,
     "i": 2
    },
    "rule": [
     "T-Assign"
    ],
    "why": []
   },
   "21": {
    "gamma": [
     [
      [
       "s[0]",
       "s[1]",
       "a[0]",
       "a[1]",
       "a[2]",
       "a[3]",
       "a[4]",
       "a[5]"
      ],
      "EN",
      null
     ]
    ],
    "env": {
     "c": 5,
     "i": 2
    }
   },
   "22": {
    "gamma": [
     [
      [
       "s[0]",
       "s[1]",
       "a[0]",
       "a[1]",
       "a[2]",
       "a[3]",
       "a[4]",
       "a[5]"
      ],
      "EN",
      null
     ]
    ],
    "env": {
     "c": 5,
     "i": 2
    },
    "rule": [
     "G-One"
    ],
    "why": [
     "a one-qubit gate on a[0] leaves its EN locus as it is"
    ]
   },
   "post": {
    "gamma": [
     [
      [
       "s[0]",
       "s[1]",
       "a[0]",
       "a[1]",
       "a[2]",
       "a[3]",
       "a[4]",
       "a[5]"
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
   "7": "6",
   "8": "7",
   "9": "8",
   "10": "9",
   "11": "10",
   "12": "11",
   "13": "12",
   "15": "14",
   "17": "16",
   "18": "17",
   "19": "18",
   "20": "19",
   "22": "21"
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
  "input": "the precondition",
  "byEnv": {
   "3": [
    {
     "env": {
      "c": 0
     },
     "gamma": [
      [
       [
        "s[0]",
        "s[1]"
       ],
       "EN",
       null
      ],
      [
       [
        "a[0]"
       ],
       "Nor",
       null
      ],
      [
       [
        "a[1]"
       ],
       "Nor",
       null
      ],
      [
       [
        "a[2]"
       ],
       "Nor",
       null
      ],
      [
       [
        "a[3]"
       ],
       "Nor",
       null
      ],
      [
       [
        "a[4]"
       ],
       "Nor",
       null
      ],
      [
       [
        "a[5]"
       ],
       "Nor",
       null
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
        "s[0]",
        "s[1]"
       ],
       "EN",
       null
      ],
      [
       [
        "a[0]",
        "a[1]"
       ],
       "EN",
       null
      ],
      [
       [
        "a[2]"
       ],
       "Nor",
       null
      ],
      [
       [
        "a[3]"
       ],
       "Nor",
       null
      ],
      [
       [
        "a[4]"
       ],
       "Nor",
       null
      ],
      [
       [
        "a[5]"
       ],
       "Nor",
       null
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
        "s[0]",
        "s[1]"
       ],
       "EN",
       null
      ],
      [
       [
        "a[0]",
        "a[1]",
        "a[2]"
       ],
       "EN",
       null
      ],
      [
       [
        "a[3]"
       ],
       "Nor",
       null
      ],
      [
       [
        "a[4]"
       ],
       "Nor",
       null
      ],
      [
       [
        "a[5]"
       ],
       "Nor",
       null
      ]
     ],
     "rule": [
      "T-While"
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
        "s[0]",
        "s[1]"
       ],
       "EN",
       null
      ],
      [
       [
        "a[0]",
        "a[1]",
        "a[2]",
        "a[3]"
       ],
       "EN",
       null
      ],
      [
       [
        "a[4]"
       ],
       "Nor",
       null
      ],
      [
       [
        "a[5]"
       ],
       "Nor",
       null
      ]
     ],
     "rule": [
      "T-While"
     ],
     "why": []
    },
    {
     "env": {
      "c": 4
     },
     "gamma": [
      [
       [
        "s[0]",
        "s[1]"
       ],
       "EN",
       null
      ],
      [
       [
        "a[0]",
        "a[1]",
        "a[2]",
        "a[3]",
        "a[4]"
       ],
       "EN",
       null
      ],
      [
       [
        "a[5]"
       ],
       "Nor",
       null
      ]
     ],
     "rule": [
      "T-While"
     ],
     "why": []
    }
   ],
   "4": [
    {
     "env": {
      "c": 0
     },
     "gamma": [
      [
       [
        "s[0]",
        "s[1]"
       ],
       "EN",
       null
      ],
      [
       [
        "a[0]",
        "a[1]"
       ],
       "EN",
       null
      ],
      [
       [
        "a[2]"
       ],
       "Nor",
       null
      ],
      [
       [
        "a[3]"
       ],
       "Nor",
       null
      ],
      [
       [
        "a[4]"
       ],
       "Nor",
       null
      ],
      [
       [
        "a[5]"
       ],
       "Nor",
       null
      ]
     ],
     "rule": [
      "G-Merge"
     ],
     "why": [
      "no case above applies to a[0], a[1], so their loci merge into one EN locus"
     ],
     "merge": [
      "a[0]",
      "a[1]"
     ]
    },
    {
     "env": {
      "c": 1
     },
     "gamma": [
      [
       [
        "s[0]",
        "s[1]"
       ],
       "EN",
       null
      ],
      [
       [
        "a[0]",
        "a[1]",
        "a[2]"
       ],
       "EN",
       null
      ],
      [
       [
        "a[3]"
       ],
       "Nor",
       null
      ],
      [
       [
        "a[4]"
       ],
       "Nor",
       null
      ],
      [
       [
        "a[5]"
       ],
       "Nor",
       null
      ]
     ],
     "rule": [
      "G-Merge"
     ],
     "why": [
      "no case above applies to a[1], a[2], so their loci merge into one EN locus"
     ],
     "merge": [
      "a[0]",
      "a[1]",
      "a[2]"
     ]
    },
    {
     "env": {
      "c": 2
     },
     "gamma": [
      [
       [
        "s[0]",
        "s[1]"
       ],
       "EN",
       null
      ],
      [
       [
        "a[0]",
        "a[1]",
        "a[2]",
        "a[3]"
       ],
       "EN",
       null
      ],
      [
       [
        "a[4]"
       ],
       "Nor",
       null
      ],
      [
       [
        "a[5]"
       ],
       "Nor",
       null
      ]
     ],
     "rule": [
      "G-Merge"
     ],
     "why": [
      "no case above applies to a[2], a[3], so their loci merge into one EN locus"
     ],
     "merge": [
      "a[0]",
      "a[1]",
      "a[2]",
      "a[3]"
     ]
    },
    {
     "env": {
      "c": 3
     },
     "gamma": [
      [
       [
        "s[0]",
        "s[1]"
       ],
       "EN",
       null
      ],
      [
       [
        "a[0]",
        "a[1]",
        "a[2]",
        "a[3]",
        "a[4]"
       ],
       "EN",
       null
      ],
      [
       [
        "a[5]"
       ],
       "Nor",
       null
      ]
     ],
     "rule": [
      "G-Merge"
     ],
     "why": [
      "no case above applies to a[3], a[4], so their loci merge into one EN locus"
     ],
     "merge": [
      "a[0]",
      "a[1]",
      "a[2]",
      "a[3]",
      "a[4]"
     ]
    },
    {
     "env": {
      "c": 4
     },
     "gamma": [
      [
       [
        "s[0]",
        "s[1]"
       ],
       "EN",
       null
      ],
      [
       [
        "a[0]",
        "a[1]",
        "a[2]",
        "a[3]",
        "a[4]",
        "a[5]"
       ],
       "EN",
       null
      ]
     ],
     "rule": [
      "G-Merge"
     ],
     "why": [
      "no case above applies to a[4], a[5], so their loci merge into one EN locus"
     ],
     "merge": [
      "a[0]",
      "a[1]",
      "a[2]",
      "a[3]",
      "a[4]",
      "a[5]"
     ]
    }
   ],
   "5": [
    {
     "env": {
      "c": 1
     },
     "gamma": [
      [
       [
        "s[0]",
        "s[1]"
       ],
       "EN",
       null
      ],
      [
       [
        "a[0]",
        "a[1]"
       ],
       "EN",
       null
      ],
      [
       [
        "a[2]"
       ],
       "Nor",
       null
      ],
      [
       [
        "a[3]"
       ],
       "Nor",
       null
      ],
      [
       [
        "a[4]"
       ],
       "Nor",
       null
      ],
      [
       [
        "a[5]"
       ],
       "Nor",
       null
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
        "s[0]",
        "s[1]"
       ],
       "EN",
       null
      ],
      [
       [
        "a[0]",
        "a[1]",
        "a[2]"
       ],
       "EN",
       null
      ],
      [
       [
        "a[3]"
       ],
       "Nor",
       null
      ],
      [
       [
        "a[4]"
       ],
       "Nor",
       null
      ],
      [
       [
        "a[5]"
       ],
       "Nor",
       null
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
        "s[0]",
        "s[1]"
       ],
       "EN",
       null
      ],
      [
       [
        "a[0]",
        "a[1]",
        "a[2]",
        "a[3]"
       ],
       "EN",
       null
      ],
      [
       [
        "a[4]"
       ],
       "Nor",
       null
      ],
      [
       [
        "a[5]"
       ],
       "Nor",
       null
      ]
     ],
     "rule": [
      "T-Assign"
     ],
     "why": []
    },
    {
     "env": {
      "c": 4
     },
     "gamma": [
      [
       [
        "s[0]",
        "s[1]"
       ],
       "EN",
       null
      ],
      [
       [
        "a[0]",
        "a[1]",
        "a[2]",
        "a[3]",
        "a[4]"
       ],
       "EN",
       null
      ],
      [
       [
        "a[5]"
       ],
       "Nor",
       null
      ]
     ],
     "rule": [
      "T-Assign"
     ],
     "why": []
    },
    {
     "env": {
      "c": 5
     },
     "gamma": [
      [
       [
        "s[0]",
        "s[1]"
       ],
       "EN",
       null
      ],
      [
       [
        "a[0]",
        "a[1]",
        "a[2]",
        "a[3]",
        "a[4]",
        "a[5]"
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
   ],
   "8": [
    {
     "env": {
      "c": 0
     },
     "gamma": [
      [
       [
        "s[0]",
        "s[1]"
       ],
       "EN",
       null
      ],
      [
       [
        "a[0]",
        "a[1]",
        "a[2]",
        "a[3]",
        "a[4]",
        "a[5]"
       ],
       "EN",
       null
      ]
     ],
     "rule": [
      "T-While"
     ],
     "why": []
    },
    {
     "env": {
      "c": 1,
      "i": 2
     },
     "gamma": [
      [
       [
        "s[0]",
        "s[1]",
        "a[0]",
        "a[1]",
        "a[2]",
        "a[3]",
        "a[4]",
        "a[5]"
       ],
       "EN",
       null
      ]
     ],
     "rule": [
      "T-While"
     ],
     "why": []
    },
    {
     "env": {
      "c": 2,
      "i": 2
     },
     "gamma": [
      [
       [
        "s[0]",
        "s[1]",
        "a[0]",
        "a[1]",
        "a[2]",
        "a[3]",
        "a[4]",
        "a[5]"
       ],
       "EN",
       null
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
      "i": 2
     },
     "gamma": [
      [
       [
        "s[0]",
        "s[1]",
        "a[0]",
        "a[1]",
        "a[2]",
        "a[3]",
        "a[4]",
        "a[5]"
       ],
       "EN",
       null
      ]
     ],
     "rule": [
      "T-While"
     ],
     "why": []
    },
    {
     "env": {
      "c": 4,
      "i": 2
     },
     "gamma": [
      [
       [
        "s[0]",
        "s[1]",
        "a[0]",
        "a[1]",
        "a[2]",
        "a[3]",
        "a[4]",
        "a[5]"
       ],
       "EN",
       null
      ]
     ],
     "rule": [
      "T-While"
     ],
     "why": []
    },
    {
     "env": {
      "c": 5,
      "i": 2
     },
     "gamma": [
      [
       [
        "s[0]",
        "s[1]",
        "a[0]",
        "a[1]",
        "a[2]",
        "a[3]",
        "a[4]",
        "a[5]"
       ],
       "EN",
       null
      ]
     ],
     "rule": [
      "T-While"
     ],
     "why": []
    }
   ],
   "9": [
    {
     "env": {
      "c": 0
     },
     "gamma": [
      [
       [
        "s[0]",
        "s[1]"
       ],
       "EN",
       null
      ],
      [
       [
        "a[0]",
        "a[1]",
        "a[2]",
        "a[3]",
        "a[4]",
        "a[5]"
       ],
       "EN",
       null
      ]
     ],
     "rule": [
      "G-One"
     ],
     "why": [
      "a one-qubit gate on a[0] leaves its EN locus as it is"
     ]
    },
    {
     "env": {
      "c": 1,
      "i": 2
     },
     "gamma": [
      [
       [
        "s[0]",
        "s[1]",
        "a[0]",
        "a[1]",
        "a[2]",
        "a[3]",
        "a[4]",
        "a[5]"
       ],
       "EN",
       null
      ]
     ],
     "rule": [
      "G-One"
     ],
     "why": [
      "a one-qubit gate on a[1] leaves its EN locus as it is"
     ]
    },
    {
     "env": {
      "c": 2,
      "i": 2
     },
     "gamma": [
      [
       [
        "s[0]",
        "s[1]",
        "a[0]",
        "a[1]",
        "a[2]",
        "a[3]",
        "a[4]",
        "a[5]"
       ],
       "EN",
       null
      ]
     ],
     "rule": [
      "G-One"
     ],
     "why": [
      "a one-qubit gate on a[2] leaves its EN locus as it is"
     ]
    },
    {
     "env": {
      "c": 3,
      "i": 2
     },
     "gamma": [
      [
       [
        "s[0]",
        "s[1]",
        "a[0]",
        "a[1]",
        "a[2]",
        "a[3]",
        "a[4]",
        "a[5]"
       ],
       "EN",
       null
      ]
     ],
     "rule": [
      "G-One"
     ],
     "why": [
      "a one-qubit gate on a[3] leaves its EN locus as it is"
     ]
    },
    {
     "env": {
      "c": 4,
      "i": 2
     },
     "gamma": [
      [
       [
        "s[0]",
        "s[1]",
        "a[0]",
        "a[1]",
        "a[2]",
        "a[3]",
        "a[4]",
        "a[5]"
       ],
       "EN",
       null
      ]
     ],
     "rule": [
      "G-One"
     ],
     "why": [
      "a one-qubit gate on a[4] leaves its EN locus as it is"
     ]
    },
    {
     "env": {
      "c": 5,
      "i": 2
     },
     "gamma": [
      [
       [
        "s[0]",
        "s[1]",
        "a[0]",
        "a[1]",
        "a[2]",
        "a[3]",
        "a[4]",
        "a[5]"
       ],
       "EN",
       null
      ]
     ],
     "rule": [
      "G-One"
     ],
     "why": [
      "a one-qubit gate on a[5] leaves its EN locus as it is"
     ]
    }
   ],
   "10": [
    {
     "env": {
      "c": 0,
      "i": 0
     },
     "gamma": [
      [
       [
        "s[0]",
        "s[1]"
       ],
       "EN",
       null
      ],
      [
       [
        "a[0]",
        "a[1]",
        "a[2]",
        "a[3]",
        "a[4]",
        "a[5]"
       ],
       "EN",
       null
      ]
     ],
     "rule": [
      "T-Assign"
     ],
     "why": []
    },
    {
     "env": {
      "c": 1,
      "i": 0
     },
     "gamma": [
      [
       [
        "s[0]",
        "s[1]",
        "a[0]",
        "a[1]",
        "a[2]",
        "a[3]",
        "a[4]",
        "a[5]"
       ],
       "EN",
       null
      ]
     ],
     "rule": [
      "T-Assign"
     ],
     "why": []
    },
    {
     "env": {
      "c": 2,
      "i": 0
     },
     "gamma": [
      [
       [
        "s[0]",
        "s[1]",
        "a[0]",
        "a[1]",
        "a[2]",
        "a[3]",
        "a[4]",
        "a[5]"
       ],
       "EN",
       null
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
      "i": 0
     },
     "gamma": [
      [
       [
        "s[0]",
        "s[1]",
        "a[0]",
        "a[1]",
        "a[2]",
        "a[3]",
        "a[4]",
        "a[5]"
       ],
       "EN",
       null
      ]
     ],
     "rule": [
      "T-Assign"
     ],
     "why": []
    },
    {
     "env": {
      "c": 4,
      "i": 0
     },
     "gamma": [
      [
       [
        "s[0]",
        "s[1]",
        "a[0]",
        "a[1]",
        "a[2]",
        "a[3]",
        "a[4]",
        "a[5]"
       ],
       "EN",
       null
      ]
     ],
     "rule": [
      "T-Assign"
     ],
     "why": []
    },
    {
     "env": {
      "c": 5,
      "i": 0
     },
     "gamma": [
      [
       [
        "s[0]",
        "s[1]",
        "a[0]",
        "a[1]",
        "a[2]",
        "a[3]",
        "a[4]",
        "a[5]"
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
   ],
   "11": [
    {
     "env": {
      "c": 0,
      "i": 0
     },
     "gamma": [
      [
       [
        "s[0]",
        "s[1]"
       ],
       "EN",
       null
      ],
      [
       [
        "a[0]",
        "a[1]",
        "a[2]",
        "a[3]",
        "a[4]",
        "a[5]"
       ],
       "EN",
       null
      ]
     ],
     "rule": [
      "T-While"
     ],
     "why": []
    },
    {
     "env": {
      "c": 0,
      "i": 1
     },
     "gamma": [
      [
       [
        "s[0]",
        "s[1]",
        "a[0]",
        "a[1]",
        "a[2]",
        "a[3]",
        "a[4]",
        "a[5]"
       ],
       "EN",
       null
      ]
     ],
     "rule": [
      "T-While"
     ],
     "why": []
    },
    {
     "env": {
      "c": 1,
      "i": 0
     },
     "gamma": [
      [
       [
        "s[0]",
        "s[1]",
        "a[0]",
        "a[1]",
        "a[2]",
        "a[3]",
        "a[4]",
        "a[5]"
       ],
       "EN",
       null
      ]
     ],
     "rule": [
      "T-While"
     ],
     "why": []
    },
    {
     "env": {
      "c": 1,
      "i": 1
     },
     "gamma": [
      [
       [
        "s[0]",
        "s[1]",
        "a[0]",
        "a[1]",
        "a[2]",
        "a[3]",
        "a[4]",
        "a[5]"
       ],
       "EN",
       null
      ]
     ],
     "rule": [
      "T-While"
     ],
     "why": []
    },
    {
     "env": {
      "c": 2,
      "i": 0
     },
     "gamma": [
      [
       [
        "s[0]",
        "s[1]",
        "a[0]",
        "a[1]",
        "a[2]",
        "a[3]",
        "a[4]",
        "a[5]"
       ],
       "EN",
       null
      ]
     ],
     "rule": [
      "T-While"
     ],
     "why": []
    },
    {
     "env": {
      "c": 2,
      "i": 1
     },
     "gamma": [
      [
       [
        "s[0]",
        "s[1]",
        "a[0]",
        "a[1]",
        "a[2]",
        "a[3]",
        "a[4]",
        "a[5]"
       ],
       "EN",
       null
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
      "i": 0
     },
     "gamma": [
      [
       [
        "s[0]",
        "s[1]",
        "a[0]",
        "a[1]",
        "a[2]",
        "a[3]",
        "a[4]",
        "a[5]"
       ],
       "EN",
       null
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
      "i": 1
     },
     "gamma": [
      [
       [
        "s[0]",
        "s[1]",
        "a[0]",
        "a[1]",
        "a[2]",
        "a[3]",
        "a[4]",
        "a[5]"
       ],
       "EN",
       null
      ]
     ],
     "rule": [
      "T-While"
     ],
     "why": []
    },
    {
     "env": {
      "c": 4,
      "i": 0
     },
     "gamma": [
      [
       [
        "s[0]",
        "s[1]",
        "a[0]",
        "a[1]",
        "a[2]",
        "a[3]",
        "a[4]",
        "a[5]"
       ],
       "EN",
       null
      ]
     ],
     "rule": [
      "T-While"
     ],
     "why": []
    },
    {
     "env": {
      "c": 4,
      "i": 1
     },
     "gamma": [
      [
       [
        "s[0]",
        "s[1]",
        "a[0]",
        "a[1]",
        "a[2]",
        "a[3]",
        "a[4]",
        "a[5]"
       ],
       "EN",
       null
      ]
     ],
     "rule": [
      "T-While"
     ],
     "why": []
    },
    {
     "env": {
      "c": 5,
      "i": 0
     },
     "gamma": [
      [
       [
        "s[0]",
        "s[1]",
        "a[0]",
        "a[1]",
        "a[2]",
        "a[3]",
        "a[4]",
        "a[5]"
       ],
       "EN",
       null
      ]
     ],
     "rule": [
      "T-While"
     ],
     "why": []
    },
    {
     "env": {
      "c": 5,
      "i": 1
     },
     "gamma": [
      [
       [
        "s[0]",
        "s[1]",
        "a[0]",
        "a[1]",
        "a[2]",
        "a[3]",
        "a[4]",
        "a[5]"
       ],
       "EN",
       null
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
      "c": 0,
      "i": 0
     },
     "gamma": [
      [
       [
        "s[0]",
        "s[1]",
        "a[0]",
        "a[1]",
        "a[2]",
        "a[3]",
        "a[4]",
        "a[5]"
       ],
       "EN",
       null
      ]
     ],
     "rule": [
      "G-Merge"
     ],
     "why": [
      "no case above applies to a[0], s[0], so their loci merge into one EN locus"
     ],
     "merge": [
      "s[0]",
      "s[1]",
      "a[0]",
      "a[1]",
      "a[2]",
      "a[3]",
      "a[4]",
      "a[5]"
     ]
    },
    {
     "env": {
      "c": 0,
      "i": 1
     },
     "gamma": [
      [
       [
        "s[0]",
        "s[1]",
        "a[0]",
        "a[1]",
        "a[2]",
        "a[3]",
        "a[4]",
        "a[5]"
       ],
       "EN",
       null
      ]
     ],
     "rule": [
      "G-Merge"
     ],
     "why": [
      "no case above applies to a[0], s[1], so their loci merge into one EN locus"
     ]
    },
    {
     "env": {
      "c": 1,
      "i": 0
     },
     "gamma": [
      [
       [
        "s[0]",
        "s[1]",
        "a[0]",
        "a[1]",
        "a[2]",
        "a[3]",
        "a[4]",
        "a[5]"
       ],
       "EN",
       null
      ]
     ],
     "rule": [
      "G-Merge"
     ],
     "why": [
      "no case above applies to a[1], s[0], so their loci merge into one EN locus"
     ]
    },
    {
     "env": {
      "c": 1,
      "i": 1
     },
     "gamma": [
      [
       [
        "s[0]",
        "s[1]",
        "a[0]",
        "a[1]",
        "a[2]",
        "a[3]",
        "a[4]",
        "a[5]"
       ],
       "EN",
       null
      ]
     ],
     "rule": [
      "G-Perm"
     ],
     "why": [
      "the gate permutes a[1], s[1]: loci and types move with them"
     ]
    },
    {
     "env": {
      "c": 2,
      "i": 0
     },
     "gamma": [
      [
       [
        "s[0]",
        "s[1]",
        "a[0]",
        "a[1]",
        "a[2]",
        "a[3]",
        "a[4]",
        "a[5]"
       ],
       "EN",
       null
      ]
     ],
     "rule": [
      "G-Perm"
     ],
     "why": [
      "the gate permutes a[2], s[0]: loci and types move with them"
     ]
    },
    {
     "env": {
      "c": 2,
      "i": 1
     },
     "gamma": [
      [
       [
        "s[0]",
        "s[1]",
        "a[0]",
        "a[1]",
        "a[2]",
        "a[3]",
        "a[4]",
        "a[5]"
       ],
       "EN",
       null
      ]
     ],
     "rule": [
      "G-Perm"
     ],
     "why": [
      "the gate permutes a[2], s[1]: loci and types move with them"
     ]
    },
    {
     "env": {
      "c": 3,
      "i": 0
     },
     "gamma": [
      [
       [
        "s[0]",
        "s[1]",
        "a[0]",
        "a[1]",
        "a[2]",
        "a[3]",
        "a[4]",
        "a[5]"
       ],
       "EN",
       null
      ]
     ],
     "rule": [
      "G-Merge"
     ],
     "why": [
      "no case above applies to a[3], s[0], so their loci merge into one EN locus"
     ]
    },
    {
     "env": {
      "c": 3,
      "i": 1
     },
     "gamma": [
      [
       [
        "s[0]",
        "s[1]",
        "a[0]",
        "a[1]",
        "a[2]",
        "a[3]",
        "a[4]",
        "a[5]"
       ],
       "EN",
       null
      ]
     ],
     "rule": [
      "G-Perm"
     ],
     "why": [
      "the gate permutes a[3], s[1]: loci and types move with them"
     ]
    },
    {
     "env": {
      "c": 4,
      "i": 0
     },
     "gamma": [
      [
       [
        "s[0]",
        "s[1]",
        "a[0]",
        "a[1]",
        "a[2]",
        "a[3]",
        "a[4]",
        "a[5]"
       ],
       "EN",
       null
      ]
     ],
     "rule": [
      "G-Merge"
     ],
     "why": [
      "no case above applies to a[4], s[0], so their loci merge into one EN locus"
     ]
    },
    {
     "env": {
      "c": 4,
      "i": 1
     },
     "gamma": [
      [
       [
        "s[0]",
        "s[1]",
        "a[0]",
        "a[1]",
        "a[2]",
        "a[3]",
        "a[4]",
        "a[5]"
       ],
       "EN",
       null
      ]
     ],
     "rule": [
      "G-Merge"
     ],
     "why": [
      "no case above applies to a[4], s[1], so their loci merge into one EN locus"
     ]
    },
    {
     "env": {
      "c": 5,
      "i": 0
     },
     "gamma": [
      [
       [
        "s[0]",
        "s[1]",
        "a[0]",
        "a[1]",
        "a[2]",
        "a[3]",
        "a[4]",
        "a[5]"
       ],
       "EN",
       null
      ]
     ],
     "rule": [
      "G-Perm"
     ],
     "why": [
      "the gate permutes a[5], s[0]: loci and types move with them"
     ]
    },
    {
     "env": {
      "c": 5,
      "i": 1
     },
     "gamma": [
      [
       [
        "s[0]",
        "s[1]",
        "a[0]",
        "a[1]",
        "a[2]",
        "a[3]",
        "a[4]",
        "a[5]"
       ],
       "EN",
       null
      ]
     ],
     "rule": [
      "G-Merge"
     ],
     "why": [
      "no case above applies to a[5], s[1], so their loci merge into one EN locus"
     ]
    }
   ],
   "19": [
    {
     "env": {
      "c": 0,
      "i": 2
     },
     "gamma": [
      [
       [
        "s[0]",
        "s[1]",
        "a[0]",
        "a[1]",
        "a[2]",
        "a[3]",
        "a[4]",
        "a[5]"
       ],
       "EN",
       null
      ]
     ],
     "rule": [
      "G-Merge"
     ],
     "why": [
      "no case above applies to a[4], a[5], so their loci merge into one EN locus"
     ]
    },
    {
     "env": {
      "c": 1,
      "i": 2
     },
     "gamma": [
      [
       [
        "s[0]",
        "s[1]",
        "a[0]",
        "a[1]",
        "a[2]",
        "a[3]",
        "a[4]",
        "a[5]"
       ],
       "EN",
       null
      ]
     ],
     "rule": [
      "G-Merge"
     ],
     "why": [
      "no case above applies to a[3], a[4], so their loci merge into one EN locus"
     ]
    },
    {
     "env": {
      "c": 2,
      "i": 2
     },
     "gamma": [
      [
       [
        "s[0]",
        "s[1]",
        "a[0]",
        "a[1]",
        "a[2]",
        "a[3]",
        "a[4]",
        "a[5]"
       ],
       "EN",
       null
      ]
     ],
     "rule": [
      "G-Merge"
     ],
     "why": [
      "no case above applies to a[2], a[3], so their loci merge into one EN locus"
     ]
    },
    {
     "env": {
      "c": 3,
      "i": 2
     },
     "gamma": [
      [
       [
        "s[0]",
        "s[1]",
        "a[0]",
        "a[1]",
        "a[2]",
        "a[3]",
        "a[4]",
        "a[5]"
       ],
       "EN",
       null
      ]
     ],
     "rule": [
      "G-Merge"
     ],
     "why": [
      "no case above applies to a[1], a[2], so their loci merge into one EN locus"
     ]
    },
    {
     "env": {
      "c": 4,
      "i": 2
     },
     "gamma": [
      [
       [
        "s[0]",
        "s[1]",
        "a[0]",
        "a[1]",
        "a[2]",
        "a[3]",
        "a[4]",
        "a[5]"
       ],
       "EN",
       null
      ]
     ],
     "rule": [
      "G-Merge"
     ],
     "why": [
      "no case above applies to a[0], a[1], so their loci merge into one EN locus"
     ]
    }
   ]
  },
  "check": null
 },
 "group": "QEDIA"
};
