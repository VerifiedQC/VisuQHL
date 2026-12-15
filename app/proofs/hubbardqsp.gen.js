(window.QHL_EXAMPLES = window.QHL_EXAMPLES || {})["hubbardqsp"] = {
 "title": "Fermi–Hubbard QSP, 2 modes, degree 2 (QEDIA)",
 "source": [
  "c := 0;",
  "while c < 1 do",
  "  i := 0;",
  "  while i < 2 do",
  "    if (i + 1) * 2 ^ (c + 1) <= 2 then",
  "      CNOT[s[i * 2 ^ (c + 1) + 2 ^ c - 1], s[i * 2 ^ (c + 1) + 2 ^ (c + 1) - 1]]",
  "    else",
  "      skip",
  "    fi;",
  "    i := i + 1",
  "  od;",
  "  c := c + 1",
  "od;",
  "k := 0;",
  "while k < 2 do",
  "  PH(k)[a[0]];",
  "  X[a[0]];",
  "  c := 0;",
  "  while c < 5 do",
  "    G(c)[a[c], a[c + 1]];",
  "    c := c + 1",
  "  od;",
  "  c := 0;",
  "  while c < 6 do",
  "    SGN(c)[a[c]];",
  "    i := 0;",
  "    while i < 2 do",
  "      CP(c, i)[a[c], s[i]];",
  "      i := i + 1",
  "    od;",
  "    c := c + 1",
  "  od;",
  "  c := 0;",
  "  while c < 5 do",
  "    GI(4 - c)[a[4 - c], a[5 - c]];",
  "    c := c + 1",
  "  od;",
  "  X[a[0]];",
  "  Z[a[0]];",
  "  k := k + 1",
  "od"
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
  "k": [
   0,
   2
  ],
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
  "CP": "C-(P<sub>c</sub>)<sub>i</sub>: letter i of the Pauli string P<sub>c</sub> on s[i], controlled by a[c]. P = X⊗Z, X⊗I, I⊗I, Z⊗I, Z⊗Z, I⊗Z with c = t/2, −t/2, U/4, −U/4, −U/4, U/4",
  "xi": "Ξ<sub>out</sub>: QEDIA qspSt d applied to e<sub>ψ</sub> = |0⟩<sub>a</sub> ⊗ βψ, the product Π<sub>k&lt;d</sub> (Z ∘ lcu ∘ phase(φ<sub>k</sub>)) after the Bravyi–Kitaev unitary β; d = 2 here",
  "qsp": "qsp<sub>k</sub>: QEDIA qspSt, the state after the Bravyi–Kitaev prefix and k passes (the QSP loop invariant); qsp<sub>0</sub> = |0⟩<sub>a</sub> ⊗ βψ, with β the Bravyi–Kitaev unitary of QEDIA bkMat: on two qubits it maps |f<sub>0</sub>f<sub>1</sub>⟩ to |f<sub>0</sub>, f<sub>0</sub>⊕f<sub>1</sub>⟩ (matrix rows 10, 11 over GF(2))",
  "prepq": "prep<sub>k, c</sub>: pass k after its phase gate, X on a[0] and the first c Givens gates (QEDIA prepPreQ)",
  "selq": "sel<sub>k, c</sub>: pass k after PREPARE and c whole SELECT rungs (QEDIA stSel); sel<sub>k, c, i</sub>: inside rung c after its sign gate and i letters (sgnMidQ, ctrlPreQ)",
  "unprepq": "unprep<sub>k, c</sub>: pass k after SELECT and the first c inverse Givens gates (QEDIA unprepPreQ)",
  "PH": "phase(φ) = diag(1, e<sup>iφ</sup>) on a[0]; the QSP angle φ<sub>k</sub> of pass k is read from the classical store",
  "net": "N<sub>c</sub>: the first c levels of the Bravyi–Kitaev circuit as one operator on s[0], s[1] (QEDIA atOp; coherentAt c = N<sub>c</sub>ψ). N<sub>1</sub> is the whole circuit, and N<sub>1</sub> = β",
  "lev": "L<sub>c, i</sub>: the first i blocks of level c, each a CNOT when (i + 1)·2<sup>c+1</sup> ≤ 2 and the identity otherwise (QEDIA midOp; coherentMid c i = L<sub>c, i</sub>N<sub>c</sub>ψ)",
  "CNOT": "CNOT: control first; the Bravyi–Kitaev block CNOT[s[i·2<sup>c+1</sup> + 2<sup>c</sup> − 1], s[i·2<sup>c+1</sup> + 2<sup>c+1</sup> − 1]] adds the parity of the lower half-block to the block's last cell"
 },
 "program": {
  "sid": "s1",
  "line": 1,
  "node": "n261_seqconseq",
  "text": "c := 0; <b>while</b> c &lt; 1 <b>do</b> <span class=\"sub\">i := 0; <b>while</b> i &lt; 2 <b>do</b> <span class=\"sub\"><b>if</b> (i + 1)·2<sup>c + 1</sup> ≤ 2 <b>then</b> <span class=\"nm\" data-def=\"CNOT\">CNOT</span>[s[i·2<sup>c + 1</sup> + 2<sup>c</sup> − 1], s[i·2<sup>c + 1</sup> + 2<sup>c + 1</sup> − 1]] <b>else</b> <b>skip</b> <b>fi</b>; i := i + 1</span> <b>od</b>; c := c + 1</span> <b>od</b>; k := 0; <b>while</b> k &lt; 2 <b>do</b> <span class=\"sub\"><span class=\"nm\" data-def=\"PH\">phase(φ<sub>k</sub>)</span>[a[0]]; X[a[0]]; c := 0; <b>while</b> c &lt; 5 <b>do</b> <span class=\"sub\"><span class=\"nm\" data-def=\"G\">G(θ<sub>c</sub>)</span>[a[c], a[c + 1]]; c := c + 1</span> <b>od</b>; c := 0; <b>while</b> c &lt; 6 <b>do</b> <span class=\"sub\"><span class=\"nm\" data-def=\"SGN\">sgn(c<sub>c</sub>)</span>[a[c]]; i := 0; <b>while</b> i &lt; 2 <b>do</b> <span class=\"sub\"><span class=\"nm\" data-def=\"CP\">C-(P<sub>c</sub>)<sub>i</sub></span>[a[c], s[i]]; i := i + 1</span> <b>od</b>; c := c + 1</span> <b>od</b>; c := 0; <b>while</b> c &lt; 5 <b>do</b> <span class=\"sub\"><span class=\"nm\" data-def=\"G\">G(−θ<sub>4 − c</sub>)</span>[a[4 − c], a[5 − c]]; c := c + 1</span> <b>od</b>; X[a[0]]; Z[a[0]]; k := k + 1</span> <b>od</b>",
  "kind": "seq",
  "items": [
   {
    "sid": "s2",
    "line": 1,
    "node": "n258_ass",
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
    "node": "n255_looptot",
    "text": "<b>while</b> c &lt; 1 <b>do</b> <span class=\"sub\">i := 0; <b>while</b> i &lt; 2 <b>do</b> <span class=\"sub\"><b>if</b> (i + 1)·2<sup>c + 1</sup> ≤ 2 <b>then</b> <span class=\"nm\" data-def=\"CNOT\">CNOT</span>[s[i·2<sup>c + 1</sup> + 2<sup>c</sup> − 1], s[i·2<sup>c + 1</sup> + 2<sup>c + 1</sup> − 1]] <b>else</b> <b>skip</b> <b>fi</b>; i := i + 1</span> <b>od</b>; c := c + 1</span> <b>od</b>",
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
      "v": 1
     }
    },
    "condText": "c &lt; 1",
    "end": 13,
    "body": {
     "sid": "s4",
     "line": 3,
     "node": "n216_seqconseq",
     "text": "i := 0; <b>while</b> i &lt; 2 <b>do</b> <span class=\"sub\"><b>if</b> (i + 1)·2<sup>c + 1</sup> ≤ 2 <b>then</b> <span class=\"nm\" data-def=\"CNOT\">CNOT</span>[s[i·2<sup>c + 1</sup> + 2<sup>c</sup> − 1], s[i·2<sup>c + 1</sup> + 2<sup>c + 1</sup> − 1]] <b>else</b> <b>skip</b> <b>fi</b>; i := i + 1</span> <b>od</b>; c := c + 1",
     "kind": "seq",
     "items": [
      {
       "sid": "s5",
       "line": 3,
       "node": "n213_ass",
       "text": "i := 0",
       "kind": "assign",
       "x": "i",
       "e": {
        "t": "num",
        "v": 0
       }
      },
      {
       "sid": "s6",
       "line": 4,
       "node": "n210_looptot",
       "text": "<b>while</b> i &lt; 2 <b>do</b> <span class=\"sub\"><b>if</b> (i + 1)·2<sup>c + 1</sup> ≤ 2 <b>then</b> <span class=\"nm\" data-def=\"CNOT\">CNOT</span>[s[i·2<sup>c + 1</sup> + 2<sup>c</sup> − 1], s[i·2<sup>c + 1</sup> + 2<sup>c + 1</sup> − 1]] <b>else</b> <b>skip</b> <b>fi</b>; i := i + 1</span> <b>od</b>",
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
       "end": 11,
       "body": {
        "sid": "s7",
        "line": 5,
        "node": "n194_seqconseq",
        "text": "<b>if</b> (i + 1)·2<sup>c + 1</sup> ≤ 2 <b>then</b> <span class=\"nm\" data-def=\"CNOT\">CNOT</span>[s[i·2<sup>c + 1</sup> + 2<sup>c</sup> − 1], s[i·2<sup>c + 1</sup> + 2<sup>c + 1</sup> − 1]] <b>else</b> <b>skip</b> <b>fi</b>; i := i + 1",
        "kind": "seq",
        "items": [
         {
          "sid": "s8",
          "line": 5,
          "node": "n190_cond",
          "text": "<b>if</b> (i + 1)·2<sup>c + 1</sup> ≤ 2 <b>then</b> <span class=\"nm\" data-def=\"CNOT\">CNOT</span>[s[i·2<sup>c + 1</sup> + 2<sup>c</sup> − 1], s[i·2<sup>c + 1</sup> + 2<sup>c + 1</sup> − 1]] <b>else</b> <b>skip</b> <b>fi</b>",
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
              "n": "i"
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
               "n": "c"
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
            "v": 2
           }
          },
          "condText": "(i + 1)·2<sup>c + 1</sup> ≤ 2",
          "end": 9,
          "s1": {
           "sid": "s9",
           "line": 6,
           "node": "n182_uni",
           "text": "<span class=\"nm\" data-def=\"CNOT\">CNOT</span>[s[i·2<sup>c + 1</sup> + 2<sup>c</sup> − 1], s[i·2<sup>c + 1</sup> + 2<sup>c + 1</sup> − 1]]",
           "kind": "unitary",
           "gate": "CNOT",
           "qs": [
            "s[i·2^(c + 1) + 2^(c) − 1]",
            "s[i·2^(c + 1) + 2^(c + 1) − 1]"
           ],
           "dyn": true,
           "may": [
            "s[0]",
            "s[1]"
           ],
           "refs": [
            {
             "arr": "s",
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
                 "n": "i"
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
                   "n": "c"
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
                 "n": "c"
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
             "arr": "s",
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
                 "n": "i"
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
                   "n": "c"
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
                  "n": "c"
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
           "node": "n183_skip",
           "text": "<b>skip</b>",
           "kind": "skip"
          }
         },
         {
          "sid": "s11",
          "line": 10,
          "node": "n181_ass",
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
       "sid": "s12",
       "line": 12,
       "node": "n180_ass",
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
    "sid": "s13",
    "line": 14,
    "node": "n179_ass",
    "text": "k := 0",
    "kind": "assign",
    "x": "k",
    "e": {
     "t": "num",
     "v": 0
    }
   },
   {
    "sid": "s14",
    "line": 15,
    "node": "n176_looptot",
    "text": "<b>while</b> k &lt; 2 <b>do</b> <span class=\"sub\"><span class=\"nm\" data-def=\"PH\">phase(φ<sub>k</sub>)</span>[a[0]]; X[a[0]]; c := 0; <b>while</b> c &lt; 5 <b>do</b> <span class=\"sub\"><span class=\"nm\" data-def=\"G\">G(θ<sub>c</sub>)</span>[a[c], a[c + 1]]; c := c + 1</span> <b>od</b>; c := 0; <b>while</b> c &lt; 6 <b>do</b> <span class=\"sub\"><span class=\"nm\" data-def=\"SGN\">sgn(c<sub>c</sub>)</span>[a[c]]; i := 0; <b>while</b> i &lt; 2 <b>do</b> <span class=\"sub\"><span class=\"nm\" data-def=\"CP\">C-(P<sub>c</sub>)<sub>i</sub></span>[a[c], s[i]]; i := i + 1</span> <b>od</b>; c := c + 1</span> <b>od</b>; c := 0; <b>while</b> c &lt; 5 <b>do</b> <span class=\"sub\"><span class=\"nm\" data-def=\"G\">G(−θ<sub>4 − c</sub>)</span>[a[4 − c], a[5 − c]]; c := c + 1</span> <b>od</b>; X[a[0]]; Z[a[0]]; k := k + 1</span> <b>od</b>",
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
      "v": 2
     }
    },
    "condText": "k &lt; 2",
    "end": 41,
    "body": {
     "sid": "s15",
     "line": 16,
     "node": "n87_seqconseq",
     "text": "<span class=\"nm\" data-def=\"PH\">phase(φ<sub>k</sub>)</span>[a[0]]; X[a[0]]; c := 0; <b>while</b> c &lt; 5 <b>do</b> <span class=\"sub\"><span class=\"nm\" data-def=\"G\">G(θ<sub>c</sub>)</span>[a[c], a[c + 1]]; c := c + 1</span> <b>od</b>; c := 0; <b>while</b> c &lt; 6 <b>do</b> <span class=\"sub\"><span class=\"nm\" data-def=\"SGN\">sgn(c<sub>c</sub>)</span>[a[c]]; i := 0; <b>while</b> i &lt; 2 <b>do</b> <span class=\"sub\"><span class=\"nm\" data-def=\"CP\">C-(P<sub>c</sub>)<sub>i</sub></span>[a[c], s[i]]; i := i + 1</span> <b>od</b>; c := c + 1</span> <b>od</b>; c := 0; <b>while</b> c &lt; 5 <b>do</b> <span class=\"sub\"><span class=\"nm\" data-def=\"G\">G(−θ<sub>4 − c</sub>)</span>[a[4 − c], a[5 − c]]; c := c + 1</span> <b>od</b>; X[a[0]]; Z[a[0]]; k := k + 1",
     "kind": "seq",
     "items": [
      {
       "sid": "s16",
       "line": 16,
       "node": "n84_uni",
       "text": "<span class=\"nm\" data-def=\"PH\">phase(φ<sub>k</sub>)</span>[a[0]]",
       "kind": "unitary",
       "gate": "PH",
       "qs": [
        "a[0]"
       ],
       "params": [
        {
         "t": "var",
         "n": "k"
        }
       ],
       "glabel": "PH(k)"
      },
      {
       "sid": "s17",
       "line": 17,
       "node": "n83_uni",
       "text": "X[a[0]]",
       "kind": "unitary",
       "gate": "X",
       "qs": [
        "a[0]"
       ]
      },
      {
       "sid": "s18",
       "line": 18,
       "node": "n82_ass",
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
       "line": 19,
       "node": "n79_looptot",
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
       "end": 22,
       "body": {
        "sid": "s20",
        "line": 20,
        "node": "n71_seqconseq",
        "text": "<span class=\"nm\" data-def=\"G\">G(θ<sub>c</sub>)</span>[a[c], a[c + 1]]; c := c + 1",
        "kind": "seq",
        "items": [
         {
          "sid": "s21",
          "line": 20,
          "node": "n67_uni",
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
          "sid": "s22",
          "line": 21,
          "node": "n66_ass",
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
       "line": 23,
       "node": "n65_ass",
       "text": "c := 0",
       "kind": "assign",
       "x": "c",
       "e": {
        "t": "num",
        "v": 0
       }
      },
      {
       "sid": "s24",
       "line": 24,
       "node": "n62_looptot",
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
       "end": 32,
       "body": {
        "sid": "s25",
        "line": 25,
        "node": "n40_seqconseq",
        "text": "<span class=\"nm\" data-def=\"SGN\">sgn(c<sub>c</sub>)</span>[a[c]]; i := 0; <b>while</b> i &lt; 2 <b>do</b> <span class=\"sub\"><span class=\"nm\" data-def=\"CP\">C-(P<sub>c</sub>)<sub>i</sub></span>[a[c], s[i]]; i := i + 1</span> <b>od</b>; c := c + 1",
        "kind": "seq",
        "items": [
         {
          "sid": "s26",
          "line": 25,
          "node": "n37_uni",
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
          "sid": "s27",
          "line": 26,
          "node": "n36_ass",
          "text": "i := 0",
          "kind": "assign",
          "x": "i",
          "e": {
           "t": "num",
           "v": 0
          }
         },
         {
          "sid": "s28",
          "line": 27,
          "node": "n33_looptot",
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
          "end": 30,
          "body": {
           "sid": "s29",
           "line": 28,
           "node": "n26_seqconseq",
           "text": "<span class=\"nm\" data-def=\"CP\">C-(P<sub>c</sub>)<sub>i</sub></span>[a[c], s[i]]; i := i + 1",
           "kind": "seq",
           "items": [
            {
             "sid": "s30",
             "line": 28,
             "node": "n23_uni",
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
             "sid": "s31",
             "line": 29,
             "node": "n22_ass",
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
          "sid": "s32",
          "line": 31,
          "node": "n21_ass",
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
       "sid": "s33",
       "line": 33,
       "node": "n20_ass",
       "text": "c := 0",
       "kind": "assign",
       "x": "c",
       "e": {
        "t": "num",
        "v": 0
       }
      },
      {
       "sid": "s34",
       "line": 34,
       "node": "n17_looptot",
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
       "end": 37,
       "body": {
        "sid": "s35",
        "line": 35,
        "node": "n9_seqconseq",
        "text": "<span class=\"nm\" data-def=\"G\">G(−θ<sub>4 − c</sub>)</span>[a[4 − c], a[5 − c]]; c := c + 1",
        "kind": "seq",
        "items": [
         {
          "sid": "s36",
          "line": 35,
          "node": "n5_uni",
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
          "sid": "s37",
          "line": 36,
          "node": "n4_ass",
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
       "sid": "s38",
       "line": 38,
       "node": "n3_uni",
       "text": "X[a[0]]",
       "kind": "unitary",
       "gate": "X",
       "qs": [
        "a[0]"
       ]
      },
      {
       "sid": "s39",
       "line": 39,
       "node": "n2_uni",
       "text": "Z[a[0]]",
       "kind": "unitary",
       "gate": "Z",
       "qs": [
        "a[0]"
       ]
      },
      {
       "sid": "s40",
       "line": 40,
       "node": "n1_ass",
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
   }
  ]
 },
 "tree": {
  "id": "n261_seqconseq",
  "rule": "Seq + Conseq",
  "status": "rule",
  "note": "",
  "pre": [
   "true",
   "|0⟩<sub>a</sub> ⊗ |<span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨⋯|"
  ],
  "post": [
   "true",
   "|<span class=\"nm\" data-def=\"xi\">Ξ</span><sub>out</sub>⟩⟨Ξ<sub>out</sub>|"
  ],
  "prog": "c := 0; <b>while</b> c &lt; 1 <b>do</b> <span class=\"sub\">i := 0; <b>while</b> i &lt; 2 <b>do</b> <span class=\"sub\"><b>if</b> (i + 1)·2<sup>c + 1</sup> ≤ 2 <b>then</b> <span class=\"nm\" data-def=\"CNOT\">CNOT</span>[s[i·2<sup>c + 1</sup> + 2<sup>c</sup> − 1], s[i·2<sup>c + 1</sup> + 2<sup>c + 1</sup> − 1]] <b>else</b> <b>skip</b> <b>fi</b>; i := i + 1</span> <b>od</b>; c := c + 1</span> <b>od</b>; k := 0; <b>while</b> k &lt; 2 <b>do</b> <span class=\"sub\"><span class=\"nm\" data-def=\"PH\">phase(φ<sub>k</sub>)</span>[a[0]]; X[a[0]]; c := 0; <b>while</b> c &lt; 5 <b>do</b> <span class=\"sub\"><span class=\"nm\" data-def=\"G\">G(θ<sub>c</sub>)</span>[a[c], a[c + 1]]; c := c + 1</span> <b>od</b>; c := 0; <b>while</b> c &lt; 6 <b>do</b> <span class=\"sub\"><span class=\"nm\" data-def=\"SGN\">sgn(c<sub>c</sub>)</span>[a[c]]; i := 0; <b>while</b> i &lt; 2 <b>do</b> <span class=\"sub\"><span class=\"nm\" data-def=\"CP\">C-(P<sub>c</sub>)<sub>i</sub></span>[a[c], s[i]]; i := i + 1</span> <b>od</b>; c := c + 1</span> <b>od</b>; c := 0; <b>while</b> c &lt; 5 <b>do</b> <span class=\"sub\"><span class=\"nm\" data-def=\"G\">G(−θ<sub>4 − c</sub>)</span>[a[4 − c], a[5 − c]]; c := c + 1</span> <b>od</b>; X[a[0]]; Z[a[0]]; k := k + 1</span> <b>od</b>",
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
   25,
   26,
   27,
   28,
   29,
   30,
   31,
   32,
   33,
   34,
   35,
   36,
   37,
   38,
   39,
   40,
   41
  ],
  "kids": [
   {
    "id": "n260_ent",
    "rule": "Conseq",
    "status": "tested",
    "note": "classical: Z3; quantum: numeric only: 256-dimensional, 3 random samples in each of 1 classical state(s), floating point (lowest eigenvalue 0.0e+00)",
    "entail": true,
    "lhs": [
     "true",
     "|0⟩<sub>a</sub> ⊗ |<span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨⋯|"
    ],
    "rhs": [
     "0 ≤ 0 ∧ 0 ≤ 1",
     "|0⟩<sub>a</sub> ⊗ |<span class=\"nm\" data-def=\"net\">N</span><sub>0</sub><span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨⋯|"
    ],
    "lines": [],
    "kids": []
   },
   {
    "id": "n258_ass",
    "rule": "Ass",
    "status": "rule",
    "note": "",
    "pre": [
     "0 ≤ 0 ∧ 0 ≤ 1",
     "|0⟩<sub>a</sub> ⊗ |<span class=\"nm\" data-def=\"net\">N</span><sub>0</sub><span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨⋯|"
    ],
    "post": [
     "0 ≤ c ∧ c ≤ 1",
     "|0⟩<sub>a</sub> ⊗ |<span class=\"nm\" data-def=\"net\">N</span><sub>c</sub><span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨⋯|"
    ],
    "prog": "c := 0",
    "lines": [
     1
    ],
    "marks": {
     "pre": [
      "0 ≤ <span class=\"sb\">0</span> ∧ <span class=\"sb\">0</span> ≤ 1",
      "|0⟩<sub>a</sub> ⊗ |<span class=\"nm\" data-def=\"net\">N</span><sub><span class=\"sb\">0</span></sub><span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨⋯|"
     ],
     "post": [
      "0 ≤ <span class=\"sbx\">c</span> ∧ <span class=\"sbx\">c</span> ≤ 1",
      "|0⟩<sub>a</sub> ⊗ |<span class=\"nm\" data-def=\"net\">N</span><sub><span class=\"sbx\">c</span></sub><span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨⋯|"
     ],
     "subst": "[<span class=\"sb\">0</span>/<span class=\"sbx\">c</span>]"
    },
    "kids": []
   },
   {
    "id": "n257_conseq",
    "rule": "Conseq",
    "status": "rule",
    "note": "",
    "pre": [
     "0 ≤ c ∧ c ≤ 1",
     "|0⟩<sub>a</sub> ⊗ |<span class=\"nm\" data-def=\"net\">N</span><sub>c</sub><span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨⋯|"
    ],
    "post": [
     "0 ≤ 0 ∧ 0 ≤ 2",
     "|<span class=\"nm\" data-def=\"qsp\">qsp</span><sub>0</sub>⟩⟨⋯|"
    ],
    "prog": "<b>while</b> c &lt; 1 <b>do</b> <span class=\"sub\">i := 0; <b>while</b> i &lt; 2 <b>do</b> <span class=\"sub\"><b>if</b> (i + 1)·2<sup>c + 1</sup> ≤ 2 <b>then</b> <span class=\"nm\" data-def=\"CNOT\">CNOT</span>[s[i·2<sup>c + 1</sup> + 2<sup>c</sup> − 1], s[i·2<sup>c + 1</sup> + 2<sup>c + 1</sup> − 1]] <b>else</b> <b>skip</b> <b>fi</b>; i := i + 1</span> <b>od</b>; c := c + 1</span> <b>od</b>",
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
      "id": "n255_looptot",
      "rule": "Loop-tot",
      "status": "rule",
      "note": "",
      "pre": [
       "0 ≤ c ∧ c ≤ 1",
       "|0⟩<sub>a</sub> ⊗ |<span class=\"nm\" data-def=\"net\">N</span><sub>c</sub><span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨⋯|"
      ],
      "post": [
       "0 ≤ c ∧ c ≤ 1 ∧ ¬(c &lt; 1)",
       "|0⟩<sub>a</sub> ⊗ |<span class=\"nm\" data-def=\"net\">N</span><sub>c</sub><span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨⋯|"
      ],
      "prog": "<b>while</b> c &lt; 1 <b>do</b> <span class=\"sub\">i := 0; <b>while</b> i &lt; 2 <b>do</b> <span class=\"sub\"><b>if</b> (i + 1)·2<sup>c + 1</sup> ≤ 2 <b>then</b> <span class=\"nm\" data-def=\"CNOT\">CNOT</span>[s[i·2<sup>c + 1</sup> + 2<sup>c</sup> − 1], s[i·2<sup>c + 1</sup> + 2<sup>c + 1</sup> − 1]] <b>else</b> <b>skip</b> <b>fi</b>; i := i + 1</span> <b>od</b>; c := c + 1</span> <b>od</b>",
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
        "id": "n216_seqconseq",
        "rule": "Seq + Conseq",
        "status": "rule",
        "note": "",
        "pre": [
         "0 ≤ c ∧ c ≤ 1 ∧ c &lt; 1",
         "|0⟩<sub>a</sub> ⊗ |<span class=\"nm\" data-def=\"net\">N</span><sub>c</sub><span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨⋯|"
        ],
        "post": [
         "0 ≤ c ∧ c ≤ 1",
         "|0⟩<sub>a</sub> ⊗ |<span class=\"nm\" data-def=\"net\">N</span><sub>c</sub><span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨⋯|"
        ],
        "prog": "i := 0; <b>while</b> i &lt; 2 <b>do</b> <span class=\"sub\"><b>if</b> (i + 1)·2<sup>c + 1</sup> ≤ 2 <b>then</b> <span class=\"nm\" data-def=\"CNOT\">CNOT</span>[s[i·2<sup>c + 1</sup> + 2<sup>c</sup> − 1], s[i·2<sup>c + 1</sup> + 2<sup>c + 1</sup> − 1]] <b>else</b> <b>skip</b> <b>fi</b>; i := i + 1</span> <b>od</b>; c := c + 1",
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
          "id": "n215_ent",
          "rule": "Conseq",
          "status": "tested",
          "note": "classical: Z3; quantum: numeric only: 256-dimensional, 3 random samples in each of 1 classical state(s), floating point (lowest eigenvalue 0.0e+00)",
          "entail": true,
          "lhs": [
           "0 ≤ c ∧ c ≤ 1 ∧ c &lt; 1",
           "|0⟩<sub>a</sub> ⊗ |<span class=\"nm\" data-def=\"net\">N</span><sub>c</sub><span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨⋯|"
          ],
          "rhs": [
           "0 ≤ c ∧ c &lt; 1 ∧ 0 ≤ 0 ∧ 0 ≤ 2",
           "|0⟩<sub>a</sub> ⊗ |<span class=\"nm\" data-def=\"lev\">L</span><sub>c, 0</sub><span class=\"nm\" data-def=\"net\">N</span><sub>c</sub><span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨⋯|"
          ],
          "lines": [],
          "kids": []
         },
         {
          "id": "n213_ass",
          "rule": "Ass",
          "status": "rule",
          "note": "",
          "pre": [
           "0 ≤ c ∧ c &lt; 1 ∧ 0 ≤ 0 ∧ 0 ≤ 2",
           "|0⟩<sub>a</sub> ⊗ |<span class=\"nm\" data-def=\"lev\">L</span><sub>c, 0</sub><span class=\"nm\" data-def=\"net\">N</span><sub>c</sub><span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨⋯|"
          ],
          "post": [
           "0 ≤ c ∧ c &lt; 1 ∧ 0 ≤ i ∧ i ≤ 2",
           "|0⟩<sub>a</sub> ⊗ |<span class=\"nm\" data-def=\"lev\">L</span><sub>c, i</sub><span class=\"nm\" data-def=\"net\">N</span><sub>c</sub><span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨⋯|"
          ],
          "prog": "i := 0",
          "lines": [
           3
          ],
          "marks": {
           "pre": [
            "0 ≤ c ∧ c &lt; 1 ∧ 0 ≤ <span class=\"sb\">0</span> ∧ <span class=\"sb\">0</span> ≤ 2",
            "|0⟩<sub>a</sub> ⊗ |<span class=\"nm\" data-def=\"lev\">L</span><sub>c, <span class=\"sb\">0</span></sub><span class=\"nm\" data-def=\"net\">N</span><sub>c</sub><span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨⋯|"
           ],
           "post": [
            "0 ≤ c ∧ c &lt; 1 ∧ 0 ≤ <span class=\"sbx\">i</span> ∧ <span class=\"sbx\">i</span> ≤ 2",
            "|0⟩<sub>a</sub> ⊗ |<span class=\"nm\" data-def=\"lev\">L</span><sub>c, <span class=\"sbx\">i</span></sub><span class=\"nm\" data-def=\"net\">N</span><sub>c</sub><span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨⋯|"
           ],
           "subst": "[<span class=\"sb\">0</span>/<span class=\"sbx\">i</span>]"
          },
          "kids": []
         },
         {
          "id": "n212_conseq",
          "rule": "Conseq",
          "status": "rule",
          "note": "",
          "pre": [
           "0 ≤ c ∧ c &lt; 1 ∧ 0 ≤ i ∧ i ≤ 2",
           "|0⟩<sub>a</sub> ⊗ |<span class=\"nm\" data-def=\"lev\">L</span><sub>c, i</sub><span class=\"nm\" data-def=\"net\">N</span><sub>c</sub><span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨⋯|"
          ],
          "post": [
           "0 ≤ c + 1 ∧ c + 1 ≤ 1 ∧ c + 1 ≤ 6",
           "|0⟩<sub>a</sub> ⊗ |<span class=\"nm\" data-def=\"net\">N</span><sub>c + 1</sub><span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨⋯|"
          ],
          "prog": "<b>while</b> i &lt; 2 <b>do</b> <span class=\"sub\"><b>if</b> (i + 1)·2<sup>c + 1</sup> ≤ 2 <b>then</b> <span class=\"nm\" data-def=\"CNOT\">CNOT</span>[s[i·2<sup>c + 1</sup> + 2<sup>c</sup> − 1], s[i·2<sup>c + 1</sup> + 2<sup>c + 1</sup> − 1]] <b>else</b> <b>skip</b> <b>fi</b>; i := i + 1</span> <b>od</b>",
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
            "id": "n210_looptot",
            "rule": "Loop-tot",
            "status": "rule",
            "note": "",
            "pre": [
             "0 ≤ c ∧ c &lt; 1 ∧ 0 ≤ i ∧ i ≤ 2",
             "|0⟩<sub>a</sub> ⊗ |<span class=\"nm\" data-def=\"lev\">L</span><sub>c, i</sub><span class=\"nm\" data-def=\"net\">N</span><sub>c</sub><span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨⋯|"
            ],
            "post": [
             "0 ≤ c ∧ c &lt; 1 ∧ 0 ≤ i ∧ i ≤ 2 ∧ ¬(i &lt; 2)",
             "|0⟩<sub>a</sub> ⊗ |<span class=\"nm\" data-def=\"lev\">L</span><sub>c, i</sub><span class=\"nm\" data-def=\"net\">N</span><sub>c</sub><span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨⋯|"
            ],
            "prog": "<b>while</b> i &lt; 2 <b>do</b> <span class=\"sub\"><b>if</b> (i + 1)·2<sup>c + 1</sup> ≤ 2 <b>then</b> <span class=\"nm\" data-def=\"CNOT\">CNOT</span>[s[i·2<sup>c + 1</sup> + 2<sup>c</sup> − 1], s[i·2<sup>c + 1</sup> + 2<sup>c + 1</sup> − 1]] <b>else</b> <b>skip</b> <b>fi</b>; i := i + 1</span> <b>od</b>",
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
              "id": "n194_seqconseq",
              "rule": "Seq + Conseq",
              "status": "rule",
              "note": "",
              "pre": [
               "0 ≤ c ∧ c &lt; 1 ∧ 0 ≤ i ∧ i ≤ 2 ∧ i &lt; 2",
               "|0⟩<sub>a</sub> ⊗ |<span class=\"nm\" data-def=\"lev\">L</span><sub>c, i</sub><span class=\"nm\" data-def=\"net\">N</span><sub>c</sub><span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨⋯|"
              ],
              "post": [
               "0 ≤ c ∧ c &lt; 1 ∧ 0 ≤ i ∧ i ≤ 2",
               "|0⟩<sub>a</sub> ⊗ |<span class=\"nm\" data-def=\"lev\">L</span><sub>c, i</sub><span class=\"nm\" data-def=\"net\">N</span><sub>c</sub><span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨⋯|"
              ],
              "prog": "<b>if</b> (i + 1)·2<sup>c + 1</sup> ≤ 2 <b>then</b> <span class=\"nm\" data-def=\"CNOT\">CNOT</span>[s[i·2<sup>c + 1</sup> + 2<sup>c</sup> − 1], s[i·2<sup>c + 1</sup> + 2<sup>c + 1</sup> − 1]] <b>else</b> <b>skip</b> <b>fi</b>; i := i + 1",
              "lines": [
               5,
               6,
               8,
               9,
               10
              ],
              "kids": [
               {
                "id": "n193_ent",
                "rule": "Conseq",
                "status": "tested",
                "note": "classical: Z3; quantum: numeric only: 256-dimensional, 3 random samples in each of 2 classical state(s), floating point (lowest eigenvalue 0.0e+00)",
                "entail": true,
                "lhs": [
                 "0 ≤ c ∧ c &lt; 1 ∧ 0 ≤ i ∧ i ≤ 2 ∧ i &lt; 2",
                 "|0⟩<sub>a</sub> ⊗ |<span class=\"nm\" data-def=\"lev\">L</span><sub>c, i</sub><span class=\"nm\" data-def=\"net\">N</span><sub>c</sub><span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨⋯|"
                ],
                "rhs": [
                 "(i + 1)·2<sup>c + 1</sup> ≤ 2 ∧ 0 ≤ c ∧ c &lt; 1 ∧ 0 ≤ i + 1 ∧ i + 1 ≤ 2 ∨ ¬((i + 1)·2<sup>c + 1</sup> ≤ 2) ∧ 0 ≤ c ∧ c &lt; 1 ∧ 0 ≤ i + 1 ∧ i + 1 ≤ 2",
                 "(<b>if</b> (i + 1)·2<sup>c + 1</sup> ≤ 2 <b>then</b> <span class=\"sub\"><span class=\"nm\" data-def=\"CNOT\">CNOT</span>[s[i·2<sup>c + 1</sup> + 2<sup>c</sup> − 1], s[i·2<sup>c + 1</sup> + 2<sup>c + 1</sup> − 1]]<sup>†</sup>(<span class=\"sub\">|0⟩<sub>a</sub> ⊗ |<span class=\"nm\" data-def=\"lev\">L</span><sub>c, i + 1</sub><span class=\"nm\" data-def=\"net\">N</span><sub>c</sub><span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨⋯|</span>)<span class=\"nm\" data-def=\"CNOT\">CNOT</span>[s[i·2<sup>c + 1</sup> + 2<sup>c</sup> − 1], s[i·2<sup>c + 1</sup> + 2<sup>c + 1</sup> − 1]]</span> <b>else</b> <span class=\"sub\">|0⟩<sub>a</sub> ⊗ |<span class=\"nm\" data-def=\"lev\">L</span><sub>c, i + 1</sub><span class=\"nm\" data-def=\"net\">N</span><sub>c</sub><span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨⋯|</span>)"
                ],
                "lines": [],
                "kids": []
               },
               {
                "id": "n192_dist",
                "rule": "Dist",
                "status": "checked",
                "note": "different qubits: Z3",
                "entail": true,
                "lhs": [
                 "0 ≤ c ∧ c &lt; 1 ∧ 0 ≤ i ∧ i ≤ 2 ∧ i &lt; 2",
                 ""
                ],
                "rhs": [
                 "(i + 1)·2<sup>c + 1</sup> ≤ 2 ∧ Dist(s[i·2<sup>c + 1</sup> + 2<sup>c</sup> − 1], s[i·2<sup>c + 1</sup> + 2<sup>c + 1</sup> − 1]) ∨ ¬((i + 1)·2<sup>c + 1</sup> ≤ 2)",
                 ""
                ],
                "lines": [],
                "kids": []
               },
               {
                "id": "n190_cond",
                "rule": "Cond",
                "status": "rule",
                "note": "",
                "pre": [
                 "(i + 1)·2<sup>c + 1</sup> ≤ 2 ∧ 0 ≤ c ∧ c &lt; 1 ∧ 0 ≤ i + 1 ∧ i + 1 ≤ 2 ∨ ¬((i + 1)·2<sup>c + 1</sup> ≤ 2) ∧ 0 ≤ c ∧ c &lt; 1 ∧ 0 ≤ i + 1 ∧ i + 1 ≤ 2",
                 "(<b>if</b> (i + 1)·2<sup>c + 1</sup> ≤ 2 <b>then</b> <span class=\"sub\"><span class=\"nm\" data-def=\"CNOT\">CNOT</span>[s[i·2<sup>c + 1</sup> + 2<sup>c</sup> − 1], s[i·2<sup>c + 1</sup> + 2<sup>c + 1</sup> − 1]]<sup>†</sup>(<span class=\"sub\">|0⟩<sub>a</sub> ⊗ |<span class=\"nm\" data-def=\"lev\">L</span><sub>c, i + 1</sub><span class=\"nm\" data-def=\"net\">N</span><sub>c</sub><span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨⋯|</span>)<span class=\"nm\" data-def=\"CNOT\">CNOT</span>[s[i·2<sup>c + 1</sup> + 2<sup>c</sup> − 1], s[i·2<sup>c + 1</sup> + 2<sup>c + 1</sup> − 1]]</span> <b>else</b> <span class=\"sub\">|0⟩<sub>a</sub> ⊗ |<span class=\"nm\" data-def=\"lev\">L</span><sub>c, i + 1</sub><span class=\"nm\" data-def=\"net\">N</span><sub>c</sub><span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨⋯|</span>)"
                ],
                "post": [
                 "0 ≤ c ∧ c &lt; 1 ∧ 0 ≤ i + 1 ∧ i + 1 ≤ 2",
                 "|0⟩<sub>a</sub> ⊗ |<span class=\"nm\" data-def=\"lev\">L</span><sub>c, i + 1</sub><span class=\"nm\" data-def=\"net\">N</span><sub>c</sub><span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨⋯|"
                ],
                "prog": "<b>if</b> (i + 1)·2<sup>c + 1</sup> ≤ 2 <b>then</b> <span class=\"nm\" data-def=\"CNOT\">CNOT</span>[s[i·2<sup>c + 1</sup> + 2<sup>c</sup> − 1], s[i·2<sup>c + 1</sup> + 2<sup>c + 1</sup> − 1]] <b>else</b> <b>skip</b> <b>fi</b>",
                "lines": [
                 5,
                 6,
                 8,
                 9
                ],
                "kids": [
                 {
                  "id": "n186_conseq",
                  "rule": "Conseq",
                  "status": "rule",
                  "note": "",
                  "pre": [
                   "((i + 1)·2<sup>c + 1</sup> ≤ 2 ∧ 0 ≤ c ∧ c &lt; 1 ∧ 0 ≤ i + 1 ∧ i + 1 ≤ 2 ∨ ¬((i + 1)·2<sup>c + 1</sup> ≤ 2) ∧ 0 ≤ c ∧ c &lt; 1 ∧ 0 ≤ i + 1 ∧ i + 1 ≤ 2) ∧ (i + 1)·2<sup>c + 1</sup> ≤ 2",
                   "(<b>if</b> (i + 1)·2<sup>c + 1</sup> ≤ 2 <b>then</b> <span class=\"sub\"><span class=\"nm\" data-def=\"CNOT\">CNOT</span>[s[i·2<sup>c + 1</sup> + 2<sup>c</sup> − 1], s[i·2<sup>c + 1</sup> + 2<sup>c + 1</sup> − 1]]<sup>†</sup>(<span class=\"sub\">|0⟩<sub>a</sub> ⊗ |<span class=\"nm\" data-def=\"lev\">L</span><sub>c, i + 1</sub><span class=\"nm\" data-def=\"net\">N</span><sub>c</sub><span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨⋯|</span>)<span class=\"nm\" data-def=\"CNOT\">CNOT</span>[s[i·2<sup>c + 1</sup> + 2<sup>c</sup> − 1], s[i·2<sup>c + 1</sup> + 2<sup>c + 1</sup> − 1]]</span> <b>else</b> <span class=\"sub\">|0⟩<sub>a</sub> ⊗ |<span class=\"nm\" data-def=\"lev\">L</span><sub>c, i + 1</sub><span class=\"nm\" data-def=\"net\">N</span><sub>c</sub><span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨⋯|</span>)"
                  ],
                  "post": [
                   "0 ≤ c ∧ c &lt; 1 ∧ 0 ≤ i + 1 ∧ i + 1 ≤ 2",
                   "|0⟩<sub>a</sub> ⊗ |<span class=\"nm\" data-def=\"lev\">L</span><sub>c, i + 1</sub><span class=\"nm\" data-def=\"net\">N</span><sub>c</sub><span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨⋯|"
                  ],
                  "prog": "<span class=\"nm\" data-def=\"CNOT\">CNOT</span>[s[i·2<sup>c + 1</sup> + 2<sup>c</sup> − 1], s[i·2<sup>c + 1</sup> + 2<sup>c + 1</sup> − 1]]",
                  "lines": [
                   6
                  ],
                  "kids": [
                   {
                    "id": "n185_ent",
                    "rule": "Conseq",
                    "status": "tested",
                    "note": "classical: Z3; quantum: numeric only: 256-dimensional, 3 random samples in each of 1 classical state(s), floating point (lowest eigenvalue 0.0e+00)",
                    "entail": true,
                    "lhs": [
                     "((i + 1)·2<sup>c + 1</sup> ≤ 2 ∧ 0 ≤ c ∧ c &lt; 1 ∧ 0 ≤ i + 1 ∧ i + 1 ≤ 2 ∨ ¬((i + 1)·2<sup>c + 1</sup> ≤ 2) ∧ 0 ≤ c ∧ c &lt; 1 ∧ 0 ≤ i + 1 ∧ i + 1 ≤ 2) ∧ (i + 1)·2<sup>c + 1</sup> ≤ 2",
                     "(<b>if</b> (i + 1)·2<sup>c + 1</sup> ≤ 2 <b>then</b> <span class=\"sub\"><span class=\"nm\" data-def=\"CNOT\">CNOT</span>[s[i·2<sup>c + 1</sup> + 2<sup>c</sup> − 1], s[i·2<sup>c + 1</sup> + 2<sup>c + 1</sup> − 1]]<sup>†</sup>(<span class=\"sub\">|0⟩<sub>a</sub> ⊗ |<span class=\"nm\" data-def=\"lev\">L</span><sub>c, i + 1</sub><span class=\"nm\" data-def=\"net\">N</span><sub>c</sub><span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨⋯|</span>)<span class=\"nm\" data-def=\"CNOT\">CNOT</span>[s[i·2<sup>c + 1</sup> + 2<sup>c</sup> − 1], s[i·2<sup>c + 1</sup> + 2<sup>c + 1</sup> − 1]]</span> <b>else</b> <span class=\"sub\">|0⟩<sub>a</sub> ⊗ |<span class=\"nm\" data-def=\"lev\">L</span><sub>c, i + 1</sub><span class=\"nm\" data-def=\"net\">N</span><sub>c</sub><span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨⋯|</span>)"
                    ],
                    "rhs": [
                     "0 ≤ c ∧ c &lt; 1 ∧ 0 ≤ i + 1 ∧ i + 1 ≤ 2",
                     "<span class=\"nm\" data-def=\"CNOT\">CNOT</span>[s[i·2<sup>c + 1</sup> + 2<sup>c</sup> − 1], s[i·2<sup>c + 1</sup> + 2<sup>c + 1</sup> − 1]]<sup>†</sup>(<span class=\"sub\">|0⟩<sub>a</sub> ⊗ |<span class=\"nm\" data-def=\"lev\">L</span><sub>c, i + 1</sub><span class=\"nm\" data-def=\"net\">N</span><sub>c</sub><span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨⋯|</span>)<span class=\"nm\" data-def=\"CNOT\">CNOT</span>[s[i·2<sup>c + 1</sup> + 2<sup>c</sup> − 1], s[i·2<sup>c + 1</sup> + 2<sup>c + 1</sup> − 1]]"
                    ],
                    "lines": [],
                    "kids": []
                   },
                   {
                    "id": "n184_dist",
                    "rule": "Dist",
                    "status": "checked",
                    "note": "different qubits: Z3",
                    "entail": true,
                    "lhs": [
                     "((i + 1)·2<sup>c + 1</sup> ≤ 2 ∧ 0 ≤ c ∧ c &lt; 1 ∧ 0 ≤ i + 1 ∧ i + 1 ≤ 2 ∨ ¬((i + 1)·2<sup>c + 1</sup> ≤ 2) ∧ 0 ≤ c ∧ c &lt; 1 ∧ 0 ≤ i + 1 ∧ i + 1 ≤ 2) ∧ (i + 1)·2<sup>c + 1</sup> ≤ 2",
                     ""
                    ],
                    "rhs": [
                     "(¬((i + 1)·2<sup>c + 1</sup> ≤ 2 ∧ Dist(s[i·2<sup>c + 1</sup> + 2<sup>c</sup> − 1], s[i·2<sup>c + 1</sup> + 2<sup>c + 1</sup> − 1]) ∨ ¬((i + 1)·2<sup>c + 1</sup> ≤ 2)) ∨ Dist(s[i·2<sup>c + 1</sup> + 2<sup>c</sup> − 1], s[i·2<sup>c + 1</sup> + 2<sup>c + 1</sup> − 1])) ∧ (¬Dist(s[i·2<sup>c + 1</sup> + 2<sup>c</sup> − 1], s[i·2<sup>c + 1</sup> + 2<sup>c + 1</sup> − 1]) ∨ (i + 1)·2<sup>c + 1</sup> ≤ 2 ∧ Dist(s[i·2<sup>c + 1</sup> + 2<sup>c</sup> − 1], s[i·2<sup>c + 1</sup> + 2<sup>c + 1</sup> − 1]) ∨ ¬((i + 1)·2<sup>c + 1</sup> ≤ 2))",
                     ""
                    ],
                    "lines": [],
                    "kids": []
                   },
                   {
                    "id": "n182_uni",
                    "rule": "Uni",
                    "status": "rule",
                    "note": "",
                    "pre": [
                     "0 ≤ c ∧ c &lt; 1 ∧ 0 ≤ i + 1 ∧ i + 1 ≤ 2",
                     "<span class=\"nm\" data-def=\"CNOT\">CNOT</span>[s[i·2<sup>c + 1</sup> + 2<sup>c</sup> − 1], s[i·2<sup>c + 1</sup> + 2<sup>c + 1</sup> − 1]]<sup>†</sup>(<span class=\"sub\">|0⟩<sub>a</sub> ⊗ |<span class=\"nm\" data-def=\"lev\">L</span><sub>c, i + 1</sub><span class=\"nm\" data-def=\"net\">N</span><sub>c</sub><span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨⋯|</span>)<span class=\"nm\" data-def=\"CNOT\">CNOT</span>[s[i·2<sup>c + 1</sup> + 2<sup>c</sup> − 1], s[i·2<sup>c + 1</sup> + 2<sup>c + 1</sup> − 1]]"
                    ],
                    "post": [
                     "0 ≤ c ∧ c &lt; 1 ∧ 0 ≤ i + 1 ∧ i + 1 ≤ 2",
                     "|0⟩<sub>a</sub> ⊗ |<span class=\"nm\" data-def=\"lev\">L</span><sub>c, i + 1</sub><span class=\"nm\" data-def=\"net\">N</span><sub>c</sub><span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨⋯|"
                    ],
                    "prog": "<span class=\"nm\" data-def=\"CNOT\">CNOT</span>[s[i·2<sup>c + 1</sup> + 2<sup>c</sup> − 1], s[i·2<sup>c + 1</sup> + 2<sup>c + 1</sup> − 1]]",
                    "lines": [
                     6
                    ],
                    "kids": []
                   }
                  ]
                 },
                 {
                  "id": "n189_conseq",
                  "rule": "Conseq",
                  "status": "rule",
                  "note": "",
                  "pre": [
                   "((i + 1)·2<sup>c + 1</sup> ≤ 2 ∧ 0 ≤ c ∧ c &lt; 1 ∧ 0 ≤ i + 1 ∧ i + 1 ≤ 2 ∨ ¬((i + 1)·2<sup>c + 1</sup> ≤ 2) ∧ 0 ≤ c ∧ c &lt; 1 ∧ 0 ≤ i + 1 ∧ i + 1 ≤ 2) ∧ ¬((i + 1)·2<sup>c + 1</sup> ≤ 2)",
                   "(<b>if</b> (i + 1)·2<sup>c + 1</sup> ≤ 2 <b>then</b> <span class=\"sub\"><span class=\"nm\" data-def=\"CNOT\">CNOT</span>[s[i·2<sup>c + 1</sup> + 2<sup>c</sup> − 1], s[i·2<sup>c + 1</sup> + 2<sup>c + 1</sup> − 1]]<sup>†</sup>(<span class=\"sub\">|0⟩<sub>a</sub> ⊗ |<span class=\"nm\" data-def=\"lev\">L</span><sub>c, i + 1</sub><span class=\"nm\" data-def=\"net\">N</span><sub>c</sub><span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨⋯|</span>)<span class=\"nm\" data-def=\"CNOT\">CNOT</span>[s[i·2<sup>c + 1</sup> + 2<sup>c</sup> − 1], s[i·2<sup>c + 1</sup> + 2<sup>c + 1</sup> − 1]]</span> <b>else</b> <span class=\"sub\">|0⟩<sub>a</sub> ⊗ |<span class=\"nm\" data-def=\"lev\">L</span><sub>c, i + 1</sub><span class=\"nm\" data-def=\"net\">N</span><sub>c</sub><span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨⋯|</span>)"
                  ],
                  "post": [
                   "0 ≤ c ∧ c &lt; 1 ∧ 0 ≤ i + 1 ∧ i + 1 ≤ 2",
                   "|0⟩<sub>a</sub> ⊗ |<span class=\"nm\" data-def=\"lev\">L</span><sub>c, i + 1</sub><span class=\"nm\" data-def=\"net\">N</span><sub>c</sub><span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨⋯|"
                  ],
                  "prog": "<b>skip</b>",
                  "lines": [
                   8
                  ],
                  "kids": [
                   {
                    "id": "n188_ent",
                    "rule": "Conseq",
                    "status": "tested",
                    "note": "classical: Z3; quantum: numeric only: 256-dimensional, 3 random samples in each of 1 classical state(s), floating point (lowest eigenvalue 0.0e+00)",
                    "entail": true,
                    "lhs": [
                     "((i + 1)·2<sup>c + 1</sup> ≤ 2 ∧ 0 ≤ c ∧ c &lt; 1 ∧ 0 ≤ i + 1 ∧ i + 1 ≤ 2 ∨ ¬((i + 1)·2<sup>c + 1</sup> ≤ 2) ∧ 0 ≤ c ∧ c &lt; 1 ∧ 0 ≤ i + 1 ∧ i + 1 ≤ 2) ∧ ¬((i + 1)·2<sup>c + 1</sup> ≤ 2)",
                     "(<b>if</b> (i + 1)·2<sup>c + 1</sup> ≤ 2 <b>then</b> <span class=\"sub\"><span class=\"nm\" data-def=\"CNOT\">CNOT</span>[s[i·2<sup>c + 1</sup> + 2<sup>c</sup> − 1], s[i·2<sup>c + 1</sup> + 2<sup>c + 1</sup> − 1]]<sup>†</sup>(<span class=\"sub\">|0⟩<sub>a</sub> ⊗ |<span class=\"nm\" data-def=\"lev\">L</span><sub>c, i + 1</sub><span class=\"nm\" data-def=\"net\">N</span><sub>c</sub><span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨⋯|</span>)<span class=\"nm\" data-def=\"CNOT\">CNOT</span>[s[i·2<sup>c + 1</sup> + 2<sup>c</sup> − 1], s[i·2<sup>c + 1</sup> + 2<sup>c + 1</sup> − 1]]</span> <b>else</b> <span class=\"sub\">|0⟩<sub>a</sub> ⊗ |<span class=\"nm\" data-def=\"lev\">L</span><sub>c, i + 1</sub><span class=\"nm\" data-def=\"net\">N</span><sub>c</sub><span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨⋯|</span>)"
                    ],
                    "rhs": [
                     "0 ≤ c ∧ c &lt; 1 ∧ 0 ≤ i + 1 ∧ i + 1 ≤ 2",
                     "|0⟩<sub>a</sub> ⊗ |<span class=\"nm\" data-def=\"lev\">L</span><sub>c, i + 1</sub><span class=\"nm\" data-def=\"net\">N</span><sub>c</sub><span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨⋯|"
                    ],
                    "lines": [],
                    "kids": []
                   },
                   {
                    "id": "n187_dist",
                    "rule": "Dist",
                    "status": "checked",
                    "note": "different qubits: Z3",
                    "entail": true,
                    "lhs": [
                     "((i + 1)·2<sup>c + 1</sup> ≤ 2 ∧ 0 ≤ c ∧ c &lt; 1 ∧ 0 ≤ i + 1 ∧ i + 1 ≤ 2 ∨ ¬((i + 1)·2<sup>c + 1</sup> ≤ 2) ∧ 0 ≤ c ∧ c &lt; 1 ∧ 0 ≤ i + 1 ∧ i + 1 ≤ 2) ∧ ¬((i + 1)·2<sup>c + 1</sup> ≤ 2)",
                     ""
                    ],
                    "rhs": [
                     "(¬((i + 1)·2<sup>c + 1</sup> ≤ 2 ∧ Dist(s[i·2<sup>c + 1</sup> + 2<sup>c</sup> − 1], s[i·2<sup>c + 1</sup> + 2<sup>c + 1</sup> − 1]) ∨ ¬((i + 1)·2<sup>c + 1</sup> ≤ 2)) ∨ true) ∧ (¬true ∨ (i + 1)·2<sup>c + 1</sup> ≤ 2 ∧ Dist(s[i·2<sup>c + 1</sup> + 2<sup>c</sup> − 1], s[i·2<sup>c + 1</sup> + 2<sup>c + 1</sup> − 1]) ∨ ¬((i + 1)·2<sup>c + 1</sup> ≤ 2))",
                     ""
                    ],
                    "lines": [],
                    "kids": []
                   },
                   {
                    "id": "n183_skip",
                    "rule": "Skip",
                    "status": "rule",
                    "note": "",
                    "pre": [
                     "0 ≤ c ∧ c &lt; 1 ∧ 0 ≤ i + 1 ∧ i + 1 ≤ 2",
                     "|0⟩<sub>a</sub> ⊗ |<span class=\"nm\" data-def=\"lev\">L</span><sub>c, i + 1</sub><span class=\"nm\" data-def=\"net\">N</span><sub>c</sub><span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨⋯|"
                    ],
                    "post": [
                     "0 ≤ c ∧ c &lt; 1 ∧ 0 ≤ i + 1 ∧ i + 1 ≤ 2",
                     "|0⟩<sub>a</sub> ⊗ |<span class=\"nm\" data-def=\"lev\">L</span><sub>c, i + 1</sub><span class=\"nm\" data-def=\"net\">N</span><sub>c</sub><span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨⋯|"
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
                "id": "n181_ass",
                "rule": "Ass",
                "status": "rule",
                "note": "",
                "pre": [
                 "0 ≤ c ∧ c &lt; 1 ∧ 0 ≤ i + 1 ∧ i + 1 ≤ 2",
                 "|0⟩<sub>a</sub> ⊗ |<span class=\"nm\" data-def=\"lev\">L</span><sub>c, i + 1</sub><span class=\"nm\" data-def=\"net\">N</span><sub>c</sub><span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨⋯|"
                ],
                "post": [
                 "0 ≤ c ∧ c &lt; 1 ∧ 0 ≤ i ∧ i ≤ 2",
                 "|0⟩<sub>a</sub> ⊗ |<span class=\"nm\" data-def=\"lev\">L</span><sub>c, i</sub><span class=\"nm\" data-def=\"net\">N</span><sub>c</sub><span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨⋯|"
                ],
                "prog": "i := i + 1",
                "lines": [
                 10
                ],
                "marks": {
                 "pre": [
                  "0 ≤ c ∧ c &lt; 1 ∧ 0 ≤ <span class=\"sb\">i + 1</span> ∧ <span class=\"sb\">i + 1</span> ≤ 2",
                  "|0⟩<sub>a</sub> ⊗ |<span class=\"nm\" data-def=\"lev\">L</span><sub>c, <span class=\"sb\">i + 1</span></sub><span class=\"nm\" data-def=\"net\">N</span><sub>c</sub><span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨⋯|"
                 ],
                 "post": [
                  "0 ≤ c ∧ c &lt; 1 ∧ 0 ≤ <span class=\"sbx\">i</span> ∧ <span class=\"sbx\">i</span> ≤ 2",
                  "|0⟩<sub>a</sub> ⊗ |<span class=\"nm\" data-def=\"lev\">L</span><sub>c, <span class=\"sbx\">i</span></sub><span class=\"nm\" data-def=\"net\">N</span><sub>c</sub><span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨⋯|"
                 ],
                 "subst": "[<span class=\"sb\">i + 1</span>/<span class=\"sbx\">i</span>]"
                },
                "kids": []
               }
              ]
             },
             {
              "id": "n208_seqconseq",
              "rule": "Seq + Conseq",
              "status": "rule",
              "note": "",
              "pre": [
               "0 ≤ c ∧ c &lt; 1 ∧ 0 ≤ i ∧ i ≤ 2 ∧ i &lt; 2 ∧ 2 − i = z12",
               "I"
              ],
              "post": [
               "2 − i &lt; z12",
               "I"
              ],
              "prog": "<b>if</b> (i + 1)·2<sup>c + 1</sup> ≤ 2 <b>then</b> <span class=\"nm\" data-def=\"CNOT\">CNOT</span>[s[i·2<sup>c + 1</sup> + 2<sup>c</sup> − 1], s[i·2<sup>c + 1</sup> + 2<sup>c + 1</sup> − 1]] <b>else</b> <b>skip</b> <b>fi</b>; i := i + 1",
              "lines": [
               5,
               6,
               8,
               9,
               10
              ],
              "kids": [
               {
                "id": "n207_ent",
                "rule": "Conseq",
                "status": "tested",
                "note": "classical: Z3; quantum: numeric only: 256-dimensional, 3 random samples in each of 2 classical state(s), floating point (lowest eigenvalue 0.0e+00)",
                "entail": true,
                "lhs": [
                 "0 ≤ c ∧ c &lt; 1 ∧ 0 ≤ i ∧ i ≤ 2 ∧ i &lt; 2 ∧ 2 − i = z12",
                 "I"
                ],
                "rhs": [
                 "(i + 1)·2<sup>c + 1</sup> ≤ 2 ∧ 2 − (i + 1) &lt; z12 ∧ i + 1 ≤ 2 ∨ ¬((i + 1)·2<sup>c + 1</sup> ≤ 2) ∧ 2 − (i + 1) &lt; z12 ∧ i + 1 ≤ 2",
                 "(<b>if</b> (i + 1)·2<sup>c + 1</sup> ≤ 2 <b>then</b> <span class=\"sub\"><span class=\"nm\" data-def=\"CNOT\">CNOT</span>[s[i·2<sup>c + 1</sup> + 2<sup>c</sup> − 1], s[i·2<sup>c + 1</sup> + 2<sup>c + 1</sup> − 1]]<sup>†</sup>I<span class=\"nm\" data-def=\"CNOT\">CNOT</span>[s[i·2<sup>c + 1</sup> + 2<sup>c</sup> − 1], s[i·2<sup>c + 1</sup> + 2<sup>c + 1</sup> − 1]]</span> <b>else</b> <span class=\"sub\">I</span>)"
                ],
                "lines": [],
                "kids": []
               },
               {
                "id": "n206_dist",
                "rule": "Dist",
                "status": "checked",
                "note": "different qubits: Z3",
                "entail": true,
                "lhs": [
                 "0 ≤ c ∧ c &lt; 1 ∧ 0 ≤ i ∧ i ≤ 2 ∧ i &lt; 2 ∧ 2 − i = z12",
                 ""
                ],
                "rhs": [
                 "(i + 1)·2<sup>c + 1</sup> ≤ 2 ∧ Dist(s[i·2<sup>c + 1</sup> + 2<sup>c</sup> − 1], s[i·2<sup>c + 1</sup> + 2<sup>c + 1</sup> − 1]) ∨ ¬((i + 1)·2<sup>c + 1</sup> ≤ 2)",
                 ""
                ],
                "lines": [],
                "kids": []
               },
               {
                "id": "n204_cond",
                "rule": "Cond",
                "status": "rule",
                "note": "",
                "pre": [
                 "(i + 1)·2<sup>c + 1</sup> ≤ 2 ∧ 2 − (i + 1) &lt; z12 ∧ i + 1 ≤ 2 ∨ ¬((i + 1)·2<sup>c + 1</sup> ≤ 2) ∧ 2 − (i + 1) &lt; z12 ∧ i + 1 ≤ 2",
                 "(<b>if</b> (i + 1)·2<sup>c + 1</sup> ≤ 2 <b>then</b> <span class=\"sub\"><span class=\"nm\" data-def=\"CNOT\">CNOT</span>[s[i·2<sup>c + 1</sup> + 2<sup>c</sup> − 1], s[i·2<sup>c + 1</sup> + 2<sup>c + 1</sup> − 1]]<sup>†</sup>I<span class=\"nm\" data-def=\"CNOT\">CNOT</span>[s[i·2<sup>c + 1</sup> + 2<sup>c</sup> − 1], s[i·2<sup>c + 1</sup> + 2<sup>c + 1</sup> − 1]]</span> <b>else</b> <span class=\"sub\">I</span>)"
                ],
                "post": [
                 "2 − (i + 1) &lt; z12 ∧ i + 1 ≤ 2",
                 "I"
                ],
                "prog": "<b>if</b> (i + 1)·2<sup>c + 1</sup> ≤ 2 <b>then</b> <span class=\"nm\" data-def=\"CNOT\">CNOT</span>[s[i·2<sup>c + 1</sup> + 2<sup>c</sup> − 1], s[i·2<sup>c + 1</sup> + 2<sup>c + 1</sup> − 1]] <b>else</b> <b>skip</b> <b>fi</b>",
                "lines": [
                 5,
                 6,
                 8,
                 9
                ],
                "kids": [
                 {
                  "id": "n200_conseq",
                  "rule": "Conseq",
                  "status": "rule",
                  "note": "",
                  "pre": [
                   "((i + 1)·2<sup>c + 1</sup> ≤ 2 ∧ 2 − (i + 1) &lt; z12 ∧ i + 1 ≤ 2 ∨ ¬((i + 1)·2<sup>c + 1</sup> ≤ 2) ∧ 2 − (i + 1) &lt; z12 ∧ i + 1 ≤ 2) ∧ (i + 1)·2<sup>c + 1</sup> ≤ 2",
                   "(<b>if</b> (i + 1)·2<sup>c + 1</sup> ≤ 2 <b>then</b> <span class=\"sub\"><span class=\"nm\" data-def=\"CNOT\">CNOT</span>[s[i·2<sup>c + 1</sup> + 2<sup>c</sup> − 1], s[i·2<sup>c + 1</sup> + 2<sup>c + 1</sup> − 1]]<sup>†</sup>I<span class=\"nm\" data-def=\"CNOT\">CNOT</span>[s[i·2<sup>c + 1</sup> + 2<sup>c</sup> − 1], s[i·2<sup>c + 1</sup> + 2<sup>c + 1</sup> − 1]]</span> <b>else</b> <span class=\"sub\">I</span>)"
                  ],
                  "post": [
                   "2 − (i + 1) &lt; z12 ∧ i + 1 ≤ 2",
                   "I"
                  ],
                  "prog": "<span class=\"nm\" data-def=\"CNOT\">CNOT</span>[s[i·2<sup>c + 1</sup> + 2<sup>c</sup> − 1], s[i·2<sup>c + 1</sup> + 2<sup>c + 1</sup> − 1]]",
                  "lines": [
                   6
                  ],
                  "kids": [
                   {
                    "id": "n199_ent",
                    "rule": "Conseq",
                    "status": "tested",
                    "note": "classical: Z3; quantum: numeric only: 256-dimensional, 3 random samples in each of 1 classical state(s), floating point (lowest eigenvalue 0.0e+00)",
                    "entail": true,
                    "lhs": [
                     "((i + 1)·2<sup>c + 1</sup> ≤ 2 ∧ 2 − (i + 1) &lt; z12 ∧ i + 1 ≤ 2 ∨ ¬((i + 1)·2<sup>c + 1</sup> ≤ 2) ∧ 2 − (i + 1) &lt; z12 ∧ i + 1 ≤ 2) ∧ (i + 1)·2<sup>c + 1</sup> ≤ 2",
                     "(<b>if</b> (i + 1)·2<sup>c + 1</sup> ≤ 2 <b>then</b> <span class=\"sub\"><span class=\"nm\" data-def=\"CNOT\">CNOT</span>[s[i·2<sup>c + 1</sup> + 2<sup>c</sup> − 1], s[i·2<sup>c + 1</sup> + 2<sup>c + 1</sup> − 1]]<sup>†</sup>I<span class=\"nm\" data-def=\"CNOT\">CNOT</span>[s[i·2<sup>c + 1</sup> + 2<sup>c</sup> − 1], s[i·2<sup>c + 1</sup> + 2<sup>c + 1</sup> − 1]]</span> <b>else</b> <span class=\"sub\">I</span>)"
                    ],
                    "rhs": [
                     "2 − (i + 1) &lt; z12 ∧ i + 1 ≤ 2",
                     "<span class=\"nm\" data-def=\"CNOT\">CNOT</span>[s[i·2<sup>c + 1</sup> + 2<sup>c</sup> − 1], s[i·2<sup>c + 1</sup> + 2<sup>c + 1</sup> − 1]]<sup>†</sup>I<span class=\"nm\" data-def=\"CNOT\">CNOT</span>[s[i·2<sup>c + 1</sup> + 2<sup>c</sup> − 1], s[i·2<sup>c + 1</sup> + 2<sup>c + 1</sup> − 1]]"
                    ],
                    "lines": [],
                    "kids": []
                   },
                   {
                    "id": "n198_dist",
                    "rule": "Dist",
                    "status": "checked",
                    "note": "different qubits: Z3",
                    "entail": true,
                    "lhs": [
                     "((i + 1)·2<sup>c + 1</sup> ≤ 2 ∧ 2 − (i + 1) &lt; z12 ∧ i + 1 ≤ 2 ∨ ¬((i + 1)·2<sup>c + 1</sup> ≤ 2) ∧ 2 − (i + 1) &lt; z12 ∧ i + 1 ≤ 2) ∧ (i + 1)·2<sup>c + 1</sup> ≤ 2",
                     ""
                    ],
                    "rhs": [
                     "(¬((i + 1)·2<sup>c + 1</sup> ≤ 2 ∧ Dist(s[i·2<sup>c + 1</sup> + 2<sup>c</sup> − 1], s[i·2<sup>c + 1</sup> + 2<sup>c + 1</sup> − 1]) ∨ ¬((i + 1)·2<sup>c + 1</sup> ≤ 2)) ∨ Dist(s[i·2<sup>c + 1</sup> + 2<sup>c</sup> − 1], s[i·2<sup>c + 1</sup> + 2<sup>c + 1</sup> − 1])) ∧ (¬Dist(s[i·2<sup>c + 1</sup> + 2<sup>c</sup> − 1], s[i·2<sup>c + 1</sup> + 2<sup>c + 1</sup> − 1]) ∨ (i + 1)·2<sup>c + 1</sup> ≤ 2 ∧ Dist(s[i·2<sup>c + 1</sup> + 2<sup>c</sup> − 1], s[i·2<sup>c + 1</sup> + 2<sup>c + 1</sup> − 1]) ∨ ¬((i + 1)·2<sup>c + 1</sup> ≤ 2))",
                     ""
                    ],
                    "lines": [],
                    "kids": []
                   },
                   {
                    "id": "n196_uni",
                    "rule": "Uni",
                    "status": "rule",
                    "note": "",
                    "pre": [
                     "2 − (i + 1) &lt; z12 ∧ i + 1 ≤ 2",
                     "<span class=\"nm\" data-def=\"CNOT\">CNOT</span>[s[i·2<sup>c + 1</sup> + 2<sup>c</sup> − 1], s[i·2<sup>c + 1</sup> + 2<sup>c + 1</sup> − 1]]<sup>†</sup>I<span class=\"nm\" data-def=\"CNOT\">CNOT</span>[s[i·2<sup>c + 1</sup> + 2<sup>c</sup> − 1], s[i·2<sup>c + 1</sup> + 2<sup>c + 1</sup> − 1]]"
                    ],
                    "post": [
                     "2 − (i + 1) &lt; z12 ∧ i + 1 ≤ 2",
                     "I"
                    ],
                    "prog": "<span class=\"nm\" data-def=\"CNOT\">CNOT</span>[s[i·2<sup>c + 1</sup> + 2<sup>c</sup> − 1], s[i·2<sup>c + 1</sup> + 2<sup>c + 1</sup> − 1]]",
                    "lines": [
                     6
                    ],
                    "kids": []
                   }
                  ]
                 },
                 {
                  "id": "n203_conseq",
                  "rule": "Conseq",
                  "status": "rule",
                  "note": "",
                  "pre": [
                   "((i + 1)·2<sup>c + 1</sup> ≤ 2 ∧ 2 − (i + 1) &lt; z12 ∧ i + 1 ≤ 2 ∨ ¬((i + 1)·2<sup>c + 1</sup> ≤ 2) ∧ 2 − (i + 1) &lt; z12 ∧ i + 1 ≤ 2) ∧ ¬((i + 1)·2<sup>c + 1</sup> ≤ 2)",
                   "(<b>if</b> (i + 1)·2<sup>c + 1</sup> ≤ 2 <b>then</b> <span class=\"sub\"><span class=\"nm\" data-def=\"CNOT\">CNOT</span>[s[i·2<sup>c + 1</sup> + 2<sup>c</sup> − 1], s[i·2<sup>c + 1</sup> + 2<sup>c + 1</sup> − 1]]<sup>†</sup>I<span class=\"nm\" data-def=\"CNOT\">CNOT</span>[s[i·2<sup>c + 1</sup> + 2<sup>c</sup> − 1], s[i·2<sup>c + 1</sup> + 2<sup>c + 1</sup> − 1]]</span> <b>else</b> <span class=\"sub\">I</span>)"
                  ],
                  "post": [
                   "2 − (i + 1) &lt; z12 ∧ i + 1 ≤ 2",
                   "I"
                  ],
                  "prog": "<b>skip</b>",
                  "lines": [
                   8
                  ],
                  "kids": [
                   {
                    "id": "n202_ent",
                    "rule": "Conseq",
                    "status": "tested",
                    "note": "classical: Z3; quantum: numeric only: 256-dimensional, 3 random samples in each of 13 classical state(s), floating point (lowest eigenvalue 0.0e+00)",
                    "entail": true,
                    "lhs": [
                     "((i + 1)·2<sup>c + 1</sup> ≤ 2 ∧ 2 − (i + 1) &lt; z12 ∧ i + 1 ≤ 2 ∨ ¬((i + 1)·2<sup>c + 1</sup> ≤ 2) ∧ 2 − (i + 1) &lt; z12 ∧ i + 1 ≤ 2) ∧ ¬((i + 1)·2<sup>c + 1</sup> ≤ 2)",
                     "(<b>if</b> (i + 1)·2<sup>c + 1</sup> ≤ 2 <b>then</b> <span class=\"sub\"><span class=\"nm\" data-def=\"CNOT\">CNOT</span>[s[i·2<sup>c + 1</sup> + 2<sup>c</sup> − 1], s[i·2<sup>c + 1</sup> + 2<sup>c + 1</sup> − 1]]<sup>†</sup>I<span class=\"nm\" data-def=\"CNOT\">CNOT</span>[s[i·2<sup>c + 1</sup> + 2<sup>c</sup> − 1], s[i·2<sup>c + 1</sup> + 2<sup>c + 1</sup> − 1]]</span> <b>else</b> <span class=\"sub\">I</span>)"
                    ],
                    "rhs": [
                     "2 − (i + 1) &lt; z12 ∧ i + 1 ≤ 2",
                     "I"
                    ],
                    "lines": [],
                    "kids": []
                   },
                   {
                    "id": "n201_dist",
                    "rule": "Dist",
                    "status": "checked",
                    "note": "different qubits: Z3",
                    "entail": true,
                    "lhs": [
                     "((i + 1)·2<sup>c + 1</sup> ≤ 2 ∧ 2 − (i + 1) &lt; z12 ∧ i + 1 ≤ 2 ∨ ¬((i + 1)·2<sup>c + 1</sup> ≤ 2) ∧ 2 − (i + 1) &lt; z12 ∧ i + 1 ≤ 2) ∧ ¬((i + 1)·2<sup>c + 1</sup> ≤ 2)",
                     ""
                    ],
                    "rhs": [
                     "(¬((i + 1)·2<sup>c + 1</sup> ≤ 2 ∧ Dist(s[i·2<sup>c + 1</sup> + 2<sup>c</sup> − 1], s[i·2<sup>c + 1</sup> + 2<sup>c + 1</sup> − 1]) ∨ ¬((i + 1)·2<sup>c + 1</sup> ≤ 2)) ∨ true) ∧ (¬true ∨ (i + 1)·2<sup>c + 1</sup> ≤ 2 ∧ Dist(s[i·2<sup>c + 1</sup> + 2<sup>c</sup> − 1], s[i·2<sup>c + 1</sup> + 2<sup>c + 1</sup> − 1]) ∨ ¬((i + 1)·2<sup>c + 1</sup> ≤ 2))",
                     ""
                    ],
                    "lines": [],
                    "kids": []
                   },
                   {
                    "id": "n197_skip",
                    "rule": "Skip",
                    "status": "rule",
                    "note": "",
                    "pre": [
                     "2 − (i + 1) &lt; z12 ∧ i + 1 ≤ 2",
                     "I"
                    ],
                    "post": [
                     "2 − (i + 1) &lt; z12 ∧ i + 1 ≤ 2",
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
                "id": "n195_ass",
                "rule": "Ass",
                "status": "rule",
                "note": "",
                "pre": [
                 "2 − (i + 1) &lt; z12 ∧ i + 1 ≤ 2",
                 "I"
                ],
                "post": [
                 "2 − i &lt; z12",
                 "I"
                ],
                "prog": "i := i + 1",
                "lines": [
                 10
                ],
                "marks": {
                 "pre": [
                  "2 − <span class=\"sb\">(i + 1)</span> &lt; z12 ∧ <span class=\"sb\">i + 1</span> ≤ 2",
                  "I"
                 ],
                 "post": [
                  "2 − <span class=\"sbx\">i</span> &lt; z12",
                  "I"
                 ],
                 "subst": "[<span class=\"sb\">i + 1</span>/<span class=\"sbx\">i</span>]"
                },
                "kids": []
               }
              ]
             },
             {
              "id": "n209_ent",
              "rule": "arith",
              "status": "checked",
              "note": "classical: Z3; quantum: same predicate",
              "entail": true,
              "lhs": [
               "0 ≤ c ∧ c &lt; 1 ∧ 0 ≤ i ∧ i ≤ 2",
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
            "id": "n211_ent",
            "rule": "Conseq",
            "status": "tested",
            "note": "classical: Z3; quantum: numeric only: 256-dimensional, 3 random samples in each of 1 classical state(s), floating point (lowest eigenvalue 0.0e+00)",
            "entail": true,
            "lhs": [
             "0 ≤ c ∧ c &lt; 1 ∧ 0 ≤ i ∧ i ≤ 2 ∧ ¬(i &lt; 2)",
             "|0⟩<sub>a</sub> ⊗ |<span class=\"nm\" data-def=\"lev\">L</span><sub>c, i</sub><span class=\"nm\" data-def=\"net\">N</span><sub>c</sub><span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨⋯|"
            ],
            "rhs": [
             "0 ≤ c + 1 ∧ c + 1 ≤ 1 ∧ c + 1 ≤ 6",
             "|0⟩<sub>a</sub> ⊗ |<span class=\"nm\" data-def=\"net\">N</span><sub>c + 1</sub><span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨⋯|"
            ],
            "lines": [],
            "kids": []
           }
          ]
         },
         {
          "id": "n180_ass",
          "rule": "Ass",
          "status": "rule",
          "note": "",
          "pre": [
           "0 ≤ c + 1 ∧ c + 1 ≤ 1 ∧ c + 1 ≤ 6",
           "|0⟩<sub>a</sub> ⊗ |<span class=\"nm\" data-def=\"net\">N</span><sub>c + 1</sub><span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨⋯|"
          ],
          "post": [
           "0 ≤ c ∧ c ≤ 1",
           "|0⟩<sub>a</sub> ⊗ |<span class=\"nm\" data-def=\"net\">N</span><sub>c</sub><span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨⋯|"
          ],
          "prog": "c := c + 1",
          "lines": [
           12
          ],
          "marks": {
           "pre": [
            "0 ≤ <span class=\"sb\">c + 1</span> ∧ <span class=\"sb\">c + 1</span> ≤ 1 ∧ <span class=\"sb\">c + 1</span> ≤ 6",
            "|0⟩<sub>a</sub> ⊗ |<span class=\"nm\" data-def=\"net\">N</span><sub><span class=\"sb\">c + 1</span></sub><span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨⋯|"
           ],
           "post": [
            "0 ≤ <span class=\"sbx\">c</span> ∧ <span class=\"sbx\">c</span> ≤ 1",
            "|0⟩<sub>a</sub> ⊗ |<span class=\"nm\" data-def=\"net\">N</span><sub><span class=\"sbx\">c</span></sub><span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨⋯|"
           ],
           "subst": "[<span class=\"sb\">c + 1</span>/<span class=\"sbx\">c</span>]"
          },
          "kids": []
         }
        ]
       },
       {
        "id": "n253_seqconseq",
        "rule": "Seq + Conseq",
        "status": "rule",
        "note": "",
        "pre": [
         "0 ≤ c ∧ c ≤ 1 ∧ c &lt; 1 ∧ 1 − c = z13",
         "I"
        ],
        "post": [
         "1 − c &lt; z13",
         "I"
        ],
        "prog": "i := 0; <b>while</b> i &lt; 2 <b>do</b> <span class=\"sub\"><b>if</b> (i + 1)·2<sup>c + 1</sup> ≤ 2 <b>then</b> <span class=\"nm\" data-def=\"CNOT\">CNOT</span>[s[i·2<sup>c + 1</sup> + 2<sup>c</sup> − 1], s[i·2<sup>c + 1</sup> + 2<sup>c + 1</sup> − 1]] <b>else</b> <b>skip</b> <b>fi</b>; i := i + 1</span> <b>od</b>; c := c + 1",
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
          "id": "n252_ent",
          "rule": "Conseq",
          "status": "checked",
          "note": "classical: Z3; quantum: same predicate",
          "entail": true,
          "lhs": [
           "0 ≤ c ∧ c ≤ 1 ∧ c &lt; 1 ∧ 1 − c = z13",
           "I"
          ],
          "rhs": [
           "0 ≤ c ∧ c &lt; 1 ∧ 0 ≤ 0 ∧ 0 ≤ 2 ∧ 1 − (c + 1) &lt; z13 ∧ c + 1 ≤ 6",
           "I"
          ],
          "lines": [],
          "kids": []
         },
         {
          "id": "n250_ass",
          "rule": "Ass",
          "status": "rule",
          "note": "",
          "pre": [
           "0 ≤ c ∧ c &lt; 1 ∧ 0 ≤ 0 ∧ 0 ≤ 2 ∧ 1 − (c + 1) &lt; z13 ∧ c + 1 ≤ 6",
           "I"
          ],
          "post": [
           "0 ≤ c ∧ c &lt; 1 ∧ 0 ≤ i ∧ i ≤ 2 ∧ 1 − (c + 1) &lt; z13 ∧ c + 1 ≤ 6",
           "I"
          ],
          "prog": "i := 0",
          "lines": [
           3
          ],
          "marks": {
           "pre": [
            "0 ≤ c ∧ c &lt; 1 ∧ 0 ≤ <span class=\"sb\">0</span> ∧ <span class=\"sb\">0</span> ≤ 2 ∧ 1 − (c + 1) &lt; z13 ∧ c + 1 ≤ 6",
            "I"
           ],
           "post": [
            "0 ≤ c ∧ c &lt; 1 ∧ 0 ≤ <span class=\"sbx\">i</span> ∧ <span class=\"sbx\">i</span> ≤ 2 ∧ 1 − (c + 1) &lt; z13 ∧ c + 1 ≤ 6",
            "I"
           ],
           "subst": "[<span class=\"sb\">0</span>/<span class=\"sbx\">i</span>]"
          },
          "kids": []
         },
         {
          "id": "n249_conseq",
          "rule": "Conseq",
          "status": "rule",
          "note": "",
          "pre": [
           "0 ≤ c ∧ c &lt; 1 ∧ 0 ≤ i ∧ i ≤ 2 ∧ 1 − (c + 1) &lt; z13 ∧ c + 1 ≤ 6",
           "I"
          ],
          "post": [
           "1 − (c + 1) &lt; z13 ∧ c + 1 ≤ 6",
           "I"
          ],
          "prog": "<b>while</b> i &lt; 2 <b>do</b> <span class=\"sub\"><b>if</b> (i + 1)·2<sup>c + 1</sup> ≤ 2 <b>then</b> <span class=\"nm\" data-def=\"CNOT\">CNOT</span>[s[i·2<sup>c + 1</sup> + 2<sup>c</sup> − 1], s[i·2<sup>c + 1</sup> + 2<sup>c + 1</sup> − 1]] <b>else</b> <b>skip</b> <b>fi</b>; i := i + 1</span> <b>od</b>",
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
            "id": "n247_looptot",
            "rule": "Loop-tot",
            "status": "rule",
            "note": "",
            "pre": [
             "0 ≤ c ∧ c &lt; 1 ∧ 0 ≤ i ∧ i ≤ 2 ∧ 1 − (c + 1) &lt; z13 ∧ c + 1 ≤ 6",
             "I"
            ],
            "post": [
             "0 ≤ c ∧ c &lt; 1 ∧ 0 ≤ i ∧ i ≤ 2 ∧ 1 − (c + 1) &lt; z13 ∧ c + 1 ≤ 6 ∧ ¬(i &lt; 2)",
             "I"
            ],
            "prog": "<b>while</b> i &lt; 2 <b>do</b> <span class=\"sub\"><b>if</b> (i + 1)·2<sup>c + 1</sup> ≤ 2 <b>then</b> <span class=\"nm\" data-def=\"CNOT\">CNOT</span>[s[i·2<sup>c + 1</sup> + 2<sup>c</sup> − 1], s[i·2<sup>c + 1</sup> + 2<sup>c + 1</sup> − 1]] <b>else</b> <b>skip</b> <b>fi</b>; i := i + 1</span> <b>od</b>",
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
              "id": "n231_seqconseq",
              "rule": "Seq + Conseq",
              "status": "rule",
              "note": "",
              "pre": [
               "0 ≤ c ∧ c &lt; 1 ∧ 0 ≤ i ∧ i ≤ 2 ∧ 1 − (c + 1) &lt; z13 ∧ c + 1 ≤ 6 ∧ i &lt; 2",
               "I"
              ],
              "post": [
               "0 ≤ c ∧ c &lt; 1 ∧ 0 ≤ i ∧ i ≤ 2 ∧ 1 − (c + 1) &lt; z13 ∧ c + 1 ≤ 6",
               "I"
              ],
              "prog": "<b>if</b> (i + 1)·2<sup>c + 1</sup> ≤ 2 <b>then</b> <span class=\"nm\" data-def=\"CNOT\">CNOT</span>[s[i·2<sup>c + 1</sup> + 2<sup>c</sup> − 1], s[i·2<sup>c + 1</sup> + 2<sup>c + 1</sup> − 1]] <b>else</b> <b>skip</b> <b>fi</b>; i := i + 1",
              "lines": [
               5,
               6,
               8,
               9,
               10
              ],
              "kids": [
               {
                "id": "n230_ent",
                "rule": "Conseq",
                "status": "tested",
                "note": "classical: Z3; quantum: numeric only: 256-dimensional, 3 random samples in each of 2 classical state(s), floating point (lowest eigenvalue 0.0e+00)",
                "entail": true,
                "lhs": [
                 "0 ≤ c ∧ c &lt; 1 ∧ 0 ≤ i ∧ i ≤ 2 ∧ 1 − (c + 1) &lt; z13 ∧ c + 1 ≤ 6 ∧ i &lt; 2",
                 "I"
                ],
                "rhs": [
                 "(i + 1)·2<sup>c + 1</sup> ≤ 2 ∧ 0 ≤ c ∧ c &lt; 1 ∧ 0 ≤ i + 1 ∧ i + 1 ≤ 2 ∧ 1 − (c + 1) &lt; z13 ∧ c + 1 ≤ 6 ∨ ¬((i + 1)·2<sup>c + 1</sup> ≤ 2) ∧ 0 ≤ c ∧ c &lt; 1 ∧ 0 ≤ i + 1 ∧ i + 1 ≤ 2 ∧ 1 − (c + 1) &lt; z13 ∧ c + 1 ≤ 6",
                 "(<b>if</b> (i + 1)·2<sup>c + 1</sup> ≤ 2 <b>then</b> <span class=\"sub\"><span class=\"nm\" data-def=\"CNOT\">CNOT</span>[s[i·2<sup>c + 1</sup> + 2<sup>c</sup> − 1], s[i·2<sup>c + 1</sup> + 2<sup>c + 1</sup> − 1]]<sup>†</sup>I<span class=\"nm\" data-def=\"CNOT\">CNOT</span>[s[i·2<sup>c + 1</sup> + 2<sup>c</sup> − 1], s[i·2<sup>c + 1</sup> + 2<sup>c + 1</sup> − 1]]</span> <b>else</b> <span class=\"sub\">I</span>)"
                ],
                "lines": [],
                "kids": []
               },
               {
                "id": "n229_dist",
                "rule": "Dist",
                "status": "checked",
                "note": "different qubits: Z3",
                "entail": true,
                "lhs": [
                 "0 ≤ c ∧ c &lt; 1 ∧ 0 ≤ i ∧ i ≤ 2 ∧ 1 − (c + 1) &lt; z13 ∧ c + 1 ≤ 6 ∧ i &lt; 2",
                 ""
                ],
                "rhs": [
                 "(i + 1)·2<sup>c + 1</sup> ≤ 2 ∧ Dist(s[i·2<sup>c + 1</sup> + 2<sup>c</sup> − 1], s[i·2<sup>c + 1</sup> + 2<sup>c + 1</sup> − 1]) ∨ ¬((i + 1)·2<sup>c + 1</sup> ≤ 2)",
                 ""
                ],
                "lines": [],
                "kids": []
               },
               {
                "id": "n227_cond",
                "rule": "Cond",
                "status": "rule",
                "note": "",
                "pre": [
                 "(i + 1)·2<sup>c + 1</sup> ≤ 2 ∧ 0 ≤ c ∧ c &lt; 1 ∧ 0 ≤ i + 1 ∧ i + 1 ≤ 2 ∧ 1 − (c + 1) &lt; z13 ∧ c + 1 ≤ 6 ∨ ¬((i + 1)·2<sup>c + 1</sup> ≤ 2) ∧ 0 ≤ c ∧ c &lt; 1 ∧ 0 ≤ i + 1 ∧ i + 1 ≤ 2 ∧ 1 − (c + 1) &lt; z13 ∧ c + 1 ≤ 6",
                 "(<b>if</b> (i + 1)·2<sup>c + 1</sup> ≤ 2 <b>then</b> <span class=\"sub\"><span class=\"nm\" data-def=\"CNOT\">CNOT</span>[s[i·2<sup>c + 1</sup> + 2<sup>c</sup> − 1], s[i·2<sup>c + 1</sup> + 2<sup>c + 1</sup> − 1]]<sup>†</sup>I<span class=\"nm\" data-def=\"CNOT\">CNOT</span>[s[i·2<sup>c + 1</sup> + 2<sup>c</sup> − 1], s[i·2<sup>c + 1</sup> + 2<sup>c + 1</sup> − 1]]</span> <b>else</b> <span class=\"sub\">I</span>)"
                ],
                "post": [
                 "0 ≤ c ∧ c &lt; 1 ∧ 0 ≤ i + 1 ∧ i + 1 ≤ 2 ∧ 1 − (c + 1) &lt; z13 ∧ c + 1 ≤ 6",
                 "I"
                ],
                "prog": "<b>if</b> (i + 1)·2<sup>c + 1</sup> ≤ 2 <b>then</b> <span class=\"nm\" data-def=\"CNOT\">CNOT</span>[s[i·2<sup>c + 1</sup> + 2<sup>c</sup> − 1], s[i·2<sup>c + 1</sup> + 2<sup>c + 1</sup> − 1]] <b>else</b> <b>skip</b> <b>fi</b>",
                "lines": [
                 5,
                 6,
                 8,
                 9
                ],
                "kids": [
                 {
                  "id": "n223_conseq",
                  "rule": "Conseq",
                  "status": "rule",
                  "note": "",
                  "pre": [
                   "((i + 1)·2<sup>c + 1</sup> ≤ 2 ∧ 0 ≤ c ∧ c &lt; 1 ∧ 0 ≤ i + 1 ∧ i + 1 ≤ 2 ∧ 1 − (c + 1) &lt; z13 ∧ c + 1 ≤ 6 ∨ ¬((i + 1)·2<sup>c + 1</sup> ≤ 2) ∧ 0 ≤ c ∧ c &lt; 1 ∧ 0 ≤ i + 1 ∧ i + 1 ≤ 2 ∧ 1 − (c + 1) &lt; z13 ∧ c + 1 ≤ 6) ∧ (i + 1)·2<sup>c + 1</sup> ≤ 2",
                   "(<b>if</b> (i + 1)·2<sup>c + 1</sup> ≤ 2 <b>then</b> <span class=\"sub\"><span class=\"nm\" data-def=\"CNOT\">CNOT</span>[s[i·2<sup>c + 1</sup> + 2<sup>c</sup> − 1], s[i·2<sup>c + 1</sup> + 2<sup>c + 1</sup> − 1]]<sup>†</sup>I<span class=\"nm\" data-def=\"CNOT\">CNOT</span>[s[i·2<sup>c + 1</sup> + 2<sup>c</sup> − 1], s[i·2<sup>c + 1</sup> + 2<sup>c + 1</sup> − 1]]</span> <b>else</b> <span class=\"sub\">I</span>)"
                  ],
                  "post": [
                   "0 ≤ c ∧ c &lt; 1 ∧ 0 ≤ i + 1 ∧ i + 1 ≤ 2 ∧ 1 − (c + 1) &lt; z13 ∧ c + 1 ≤ 6",
                   "I"
                  ],
                  "prog": "<span class=\"nm\" data-def=\"CNOT\">CNOT</span>[s[i·2<sup>c + 1</sup> + 2<sup>c</sup> − 1], s[i·2<sup>c + 1</sup> + 2<sup>c + 1</sup> − 1]]",
                  "lines": [
                   6
                  ],
                  "kids": [
                   {
                    "id": "n222_ent",
                    "rule": "Conseq",
                    "status": "tested",
                    "note": "classical: Z3; quantum: numeric only: 256-dimensional, 3 random samples in each of 1 classical state(s), floating point (lowest eigenvalue 0.0e+00)",
                    "entail": true,
                    "lhs": [
                     "((i + 1)·2<sup>c + 1</sup> ≤ 2 ∧ 0 ≤ c ∧ c &lt; 1 ∧ 0 ≤ i + 1 ∧ i + 1 ≤ 2 ∧ 1 − (c + 1) &lt; z13 ∧ c + 1 ≤ 6 ∨ ¬((i + 1)·2<sup>c + 1</sup> ≤ 2) ∧ 0 ≤ c ∧ c &lt; 1 ∧ 0 ≤ i + 1 ∧ i + 1 ≤ 2 ∧ 1 − (c + 1) &lt; z13 ∧ c + 1 ≤ 6) ∧ (i + 1)·2<sup>c + 1</sup> ≤ 2",
                     "(<b>if</b> (i + 1)·2<sup>c + 1</sup> ≤ 2 <b>then</b> <span class=\"sub\"><span class=\"nm\" data-def=\"CNOT\">CNOT</span>[s[i·2<sup>c + 1</sup> + 2<sup>c</sup> − 1], s[i·2<sup>c + 1</sup> + 2<sup>c + 1</sup> − 1]]<sup>†</sup>I<span class=\"nm\" data-def=\"CNOT\">CNOT</span>[s[i·2<sup>c + 1</sup> + 2<sup>c</sup> − 1], s[i·2<sup>c + 1</sup> + 2<sup>c + 1</sup> − 1]]</span> <b>else</b> <span class=\"sub\">I</span>)"
                    ],
                    "rhs": [
                     "0 ≤ c ∧ c &lt; 1 ∧ 0 ≤ i + 1 ∧ i + 1 ≤ 2 ∧ 1 − (c + 1) &lt; z13 ∧ c + 1 ≤ 6",
                     "<span class=\"nm\" data-def=\"CNOT\">CNOT</span>[s[i·2<sup>c + 1</sup> + 2<sup>c</sup> − 1], s[i·2<sup>c + 1</sup> + 2<sup>c + 1</sup> − 1]]<sup>†</sup>I<span class=\"nm\" data-def=\"CNOT\">CNOT</span>[s[i·2<sup>c + 1</sup> + 2<sup>c</sup> − 1], s[i·2<sup>c + 1</sup> + 2<sup>c + 1</sup> − 1]]"
                    ],
                    "lines": [],
                    "kids": []
                   },
                   {
                    "id": "n221_dist",
                    "rule": "Dist",
                    "status": "checked",
                    "note": "different qubits: Z3",
                    "entail": true,
                    "lhs": [
                     "((i + 1)·2<sup>c + 1</sup> ≤ 2 ∧ 0 ≤ c ∧ c &lt; 1 ∧ 0 ≤ i + 1 ∧ i + 1 ≤ 2 ∧ 1 − (c + 1) &lt; z13 ∧ c + 1 ≤ 6 ∨ ¬((i + 1)·2<sup>c + 1</sup> ≤ 2) ∧ 0 ≤ c ∧ c &lt; 1 ∧ 0 ≤ i + 1 ∧ i + 1 ≤ 2 ∧ 1 − (c + 1) &lt; z13 ∧ c + 1 ≤ 6) ∧ (i + 1)·2<sup>c + 1</sup> ≤ 2",
                     ""
                    ],
                    "rhs": [
                     "(¬((i + 1)·2<sup>c + 1</sup> ≤ 2 ∧ Dist(s[i·2<sup>c + 1</sup> + 2<sup>c</sup> − 1], s[i·2<sup>c + 1</sup> + 2<sup>c + 1</sup> − 1]) ∨ ¬((i + 1)·2<sup>c + 1</sup> ≤ 2)) ∨ Dist(s[i·2<sup>c + 1</sup> + 2<sup>c</sup> − 1], s[i·2<sup>c + 1</sup> + 2<sup>c + 1</sup> − 1])) ∧ (¬Dist(s[i·2<sup>c + 1</sup> + 2<sup>c</sup> − 1], s[i·2<sup>c + 1</sup> + 2<sup>c + 1</sup> − 1]) ∨ (i + 1)·2<sup>c + 1</sup> ≤ 2 ∧ Dist(s[i·2<sup>c + 1</sup> + 2<sup>c</sup> − 1], s[i·2<sup>c + 1</sup> + 2<sup>c + 1</sup> − 1]) ∨ ¬((i + 1)·2<sup>c + 1</sup> ≤ 2))",
                     ""
                    ],
                    "lines": [],
                    "kids": []
                   },
                   {
                    "id": "n219_uni",
                    "rule": "Uni",
                    "status": "rule",
                    "note": "",
                    "pre": [
                     "0 ≤ c ∧ c &lt; 1 ∧ 0 ≤ i + 1 ∧ i + 1 ≤ 2 ∧ 1 − (c + 1) &lt; z13 ∧ c + 1 ≤ 6",
                     "<span class=\"nm\" data-def=\"CNOT\">CNOT</span>[s[i·2<sup>c + 1</sup> + 2<sup>c</sup> − 1], s[i·2<sup>c + 1</sup> + 2<sup>c + 1</sup> − 1]]<sup>†</sup>I<span class=\"nm\" data-def=\"CNOT\">CNOT</span>[s[i·2<sup>c + 1</sup> + 2<sup>c</sup> − 1], s[i·2<sup>c + 1</sup> + 2<sup>c + 1</sup> − 1]]"
                    ],
                    "post": [
                     "0 ≤ c ∧ c &lt; 1 ∧ 0 ≤ i + 1 ∧ i + 1 ≤ 2 ∧ 1 − (c + 1) &lt; z13 ∧ c + 1 ≤ 6",
                     "I"
                    ],
                    "prog": "<span class=\"nm\" data-def=\"CNOT\">CNOT</span>[s[i·2<sup>c + 1</sup> + 2<sup>c</sup> − 1], s[i·2<sup>c + 1</sup> + 2<sup>c + 1</sup> − 1]]",
                    "lines": [
                     6
                    ],
                    "kids": []
                   }
                  ]
                 },
                 {
                  "id": "n226_conseq",
                  "rule": "Conseq",
                  "status": "rule",
                  "note": "",
                  "pre": [
                   "((i + 1)·2<sup>c + 1</sup> ≤ 2 ∧ 0 ≤ c ∧ c &lt; 1 ∧ 0 ≤ i + 1 ∧ i + 1 ≤ 2 ∧ 1 − (c + 1) &lt; z13 ∧ c + 1 ≤ 6 ∨ ¬((i + 1)·2<sup>c + 1</sup> ≤ 2) ∧ 0 ≤ c ∧ c &lt; 1 ∧ 0 ≤ i + 1 ∧ i + 1 ≤ 2 ∧ 1 − (c + 1) &lt; z13 ∧ c + 1 ≤ 6) ∧ ¬((i + 1)·2<sup>c + 1</sup> ≤ 2)",
                   "(<b>if</b> (i + 1)·2<sup>c + 1</sup> ≤ 2 <b>then</b> <span class=\"sub\"><span class=\"nm\" data-def=\"CNOT\">CNOT</span>[s[i·2<sup>c + 1</sup> + 2<sup>c</sup> − 1], s[i·2<sup>c + 1</sup> + 2<sup>c + 1</sup> − 1]]<sup>†</sup>I<span class=\"nm\" data-def=\"CNOT\">CNOT</span>[s[i·2<sup>c + 1</sup> + 2<sup>c</sup> − 1], s[i·2<sup>c + 1</sup> + 2<sup>c + 1</sup> − 1]]</span> <b>else</b> <span class=\"sub\">I</span>)"
                  ],
                  "post": [
                   "0 ≤ c ∧ c &lt; 1 ∧ 0 ≤ i + 1 ∧ i + 1 ≤ 2 ∧ 1 − (c + 1) &lt; z13 ∧ c + 1 ≤ 6",
                   "I"
                  ],
                  "prog": "<b>skip</b>",
                  "lines": [
                   8
                  ],
                  "kids": [
                   {
                    "id": "n225_ent",
                    "rule": "Conseq",
                    "status": "tested",
                    "note": "classical: Z3; quantum: numeric only: 256-dimensional, 3 random samples in each of 1 classical state(s), floating point (lowest eigenvalue 0.0e+00)",
                    "entail": true,
                    "lhs": [
                     "((i + 1)·2<sup>c + 1</sup> ≤ 2 ∧ 0 ≤ c ∧ c &lt; 1 ∧ 0 ≤ i + 1 ∧ i + 1 ≤ 2 ∧ 1 − (c + 1) &lt; z13 ∧ c + 1 ≤ 6 ∨ ¬((i + 1)·2<sup>c + 1</sup> ≤ 2) ∧ 0 ≤ c ∧ c &lt; 1 ∧ 0 ≤ i + 1 ∧ i + 1 ≤ 2 ∧ 1 − (c + 1) &lt; z13 ∧ c + 1 ≤ 6) ∧ ¬((i + 1)·2<sup>c + 1</sup> ≤ 2)",
                     "(<b>if</b> (i + 1)·2<sup>c + 1</sup> ≤ 2 <b>then</b> <span class=\"sub\"><span class=\"nm\" data-def=\"CNOT\">CNOT</span>[s[i·2<sup>c + 1</sup> + 2<sup>c</sup> − 1], s[i·2<sup>c + 1</sup> + 2<sup>c + 1</sup> − 1]]<sup>†</sup>I<span class=\"nm\" data-def=\"CNOT\">CNOT</span>[s[i·2<sup>c + 1</sup> + 2<sup>c</sup> − 1], s[i·2<sup>c + 1</sup> + 2<sup>c + 1</sup> − 1]]</span> <b>else</b> <span class=\"sub\">I</span>)"
                    ],
                    "rhs": [
                     "0 ≤ c ∧ c &lt; 1 ∧ 0 ≤ i + 1 ∧ i + 1 ≤ 2 ∧ 1 − (c + 1) &lt; z13 ∧ c + 1 ≤ 6",
                     "I"
                    ],
                    "lines": [],
                    "kids": []
                   },
                   {
                    "id": "n224_dist",
                    "rule": "Dist",
                    "status": "checked",
                    "note": "different qubits: Z3",
                    "entail": true,
                    "lhs": [
                     "((i + 1)·2<sup>c + 1</sup> ≤ 2 ∧ 0 ≤ c ∧ c &lt; 1 ∧ 0 ≤ i + 1 ∧ i + 1 ≤ 2 ∧ 1 − (c + 1) &lt; z13 ∧ c + 1 ≤ 6 ∨ ¬((i + 1)·2<sup>c + 1</sup> ≤ 2) ∧ 0 ≤ c ∧ c &lt; 1 ∧ 0 ≤ i + 1 ∧ i + 1 ≤ 2 ∧ 1 − (c + 1) &lt; z13 ∧ c + 1 ≤ 6) ∧ ¬((i + 1)·2<sup>c + 1</sup> ≤ 2)",
                     ""
                    ],
                    "rhs": [
                     "(¬((i + 1)·2<sup>c + 1</sup> ≤ 2 ∧ Dist(s[i·2<sup>c + 1</sup> + 2<sup>c</sup> − 1], s[i·2<sup>c + 1</sup> + 2<sup>c + 1</sup> − 1]) ∨ ¬((i + 1)·2<sup>c + 1</sup> ≤ 2)) ∨ true) ∧ (¬true ∨ (i + 1)·2<sup>c + 1</sup> ≤ 2 ∧ Dist(s[i·2<sup>c + 1</sup> + 2<sup>c</sup> − 1], s[i·2<sup>c + 1</sup> + 2<sup>c + 1</sup> − 1]) ∨ ¬((i + 1)·2<sup>c + 1</sup> ≤ 2))",
                     ""
                    ],
                    "lines": [],
                    "kids": []
                   },
                   {
                    "id": "n220_skip",
                    "rule": "Skip",
                    "status": "rule",
                    "note": "",
                    "pre": [
                     "0 ≤ c ∧ c &lt; 1 ∧ 0 ≤ i + 1 ∧ i + 1 ≤ 2 ∧ 1 − (c + 1) &lt; z13 ∧ c + 1 ≤ 6",
                     "I"
                    ],
                    "post": [
                     "0 ≤ c ∧ c &lt; 1 ∧ 0 ≤ i + 1 ∧ i + 1 ≤ 2 ∧ 1 − (c + 1) &lt; z13 ∧ c + 1 ≤ 6",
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
                "id": "n218_ass",
                "rule": "Ass",
                "status": "rule",
                "note": "",
                "pre": [
                 "0 ≤ c ∧ c &lt; 1 ∧ 0 ≤ i + 1 ∧ i + 1 ≤ 2 ∧ 1 − (c + 1) &lt; z13 ∧ c + 1 ≤ 6",
                 "I"
                ],
                "post": [
                 "0 ≤ c ∧ c &lt; 1 ∧ 0 ≤ i ∧ i ≤ 2 ∧ 1 − (c + 1) &lt; z13 ∧ c + 1 ≤ 6",
                 "I"
                ],
                "prog": "i := i + 1",
                "lines": [
                 10
                ],
                "marks": {
                 "pre": [
                  "0 ≤ c ∧ c &lt; 1 ∧ 0 ≤ <span class=\"sb\">i + 1</span> ∧ <span class=\"sb\">i + 1</span> ≤ 2 ∧ 1 − (c + 1) &lt; z13 ∧ c + 1 ≤ 6",
                  "I"
                 ],
                 "post": [
                  "0 ≤ c ∧ c &lt; 1 ∧ 0 ≤ <span class=\"sbx\">i</span> ∧ <span class=\"sbx\">i</span> ≤ 2 ∧ 1 − (c + 1) &lt; z13 ∧ c + 1 ≤ 6",
                  "I"
                 ],
                 "subst": "[<span class=\"sb\">i + 1</span>/<span class=\"sbx\">i</span>]"
                },
                "kids": []
               }
              ]
             },
             {
              "id": "n245_seqconseq",
              "rule": "Seq + Conseq",
              "status": "rule",
              "note": "",
              "pre": [
               "0 ≤ c ∧ c &lt; 1 ∧ 0 ≤ i ∧ i ≤ 2 ∧ 1 − (c + 1) &lt; z13 ∧ c + 1 ≤ 6 ∧ i &lt; 2 ∧ 2 − i = z14",
               "I"
              ],
              "post": [
               "2 − i &lt; z14",
               "I"
              ],
              "prog": "<b>if</b> (i + 1)·2<sup>c + 1</sup> ≤ 2 <b>then</b> <span class=\"nm\" data-def=\"CNOT\">CNOT</span>[s[i·2<sup>c + 1</sup> + 2<sup>c</sup> − 1], s[i·2<sup>c + 1</sup> + 2<sup>c + 1</sup> − 1]] <b>else</b> <b>skip</b> <b>fi</b>; i := i + 1",
              "lines": [
               5,
               6,
               8,
               9,
               10
              ],
              "kids": [
               {
                "id": "n244_ent",
                "rule": "Conseq",
                "status": "tested",
                "note": "classical: Z3; quantum: numeric only: 256-dimensional, 3 random samples in each of 2 classical state(s), floating point (lowest eigenvalue 0.0e+00)",
                "entail": true,
                "lhs": [
                 "0 ≤ c ∧ c &lt; 1 ∧ 0 ≤ i ∧ i ≤ 2 ∧ 1 − (c + 1) &lt; z13 ∧ c + 1 ≤ 6 ∧ i &lt; 2 ∧ 2 − i = z14",
                 "I"
                ],
                "rhs": [
                 "(i + 1)·2<sup>c + 1</sup> ≤ 2 ∧ 2 − (i + 1) &lt; z14 ∧ i + 1 ≤ 2 ∨ ¬((i + 1)·2<sup>c + 1</sup> ≤ 2) ∧ 2 − (i + 1) &lt; z14 ∧ i + 1 ≤ 2",
                 "(<b>if</b> (i + 1)·2<sup>c + 1</sup> ≤ 2 <b>then</b> <span class=\"sub\"><span class=\"nm\" data-def=\"CNOT\">CNOT</span>[s[i·2<sup>c + 1</sup> + 2<sup>c</sup> − 1], s[i·2<sup>c + 1</sup> + 2<sup>c + 1</sup> − 1]]<sup>†</sup>I<span class=\"nm\" data-def=\"CNOT\">CNOT</span>[s[i·2<sup>c + 1</sup> + 2<sup>c</sup> − 1], s[i·2<sup>c + 1</sup> + 2<sup>c + 1</sup> − 1]]</span> <b>else</b> <span class=\"sub\">I</span>)"
                ],
                "lines": [],
                "kids": []
               },
               {
                "id": "n243_dist",
                "rule": "Dist",
                "status": "checked",
                "note": "different qubits: Z3",
                "entail": true,
                "lhs": [
                 "0 ≤ c ∧ c &lt; 1 ∧ 0 ≤ i ∧ i ≤ 2 ∧ 1 − (c + 1) &lt; z13 ∧ c + 1 ≤ 6 ∧ i &lt; 2 ∧ 2 − i = z14",
                 ""
                ],
                "rhs": [
                 "(i + 1)·2<sup>c + 1</sup> ≤ 2 ∧ Dist(s[i·2<sup>c + 1</sup> + 2<sup>c</sup> − 1], s[i·2<sup>c + 1</sup> + 2<sup>c + 1</sup> − 1]) ∨ ¬((i + 1)·2<sup>c + 1</sup> ≤ 2)",
                 ""
                ],
                "lines": [],
                "kids": []
               },
               {
                "id": "n241_cond",
                "rule": "Cond",
                "status": "rule",
                "note": "",
                "pre": [
                 "(i + 1)·2<sup>c + 1</sup> ≤ 2 ∧ 2 − (i + 1) &lt; z14 ∧ i + 1 ≤ 2 ∨ ¬((i + 1)·2<sup>c + 1</sup> ≤ 2) ∧ 2 − (i + 1) &lt; z14 ∧ i + 1 ≤ 2",
                 "(<b>if</b> (i + 1)·2<sup>c + 1</sup> ≤ 2 <b>then</b> <span class=\"sub\"><span class=\"nm\" data-def=\"CNOT\">CNOT</span>[s[i·2<sup>c + 1</sup> + 2<sup>c</sup> − 1], s[i·2<sup>c + 1</sup> + 2<sup>c + 1</sup> − 1]]<sup>†</sup>I<span class=\"nm\" data-def=\"CNOT\">CNOT</span>[s[i·2<sup>c + 1</sup> + 2<sup>c</sup> − 1], s[i·2<sup>c + 1</sup> + 2<sup>c + 1</sup> − 1]]</span> <b>else</b> <span class=\"sub\">I</span>)"
                ],
                "post": [
                 "2 − (i + 1) &lt; z14 ∧ i + 1 ≤ 2",
                 "I"
                ],
                "prog": "<b>if</b> (i + 1)·2<sup>c + 1</sup> ≤ 2 <b>then</b> <span class=\"nm\" data-def=\"CNOT\">CNOT</span>[s[i·2<sup>c + 1</sup> + 2<sup>c</sup> − 1], s[i·2<sup>c + 1</sup> + 2<sup>c + 1</sup> − 1]] <b>else</b> <b>skip</b> <b>fi</b>",
                "lines": [
                 5,
                 6,
                 8,
                 9
                ],
                "kids": [
                 {
                  "id": "n237_conseq",
                  "rule": "Conseq",
                  "status": "rule",
                  "note": "",
                  "pre": [
                   "((i + 1)·2<sup>c + 1</sup> ≤ 2 ∧ 2 − (i + 1) &lt; z14 ∧ i + 1 ≤ 2 ∨ ¬((i + 1)·2<sup>c + 1</sup> ≤ 2) ∧ 2 − (i + 1) &lt; z14 ∧ i + 1 ≤ 2) ∧ (i + 1)·2<sup>c + 1</sup> ≤ 2",
                   "(<b>if</b> (i + 1)·2<sup>c + 1</sup> ≤ 2 <b>then</b> <span class=\"sub\"><span class=\"nm\" data-def=\"CNOT\">CNOT</span>[s[i·2<sup>c + 1</sup> + 2<sup>c</sup> − 1], s[i·2<sup>c + 1</sup> + 2<sup>c + 1</sup> − 1]]<sup>†</sup>I<span class=\"nm\" data-def=\"CNOT\">CNOT</span>[s[i·2<sup>c + 1</sup> + 2<sup>c</sup> − 1], s[i·2<sup>c + 1</sup> + 2<sup>c + 1</sup> − 1]]</span> <b>else</b> <span class=\"sub\">I</span>)"
                  ],
                  "post": [
                   "2 − (i + 1) &lt; z14 ∧ i + 1 ≤ 2",
                   "I"
                  ],
                  "prog": "<span class=\"nm\" data-def=\"CNOT\">CNOT</span>[s[i·2<sup>c + 1</sup> + 2<sup>c</sup> − 1], s[i·2<sup>c + 1</sup> + 2<sup>c + 1</sup> − 1]]",
                  "lines": [
                   6
                  ],
                  "kids": [
                   {
                    "id": "n236_ent",
                    "rule": "Conseq",
                    "status": "tested",
                    "note": "classical: Z3; quantum: numeric only: 256-dimensional, 3 random samples in each of 1 classical state(s), floating point (lowest eigenvalue 0.0e+00)",
                    "entail": true,
                    "lhs": [
                     "((i + 1)·2<sup>c + 1</sup> ≤ 2 ∧ 2 − (i + 1) &lt; z14 ∧ i + 1 ≤ 2 ∨ ¬((i + 1)·2<sup>c + 1</sup> ≤ 2) ∧ 2 − (i + 1) &lt; z14 ∧ i + 1 ≤ 2) ∧ (i + 1)·2<sup>c + 1</sup> ≤ 2",
                     "(<b>if</b> (i + 1)·2<sup>c + 1</sup> ≤ 2 <b>then</b> <span class=\"sub\"><span class=\"nm\" data-def=\"CNOT\">CNOT</span>[s[i·2<sup>c + 1</sup> + 2<sup>c</sup> − 1], s[i·2<sup>c + 1</sup> + 2<sup>c + 1</sup> − 1]]<sup>†</sup>I<span class=\"nm\" data-def=\"CNOT\">CNOT</span>[s[i·2<sup>c + 1</sup> + 2<sup>c</sup> − 1], s[i·2<sup>c + 1</sup> + 2<sup>c + 1</sup> − 1]]</span> <b>else</b> <span class=\"sub\">I</span>)"
                    ],
                    "rhs": [
                     "2 − (i + 1) &lt; z14 ∧ i + 1 ≤ 2",
                     "<span class=\"nm\" data-def=\"CNOT\">CNOT</span>[s[i·2<sup>c + 1</sup> + 2<sup>c</sup> − 1], s[i·2<sup>c + 1</sup> + 2<sup>c + 1</sup> − 1]]<sup>†</sup>I<span class=\"nm\" data-def=\"CNOT\">CNOT</span>[s[i·2<sup>c + 1</sup> + 2<sup>c</sup> − 1], s[i·2<sup>c + 1</sup> + 2<sup>c + 1</sup> − 1]]"
                    ],
                    "lines": [],
                    "kids": []
                   },
                   {
                    "id": "n235_dist",
                    "rule": "Dist",
                    "status": "checked",
                    "note": "different qubits: Z3",
                    "entail": true,
                    "lhs": [
                     "((i + 1)·2<sup>c + 1</sup> ≤ 2 ∧ 2 − (i + 1) &lt; z14 ∧ i + 1 ≤ 2 ∨ ¬((i + 1)·2<sup>c + 1</sup> ≤ 2) ∧ 2 − (i + 1) &lt; z14 ∧ i + 1 ≤ 2) ∧ (i + 1)·2<sup>c + 1</sup> ≤ 2",
                     ""
                    ],
                    "rhs": [
                     "(¬((i + 1)·2<sup>c + 1</sup> ≤ 2 ∧ Dist(s[i·2<sup>c + 1</sup> + 2<sup>c</sup> − 1], s[i·2<sup>c + 1</sup> + 2<sup>c + 1</sup> − 1]) ∨ ¬((i + 1)·2<sup>c + 1</sup> ≤ 2)) ∨ Dist(s[i·2<sup>c + 1</sup> + 2<sup>c</sup> − 1], s[i·2<sup>c + 1</sup> + 2<sup>c + 1</sup> − 1])) ∧ (¬Dist(s[i·2<sup>c + 1</sup> + 2<sup>c</sup> − 1], s[i·2<sup>c + 1</sup> + 2<sup>c + 1</sup> − 1]) ∨ (i + 1)·2<sup>c + 1</sup> ≤ 2 ∧ Dist(s[i·2<sup>c + 1</sup> + 2<sup>c</sup> − 1], s[i·2<sup>c + 1</sup> + 2<sup>c + 1</sup> − 1]) ∨ ¬((i + 1)·2<sup>c + 1</sup> ≤ 2))",
                     ""
                    ],
                    "lines": [],
                    "kids": []
                   },
                   {
                    "id": "n233_uni",
                    "rule": "Uni",
                    "status": "rule",
                    "note": "",
                    "pre": [
                     "2 − (i + 1) &lt; z14 ∧ i + 1 ≤ 2",
                     "<span class=\"nm\" data-def=\"CNOT\">CNOT</span>[s[i·2<sup>c + 1</sup> + 2<sup>c</sup> − 1], s[i·2<sup>c + 1</sup> + 2<sup>c + 1</sup> − 1]]<sup>†</sup>I<span class=\"nm\" data-def=\"CNOT\">CNOT</span>[s[i·2<sup>c + 1</sup> + 2<sup>c</sup> − 1], s[i·2<sup>c + 1</sup> + 2<sup>c + 1</sup> − 1]]"
                    ],
                    "post": [
                     "2 − (i + 1) &lt; z14 ∧ i + 1 ≤ 2",
                     "I"
                    ],
                    "prog": "<span class=\"nm\" data-def=\"CNOT\">CNOT</span>[s[i·2<sup>c + 1</sup> + 2<sup>c</sup> − 1], s[i·2<sup>c + 1</sup> + 2<sup>c + 1</sup> − 1]]",
                    "lines": [
                     6
                    ],
                    "kids": []
                   }
                  ]
                 },
                 {
                  "id": "n240_conseq",
                  "rule": "Conseq",
                  "status": "rule",
                  "note": "",
                  "pre": [
                   "((i + 1)·2<sup>c + 1</sup> ≤ 2 ∧ 2 − (i + 1) &lt; z14 ∧ i + 1 ≤ 2 ∨ ¬((i + 1)·2<sup>c + 1</sup> ≤ 2) ∧ 2 − (i + 1) &lt; z14 ∧ i + 1 ≤ 2) ∧ ¬((i + 1)·2<sup>c + 1</sup> ≤ 2)",
                   "(<b>if</b> (i + 1)·2<sup>c + 1</sup> ≤ 2 <b>then</b> <span class=\"sub\"><span class=\"nm\" data-def=\"CNOT\">CNOT</span>[s[i·2<sup>c + 1</sup> + 2<sup>c</sup> − 1], s[i·2<sup>c + 1</sup> + 2<sup>c + 1</sup> − 1]]<sup>†</sup>I<span class=\"nm\" data-def=\"CNOT\">CNOT</span>[s[i·2<sup>c + 1</sup> + 2<sup>c</sup> − 1], s[i·2<sup>c + 1</sup> + 2<sup>c + 1</sup> − 1]]</span> <b>else</b> <span class=\"sub\">I</span>)"
                  ],
                  "post": [
                   "2 − (i + 1) &lt; z14 ∧ i + 1 ≤ 2",
                   "I"
                  ],
                  "prog": "<b>skip</b>",
                  "lines": [
                   8
                  ],
                  "kids": [
                   {
                    "id": "n239_ent",
                    "rule": "Conseq",
                    "status": "tested",
                    "note": "classical: Z3; quantum: numeric only: 256-dimensional, 3 random samples in each of 13 classical state(s), floating point (lowest eigenvalue 0.0e+00)",
                    "entail": true,
                    "lhs": [
                     "((i + 1)·2<sup>c + 1</sup> ≤ 2 ∧ 2 − (i + 1) &lt; z14 ∧ i + 1 ≤ 2 ∨ ¬((i + 1)·2<sup>c + 1</sup> ≤ 2) ∧ 2 − (i + 1) &lt; z14 ∧ i + 1 ≤ 2) ∧ ¬((i + 1)·2<sup>c + 1</sup> ≤ 2)",
                     "(<b>if</b> (i + 1)·2<sup>c + 1</sup> ≤ 2 <b>then</b> <span class=\"sub\"><span class=\"nm\" data-def=\"CNOT\">CNOT</span>[s[i·2<sup>c + 1</sup> + 2<sup>c</sup> − 1], s[i·2<sup>c + 1</sup> + 2<sup>c + 1</sup> − 1]]<sup>†</sup>I<span class=\"nm\" data-def=\"CNOT\">CNOT</span>[s[i·2<sup>c + 1</sup> + 2<sup>c</sup> − 1], s[i·2<sup>c + 1</sup> + 2<sup>c + 1</sup> − 1]]</span> <b>else</b> <span class=\"sub\">I</span>)"
                    ],
                    "rhs": [
                     "2 − (i + 1) &lt; z14 ∧ i + 1 ≤ 2",
                     "I"
                    ],
                    "lines": [],
                    "kids": []
                   },
                   {
                    "id": "n238_dist",
                    "rule": "Dist",
                    "status": "checked",
                    "note": "different qubits: Z3",
                    "entail": true,
                    "lhs": [
                     "((i + 1)·2<sup>c + 1</sup> ≤ 2 ∧ 2 − (i + 1) &lt; z14 ∧ i + 1 ≤ 2 ∨ ¬((i + 1)·2<sup>c + 1</sup> ≤ 2) ∧ 2 − (i + 1) &lt; z14 ∧ i + 1 ≤ 2) ∧ ¬((i + 1)·2<sup>c + 1</sup> ≤ 2)",
                     ""
                    ],
                    "rhs": [
                     "(¬((i + 1)·2<sup>c + 1</sup> ≤ 2 ∧ Dist(s[i·2<sup>c + 1</sup> + 2<sup>c</sup> − 1], s[i·2<sup>c + 1</sup> + 2<sup>c + 1</sup> − 1]) ∨ ¬((i + 1)·2<sup>c + 1</sup> ≤ 2)) ∨ true) ∧ (¬true ∨ (i + 1)·2<sup>c + 1</sup> ≤ 2 ∧ Dist(s[i·2<sup>c + 1</sup> + 2<sup>c</sup> − 1], s[i·2<sup>c + 1</sup> + 2<sup>c + 1</sup> − 1]) ∨ ¬((i + 1)·2<sup>c + 1</sup> ≤ 2))",
                     ""
                    ],
                    "lines": [],
                    "kids": []
                   },
                   {
                    "id": "n234_skip",
                    "rule": "Skip",
                    "status": "rule",
                    "note": "",
                    "pre": [
                     "2 − (i + 1) &lt; z14 ∧ i + 1 ≤ 2",
                     "I"
                    ],
                    "post": [
                     "2 − (i + 1) &lt; z14 ∧ i + 1 ≤ 2",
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
                "id": "n232_ass",
                "rule": "Ass",
                "status": "rule",
                "note": "",
                "pre": [
                 "2 − (i + 1) &lt; z14 ∧ i + 1 ≤ 2",
                 "I"
                ],
                "post": [
                 "2 − i &lt; z14",
                 "I"
                ],
                "prog": "i := i + 1",
                "lines": [
                 10
                ],
                "marks": {
                 "pre": [
                  "2 − <span class=\"sb\">(i + 1)</span> &lt; z14 ∧ <span class=\"sb\">i + 1</span> ≤ 2",
                  "I"
                 ],
                 "post": [
                  "2 − <span class=\"sbx\">i</span> &lt; z14",
                  "I"
                 ],
                 "subst": "[<span class=\"sb\">i + 1</span>/<span class=\"sbx\">i</span>]"
                },
                "kids": []
               }
              ]
             },
             {
              "id": "n246_ent",
              "rule": "arith",
              "status": "checked",
              "note": "classical: Z3; quantum: same predicate",
              "entail": true,
              "lhs": [
               "0 ≤ c ∧ c &lt; 1 ∧ 0 ≤ i ∧ i ≤ 2 ∧ 1 − (c + 1) &lt; z13 ∧ c + 1 ≤ 6",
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
            "id": "n248_ent",
            "rule": "Conseq",
            "status": "checked",
            "note": "classical: Z3; quantum: same predicate",
            "entail": true,
            "lhs": [
             "0 ≤ c ∧ c &lt; 1 ∧ 0 ≤ i ∧ i ≤ 2 ∧ 1 − (c + 1) &lt; z13 ∧ c + 1 ≤ 6 ∧ ¬(i &lt; 2)",
             "I"
            ],
            "rhs": [
             "1 − (c + 1) &lt; z13 ∧ c + 1 ≤ 6",
             "I"
            ],
            "lines": [],
            "kids": []
           }
          ]
         },
         {
          "id": "n217_ass",
          "rule": "Ass",
          "status": "rule",
          "note": "",
          "pre": [
           "1 − (c + 1) &lt; z13 ∧ c + 1 ≤ 6",
           "I"
          ],
          "post": [
           "1 − c &lt; z13",
           "I"
          ],
          "prog": "c := c + 1",
          "lines": [
           12
          ],
          "marks": {
           "pre": [
            "1 − <span class=\"sb\">(c + 1)</span> &lt; z13 ∧ <span class=\"sb\">c + 1</span> ≤ 6",
            "I"
           ],
           "post": [
            "1 − <span class=\"sbx\">c</span> &lt; z13",
            "I"
           ],
           "subst": "[<span class=\"sb\">c + 1</span>/<span class=\"sbx\">c</span>]"
          },
          "kids": []
         }
        ]
       },
       {
        "id": "n254_ent",
        "rule": "arith",
        "status": "checked",
        "note": "classical: Z3; quantum: same predicate",
        "entail": true,
        "lhs": [
         "0 ≤ c ∧ c ≤ 1",
         "I"
        ],
        "rhs": [
         "1 − c ≥ 0",
         "I"
        ],
        "lines": [],
        "kids": []
       }
      ]
     },
     {
      "id": "n256_ent",
      "rule": "Conseq",
      "status": "tested",
      "note": "classical: Z3; quantum: numeric only: 256-dimensional, 3 random samples in each of 1 classical state(s), floating point (lowest eigenvalue 0.0e+00)",
      "entail": true,
      "lhs": [
       "0 ≤ c ∧ c ≤ 1 ∧ ¬(c &lt; 1)",
       "|0⟩<sub>a</sub> ⊗ |<span class=\"nm\" data-def=\"net\">N</span><sub>c</sub><span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨⋯|"
      ],
      "rhs": [
       "0 ≤ 0 ∧ 0 ≤ 2",
       "|<span class=\"nm\" data-def=\"qsp\">qsp</span><sub>0</sub>⟩⟨⋯|"
      ],
      "lines": [],
      "kids": []
     }
    ]
   },
   {
    "id": "n179_ass",
    "rule": "Ass",
    "status": "rule",
    "note": "",
    "pre": [
     "0 ≤ 0 ∧ 0 ≤ 2",
     "|<span class=\"nm\" data-def=\"qsp\">qsp</span><sub>0</sub>⟩⟨⋯|"
    ],
    "post": [
     "0 ≤ k ∧ k ≤ 2",
     "|<span class=\"nm\" data-def=\"qsp\">qsp</span><sub>k</sub>⟩⟨⋯|"
    ],
    "prog": "k := 0",
    "lines": [
     14
    ],
    "marks": {
     "pre": [
      "0 ≤ <span class=\"sb\">0</span> ∧ <span class=\"sb\">0</span> ≤ 2",
      "|<span class=\"nm\" data-def=\"qsp\">qsp</span><sub><span class=\"sb\">0</span></sub>⟩⟨⋯|"
     ],
     "post": [
      "0 ≤ <span class=\"sbx\">k</span> ∧ <span class=\"sbx\">k</span> ≤ 2",
      "|<span class=\"nm\" data-def=\"qsp\">qsp</span><sub><span class=\"sbx\">k</span></sub>⟩⟨⋯|"
     ],
     "subst": "[<span class=\"sb\">0</span>/<span class=\"sbx\">k</span>]"
    },
    "kids": []
   },
   {
    "id": "n178_conseq",
    "rule": "Conseq",
    "status": "rule",
    "note": "",
    "pre": [
     "0 ≤ k ∧ k ≤ 2",
     "|<span class=\"nm\" data-def=\"qsp\">qsp</span><sub>k</sub>⟩⟨⋯|"
    ],
    "post": [
     "true",
     "|<span class=\"nm\" data-def=\"xi\">Ξ</span><sub>out</sub>⟩⟨Ξ<sub>out</sub>|"
    ],
    "prog": "<b>while</b> k &lt; 2 <b>do</b> <span class=\"sub\"><span class=\"nm\" data-def=\"PH\">phase(φ<sub>k</sub>)</span>[a[0]]; X[a[0]]; c := 0; <b>while</b> c &lt; 5 <b>do</b> <span class=\"sub\"><span class=\"nm\" data-def=\"G\">G(θ<sub>c</sub>)</span>[a[c], a[c + 1]]; c := c + 1</span> <b>od</b>; c := 0; <b>while</b> c &lt; 6 <b>do</b> <span class=\"sub\"><span class=\"nm\" data-def=\"SGN\">sgn(c<sub>c</sub>)</span>[a[c]]; i := 0; <b>while</b> i &lt; 2 <b>do</b> <span class=\"sub\"><span class=\"nm\" data-def=\"CP\">C-(P<sub>c</sub>)<sub>i</sub></span>[a[c], s[i]]; i := i + 1</span> <b>od</b>; c := c + 1</span> <b>od</b>; c := 0; <b>while</b> c &lt; 5 <b>do</b> <span class=\"sub\"><span class=\"nm\" data-def=\"G\">G(−θ<sub>4 − c</sub>)</span>[a[4 − c], a[5 − c]]; c := c + 1</span> <b>od</b>; X[a[0]]; Z[a[0]]; k := k + 1</span> <b>od</b>",
    "lines": [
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
     25,
     26,
     27,
     28,
     29,
     30,
     31,
     32,
     33,
     34,
     35,
     36,
     37,
     38,
     39,
     40,
     41
    ],
    "kids": [
     {
      "id": "n176_looptot",
      "rule": "Loop-tot",
      "status": "rule",
      "note": "",
      "pre": [
       "0 ≤ k ∧ k ≤ 2",
       "|<span class=\"nm\" data-def=\"qsp\">qsp</span><sub>k</sub>⟩⟨⋯|"
      ],
      "post": [
       "0 ≤ k ∧ k ≤ 2 ∧ ¬(k &lt; 2)",
       "|<span class=\"nm\" data-def=\"qsp\">qsp</span><sub>k</sub>⟩⟨⋯|"
      ],
      "prog": "<b>while</b> k &lt; 2 <b>do</b> <span class=\"sub\"><span class=\"nm\" data-def=\"PH\">phase(φ<sub>k</sub>)</span>[a[0]]; X[a[0]]; c := 0; <b>while</b> c &lt; 5 <b>do</b> <span class=\"sub\"><span class=\"nm\" data-def=\"G\">G(θ<sub>c</sub>)</span>[a[c], a[c + 1]]; c := c + 1</span> <b>od</b>; c := 0; <b>while</b> c &lt; 6 <b>do</b> <span class=\"sub\"><span class=\"nm\" data-def=\"SGN\">sgn(c<sub>c</sub>)</span>[a[c]]; i := 0; <b>while</b> i &lt; 2 <b>do</b> <span class=\"sub\"><span class=\"nm\" data-def=\"CP\">C-(P<sub>c</sub>)<sub>i</sub></span>[a[c], s[i]]; i := i + 1</span> <b>od</b>; c := c + 1</span> <b>od</b>; c := 0; <b>while</b> c &lt; 5 <b>do</b> <span class=\"sub\"><span class=\"nm\" data-def=\"G\">G(−θ<sub>4 − c</sub>)</span>[a[4 − c], a[5 − c]]; c := c + 1</span> <b>od</b>; X[a[0]]; Z[a[0]]; k := k + 1</span> <b>od</b>",
      "lines": [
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
       25,
       26,
       27,
       28,
       29,
       30,
       31,
       32,
       33,
       34,
       35,
       36,
       37,
       38,
       39,
       40,
       41
      ],
      "kids": [
       {
        "id": "n87_seqconseq",
        "rule": "Seq + Conseq",
        "status": "rule",
        "note": "",
        "pre": [
         "0 ≤ k ∧ k ≤ 2 ∧ k &lt; 2",
         "|<span class=\"nm\" data-def=\"qsp\">qsp</span><sub>k</sub>⟩⟨⋯|"
        ],
        "post": [
         "0 ≤ k ∧ k ≤ 2",
         "|<span class=\"nm\" data-def=\"qsp\">qsp</span><sub>k</sub>⟩⟨⋯|"
        ],
        "prog": "<span class=\"nm\" data-def=\"PH\">phase(φ<sub>k</sub>)</span>[a[0]]; X[a[0]]; c := 0; <b>while</b> c &lt; 5 <b>do</b> <span class=\"sub\"><span class=\"nm\" data-def=\"G\">G(θ<sub>c</sub>)</span>[a[c], a[c + 1]]; c := c + 1</span> <b>od</b>; c := 0; <b>while</b> c &lt; 6 <b>do</b> <span class=\"sub\"><span class=\"nm\" data-def=\"SGN\">sgn(c<sub>c</sub>)</span>[a[c]]; i := 0; <b>while</b> i &lt; 2 <b>do</b> <span class=\"sub\"><span class=\"nm\" data-def=\"CP\">C-(P<sub>c</sub>)<sub>i</sub></span>[a[c], s[i]]; i := i + 1</span> <b>od</b>; c := c + 1</span> <b>od</b>; c := 0; <b>while</b> c &lt; 5 <b>do</b> <span class=\"sub\"><span class=\"nm\" data-def=\"G\">G(−θ<sub>4 − c</sub>)</span>[a[4 − c], a[5 − c]]; c := c + 1</span> <b>od</b>; X[a[0]]; Z[a[0]]; k := k + 1",
        "lines": [
         16,
         17,
         18,
         19,
         20,
         21,
         22,
         23,
         24,
         25,
         26,
         27,
         28,
         29,
         30,
         31,
         32,
         33,
         34,
         35,
         36,
         37,
         38,
         39,
         40
        ],
        "kids": [
         {
          "id": "n86_ent",
          "rule": "Conseq",
          "status": "tested",
          "note": "classical: Z3; quantum: numeric only: 256-dimensional, 3 random samples in each of 2 classical state(s), floating point (lowest eigenvalue -1.2e-16)",
          "entail": true,
          "lhs": [
           "0 ≤ k ∧ k ≤ 2 ∧ k &lt; 2",
           "|<span class=\"nm\" data-def=\"qsp\">qsp</span><sub>k</sub>⟩⟨⋯|"
          ],
          "rhs": [
           "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ 0 ∧ 0 ≤ 5",
           "<span class=\"nm\" data-def=\"PH\">phase(φ<sub>k</sub>)</span>[a[0]]<sup>†</sup>(<span class=\"sub\">X[a[0]]<sup>†</sup>(<span class=\"sub\">|<span class=\"nm\" data-def=\"prepq\">prep</span><sub>k, 0</sub>⟩⟨⋯|</span>)X[a[0]]</span>)<span class=\"nm\" data-def=\"PH\">phase(φ<sub>k</sub>)</span>[a[0]]"
          ],
          "lines": [],
          "kids": []
         },
         {
          "id": "n84_uni",
          "rule": "Uni",
          "status": "rule",
          "note": "",
          "pre": [
           "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ 0 ∧ 0 ≤ 5",
           "<span class=\"nm\" data-def=\"PH\">phase(φ<sub>k</sub>)</span>[a[0]]<sup>†</sup>(<span class=\"sub\">X[a[0]]<sup>†</sup>(<span class=\"sub\">|<span class=\"nm\" data-def=\"prepq\">prep</span><sub>k, 0</sub>⟩⟨⋯|</span>)X[a[0]]</span>)<span class=\"nm\" data-def=\"PH\">phase(φ<sub>k</sub>)</span>[a[0]]"
          ],
          "post": [
           "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ 0 ∧ 0 ≤ 5",
           "X[a[0]]<sup>†</sup>(<span class=\"sub\">|<span class=\"nm\" data-def=\"prepq\">prep</span><sub>k, 0</sub>⟩⟨⋯|</span>)X[a[0]]"
          ],
          "prog": "<span class=\"nm\" data-def=\"PH\">phase(φ<sub>k</sub>)</span>[a[0]]",
          "lines": [
           16
          ],
          "kids": []
         },
         {
          "id": "n83_uni",
          "rule": "Uni",
          "status": "rule",
          "note": "",
          "pre": [
           "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ 0 ∧ 0 ≤ 5",
           "X[a[0]]<sup>†</sup>(<span class=\"sub\">|<span class=\"nm\" data-def=\"prepq\">prep</span><sub>k, 0</sub>⟩⟨⋯|</span>)X[a[0]]"
          ],
          "post": [
           "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ 0 ∧ 0 ≤ 5",
           "|<span class=\"nm\" data-def=\"prepq\">prep</span><sub>k, 0</sub>⟩⟨⋯|"
          ],
          "prog": "X[a[0]]",
          "lines": [
           17
          ],
          "kids": []
         },
         {
          "id": "n82_ass",
          "rule": "Ass",
          "status": "rule",
          "note": "",
          "pre": [
           "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ 0 ∧ 0 ≤ 5",
           "|<span class=\"nm\" data-def=\"prepq\">prep</span><sub>k, 0</sub>⟩⟨⋯|"
          ],
          "post": [
           "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c ≤ 5",
           "|<span class=\"nm\" data-def=\"prepq\">prep</span><sub>k, c</sub>⟩⟨⋯|"
          ],
          "prog": "c := 0",
          "lines": [
           18
          ],
          "marks": {
           "pre": [
            "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ <span class=\"sb\">0</span> ∧ <span class=\"sb\">0</span> ≤ 5",
            "|<span class=\"nm\" data-def=\"prepq\">prep</span><sub>k, <span class=\"sb\">0</span></sub>⟩⟨⋯|"
           ],
           "post": [
            "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ <span class=\"sbx\">c</span> ∧ <span class=\"sbx\">c</span> ≤ 5",
            "|<span class=\"nm\" data-def=\"prepq\">prep</span><sub>k, <span class=\"sbx\">c</span></sub>⟩⟨⋯|"
           ],
           "subst": "[<span class=\"sb\">0</span>/<span class=\"sbx\">c</span>]"
          },
          "kids": []
         },
         {
          "id": "n81_conseq",
          "rule": "Conseq",
          "status": "rule",
          "note": "",
          "pre": [
           "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c ≤ 5",
           "|<span class=\"nm\" data-def=\"prepq\">prep</span><sub>k, c</sub>⟩⟨⋯|"
          ],
          "post": [
           "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ 0 ∧ 0 ≤ 6",
           "|<span class=\"nm\" data-def=\"selq\">sel</span><sub>k, 0</sub>⟩⟨⋯|"
          ],
          "prog": "<b>while</b> c &lt; 5 <b>do</b> <span class=\"sub\"><span class=\"nm\" data-def=\"G\">G(θ<sub>c</sub>)</span>[a[c], a[c + 1]]; c := c + 1</span> <b>od</b>",
          "lines": [
           19,
           20,
           21,
           22
          ],
          "kids": [
           {
            "id": "n79_looptot",
            "rule": "Loop-tot",
            "status": "rule",
            "note": "",
            "pre": [
             "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c ≤ 5",
             "|<span class=\"nm\" data-def=\"prepq\">prep</span><sub>k, c</sub>⟩⟨⋯|"
            ],
            "post": [
             "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c ≤ 5 ∧ ¬(c &lt; 5)",
             "|<span class=\"nm\" data-def=\"prepq\">prep</span><sub>k, c</sub>⟩⟨⋯|"
            ],
            "prog": "<b>while</b> c &lt; 5 <b>do</b> <span class=\"sub\"><span class=\"nm\" data-def=\"G\">G(θ<sub>c</sub>)</span>[a[c], a[c + 1]]; c := c + 1</span> <b>od</b>",
            "lines": [
             19,
             20,
             21,
             22
            ],
            "kids": [
             {
              "id": "n71_seqconseq",
              "rule": "Seq + Conseq",
              "status": "rule",
              "note": "",
              "pre": [
               "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c ≤ 5 ∧ c &lt; 5",
               "|<span class=\"nm\" data-def=\"prepq\">prep</span><sub>k, c</sub>⟩⟨⋯|"
              ],
              "post": [
               "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c ≤ 5",
               "|<span class=\"nm\" data-def=\"prepq\">prep</span><sub>k, c</sub>⟩⟨⋯|"
              ],
              "prog": "<span class=\"nm\" data-def=\"G\">G(θ<sub>c</sub>)</span>[a[c], a[c + 1]]; c := c + 1",
              "lines": [
               20,
               21
              ],
              "kids": [
               {
                "id": "n70_ent",
                "rule": "Conseq",
                "status": "tested",
                "note": "classical: Z3; quantum: numeric only: 256-dimensional, 3 random samples in each of 10 classical state(s), floating point (lowest eigenvalue -2.3e-16)",
                "entail": true,
                "lhs": [
                 "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c ≤ 5 ∧ c &lt; 5",
                 "|<span class=\"nm\" data-def=\"prepq\">prep</span><sub>k, c</sub>⟩⟨⋯|"
                ],
                "rhs": [
                 "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c + 1 ∧ c + 1 ≤ 5 ∧ c + 1 ≤ 6",
                 "<span class=\"nm\" data-def=\"G\">G(θ<sub>c</sub>)</span>[a[c], a[c + 1]]<sup>†</sup>(<span class=\"sub\">|<span class=\"nm\" data-def=\"prepq\">prep</span><sub>k, c + 1</sub>⟩⟨⋯|</span>)<span class=\"nm\" data-def=\"G\">G(θ<sub>c</sub>)</span>[a[c], a[c + 1]]"
                ],
                "lines": [],
                "kids": []
               },
               {
                "id": "n69_dist",
                "rule": "Dist",
                "status": "checked",
                "note": "different qubits: Z3",
                "entail": true,
                "lhs": [
                 "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c ≤ 5 ∧ c &lt; 5",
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
                "id": "n67_uni",
                "rule": "Uni",
                "status": "rule",
                "note": "",
                "pre": [
                 "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c + 1 ∧ c + 1 ≤ 5 ∧ c + 1 ≤ 6",
                 "<span class=\"nm\" data-def=\"G\">G(θ<sub>c</sub>)</span>[a[c], a[c + 1]]<sup>†</sup>(<span class=\"sub\">|<span class=\"nm\" data-def=\"prepq\">prep</span><sub>k, c + 1</sub>⟩⟨⋯|</span>)<span class=\"nm\" data-def=\"G\">G(θ<sub>c</sub>)</span>[a[c], a[c + 1]]"
                ],
                "post": [
                 "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c + 1 ∧ c + 1 ≤ 5 ∧ c + 1 ≤ 6",
                 "|<span class=\"nm\" data-def=\"prepq\">prep</span><sub>k, c + 1</sub>⟩⟨⋯|"
                ],
                "prog": "<span class=\"nm\" data-def=\"G\">G(θ<sub>c</sub>)</span>[a[c], a[c + 1]]",
                "lines": [
                 20
                ],
                "kids": []
               },
               {
                "id": "n66_ass",
                "rule": "Ass",
                "status": "rule",
                "note": "",
                "pre": [
                 "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c + 1 ∧ c + 1 ≤ 5 ∧ c + 1 ≤ 6",
                 "|<span class=\"nm\" data-def=\"prepq\">prep</span><sub>k, c + 1</sub>⟩⟨⋯|"
                ],
                "post": [
                 "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c ≤ 5",
                 "|<span class=\"nm\" data-def=\"prepq\">prep</span><sub>k, c</sub>⟩⟨⋯|"
                ],
                "prog": "c := c + 1",
                "lines": [
                 21
                ],
                "marks": {
                 "pre": [
                  "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ <span class=\"sb\">c + 1</span> ∧ <span class=\"sb\">c + 1</span> ≤ 5 ∧ <span class=\"sb\">c + 1</span> ≤ 6",
                  "|<span class=\"nm\" data-def=\"prepq\">prep</span><sub>k, <span class=\"sb\">c + 1</span></sub>⟩⟨⋯|"
                 ],
                 "post": [
                  "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ <span class=\"sbx\">c</span> ∧ <span class=\"sbx\">c</span> ≤ 5",
                  "|<span class=\"nm\" data-def=\"prepq\">prep</span><sub>k, <span class=\"sbx\">c</span></sub>⟩⟨⋯|"
                 ],
                 "subst": "[<span class=\"sb\">c + 1</span>/<span class=\"sbx\">c</span>]"
                },
                "kids": []
               }
              ]
             },
             {
              "id": "n77_seqconseq",
              "rule": "Seq + Conseq",
              "status": "rule",
              "note": "",
              "pre": [
               "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c ≤ 5 ∧ c &lt; 5 ∧ 5 − c = z5",
               "I"
              ],
              "post": [
               "5 − c &lt; z5",
               "I"
              ],
              "prog": "<span class=\"nm\" data-def=\"G\">G(θ<sub>c</sub>)</span>[a[c], a[c + 1]]; c := c + 1",
              "lines": [
               20,
               21
              ],
              "kids": [
               {
                "id": "n76_ent",
                "rule": "Conseq",
                "status": "tested",
                "note": "classical: Z3; quantum: numeric only: 256-dimensional, 3 random samples in each of 5 classical state(s), floating point (lowest eigenvalue -1.3e-16)",
                "entail": true,
                "lhs": [
                 "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c ≤ 5 ∧ c &lt; 5 ∧ 5 − c = z5",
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
                "id": "n75_dist",
                "rule": "Dist",
                "status": "checked",
                "note": "different qubits: Z3",
                "entail": true,
                "lhs": [
                 "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c ≤ 5 ∧ c &lt; 5 ∧ 5 − c = z5",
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
                "id": "n73_uni",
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
                 20
                ],
                "kids": []
               },
               {
                "id": "n72_ass",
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
                 21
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
              "id": "n78_ent",
              "rule": "arith",
              "status": "checked",
              "note": "classical: Z3; quantum: same predicate",
              "entail": true,
              "lhs": [
               "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c ≤ 5",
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
            "id": "n80_ent",
            "rule": "Conseq",
            "status": "tested",
            "note": "classical: Z3; quantum: numeric only: 256-dimensional, 3 random samples in each of 2 classical state(s), floating point (lowest eigenvalue 0.0e+00)",
            "entail": true,
            "lhs": [
             "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c ≤ 5 ∧ ¬(c &lt; 5)",
             "|<span class=\"nm\" data-def=\"prepq\">prep</span><sub>k, c</sub>⟩⟨⋯|"
            ],
            "rhs": [
             "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ 0 ∧ 0 ≤ 6",
             "|<span class=\"nm\" data-def=\"selq\">sel</span><sub>k, 0</sub>⟩⟨⋯|"
            ],
            "lines": [],
            "kids": []
           }
          ]
         },
         {
          "id": "n65_ass",
          "rule": "Ass",
          "status": "rule",
          "note": "",
          "pre": [
           "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ 0 ∧ 0 ≤ 6",
           "|<span class=\"nm\" data-def=\"selq\">sel</span><sub>k, 0</sub>⟩⟨⋯|"
          ],
          "post": [
           "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c ≤ 6",
           "|<span class=\"nm\" data-def=\"selq\">sel</span><sub>k, c</sub>⟩⟨⋯|"
          ],
          "prog": "c := 0",
          "lines": [
           23
          ],
          "marks": {
           "pre": [
            "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ <span class=\"sb\">0</span> ∧ <span class=\"sb\">0</span> ≤ 6",
            "|<span class=\"nm\" data-def=\"selq\">sel</span><sub>k, <span class=\"sb\">0</span></sub>⟩⟨⋯|"
           ],
           "post": [
            "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ <span class=\"sbx\">c</span> ∧ <span class=\"sbx\">c</span> ≤ 6",
            "|<span class=\"nm\" data-def=\"selq\">sel</span><sub>k, <span class=\"sbx\">c</span></sub>⟩⟨⋯|"
           ],
           "subst": "[<span class=\"sb\">0</span>/<span class=\"sbx\">c</span>]"
          },
          "kids": []
         },
         {
          "id": "n64_conseq",
          "rule": "Conseq",
          "status": "rule",
          "note": "",
          "pre": [
           "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c ≤ 6",
           "|<span class=\"nm\" data-def=\"selq\">sel</span><sub>k, c</sub>⟩⟨⋯|"
          ],
          "post": [
           "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ 0 ∧ 0 ≤ 5",
           "|<span class=\"nm\" data-def=\"unprepq\">unprep</span><sub>k, 0</sub>⟩⟨⋯|"
          ],
          "prog": "<b>while</b> c &lt; 6 <b>do</b> <span class=\"sub\"><span class=\"nm\" data-def=\"SGN\">sgn(c<sub>c</sub>)</span>[a[c]]; i := 0; <b>while</b> i &lt; 2 <b>do</b> <span class=\"sub\"><span class=\"nm\" data-def=\"CP\">C-(P<sub>c</sub>)<sub>i</sub></span>[a[c], s[i]]; i := i + 1</span> <b>od</b>; c := c + 1</span> <b>od</b>",
          "lines": [
           24,
           25,
           26,
           27,
           28,
           29,
           30,
           31,
           32
          ],
          "kids": [
           {
            "id": "n62_looptot",
            "rule": "Loop-tot",
            "status": "rule",
            "note": "",
            "pre": [
             "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c ≤ 6",
             "|<span class=\"nm\" data-def=\"selq\">sel</span><sub>k, c</sub>⟩⟨⋯|"
            ],
            "post": [
             "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c ≤ 6 ∧ ¬(c &lt; 6)",
             "|<span class=\"nm\" data-def=\"selq\">sel</span><sub>k, c</sub>⟩⟨⋯|"
            ],
            "prog": "<b>while</b> c &lt; 6 <b>do</b> <span class=\"sub\"><span class=\"nm\" data-def=\"SGN\">sgn(c<sub>c</sub>)</span>[a[c]]; i := 0; <b>while</b> i &lt; 2 <b>do</b> <span class=\"sub\"><span class=\"nm\" data-def=\"CP\">C-(P<sub>c</sub>)<sub>i</sub></span>[a[c], s[i]]; i := i + 1</span> <b>od</b>; c := c + 1</span> <b>od</b>",
            "lines": [
             24,
             25,
             26,
             27,
             28,
             29,
             30,
             31,
             32
            ],
            "kids": [
             {
              "id": "n40_seqconseq",
              "rule": "Seq + Conseq",
              "status": "rule",
              "note": "",
              "pre": [
               "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c ≤ 6 ∧ c &lt; 6",
               "|<span class=\"nm\" data-def=\"selq\">sel</span><sub>k, c</sub>⟩⟨⋯|"
              ],
              "post": [
               "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c ≤ 6",
               "|<span class=\"nm\" data-def=\"selq\">sel</span><sub>k, c</sub>⟩⟨⋯|"
              ],
              "prog": "<span class=\"nm\" data-def=\"SGN\">sgn(c<sub>c</sub>)</span>[a[c]]; i := 0; <b>while</b> i &lt; 2 <b>do</b> <span class=\"sub\"><span class=\"nm\" data-def=\"CP\">C-(P<sub>c</sub>)<sub>i</sub></span>[a[c], s[i]]; i := i + 1</span> <b>od</b>; c := c + 1",
              "lines": [
               25,
               26,
               27,
               28,
               29,
               30,
               31
              ],
              "kids": [
               {
                "id": "n39_ent",
                "rule": "Conseq",
                "status": "tested",
                "note": "classical: Z3; quantum: numeric only: 256-dimensional, 3 random samples in each of 12 classical state(s), floating point (lowest eigenvalue 0.0e+00)",
                "entail": true,
                "lhs": [
                 "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c ≤ 6 ∧ c &lt; 6",
                 "|<span class=\"nm\" data-def=\"selq\">sel</span><sub>k, c</sub>⟩⟨⋯|"
                ],
                "rhs": [
                 "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c &lt; 6 ∧ 0 ≤ 0 ∧ 0 ≤ 2",
                 "<span class=\"nm\" data-def=\"SGN\">sgn(c<sub>c</sub>)</span>[a[c]]<sup>†</sup>(<span class=\"sub\">|<span class=\"nm\" data-def=\"selq\">sel</span><sub>k, c, 0</sub>⟩⟨⋯|</span>)<span class=\"nm\" data-def=\"SGN\">sgn(c<sub>c</sub>)</span>[a[c]]"
                ],
                "lines": [],
                "kids": []
               },
               {
                "id": "n37_uni",
                "rule": "Uni",
                "status": "rule",
                "note": "",
                "pre": [
                 "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c &lt; 6 ∧ 0 ≤ 0 ∧ 0 ≤ 2",
                 "<span class=\"nm\" data-def=\"SGN\">sgn(c<sub>c</sub>)</span>[a[c]]<sup>†</sup>(<span class=\"sub\">|<span class=\"nm\" data-def=\"selq\">sel</span><sub>k, c, 0</sub>⟩⟨⋯|</span>)<span class=\"nm\" data-def=\"SGN\">sgn(c<sub>c</sub>)</span>[a[c]]"
                ],
                "post": [
                 "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c &lt; 6 ∧ 0 ≤ 0 ∧ 0 ≤ 2",
                 "|<span class=\"nm\" data-def=\"selq\">sel</span><sub>k, c, 0</sub>⟩⟨⋯|"
                ],
                "prog": "<span class=\"nm\" data-def=\"SGN\">sgn(c<sub>c</sub>)</span>[a[c]]",
                "lines": [
                 25
                ],
                "kids": []
               },
               {
                "id": "n36_ass",
                "rule": "Ass",
                "status": "rule",
                "note": "",
                "pre": [
                 "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c &lt; 6 ∧ 0 ≤ 0 ∧ 0 ≤ 2",
                 "|<span class=\"nm\" data-def=\"selq\">sel</span><sub>k, c, 0</sub>⟩⟨⋯|"
                ],
                "post": [
                 "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c &lt; 6 ∧ 0 ≤ i ∧ i ≤ 2",
                 "|<span class=\"nm\" data-def=\"selq\">sel</span><sub>k, c, i</sub>⟩⟨⋯|"
                ],
                "prog": "i := 0",
                "lines": [
                 26
                ],
                "marks": {
                 "pre": [
                  "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c &lt; 6 ∧ 0 ≤ <span class=\"sb\">0</span> ∧ <span class=\"sb\">0</span> ≤ 2",
                  "|<span class=\"nm\" data-def=\"selq\">sel</span><sub>k, c, <span class=\"sb\">0</span></sub>⟩⟨⋯|"
                 ],
                 "post": [
                  "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c &lt; 6 ∧ 0 ≤ <span class=\"sbx\">i</span> ∧ <span class=\"sbx\">i</span> ≤ 2",
                  "|<span class=\"nm\" data-def=\"selq\">sel</span><sub>k, c, <span class=\"sbx\">i</span></sub>⟩⟨⋯|"
                 ],
                 "subst": "[<span class=\"sb\">0</span>/<span class=\"sbx\">i</span>]"
                },
                "kids": []
               },
               {
                "id": "n35_conseq",
                "rule": "Conseq",
                "status": "rule",
                "note": "",
                "pre": [
                 "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c &lt; 6 ∧ 0 ≤ i ∧ i ≤ 2",
                 "|<span class=\"nm\" data-def=\"selq\">sel</span><sub>k, c, i</sub>⟩⟨⋯|"
                ],
                "post": [
                 "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c + 1 ∧ c + 1 ≤ 6",
                 "|<span class=\"nm\" data-def=\"selq\">sel</span><sub>k, c + 1</sub>⟩⟨⋯|"
                ],
                "prog": "<b>while</b> i &lt; 2 <b>do</b> <span class=\"sub\"><span class=\"nm\" data-def=\"CP\">C-(P<sub>c</sub>)<sub>i</sub></span>[a[c], s[i]]; i := i + 1</span> <b>od</b>",
                "lines": [
                 27,
                 28,
                 29,
                 30
                ],
                "kids": [
                 {
                  "id": "n33_looptot",
                  "rule": "Loop-tot",
                  "status": "rule",
                  "note": "",
                  "pre": [
                   "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c &lt; 6 ∧ 0 ≤ i ∧ i ≤ 2",
                   "|<span class=\"nm\" data-def=\"selq\">sel</span><sub>k, c, i</sub>⟩⟨⋯|"
                  ],
                  "post": [
                   "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c &lt; 6 ∧ 0 ≤ i ∧ i ≤ 2 ∧ ¬(i &lt; 2)",
                   "|<span class=\"nm\" data-def=\"selq\">sel</span><sub>k, c, i</sub>⟩⟨⋯|"
                  ],
                  "prog": "<b>while</b> i &lt; 2 <b>do</b> <span class=\"sub\"><span class=\"nm\" data-def=\"CP\">C-(P<sub>c</sub>)<sub>i</sub></span>[a[c], s[i]]; i := i + 1</span> <b>od</b>",
                  "lines": [
                   27,
                   28,
                   29,
                   30
                  ],
                  "kids": [
                   {
                    "id": "n26_seqconseq",
                    "rule": "Seq + Conseq",
                    "status": "rule",
                    "note": "",
                    "pre": [
                     "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c &lt; 6 ∧ 0 ≤ i ∧ i ≤ 2 ∧ i &lt; 2",
                     "|<span class=\"nm\" data-def=\"selq\">sel</span><sub>k, c, i</sub>⟩⟨⋯|"
                    ],
                    "post": [
                     "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c &lt; 6 ∧ 0 ≤ i ∧ i ≤ 2",
                     "|<span class=\"nm\" data-def=\"selq\">sel</span><sub>k, c, i</sub>⟩⟨⋯|"
                    ],
                    "prog": "<span class=\"nm\" data-def=\"CP\">C-(P<sub>c</sub>)<sub>i</sub></span>[a[c], s[i]]; i := i + 1",
                    "lines": [
                     28,
                     29
                    ],
                    "kids": [
                     {
                      "id": "n25_ent",
                      "rule": "Conseq",
                      "status": "tested",
                      "note": "classical: Z3; quantum: numeric only: 256-dimensional, 3 random samples in each of 24 classical state(s), floating point (lowest eigenvalue 0.0e+00)",
                      "entail": true,
                      "lhs": [
                       "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c &lt; 6 ∧ 0 ≤ i ∧ i ≤ 2 ∧ i &lt; 2",
                       "|<span class=\"nm\" data-def=\"selq\">sel</span><sub>k, c, i</sub>⟩⟨⋯|"
                      ],
                      "rhs": [
                       "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c &lt; 6 ∧ 0 ≤ i + 1 ∧ i + 1 ≤ 2",
                       "<span class=\"nm\" data-def=\"CP\">C-(P<sub>c</sub>)<sub>i</sub></span>[a[c], s[i]]<sup>†</sup>(<span class=\"sub\">|<span class=\"nm\" data-def=\"selq\">sel</span><sub>k, c, i + 1</sub>⟩⟨⋯|</span>)<span class=\"nm\" data-def=\"CP\">C-(P<sub>c</sub>)<sub>i</sub></span>[a[c], s[i]]"
                      ],
                      "lines": [],
                      "kids": []
                     },
                     {
                      "id": "n23_uni",
                      "rule": "Uni",
                      "status": "rule",
                      "note": "",
                      "pre": [
                       "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c &lt; 6 ∧ 0 ≤ i + 1 ∧ i + 1 ≤ 2",
                       "<span class=\"nm\" data-def=\"CP\">C-(P<sub>c</sub>)<sub>i</sub></span>[a[c], s[i]]<sup>†</sup>(<span class=\"sub\">|<span class=\"nm\" data-def=\"selq\">sel</span><sub>k, c, i + 1</sub>⟩⟨⋯|</span>)<span class=\"nm\" data-def=\"CP\">C-(P<sub>c</sub>)<sub>i</sub></span>[a[c], s[i]]"
                      ],
                      "post": [
                       "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c &lt; 6 ∧ 0 ≤ i + 1 ∧ i + 1 ≤ 2",
                       "|<span class=\"nm\" data-def=\"selq\">sel</span><sub>k, c, i + 1</sub>⟩⟨⋯|"
                      ],
                      "prog": "<span class=\"nm\" data-def=\"CP\">C-(P<sub>c</sub>)<sub>i</sub></span>[a[c], s[i]]",
                      "lines": [
                       28
                      ],
                      "kids": []
                     },
                     {
                      "id": "n22_ass",
                      "rule": "Ass",
                      "status": "rule",
                      "note": "",
                      "pre": [
                       "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c &lt; 6 ∧ 0 ≤ i + 1 ∧ i + 1 ≤ 2",
                       "|<span class=\"nm\" data-def=\"selq\">sel</span><sub>k, c, i + 1</sub>⟩⟨⋯|"
                      ],
                      "post": [
                       "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c &lt; 6 ∧ 0 ≤ i ∧ i ≤ 2",
                       "|<span class=\"nm\" data-def=\"selq\">sel</span><sub>k, c, i</sub>⟩⟨⋯|"
                      ],
                      "prog": "i := i + 1",
                      "lines": [
                       29
                      ],
                      "marks": {
                       "pre": [
                        "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c &lt; 6 ∧ 0 ≤ <span class=\"sb\">i + 1</span> ∧ <span class=\"sb\">i + 1</span> ≤ 2",
                        "|<span class=\"nm\" data-def=\"selq\">sel</span><sub>k, c, <span class=\"sb\">i + 1</span></sub>⟩⟨⋯|"
                       ],
                       "post": [
                        "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c &lt; 6 ∧ 0 ≤ <span class=\"sbx\">i</span> ∧ <span class=\"sbx\">i</span> ≤ 2",
                        "|<span class=\"nm\" data-def=\"selq\">sel</span><sub>k, c, <span class=\"sbx\">i</span></sub>⟩⟨⋯|"
                       ],
                       "subst": "[<span class=\"sb\">i + 1</span>/<span class=\"sbx\">i</span>]"
                      },
                      "kids": []
                     }
                    ]
                   },
                   {
                    "id": "n31_seqconseq",
                    "rule": "Seq + Conseq",
                    "status": "rule",
                    "note": "",
                    "pre": [
                     "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c &lt; 6 ∧ 0 ≤ i ∧ i ≤ 2 ∧ i &lt; 2 ∧ 2 − i = z2",
                     "I"
                    ],
                    "post": [
                     "2 − i &lt; z2",
                     "I"
                    ],
                    "prog": "<span class=\"nm\" data-def=\"CP\">C-(P<sub>c</sub>)<sub>i</sub></span>[a[c], s[i]]; i := i + 1",
                    "lines": [
                     28,
                     29
                    ],
                    "kids": [
                     {
                      "id": "n30_ent",
                      "rule": "Conseq",
                      "status": "tested",
                      "note": "classical: Z3; quantum: numeric only: 256-dimensional, 3 random samples in each of 12 classical state(s), floating point (lowest eigenvalue 0.0e+00)",
                      "entail": true,
                      "lhs": [
                       "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c &lt; 6 ∧ 0 ≤ i ∧ i ≤ 2 ∧ i &lt; 2 ∧ 2 − i = z2",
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
                      "id": "n28_uni",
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
                       28
                      ],
                      "kids": []
                     },
                     {
                      "id": "n27_ass",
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
                       29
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
                    "id": "n32_ent",
                    "rule": "arith",
                    "status": "checked",
                    "note": "classical: Z3; quantum: same predicate",
                    "entail": true,
                    "lhs": [
                     "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c &lt; 6 ∧ 0 ≤ i ∧ i ≤ 2",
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
                  "id": "n34_ent",
                  "rule": "Conseq",
                  "status": "tested",
                  "note": "classical: Z3; quantum: numeric only: 256-dimensional, 3 random samples in each of 12 classical state(s), floating point (lowest eigenvalue 0.0e+00)",
                  "entail": true,
                  "lhs": [
                   "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c &lt; 6 ∧ 0 ≤ i ∧ i ≤ 2 ∧ ¬(i &lt; 2)",
                   "|<span class=\"nm\" data-def=\"selq\">sel</span><sub>k, c, i</sub>⟩⟨⋯|"
                  ],
                  "rhs": [
                   "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c + 1 ∧ c + 1 ≤ 6",
                   "|<span class=\"nm\" data-def=\"selq\">sel</span><sub>k, c + 1</sub>⟩⟨⋯|"
                  ],
                  "lines": [],
                  "kids": []
                 }
                ]
               },
               {
                "id": "n21_ass",
                "rule": "Ass",
                "status": "rule",
                "note": "",
                "pre": [
                 "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c + 1 ∧ c + 1 ≤ 6",
                 "|<span class=\"nm\" data-def=\"selq\">sel</span><sub>k, c + 1</sub>⟩⟨⋯|"
                ],
                "post": [
                 "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c ≤ 6",
                 "|<span class=\"nm\" data-def=\"selq\">sel</span><sub>k, c</sub>⟩⟨⋯|"
                ],
                "prog": "c := c + 1",
                "lines": [
                 31
                ],
                "marks": {
                 "pre": [
                  "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ <span class=\"sb\">c + 1</span> ∧ <span class=\"sb\">c + 1</span> ≤ 6",
                  "|<span class=\"nm\" data-def=\"selq\">sel</span><sub>k, <span class=\"sb\">c + 1</span></sub>⟩⟨⋯|"
                 ],
                 "post": [
                  "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ <span class=\"sbx\">c</span> ∧ <span class=\"sbx\">c</span> ≤ 6",
                  "|<span class=\"nm\" data-def=\"selq\">sel</span><sub>k, <span class=\"sbx\">c</span></sub>⟩⟨⋯|"
                 ],
                 "subst": "[<span class=\"sb\">c + 1</span>/<span class=\"sbx\">c</span>]"
                },
                "kids": []
               }
              ]
             },
             {
              "id": "n60_seqconseq",
              "rule": "Seq + Conseq",
              "status": "rule",
              "note": "",
              "pre": [
               "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c ≤ 6 ∧ c &lt; 6 ∧ 6 − c = z3",
               "I"
              ],
              "post": [
               "6 − c &lt; z3",
               "I"
              ],
              "prog": "<span class=\"nm\" data-def=\"SGN\">sgn(c<sub>c</sub>)</span>[a[c]]; i := 0; <b>while</b> i &lt; 2 <b>do</b> <span class=\"sub\"><span class=\"nm\" data-def=\"CP\">C-(P<sub>c</sub>)<sub>i</sub></span>[a[c], s[i]]; i := i + 1</span> <b>od</b>; c := c + 1",
              "lines": [
               25,
               26,
               27,
               28,
               29,
               30,
               31
              ],
              "kids": [
               {
                "id": "n59_ent",
                "rule": "Conseq",
                "status": "tested",
                "note": "classical: Z3; quantum: numeric only: 256-dimensional, 3 random samples in each of 6 classical state(s), floating point (lowest eigenvalue 0.0e+00)",
                "entail": true,
                "lhs": [
                 "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c ≤ 6 ∧ c &lt; 6 ∧ 6 − c = z3",
                 "I"
                ],
                "rhs": [
                 "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c &lt; 6 ∧ 0 ≤ 0 ∧ 0 ≤ 2 ∧ 6 − (c + 1) &lt; z3 ∧ c + 1 ≤ 6",
                 "<span class=\"nm\" data-def=\"SGN\">sgn(c<sub>c</sub>)</span>[a[c]]<sup>†</sup>I<span class=\"nm\" data-def=\"SGN\">sgn(c<sub>c</sub>)</span>[a[c]]"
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
                 "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c &lt; 6 ∧ 0 ≤ 0 ∧ 0 ≤ 2 ∧ 6 − (c + 1) &lt; z3 ∧ c + 1 ≤ 6",
                 "<span class=\"nm\" data-def=\"SGN\">sgn(c<sub>c</sub>)</span>[a[c]]<sup>†</sup>I<span class=\"nm\" data-def=\"SGN\">sgn(c<sub>c</sub>)</span>[a[c]]"
                ],
                "post": [
                 "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c &lt; 6 ∧ 0 ≤ 0 ∧ 0 ≤ 2 ∧ 6 − (c + 1) &lt; z3 ∧ c + 1 ≤ 6",
                 "I"
                ],
                "prog": "<span class=\"nm\" data-def=\"SGN\">sgn(c<sub>c</sub>)</span>[a[c]]",
                "lines": [
                 25
                ],
                "kids": []
               },
               {
                "id": "n56_ass",
                "rule": "Ass",
                "status": "rule",
                "note": "",
                "pre": [
                 "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c &lt; 6 ∧ 0 ≤ 0 ∧ 0 ≤ 2 ∧ 6 − (c + 1) &lt; z3 ∧ c + 1 ≤ 6",
                 "I"
                ],
                "post": [
                 "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c &lt; 6 ∧ 0 ≤ i ∧ i ≤ 2 ∧ 6 − (c + 1) &lt; z3 ∧ c + 1 ≤ 6",
                 "I"
                ],
                "prog": "i := 0",
                "lines": [
                 26
                ],
                "marks": {
                 "pre": [
                  "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c &lt; 6 ∧ 0 ≤ <span class=\"sb\">0</span> ∧ <span class=\"sb\">0</span> ≤ 2 ∧ 6 − (c + 1) &lt; z3 ∧ c + 1 ≤ 6",
                  "I"
                 ],
                 "post": [
                  "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c &lt; 6 ∧ 0 ≤ <span class=\"sbx\">i</span> ∧ <span class=\"sbx\">i</span> ≤ 2 ∧ 6 − (c + 1) &lt; z3 ∧ c + 1 ≤ 6",
                  "I"
                 ],
                 "subst": "[<span class=\"sb\">0</span>/<span class=\"sbx\">i</span>]"
                },
                "kids": []
               },
               {
                "id": "n55_conseq",
                "rule": "Conseq",
                "status": "rule",
                "note": "",
                "pre": [
                 "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c &lt; 6 ∧ 0 ≤ i ∧ i ≤ 2 ∧ 6 − (c + 1) &lt; z3 ∧ c + 1 ≤ 6",
                 "I"
                ],
                "post": [
                 "6 − (c + 1) &lt; z3 ∧ c + 1 ≤ 6",
                 "I"
                ],
                "prog": "<b>while</b> i &lt; 2 <b>do</b> <span class=\"sub\"><span class=\"nm\" data-def=\"CP\">C-(P<sub>c</sub>)<sub>i</sub></span>[a[c], s[i]]; i := i + 1</span> <b>od</b>",
                "lines": [
                 27,
                 28,
                 29,
                 30
                ],
                "kids": [
                 {
                  "id": "n53_looptot",
                  "rule": "Loop-tot",
                  "status": "rule",
                  "note": "",
                  "pre": [
                   "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c &lt; 6 ∧ 0 ≤ i ∧ i ≤ 2 ∧ 6 − (c + 1) &lt; z3 ∧ c + 1 ≤ 6",
                   "I"
                  ],
                  "post": [
                   "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c &lt; 6 ∧ 0 ≤ i ∧ i ≤ 2 ∧ 6 − (c + 1) &lt; z3 ∧ c + 1 ≤ 6 ∧ ¬(i &lt; 2)",
                   "I"
                  ],
                  "prog": "<b>while</b> i &lt; 2 <b>do</b> <span class=\"sub\"><span class=\"nm\" data-def=\"CP\">C-(P<sub>c</sub>)<sub>i</sub></span>[a[c], s[i]]; i := i + 1</span> <b>od</b>",
                  "lines": [
                   27,
                   28,
                   29,
                   30
                  ],
                  "kids": [
                   {
                    "id": "n46_seqconseq",
                    "rule": "Seq + Conseq",
                    "status": "rule",
                    "note": "",
                    "pre": [
                     "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c &lt; 6 ∧ 0 ≤ i ∧ i ≤ 2 ∧ 6 − (c + 1) &lt; z3 ∧ c + 1 ≤ 6 ∧ i &lt; 2",
                     "I"
                    ],
                    "post": [
                     "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c &lt; 6 ∧ 0 ≤ i ∧ i ≤ 2 ∧ 6 − (c + 1) &lt; z3 ∧ c + 1 ≤ 6",
                     "I"
                    ],
                    "prog": "<span class=\"nm\" data-def=\"CP\">C-(P<sub>c</sub>)<sub>i</sub></span>[a[c], s[i]]; i := i + 1",
                    "lines": [
                     28,
                     29
                    ],
                    "kids": [
                     {
                      "id": "n45_ent",
                      "rule": "Conseq",
                      "status": "tested",
                      "note": "classical: Z3; quantum: numeric only: 256-dimensional, 3 random samples in each of 12 classical state(s), floating point (lowest eigenvalue 0.0e+00)",
                      "entail": true,
                      "lhs": [
                       "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c &lt; 6 ∧ 0 ≤ i ∧ i ≤ 2 ∧ 6 − (c + 1) &lt; z3 ∧ c + 1 ≤ 6 ∧ i &lt; 2",
                       "I"
                      ],
                      "rhs": [
                       "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c &lt; 6 ∧ 0 ≤ i + 1 ∧ i + 1 ≤ 2 ∧ 6 − (c + 1) &lt; z3 ∧ c + 1 ≤ 6",
                       "<span class=\"nm\" data-def=\"CP\">C-(P<sub>c</sub>)<sub>i</sub></span>[a[c], s[i]]<sup>†</sup>I<span class=\"nm\" data-def=\"CP\">C-(P<sub>c</sub>)<sub>i</sub></span>[a[c], s[i]]"
                      ],
                      "lines": [],
                      "kids": []
                     },
                     {
                      "id": "n43_uni",
                      "rule": "Uni",
                      "status": "rule",
                      "note": "",
                      "pre": [
                       "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c &lt; 6 ∧ 0 ≤ i + 1 ∧ i + 1 ≤ 2 ∧ 6 − (c + 1) &lt; z3 ∧ c + 1 ≤ 6",
                       "<span class=\"nm\" data-def=\"CP\">C-(P<sub>c</sub>)<sub>i</sub></span>[a[c], s[i]]<sup>†</sup>I<span class=\"nm\" data-def=\"CP\">C-(P<sub>c</sub>)<sub>i</sub></span>[a[c], s[i]]"
                      ],
                      "post": [
                       "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c &lt; 6 ∧ 0 ≤ i + 1 ∧ i + 1 ≤ 2 ∧ 6 − (c + 1) &lt; z3 ∧ c + 1 ≤ 6",
                       "I"
                      ],
                      "prog": "<span class=\"nm\" data-def=\"CP\">C-(P<sub>c</sub>)<sub>i</sub></span>[a[c], s[i]]",
                      "lines": [
                       28
                      ],
                      "kids": []
                     },
                     {
                      "id": "n42_ass",
                      "rule": "Ass",
                      "status": "rule",
                      "note": "",
                      "pre": [
                       "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c &lt; 6 ∧ 0 ≤ i + 1 ∧ i + 1 ≤ 2 ∧ 6 − (c + 1) &lt; z3 ∧ c + 1 ≤ 6",
                       "I"
                      ],
                      "post": [
                       "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c &lt; 6 ∧ 0 ≤ i ∧ i ≤ 2 ∧ 6 − (c + 1) &lt; z3 ∧ c + 1 ≤ 6",
                       "I"
                      ],
                      "prog": "i := i + 1",
                      "lines": [
                       29
                      ],
                      "marks": {
                       "pre": [
                        "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c &lt; 6 ∧ 0 ≤ <span class=\"sb\">i + 1</span> ∧ <span class=\"sb\">i + 1</span> ≤ 2 ∧ 6 − (c + 1) &lt; z3 ∧ c + 1 ≤ 6",
                        "I"
                       ],
                       "post": [
                        "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c &lt; 6 ∧ 0 ≤ <span class=\"sbx\">i</span> ∧ <span class=\"sbx\">i</span> ≤ 2 ∧ 6 − (c + 1) &lt; z3 ∧ c + 1 ≤ 6",
                        "I"
                       ],
                       "subst": "[<span class=\"sb\">i + 1</span>/<span class=\"sbx\">i</span>]"
                      },
                      "kids": []
                     }
                    ]
                   },
                   {
                    "id": "n51_seqconseq",
                    "rule": "Seq + Conseq",
                    "status": "rule",
                    "note": "",
                    "pre": [
                     "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c &lt; 6 ∧ 0 ≤ i ∧ i ≤ 2 ∧ 6 − (c + 1) &lt; z3 ∧ c + 1 ≤ 6 ∧ i &lt; 2 ∧ 2 − i = z4",
                     "I"
                    ],
                    "post": [
                     "2 − i &lt; z4",
                     "I"
                    ],
                    "prog": "<span class=\"nm\" data-def=\"CP\">C-(P<sub>c</sub>)<sub>i</sub></span>[a[c], s[i]]; i := i + 1",
                    "lines": [
                     28,
                     29
                    ],
                    "kids": [
                     {
                      "id": "n50_ent",
                      "rule": "Conseq",
                      "status": "tested",
                      "note": "classical: Z3; quantum: numeric only: 256-dimensional, 3 random samples in each of 12 classical state(s), floating point (lowest eigenvalue 0.0e+00)",
                      "entail": true,
                      "lhs": [
                       "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c &lt; 6 ∧ 0 ≤ i ∧ i ≤ 2 ∧ 6 − (c + 1) &lt; z3 ∧ c + 1 ≤ 6 ∧ i &lt; 2 ∧ 2 − i = z4",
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
                      "id": "n48_uni",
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
                       28
                      ],
                      "kids": []
                     },
                     {
                      "id": "n47_ass",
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
                       29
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
                    "id": "n52_ent",
                    "rule": "arith",
                    "status": "checked",
                    "note": "classical: Z3; quantum: same predicate",
                    "entail": true,
                    "lhs": [
                     "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c &lt; 6 ∧ 0 ≤ i ∧ i ≤ 2 ∧ 6 − (c + 1) &lt; z3 ∧ c + 1 ≤ 6",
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
                  "id": "n54_ent",
                  "rule": "Conseq",
                  "status": "checked",
                  "note": "classical: Z3; quantum: same predicate",
                  "entail": true,
                  "lhs": [
                   "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c &lt; 6 ∧ 0 ≤ i ∧ i ≤ 2 ∧ 6 − (c + 1) &lt; z3 ∧ c + 1 ≤ 6 ∧ ¬(i &lt; 2)",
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
                "id": "n41_ass",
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
                 31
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
              "id": "n61_ent",
              "rule": "arith",
              "status": "checked",
              "note": "classical: Z3; quantum: same predicate",
              "entail": true,
              "lhs": [
               "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c ≤ 6",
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
            "id": "n63_ent",
            "rule": "Conseq",
            "status": "tested",
            "note": "classical: Z3; quantum: numeric only: 256-dimensional, 3 random samples in each of 2 classical state(s), floating point (lowest eigenvalue 0.0e+00)",
            "entail": true,
            "lhs": [
             "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c ≤ 6 ∧ ¬(c &lt; 6)",
             "|<span class=\"nm\" data-def=\"selq\">sel</span><sub>k, c</sub>⟩⟨⋯|"
            ],
            "rhs": [
             "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ 0 ∧ 0 ≤ 5",
             "|<span class=\"nm\" data-def=\"unprepq\">unprep</span><sub>k, 0</sub>⟩⟨⋯|"
            ],
            "lines": [],
            "kids": []
           }
          ]
         },
         {
          "id": "n20_ass",
          "rule": "Ass",
          "status": "rule",
          "note": "",
          "pre": [
           "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ 0 ∧ 0 ≤ 5",
           "|<span class=\"nm\" data-def=\"unprepq\">unprep</span><sub>k, 0</sub>⟩⟨⋯|"
          ],
          "post": [
           "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c ≤ 5",
           "|<span class=\"nm\" data-def=\"unprepq\">unprep</span><sub>k, c</sub>⟩⟨⋯|"
          ],
          "prog": "c := 0",
          "lines": [
           33
          ],
          "marks": {
           "pre": [
            "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ <span class=\"sb\">0</span> ∧ <span class=\"sb\">0</span> ≤ 5",
            "|<span class=\"nm\" data-def=\"unprepq\">unprep</span><sub>k, <span class=\"sb\">0</span></sub>⟩⟨⋯|"
           ],
           "post": [
            "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ <span class=\"sbx\">c</span> ∧ <span class=\"sbx\">c</span> ≤ 5",
            "|<span class=\"nm\" data-def=\"unprepq\">unprep</span><sub>k, <span class=\"sbx\">c</span></sub>⟩⟨⋯|"
           ],
           "subst": "[<span class=\"sb\">0</span>/<span class=\"sbx\">c</span>]"
          },
          "kids": []
         },
         {
          "id": "n19_conseq",
          "rule": "Conseq",
          "status": "rule",
          "note": "",
          "pre": [
           "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c ≤ 5",
           "|<span class=\"nm\" data-def=\"unprepq\">unprep</span><sub>k, c</sub>⟩⟨⋯|"
          ],
          "post": [
           "0 ≤ k + 1 ∧ k + 1 ≤ 2",
           "X[a[0]]<sup>†</sup>(<span class=\"sub\">Z[a[0]]<sup>†</sup>(<span class=\"sub\">|<span class=\"nm\" data-def=\"qsp\">qsp</span><sub>k + 1</sub>⟩⟨⋯|</span>)Z[a[0]]</span>)X[a[0]]"
          ],
          "prog": "<b>while</b> c &lt; 5 <b>do</b> <span class=\"sub\"><span class=\"nm\" data-def=\"G\">G(−θ<sub>4 − c</sub>)</span>[a[4 − c], a[5 − c]]; c := c + 1</span> <b>od</b>",
          "lines": [
           34,
           35,
           36,
           37
          ],
          "kids": [
           {
            "id": "n17_looptot",
            "rule": "Loop-tot",
            "status": "rule",
            "note": "",
            "pre": [
             "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c ≤ 5",
             "|<span class=\"nm\" data-def=\"unprepq\">unprep</span><sub>k, c</sub>⟩⟨⋯|"
            ],
            "post": [
             "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c ≤ 5 ∧ ¬(c &lt; 5)",
             "|<span class=\"nm\" data-def=\"unprepq\">unprep</span><sub>k, c</sub>⟩⟨⋯|"
            ],
            "prog": "<b>while</b> c &lt; 5 <b>do</b> <span class=\"sub\"><span class=\"nm\" data-def=\"G\">G(−θ<sub>4 − c</sub>)</span>[a[4 − c], a[5 − c]]; c := c + 1</span> <b>od</b>",
            "lines": [
             34,
             35,
             36,
             37
            ],
            "kids": [
             {
              "id": "n9_seqconseq",
              "rule": "Seq + Conseq",
              "status": "rule",
              "note": "",
              "pre": [
               "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c ≤ 5 ∧ c &lt; 5",
               "|<span class=\"nm\" data-def=\"unprepq\">unprep</span><sub>k, c</sub>⟩⟨⋯|"
              ],
              "post": [
               "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c ≤ 5",
               "|<span class=\"nm\" data-def=\"unprepq\">unprep</span><sub>k, c</sub>⟩⟨⋯|"
              ],
              "prog": "<span class=\"nm\" data-def=\"G\">G(−θ<sub>4 − c</sub>)</span>[a[4 − c], a[5 − c]]; c := c + 1",
              "lines": [
               35,
               36
              ],
              "kids": [
               {
                "id": "n8_ent",
                "rule": "Conseq",
                "status": "tested",
                "note": "classical: Z3; quantum: numeric only: 256-dimensional, 3 random samples in each of 10 classical state(s), floating point (lowest eigenvalue -2.5e-16)",
                "entail": true,
                "lhs": [
                 "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c ≤ 5 ∧ c &lt; 5",
                 "|<span class=\"nm\" data-def=\"unprepq\">unprep</span><sub>k, c</sub>⟩⟨⋯|"
                ],
                "rhs": [
                 "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c + 1 ∧ c + 1 ≤ 5 ∧ c + 1 ≤ 6",
                 "<span class=\"nm\" data-def=\"G\">G(−θ<sub>4 − c</sub>)</span>[a[4 − c], a[5 − c]]<sup>†</sup>(<span class=\"sub\">|<span class=\"nm\" data-def=\"unprepq\">unprep</span><sub>k, c + 1</sub>⟩⟨⋯|</span>)<span class=\"nm\" data-def=\"G\">G(−θ<sub>4 − c</sub>)</span>[a[4 − c], a[5 − c]]"
                ],
                "lines": [],
                "kids": []
               },
               {
                "id": "n7_dist",
                "rule": "Dist",
                "status": "checked",
                "note": "different qubits: Z3",
                "entail": true,
                "lhs": [
                 "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c ≤ 5 ∧ c &lt; 5",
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
                "id": "n5_uni",
                "rule": "Uni",
                "status": "rule",
                "note": "",
                "pre": [
                 "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c + 1 ∧ c + 1 ≤ 5 ∧ c + 1 ≤ 6",
                 "<span class=\"nm\" data-def=\"G\">G(−θ<sub>4 − c</sub>)</span>[a[4 − c], a[5 − c]]<sup>†</sup>(<span class=\"sub\">|<span class=\"nm\" data-def=\"unprepq\">unprep</span><sub>k, c + 1</sub>⟩⟨⋯|</span>)<span class=\"nm\" data-def=\"G\">G(−θ<sub>4 − c</sub>)</span>[a[4 − c], a[5 − c]]"
                ],
                "post": [
                 "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c + 1 ∧ c + 1 ≤ 5 ∧ c + 1 ≤ 6",
                 "|<span class=\"nm\" data-def=\"unprepq\">unprep</span><sub>k, c + 1</sub>⟩⟨⋯|"
                ],
                "prog": "<span class=\"nm\" data-def=\"G\">G(−θ<sub>4 − c</sub>)</span>[a[4 − c], a[5 − c]]",
                "lines": [
                 35
                ],
                "kids": []
               },
               {
                "id": "n4_ass",
                "rule": "Ass",
                "status": "rule",
                "note": "",
                "pre": [
                 "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c + 1 ∧ c + 1 ≤ 5 ∧ c + 1 ≤ 6",
                 "|<span class=\"nm\" data-def=\"unprepq\">unprep</span><sub>k, c + 1</sub>⟩⟨⋯|"
                ],
                "post": [
                 "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c ≤ 5",
                 "|<span class=\"nm\" data-def=\"unprepq\">unprep</span><sub>k, c</sub>⟩⟨⋯|"
                ],
                "prog": "c := c + 1",
                "lines": [
                 36
                ],
                "marks": {
                 "pre": [
                  "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ <span class=\"sb\">c + 1</span> ∧ <span class=\"sb\">c + 1</span> ≤ 5 ∧ <span class=\"sb\">c + 1</span> ≤ 6",
                  "|<span class=\"nm\" data-def=\"unprepq\">unprep</span><sub>k, <span class=\"sb\">c + 1</span></sub>⟩⟨⋯|"
                 ],
                 "post": [
                  "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ <span class=\"sbx\">c</span> ∧ <span class=\"sbx\">c</span> ≤ 5",
                  "|<span class=\"nm\" data-def=\"unprepq\">unprep</span><sub>k, <span class=\"sbx\">c</span></sub>⟩⟨⋯|"
                 ],
                 "subst": "[<span class=\"sb\">c + 1</span>/<span class=\"sbx\">c</span>]"
                },
                "kids": []
               }
              ]
             },
             {
              "id": "n15_seqconseq",
              "rule": "Seq + Conseq",
              "status": "rule",
              "note": "",
              "pre": [
               "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c ≤ 5 ∧ c &lt; 5 ∧ 5 − c = z1",
               "I"
              ],
              "post": [
               "5 − c &lt; z1",
               "I"
              ],
              "prog": "<span class=\"nm\" data-def=\"G\">G(−θ<sub>4 − c</sub>)</span>[a[4 − c], a[5 − c]]; c := c + 1",
              "lines": [
               35,
               36
              ],
              "kids": [
               {
                "id": "n14_ent",
                "rule": "Conseq",
                "status": "tested",
                "note": "classical: Z3; quantum: numeric only: 256-dimensional, 3 random samples in each of 5 classical state(s), floating point (lowest eigenvalue -1.2e-16)",
                "entail": true,
                "lhs": [
                 "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c ≤ 5 ∧ c &lt; 5 ∧ 5 − c = z1",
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
                "id": "n13_dist",
                "rule": "Dist",
                "status": "checked",
                "note": "different qubits: Z3",
                "entail": true,
                "lhs": [
                 "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c ≤ 5 ∧ c &lt; 5 ∧ 5 − c = z1",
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
                "id": "n11_uni",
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
                 35
                ],
                "kids": []
               },
               {
                "id": "n10_ass",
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
                 36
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
              "id": "n16_ent",
              "rule": "arith",
              "status": "checked",
              "note": "classical: Z3; quantum: same predicate",
              "entail": true,
              "lhs": [
               "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c ≤ 5",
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
            "id": "n18_ent",
            "rule": "Conseq",
            "status": "tested",
            "note": "classical: Z3; quantum: numeric only: 256-dimensional, 3 random samples in each of 2 classical state(s), floating point (lowest eigenvalue 0.0e+00)",
            "entail": true,
            "lhs": [
             "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c ≤ 5 ∧ ¬(c &lt; 5)",
             "|<span class=\"nm\" data-def=\"unprepq\">unprep</span><sub>k, c</sub>⟩⟨⋯|"
            ],
            "rhs": [
             "0 ≤ k + 1 ∧ k + 1 ≤ 2",
             "X[a[0]]<sup>†</sup>(<span class=\"sub\">Z[a[0]]<sup>†</sup>(<span class=\"sub\">|<span class=\"nm\" data-def=\"qsp\">qsp</span><sub>k + 1</sub>⟩⟨⋯|</span>)Z[a[0]]</span>)X[a[0]]"
            ],
            "lines": [],
            "kids": []
           }
          ]
         },
         {
          "id": "n3_uni",
          "rule": "Uni",
          "status": "rule",
          "note": "",
          "pre": [
           "0 ≤ k + 1 ∧ k + 1 ≤ 2",
           "X[a[0]]<sup>†</sup>(<span class=\"sub\">Z[a[0]]<sup>†</sup>(<span class=\"sub\">|<span class=\"nm\" data-def=\"qsp\">qsp</span><sub>k + 1</sub>⟩⟨⋯|</span>)Z[a[0]]</span>)X[a[0]]"
          ],
          "post": [
           "0 ≤ k + 1 ∧ k + 1 ≤ 2",
           "Z[a[0]]<sup>†</sup>(<span class=\"sub\">|<span class=\"nm\" data-def=\"qsp\">qsp</span><sub>k + 1</sub>⟩⟨⋯|</span>)Z[a[0]]"
          ],
          "prog": "X[a[0]]",
          "lines": [
           38
          ],
          "kids": []
         },
         {
          "id": "n2_uni",
          "rule": "Uni",
          "status": "rule",
          "note": "",
          "pre": [
           "0 ≤ k + 1 ∧ k + 1 ≤ 2",
           "Z[a[0]]<sup>†</sup>(<span class=\"sub\">|<span class=\"nm\" data-def=\"qsp\">qsp</span><sub>k + 1</sub>⟩⟨⋯|</span>)Z[a[0]]"
          ],
          "post": [
           "0 ≤ k + 1 ∧ k + 1 ≤ 2",
           "|<span class=\"nm\" data-def=\"qsp\">qsp</span><sub>k + 1</sub>⟩⟨⋯|"
          ],
          "prog": "Z[a[0]]",
          "lines": [
           39
          ],
          "kids": []
         },
         {
          "id": "n1_ass",
          "rule": "Ass",
          "status": "rule",
          "note": "",
          "pre": [
           "0 ≤ k + 1 ∧ k + 1 ≤ 2",
           "|<span class=\"nm\" data-def=\"qsp\">qsp</span><sub>k + 1</sub>⟩⟨⋯|"
          ],
          "post": [
           "0 ≤ k ∧ k ≤ 2",
           "|<span class=\"nm\" data-def=\"qsp\">qsp</span><sub>k</sub>⟩⟨⋯|"
          ],
          "prog": "k := k + 1",
          "lines": [
           40
          ],
          "marks": {
           "pre": [
            "0 ≤ <span class=\"sb\">k + 1</span> ∧ <span class=\"sb\">k + 1</span> ≤ 2",
            "|<span class=\"nm\" data-def=\"qsp\">qsp</span><sub><span class=\"sb\">k + 1</span></sub>⟩⟨⋯|"
           ],
           "post": [
            "0 ≤ <span class=\"sbx\">k</span> ∧ <span class=\"sbx\">k</span> ≤ 2",
            "|<span class=\"nm\" data-def=\"qsp\">qsp</span><sub><span class=\"sbx\">k</span></sub>⟩⟨⋯|"
           ],
           "subst": "[<span class=\"sb\">k + 1</span>/<span class=\"sbx\">k</span>]"
          },
          "kids": []
         }
        ]
       },
       {
        "id": "n174_seqconseq",
        "rule": "Seq + Conseq",
        "status": "rule",
        "note": "",
        "pre": [
         "0 ≤ k ∧ k ≤ 2 ∧ k &lt; 2 ∧ 2 − k = z6",
         "I"
        ],
        "post": [
         "2 − k &lt; z6",
         "I"
        ],
        "prog": "<span class=\"nm\" data-def=\"PH\">phase(φ<sub>k</sub>)</span>[a[0]]; X[a[0]]; c := 0; <b>while</b> c &lt; 5 <b>do</b> <span class=\"sub\"><span class=\"nm\" data-def=\"G\">G(θ<sub>c</sub>)</span>[a[c], a[c + 1]]; c := c + 1</span> <b>od</b>; c := 0; <b>while</b> c &lt; 6 <b>do</b> <span class=\"sub\"><span class=\"nm\" data-def=\"SGN\">sgn(c<sub>c</sub>)</span>[a[c]]; i := 0; <b>while</b> i &lt; 2 <b>do</b> <span class=\"sub\"><span class=\"nm\" data-def=\"CP\">C-(P<sub>c</sub>)<sub>i</sub></span>[a[c], s[i]]; i := i + 1</span> <b>od</b>; c := c + 1</span> <b>od</b>; c := 0; <b>while</b> c &lt; 5 <b>do</b> <span class=\"sub\"><span class=\"nm\" data-def=\"G\">G(−θ<sub>4 − c</sub>)</span>[a[4 − c], a[5 − c]]; c := c + 1</span> <b>od</b>; X[a[0]]; Z[a[0]]; k := k + 1",
        "lines": [
         16,
         17,
         18,
         19,
         20,
         21,
         22,
         23,
         24,
         25,
         26,
         27,
         28,
         29,
         30,
         31,
         32,
         33,
         34,
         35,
         36,
         37,
         38,
         39,
         40
        ],
        "kids": [
         {
          "id": "n173_ent",
          "rule": "Conseq",
          "status": "tested",
          "note": "classical: Z3; quantum: numeric only: 256-dimensional, 3 random samples in each of 2 classical state(s), floating point (lowest eigenvalue -1.1e-16)",
          "entail": true,
          "lhs": [
           "0 ≤ k ∧ k ≤ 2 ∧ k &lt; 2 ∧ 2 − k = z6",
           "I"
          ],
          "rhs": [
           "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ 0 ∧ 0 ≤ 5 ∧ 0 ≤ 6 ∧ 2 − (k + 1) &lt; z6 ∧ k + 1 ≤ 2",
           "<span class=\"nm\" data-def=\"PH\">phase(φ<sub>k</sub>)</span>[a[0]]<sup>†</sup>(<span class=\"sub\">X[a[0]]<sup>†</sup>IX[a[0]]</span>)<span class=\"nm\" data-def=\"PH\">phase(φ<sub>k</sub>)</span>[a[0]]"
          ],
          "lines": [],
          "kids": []
         },
         {
          "id": "n171_uni",
          "rule": "Uni",
          "status": "rule",
          "note": "",
          "pre": [
           "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ 0 ∧ 0 ≤ 5 ∧ 0 ≤ 6 ∧ 2 − (k + 1) &lt; z6 ∧ k + 1 ≤ 2",
           "<span class=\"nm\" data-def=\"PH\">phase(φ<sub>k</sub>)</span>[a[0]]<sup>†</sup>(<span class=\"sub\">X[a[0]]<sup>†</sup>IX[a[0]]</span>)<span class=\"nm\" data-def=\"PH\">phase(φ<sub>k</sub>)</span>[a[0]]"
          ],
          "post": [
           "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ 0 ∧ 0 ≤ 5 ∧ 0 ≤ 6 ∧ 2 − (k + 1) &lt; z6 ∧ k + 1 ≤ 2",
           "X[a[0]]<sup>†</sup>IX[a[0]]"
          ],
          "prog": "<span class=\"nm\" data-def=\"PH\">phase(φ<sub>k</sub>)</span>[a[0]]",
          "lines": [
           16
          ],
          "kids": []
         },
         {
          "id": "n170_uni",
          "rule": "Uni",
          "status": "rule",
          "note": "",
          "pre": [
           "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ 0 ∧ 0 ≤ 5 ∧ 0 ≤ 6 ∧ 2 − (k + 1) &lt; z6 ∧ k + 1 ≤ 2",
           "X[a[0]]<sup>†</sup>IX[a[0]]"
          ],
          "post": [
           "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ 0 ∧ 0 ≤ 5 ∧ 0 ≤ 6 ∧ 2 − (k + 1) &lt; z6 ∧ k + 1 ≤ 2",
           "I"
          ],
          "prog": "X[a[0]]",
          "lines": [
           17
          ],
          "kids": []
         },
         {
          "id": "n169_ass",
          "rule": "Ass",
          "status": "rule",
          "note": "",
          "pre": [
           "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ 0 ∧ 0 ≤ 5 ∧ 0 ≤ 6 ∧ 2 − (k + 1) &lt; z6 ∧ k + 1 ≤ 2",
           "I"
          ],
          "post": [
           "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c ≤ 5 ∧ 0 ≤ 0 ∧ 0 ≤ 6 ∧ 0 ≤ 5 ∧ 2 − (k + 1) &lt; z6 ∧ k + 1 ≤ 2",
           "I"
          ],
          "prog": "c := 0",
          "lines": [
           18
          ],
          "marks": {
           "pre": [
            "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ <span class=\"sb\">0</span> ∧ <span class=\"sb\">0</span> ≤ 5 ∧ 0 ≤ 0 ∧ 0 ≤ 6 ∧ 0 ≤ 5 ∧ 2 − (k + 1) &lt; z6 ∧ k + 1 ≤ 2",
            "I"
           ],
           "post": [
            "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ <span class=\"sbx\">c</span> ∧ <span class=\"sbx\">c</span> ≤ 5 ∧ 0 ≤ 0 ∧ 0 ≤ 6 ∧ 0 ≤ 5 ∧ 2 − (k + 1) &lt; z6 ∧ k + 1 ≤ 2",
            "I"
           ],
           "subst": "[<span class=\"sb\">0</span>/<span class=\"sbx\">c</span>]"
          },
          "kids": []
         },
         {
          "id": "n168_conseq",
          "rule": "Conseq",
          "status": "rule",
          "note": "",
          "pre": [
           "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c ≤ 5 ∧ 0 ≤ 0 ∧ 0 ≤ 6 ∧ 0 ≤ 5 ∧ 2 − (k + 1) &lt; z6 ∧ k + 1 ≤ 2",
           "I"
          ],
          "post": [
           "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ 0 ∧ 0 ≤ 6 ∧ 0 ≤ 5 ∧ 2 − (k + 1) &lt; z6 ∧ k + 1 ≤ 2",
           "I"
          ],
          "prog": "<b>while</b> c &lt; 5 <b>do</b> <span class=\"sub\"><span class=\"nm\" data-def=\"G\">G(θ<sub>c</sub>)</span>[a[c], a[c + 1]]; c := c + 1</span> <b>od</b>",
          "lines": [
           19,
           20,
           21,
           22
          ],
          "kids": [
           {
            "id": "n166_looptot",
            "rule": "Loop-tot",
            "status": "rule",
            "note": "",
            "pre": [
             "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c ≤ 5 ∧ 0 ≤ 0 ∧ 0 ≤ 6 ∧ 0 ≤ 5 ∧ 2 − (k + 1) &lt; z6 ∧ k + 1 ≤ 2",
             "I"
            ],
            "post": [
             "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c ≤ 5 ∧ 0 ≤ 0 ∧ 0 ≤ 6 ∧ 0 ≤ 5 ∧ 2 − (k + 1) &lt; z6 ∧ k + 1 ≤ 2 ∧ ¬(c &lt; 5)",
             "I"
            ],
            "prog": "<b>while</b> c &lt; 5 <b>do</b> <span class=\"sub\"><span class=\"nm\" data-def=\"G\">G(θ<sub>c</sub>)</span>[a[c], a[c + 1]]; c := c + 1</span> <b>od</b>",
            "lines": [
             19,
             20,
             21,
             22
            ],
            "kids": [
             {
              "id": "n158_seqconseq",
              "rule": "Seq + Conseq",
              "status": "rule",
              "note": "",
              "pre": [
               "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c ≤ 5 ∧ 0 ≤ 0 ∧ 0 ≤ 6 ∧ 0 ≤ 5 ∧ 2 − (k + 1) &lt; z6 ∧ k + 1 ≤ 2 ∧ c &lt; 5",
               "I"
              ],
              "post": [
               "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c ≤ 5 ∧ 0 ≤ 0 ∧ 0 ≤ 6 ∧ 0 ≤ 5 ∧ 2 − (k + 1) &lt; z6 ∧ k + 1 ≤ 2",
               "I"
              ],
              "prog": "<span class=\"nm\" data-def=\"G\">G(θ<sub>c</sub>)</span>[a[c], a[c + 1]]; c := c + 1",
              "lines": [
               20,
               21
              ],
              "kids": [
               {
                "id": "n157_ent",
                "rule": "Conseq",
                "status": "tested",
                "note": "classical: Z3; quantum: numeric only: 256-dimensional, 3 random samples in each of 5 classical state(s), floating point (lowest eigenvalue -1.2e-16)",
                "entail": true,
                "lhs": [
                 "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c ≤ 5 ∧ 0 ≤ 0 ∧ 0 ≤ 6 ∧ 0 ≤ 5 ∧ 2 − (k + 1) &lt; z6 ∧ k + 1 ≤ 2 ∧ c &lt; 5",
                 "I"
                ],
                "rhs": [
                 "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c + 1 ∧ c + 1 ≤ 5 ∧ 0 ≤ 0 ∧ 0 ≤ 6 ∧ 0 ≤ 5 ∧ 2 − (k + 1) &lt; z6 ∧ k + 1 ≤ 2 ∧ c + 1 ≤ 6",
                 "<span class=\"nm\" data-def=\"G\">G(θ<sub>c</sub>)</span>[a[c], a[c + 1]]<sup>†</sup>I<span class=\"nm\" data-def=\"G\">G(θ<sub>c</sub>)</span>[a[c], a[c + 1]]"
                ],
                "lines": [],
                "kids": []
               },
               {
                "id": "n156_dist",
                "rule": "Dist",
                "status": "checked",
                "note": "different qubits: Z3",
                "entail": true,
                "lhs": [
                 "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c ≤ 5 ∧ 0 ≤ 0 ∧ 0 ≤ 6 ∧ 0 ≤ 5 ∧ 2 − (k + 1) &lt; z6 ∧ k + 1 ≤ 2 ∧ c &lt; 5",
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
                "id": "n154_uni",
                "rule": "Uni",
                "status": "rule",
                "note": "",
                "pre": [
                 "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c + 1 ∧ c + 1 ≤ 5 ∧ 0 ≤ 0 ∧ 0 ≤ 6 ∧ 0 ≤ 5 ∧ 2 − (k + 1) &lt; z6 ∧ k + 1 ≤ 2 ∧ c + 1 ≤ 6",
                 "<span class=\"nm\" data-def=\"G\">G(θ<sub>c</sub>)</span>[a[c], a[c + 1]]<sup>†</sup>I<span class=\"nm\" data-def=\"G\">G(θ<sub>c</sub>)</span>[a[c], a[c + 1]]"
                ],
                "post": [
                 "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c + 1 ∧ c + 1 ≤ 5 ∧ 0 ≤ 0 ∧ 0 ≤ 6 ∧ 0 ≤ 5 ∧ 2 − (k + 1) &lt; z6 ∧ k + 1 ≤ 2 ∧ c + 1 ≤ 6",
                 "I"
                ],
                "prog": "<span class=\"nm\" data-def=\"G\">G(θ<sub>c</sub>)</span>[a[c], a[c + 1]]",
                "lines": [
                 20
                ],
                "kids": []
               },
               {
                "id": "n153_ass",
                "rule": "Ass",
                "status": "rule",
                "note": "",
                "pre": [
                 "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c + 1 ∧ c + 1 ≤ 5 ∧ 0 ≤ 0 ∧ 0 ≤ 6 ∧ 0 ≤ 5 ∧ 2 − (k + 1) &lt; z6 ∧ k + 1 ≤ 2 ∧ c + 1 ≤ 6",
                 "I"
                ],
                "post": [
                 "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c ≤ 5 ∧ 0 ≤ 0 ∧ 0 ≤ 6 ∧ 0 ≤ 5 ∧ 2 − (k + 1) &lt; z6 ∧ k + 1 ≤ 2",
                 "I"
                ],
                "prog": "c := c + 1",
                "lines": [
                 21
                ],
                "marks": {
                 "pre": [
                  "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ <span class=\"sb\">c + 1</span> ∧ <span class=\"sb\">c + 1</span> ≤ 5 ∧ 0 ≤ 0 ∧ 0 ≤ 6 ∧ 0 ≤ 5 ∧ 2 − (k + 1) &lt; z6 ∧ k + 1 ≤ 2 ∧ <span class=\"sb\">c + 1</span> ≤ 6",
                  "I"
                 ],
                 "post": [
                  "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ <span class=\"sbx\">c</span> ∧ <span class=\"sbx\">c</span> ≤ 5 ∧ 0 ≤ 0 ∧ 0 ≤ 6 ∧ 0 ≤ 5 ∧ 2 − (k + 1) &lt; z6 ∧ k + 1 ≤ 2",
                  "I"
                 ],
                 "subst": "[<span class=\"sb\">c + 1</span>/<span class=\"sbx\">c</span>]"
                },
                "kids": []
               }
              ]
             },
             {
              "id": "n164_seqconseq",
              "rule": "Seq + Conseq",
              "status": "rule",
              "note": "",
              "pre": [
               "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c ≤ 5 ∧ 0 ≤ 0 ∧ 0 ≤ 6 ∧ 0 ≤ 5 ∧ 2 − (k + 1) &lt; z6 ∧ k + 1 ≤ 2 ∧ c &lt; 5 ∧ 5 − c = z11",
               "I"
              ],
              "post": [
               "5 − c &lt; z11",
               "I"
              ],
              "prog": "<span class=\"nm\" data-def=\"G\">G(θ<sub>c</sub>)</span>[a[c], a[c + 1]]; c := c + 1",
              "lines": [
               20,
               21
              ],
              "kids": [
               {
                "id": "n163_ent",
                "rule": "Conseq",
                "status": "tested",
                "note": "classical: Z3; quantum: numeric only: 256-dimensional, 3 random samples in each of 5 classical state(s), floating point (lowest eigenvalue -1.2e-16)",
                "entail": true,
                "lhs": [
                 "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c ≤ 5 ∧ 0 ≤ 0 ∧ 0 ≤ 6 ∧ 0 ≤ 5 ∧ 2 − (k + 1) &lt; z6 ∧ k + 1 ≤ 2 ∧ c &lt; 5 ∧ 5 − c = z11",
                 "I"
                ],
                "rhs": [
                 "5 − (c + 1) &lt; z11 ∧ c + 1 ≤ 6",
                 "<span class=\"nm\" data-def=\"G\">G(θ<sub>c</sub>)</span>[a[c], a[c + 1]]<sup>†</sup>I<span class=\"nm\" data-def=\"G\">G(θ<sub>c</sub>)</span>[a[c], a[c + 1]]"
                ],
                "lines": [],
                "kids": []
               },
               {
                "id": "n162_dist",
                "rule": "Dist",
                "status": "checked",
                "note": "different qubits: Z3",
                "entail": true,
                "lhs": [
                 "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c ≤ 5 ∧ 0 ≤ 0 ∧ 0 ≤ 6 ∧ 0 ≤ 5 ∧ 2 − (k + 1) &lt; z6 ∧ k + 1 ≤ 2 ∧ c &lt; 5 ∧ 5 − c = z11",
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
                "id": "n160_uni",
                "rule": "Uni",
                "status": "rule",
                "note": "",
                "pre": [
                 "5 − (c + 1) &lt; z11 ∧ c + 1 ≤ 6",
                 "<span class=\"nm\" data-def=\"G\">G(θ<sub>c</sub>)</span>[a[c], a[c + 1]]<sup>†</sup>I<span class=\"nm\" data-def=\"G\">G(θ<sub>c</sub>)</span>[a[c], a[c + 1]]"
                ],
                "post": [
                 "5 − (c + 1) &lt; z11 ∧ c + 1 ≤ 6",
                 "I"
                ],
                "prog": "<span class=\"nm\" data-def=\"G\">G(θ<sub>c</sub>)</span>[a[c], a[c + 1]]",
                "lines": [
                 20
                ],
                "kids": []
               },
               {
                "id": "n159_ass",
                "rule": "Ass",
                "status": "rule",
                "note": "",
                "pre": [
                 "5 − (c + 1) &lt; z11 ∧ c + 1 ≤ 6",
                 "I"
                ],
                "post": [
                 "5 − c &lt; z11",
                 "I"
                ],
                "prog": "c := c + 1",
                "lines": [
                 21
                ],
                "marks": {
                 "pre": [
                  "5 − <span class=\"sb\">(c + 1)</span> &lt; z11 ∧ <span class=\"sb\">c + 1</span> ≤ 6",
                  "I"
                 ],
                 "post": [
                  "5 − <span class=\"sbx\">c</span> &lt; z11",
                  "I"
                 ],
                 "subst": "[<span class=\"sb\">c + 1</span>/<span class=\"sbx\">c</span>]"
                },
                "kids": []
               }
              ]
             },
             {
              "id": "n165_ent",
              "rule": "arith",
              "status": "checked",
              "note": "classical: Z3; quantum: same predicate",
              "entail": true,
              "lhs": [
               "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c ≤ 5 ∧ 0 ≤ 0 ∧ 0 ≤ 6 ∧ 0 ≤ 5 ∧ 2 − (k + 1) &lt; z6 ∧ k + 1 ≤ 2",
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
            "id": "n167_ent",
            "rule": "Conseq",
            "status": "checked",
            "note": "classical: Z3; quantum: same predicate",
            "entail": true,
            "lhs": [
             "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c ≤ 5 ∧ 0 ≤ 0 ∧ 0 ≤ 6 ∧ 0 ≤ 5 ∧ 2 − (k + 1) &lt; z6 ∧ k + 1 ≤ 2 ∧ ¬(c &lt; 5)",
             "I"
            ],
            "rhs": [
             "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ 0 ∧ 0 ≤ 6 ∧ 0 ≤ 5 ∧ 2 − (k + 1) &lt; z6 ∧ k + 1 ≤ 2",
             "I"
            ],
            "lines": [],
            "kids": []
           }
          ]
         },
         {
          "id": "n152_ass",
          "rule": "Ass",
          "status": "rule",
          "note": "",
          "pre": [
           "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ 0 ∧ 0 ≤ 6 ∧ 0 ≤ 5 ∧ 2 − (k + 1) &lt; z6 ∧ k + 1 ≤ 2",
           "I"
          ],
          "post": [
           "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c ≤ 6 ∧ 0 ≤ 0 ∧ 0 ≤ 5 ∧ 2 − (k + 1) &lt; z6 ∧ k + 1 ≤ 2",
           "I"
          ],
          "prog": "c := 0",
          "lines": [
           23
          ],
          "marks": {
           "pre": [
            "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ <span class=\"sb\">0</span> ∧ <span class=\"sb\">0</span> ≤ 6 ∧ 0 ≤ 0 ∧ 0 ≤ 5 ∧ 2 − (k + 1) &lt; z6 ∧ k + 1 ≤ 2",
            "I"
           ],
           "post": [
            "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ <span class=\"sbx\">c</span> ∧ <span class=\"sbx\">c</span> ≤ 6 ∧ 0 ≤ 0 ∧ 0 ≤ 5 ∧ 2 − (k + 1) &lt; z6 ∧ k + 1 ≤ 2",
            "I"
           ],
           "subst": "[<span class=\"sb\">0</span>/<span class=\"sbx\">c</span>]"
          },
          "kids": []
         },
         {
          "id": "n151_conseq",
          "rule": "Conseq",
          "status": "rule",
          "note": "",
          "pre": [
           "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c ≤ 6 ∧ 0 ≤ 0 ∧ 0 ≤ 5 ∧ 2 − (k + 1) &lt; z6 ∧ k + 1 ≤ 2",
           "I"
          ],
          "post": [
           "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ 0 ∧ 0 ≤ 5 ∧ 2 − (k + 1) &lt; z6 ∧ k + 1 ≤ 2",
           "I"
          ],
          "prog": "<b>while</b> c &lt; 6 <b>do</b> <span class=\"sub\"><span class=\"nm\" data-def=\"SGN\">sgn(c<sub>c</sub>)</span>[a[c]]; i := 0; <b>while</b> i &lt; 2 <b>do</b> <span class=\"sub\"><span class=\"nm\" data-def=\"CP\">C-(P<sub>c</sub>)<sub>i</sub></span>[a[c], s[i]]; i := i + 1</span> <b>od</b>; c := c + 1</span> <b>od</b>",
          "lines": [
           24,
           25,
           26,
           27,
           28,
           29,
           30,
           31,
           32
          ],
          "kids": [
           {
            "id": "n149_looptot",
            "rule": "Loop-tot",
            "status": "rule",
            "note": "",
            "pre": [
             "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c ≤ 6 ∧ 0 ≤ 0 ∧ 0 ≤ 5 ∧ 2 − (k + 1) &lt; z6 ∧ k + 1 ≤ 2",
             "I"
            ],
            "post": [
             "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c ≤ 6 ∧ 0 ≤ 0 ∧ 0 ≤ 5 ∧ 2 − (k + 1) &lt; z6 ∧ k + 1 ≤ 2 ∧ ¬(c &lt; 6)",
             "I"
            ],
            "prog": "<b>while</b> c &lt; 6 <b>do</b> <span class=\"sub\"><span class=\"nm\" data-def=\"SGN\">sgn(c<sub>c</sub>)</span>[a[c]]; i := 0; <b>while</b> i &lt; 2 <b>do</b> <span class=\"sub\"><span class=\"nm\" data-def=\"CP\">C-(P<sub>c</sub>)<sub>i</sub></span>[a[c], s[i]]; i := i + 1</span> <b>od</b>; c := c + 1</span> <b>od</b>",
            "lines": [
             24,
             25,
             26,
             27,
             28,
             29,
             30,
             31,
             32
            ],
            "kids": [
             {
              "id": "n127_seqconseq",
              "rule": "Seq + Conseq",
              "status": "rule",
              "note": "",
              "pre": [
               "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c ≤ 6 ∧ 0 ≤ 0 ∧ 0 ≤ 5 ∧ 2 − (k + 1) &lt; z6 ∧ k + 1 ≤ 2 ∧ c &lt; 6",
               "I"
              ],
              "post": [
               "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c ≤ 6 ∧ 0 ≤ 0 ∧ 0 ≤ 5 ∧ 2 − (k + 1) &lt; z6 ∧ k + 1 ≤ 2",
               "I"
              ],
              "prog": "<span class=\"nm\" data-def=\"SGN\">sgn(c<sub>c</sub>)</span>[a[c]]; i := 0; <b>while</b> i &lt; 2 <b>do</b> <span class=\"sub\"><span class=\"nm\" data-def=\"CP\">C-(P<sub>c</sub>)<sub>i</sub></span>[a[c], s[i]]; i := i + 1</span> <b>od</b>; c := c + 1",
              "lines": [
               25,
               26,
               27,
               28,
               29,
               30,
               31
              ],
              "kids": [
               {
                "id": "n126_ent",
                "rule": "Conseq",
                "status": "tested",
                "note": "classical: Z3; quantum: numeric only: 256-dimensional, 3 random samples in each of 6 classical state(s), floating point (lowest eigenvalue 0.0e+00)",
                "entail": true,
                "lhs": [
                 "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c ≤ 6 ∧ 0 ≤ 0 ∧ 0 ≤ 5 ∧ 2 − (k + 1) &lt; z6 ∧ k + 1 ≤ 2 ∧ c &lt; 6",
                 "I"
                ],
                "rhs": [
                 "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c &lt; 6 ∧ 0 ≤ 0 ∧ 0 ≤ 2 ∧ 0 ≤ c + 1 ∧ c + 1 ≤ 6 ∧ 0 ≤ 5 ∧ 2 − (k + 1) &lt; z6 ∧ k + 1 ≤ 2",
                 "<span class=\"nm\" data-def=\"SGN\">sgn(c<sub>c</sub>)</span>[a[c]]<sup>†</sup>I<span class=\"nm\" data-def=\"SGN\">sgn(c<sub>c</sub>)</span>[a[c]]"
                ],
                "lines": [],
                "kids": []
               },
               {
                "id": "n124_uni",
                "rule": "Uni",
                "status": "rule",
                "note": "",
                "pre": [
                 "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c &lt; 6 ∧ 0 ≤ 0 ∧ 0 ≤ 2 ∧ 0 ≤ c + 1 ∧ c + 1 ≤ 6 ∧ 0 ≤ 5 ∧ 2 − (k + 1) &lt; z6 ∧ k + 1 ≤ 2",
                 "<span class=\"nm\" data-def=\"SGN\">sgn(c<sub>c</sub>)</span>[a[c]]<sup>†</sup>I<span class=\"nm\" data-def=\"SGN\">sgn(c<sub>c</sub>)</span>[a[c]]"
                ],
                "post": [
                 "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c &lt; 6 ∧ 0 ≤ 0 ∧ 0 ≤ 2 ∧ 0 ≤ c + 1 ∧ c + 1 ≤ 6 ∧ 0 ≤ 5 ∧ 2 − (k + 1) &lt; z6 ∧ k + 1 ≤ 2",
                 "I"
                ],
                "prog": "<span class=\"nm\" data-def=\"SGN\">sgn(c<sub>c</sub>)</span>[a[c]]",
                "lines": [
                 25
                ],
                "kids": []
               },
               {
                "id": "n123_ass",
                "rule": "Ass",
                "status": "rule",
                "note": "",
                "pre": [
                 "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c &lt; 6 ∧ 0 ≤ 0 ∧ 0 ≤ 2 ∧ 0 ≤ c + 1 ∧ c + 1 ≤ 6 ∧ 0 ≤ 5 ∧ 2 − (k + 1) &lt; z6 ∧ k + 1 ≤ 2",
                 "I"
                ],
                "post": [
                 "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c &lt; 6 ∧ 0 ≤ i ∧ i ≤ 2 ∧ 0 ≤ c + 1 ∧ c + 1 ≤ 6 ∧ 0 ≤ 0 ∧ 0 ≤ 5 ∧ 2 − (k + 1) &lt; z6 ∧ k + 1 ≤ 2",
                 "I"
                ],
                "prog": "i := 0",
                "lines": [
                 26
                ],
                "marks": {
                 "pre": [
                  "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c &lt; 6 ∧ 0 ≤ <span class=\"sb\">0</span> ∧ <span class=\"sb\">0</span> ≤ 2 ∧ 0 ≤ c + 1 ∧ c + 1 ≤ 6 ∧ 0 ≤ 0 ∧ 0 ≤ 5 ∧ 2 − (k + 1) &lt; z6 ∧ k + 1 ≤ 2",
                  "I"
                 ],
                 "post": [
                  "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c &lt; 6 ∧ 0 ≤ <span class=\"sbx\">i</span> ∧ <span class=\"sbx\">i</span> ≤ 2 ∧ 0 ≤ c + 1 ∧ c + 1 ≤ 6 ∧ 0 ≤ 0 ∧ 0 ≤ 5 ∧ 2 − (k + 1) &lt; z6 ∧ k + 1 ≤ 2",
                  "I"
                 ],
                 "subst": "[<span class=\"sb\">0</span>/<span class=\"sbx\">i</span>]"
                },
                "kids": []
               },
               {
                "id": "n122_conseq",
                "rule": "Conseq",
                "status": "rule",
                "note": "",
                "pre": [
                 "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c &lt; 6 ∧ 0 ≤ i ∧ i ≤ 2 ∧ 0 ≤ c + 1 ∧ c + 1 ≤ 6 ∧ 0 ≤ 0 ∧ 0 ≤ 5 ∧ 2 − (k + 1) &lt; z6 ∧ k + 1 ≤ 2",
                 "I"
                ],
                "post": [
                 "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c + 1 ∧ c + 1 ≤ 6 ∧ 0 ≤ 0 ∧ 0 ≤ 5 ∧ 2 − (k + 1) &lt; z6 ∧ k + 1 ≤ 2",
                 "I"
                ],
                "prog": "<b>while</b> i &lt; 2 <b>do</b> <span class=\"sub\"><span class=\"nm\" data-def=\"CP\">C-(P<sub>c</sub>)<sub>i</sub></span>[a[c], s[i]]; i := i + 1</span> <b>od</b>",
                "lines": [
                 27,
                 28,
                 29,
                 30
                ],
                "kids": [
                 {
                  "id": "n120_looptot",
                  "rule": "Loop-tot",
                  "status": "rule",
                  "note": "",
                  "pre": [
                   "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c &lt; 6 ∧ 0 ≤ i ∧ i ≤ 2 ∧ 0 ≤ c + 1 ∧ c + 1 ≤ 6 ∧ 0 ≤ 0 ∧ 0 ≤ 5 ∧ 2 − (k + 1) &lt; z6 ∧ k + 1 ≤ 2",
                   "I"
                  ],
                  "post": [
                   "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c &lt; 6 ∧ 0 ≤ i ∧ i ≤ 2 ∧ 0 ≤ c + 1 ∧ c + 1 ≤ 6 ∧ 0 ≤ 0 ∧ 0 ≤ 5 ∧ 2 − (k + 1) &lt; z6 ∧ k + 1 ≤ 2 ∧ ¬(i &lt; 2)",
                   "I"
                  ],
                  "prog": "<b>while</b> i &lt; 2 <b>do</b> <span class=\"sub\"><span class=\"nm\" data-def=\"CP\">C-(P<sub>c</sub>)<sub>i</sub></span>[a[c], s[i]]; i := i + 1</span> <b>od</b>",
                  "lines": [
                   27,
                   28,
                   29,
                   30
                  ],
                  "kids": [
                   {
                    "id": "n113_seqconseq",
                    "rule": "Seq + Conseq",
                    "status": "rule",
                    "note": "",
                    "pre": [
                     "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c &lt; 6 ∧ 0 ≤ i ∧ i ≤ 2 ∧ 0 ≤ c + 1 ∧ c + 1 ≤ 6 ∧ 0 ≤ 0 ∧ 0 ≤ 5 ∧ 2 − (k + 1) &lt; z6 ∧ k + 1 ≤ 2 ∧ i &lt; 2",
                     "I"
                    ],
                    "post": [
                     "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c &lt; 6 ∧ 0 ≤ i ∧ i ≤ 2 ∧ 0 ≤ c + 1 ∧ c + 1 ≤ 6 ∧ 0 ≤ 0 ∧ 0 ≤ 5 ∧ 2 − (k + 1) &lt; z6 ∧ k + 1 ≤ 2",
                     "I"
                    ],
                    "prog": "<span class=\"nm\" data-def=\"CP\">C-(P<sub>c</sub>)<sub>i</sub></span>[a[c], s[i]]; i := i + 1",
                    "lines": [
                     28,
                     29
                    ],
                    "kids": [
                     {
                      "id": "n112_ent",
                      "rule": "Conseq",
                      "status": "tested",
                      "note": "classical: Z3; quantum: numeric only: 256-dimensional, 3 random samples in each of 12 classical state(s), floating point (lowest eigenvalue 0.0e+00)",
                      "entail": true,
                      "lhs": [
                       "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c &lt; 6 ∧ 0 ≤ i ∧ i ≤ 2 ∧ 0 ≤ c + 1 ∧ c + 1 ≤ 6 ∧ 0 ≤ 0 ∧ 0 ≤ 5 ∧ 2 − (k + 1) &lt; z6 ∧ k + 1 ≤ 2 ∧ i &lt; 2",
                       "I"
                      ],
                      "rhs": [
                       "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c &lt; 6 ∧ 0 ≤ i + 1 ∧ i + 1 ≤ 2 ∧ 0 ≤ c + 1 ∧ c + 1 ≤ 6 ∧ 0 ≤ 0 ∧ 0 ≤ 5 ∧ 2 − (k + 1) &lt; z6 ∧ k + 1 ≤ 2",
                       "<span class=\"nm\" data-def=\"CP\">C-(P<sub>c</sub>)<sub>i</sub></span>[a[c], s[i]]<sup>†</sup>I<span class=\"nm\" data-def=\"CP\">C-(P<sub>c</sub>)<sub>i</sub></span>[a[c], s[i]]"
                      ],
                      "lines": [],
                      "kids": []
                     },
                     {
                      "id": "n110_uni",
                      "rule": "Uni",
                      "status": "rule",
                      "note": "",
                      "pre": [
                       "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c &lt; 6 ∧ 0 ≤ i + 1 ∧ i + 1 ≤ 2 ∧ 0 ≤ c + 1 ∧ c + 1 ≤ 6 ∧ 0 ≤ 0 ∧ 0 ≤ 5 ∧ 2 − (k + 1) &lt; z6 ∧ k + 1 ≤ 2",
                       "<span class=\"nm\" data-def=\"CP\">C-(P<sub>c</sub>)<sub>i</sub></span>[a[c], s[i]]<sup>†</sup>I<span class=\"nm\" data-def=\"CP\">C-(P<sub>c</sub>)<sub>i</sub></span>[a[c], s[i]]"
                      ],
                      "post": [
                       "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c &lt; 6 ∧ 0 ≤ i + 1 ∧ i + 1 ≤ 2 ∧ 0 ≤ c + 1 ∧ c + 1 ≤ 6 ∧ 0 ≤ 0 ∧ 0 ≤ 5 ∧ 2 − (k + 1) &lt; z6 ∧ k + 1 ≤ 2",
                       "I"
                      ],
                      "prog": "<span class=\"nm\" data-def=\"CP\">C-(P<sub>c</sub>)<sub>i</sub></span>[a[c], s[i]]",
                      "lines": [
                       28
                      ],
                      "kids": []
                     },
                     {
                      "id": "n109_ass",
                      "rule": "Ass",
                      "status": "rule",
                      "note": "",
                      "pre": [
                       "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c &lt; 6 ∧ 0 ≤ i + 1 ∧ i + 1 ≤ 2 ∧ 0 ≤ c + 1 ∧ c + 1 ≤ 6 ∧ 0 ≤ 0 ∧ 0 ≤ 5 ∧ 2 − (k + 1) &lt; z6 ∧ k + 1 ≤ 2",
                       "I"
                      ],
                      "post": [
                       "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c &lt; 6 ∧ 0 ≤ i ∧ i ≤ 2 ∧ 0 ≤ c + 1 ∧ c + 1 ≤ 6 ∧ 0 ≤ 0 ∧ 0 ≤ 5 ∧ 2 − (k + 1) &lt; z6 ∧ k + 1 ≤ 2",
                       "I"
                      ],
                      "prog": "i := i + 1",
                      "lines": [
                       29
                      ],
                      "marks": {
                       "pre": [
                        "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c &lt; 6 ∧ 0 ≤ <span class=\"sb\">i + 1</span> ∧ <span class=\"sb\">i + 1</span> ≤ 2 ∧ 0 ≤ c + 1 ∧ c + 1 ≤ 6 ∧ 0 ≤ 0 ∧ 0 ≤ 5 ∧ 2 − (k + 1) &lt; z6 ∧ k + 1 ≤ 2",
                        "I"
                       ],
                       "post": [
                        "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c &lt; 6 ∧ 0 ≤ <span class=\"sbx\">i</span> ∧ <span class=\"sbx\">i</span> ≤ 2 ∧ 0 ≤ c + 1 ∧ c + 1 ≤ 6 ∧ 0 ≤ 0 ∧ 0 ≤ 5 ∧ 2 − (k + 1) &lt; z6 ∧ k + 1 ≤ 2",
                        "I"
                       ],
                       "subst": "[<span class=\"sb\">i + 1</span>/<span class=\"sbx\">i</span>]"
                      },
                      "kids": []
                     }
                    ]
                   },
                   {
                    "id": "n118_seqconseq",
                    "rule": "Seq + Conseq",
                    "status": "rule",
                    "note": "",
                    "pre": [
                     "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c &lt; 6 ∧ 0 ≤ i ∧ i ≤ 2 ∧ 0 ≤ c + 1 ∧ c + 1 ≤ 6 ∧ 0 ≤ 0 ∧ 0 ≤ 5 ∧ 2 − (k + 1) &lt; z6 ∧ k + 1 ≤ 2 ∧ i &lt; 2 ∧ 2 − i = z8",
                     "I"
                    ],
                    "post": [
                     "2 − i &lt; z8",
                     "I"
                    ],
                    "prog": "<span class=\"nm\" data-def=\"CP\">C-(P<sub>c</sub>)<sub>i</sub></span>[a[c], s[i]]; i := i + 1",
                    "lines": [
                     28,
                     29
                    ],
                    "kids": [
                     {
                      "id": "n117_ent",
                      "rule": "Conseq",
                      "status": "tested",
                      "note": "classical: Z3; quantum: numeric only: 256-dimensional, 3 random samples in each of 12 classical state(s), floating point (lowest eigenvalue 0.0e+00)",
                      "entail": true,
                      "lhs": [
                       "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c &lt; 6 ∧ 0 ≤ i ∧ i ≤ 2 ∧ 0 ≤ c + 1 ∧ c + 1 ≤ 6 ∧ 0 ≤ 0 ∧ 0 ≤ 5 ∧ 2 − (k + 1) &lt; z6 ∧ k + 1 ≤ 2 ∧ i &lt; 2 ∧ 2 − i = z8",
                       "I"
                      ],
                      "rhs": [
                       "2 − (i + 1) &lt; z8 ∧ i + 1 ≤ 2",
                       "<span class=\"nm\" data-def=\"CP\">C-(P<sub>c</sub>)<sub>i</sub></span>[a[c], s[i]]<sup>†</sup>I<span class=\"nm\" data-def=\"CP\">C-(P<sub>c</sub>)<sub>i</sub></span>[a[c], s[i]]"
                      ],
                      "lines": [],
                      "kids": []
                     },
                     {
                      "id": "n115_uni",
                      "rule": "Uni",
                      "status": "rule",
                      "note": "",
                      "pre": [
                       "2 − (i + 1) &lt; z8 ∧ i + 1 ≤ 2",
                       "<span class=\"nm\" data-def=\"CP\">C-(P<sub>c</sub>)<sub>i</sub></span>[a[c], s[i]]<sup>†</sup>I<span class=\"nm\" data-def=\"CP\">C-(P<sub>c</sub>)<sub>i</sub></span>[a[c], s[i]]"
                      ],
                      "post": [
                       "2 − (i + 1) &lt; z8 ∧ i + 1 ≤ 2",
                       "I"
                      ],
                      "prog": "<span class=\"nm\" data-def=\"CP\">C-(P<sub>c</sub>)<sub>i</sub></span>[a[c], s[i]]",
                      "lines": [
                       28
                      ],
                      "kids": []
                     },
                     {
                      "id": "n114_ass",
                      "rule": "Ass",
                      "status": "rule",
                      "note": "",
                      "pre": [
                       "2 − (i + 1) &lt; z8 ∧ i + 1 ≤ 2",
                       "I"
                      ],
                      "post": [
                       "2 − i &lt; z8",
                       "I"
                      ],
                      "prog": "i := i + 1",
                      "lines": [
                       29
                      ],
                      "marks": {
                       "pre": [
                        "2 − <span class=\"sb\">(i + 1)</span> &lt; z8 ∧ <span class=\"sb\">i + 1</span> ≤ 2",
                        "I"
                       ],
                       "post": [
                        "2 − <span class=\"sbx\">i</span> &lt; z8",
                        "I"
                       ],
                       "subst": "[<span class=\"sb\">i + 1</span>/<span class=\"sbx\">i</span>]"
                      },
                      "kids": []
                     }
                    ]
                   },
                   {
                    "id": "n119_ent",
                    "rule": "arith",
                    "status": "checked",
                    "note": "classical: Z3; quantum: same predicate",
                    "entail": true,
                    "lhs": [
                     "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c &lt; 6 ∧ 0 ≤ i ∧ i ≤ 2 ∧ 0 ≤ c + 1 ∧ c + 1 ≤ 6 ∧ 0 ≤ 0 ∧ 0 ≤ 5 ∧ 2 − (k + 1) &lt; z6 ∧ k + 1 ≤ 2",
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
                  "id": "n121_ent",
                  "rule": "Conseq",
                  "status": "checked",
                  "note": "classical: Z3; quantum: same predicate",
                  "entail": true,
                  "lhs": [
                   "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c &lt; 6 ∧ 0 ≤ i ∧ i ≤ 2 ∧ 0 ≤ c + 1 ∧ c + 1 ≤ 6 ∧ 0 ≤ 0 ∧ 0 ≤ 5 ∧ 2 − (k + 1) &lt; z6 ∧ k + 1 ≤ 2 ∧ ¬(i &lt; 2)",
                   "I"
                  ],
                  "rhs": [
                   "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c + 1 ∧ c + 1 ≤ 6 ∧ 0 ≤ 0 ∧ 0 ≤ 5 ∧ 2 − (k + 1) &lt; z6 ∧ k + 1 ≤ 2",
                   "I"
                  ],
                  "lines": [],
                  "kids": []
                 }
                ]
               },
               {
                "id": "n108_ass",
                "rule": "Ass",
                "status": "rule",
                "note": "",
                "pre": [
                 "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c + 1 ∧ c + 1 ≤ 6 ∧ 0 ≤ 0 ∧ 0 ≤ 5 ∧ 2 − (k + 1) &lt; z6 ∧ k + 1 ≤ 2",
                 "I"
                ],
                "post": [
                 "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c ≤ 6 ∧ 0 ≤ 0 ∧ 0 ≤ 5 ∧ 2 − (k + 1) &lt; z6 ∧ k + 1 ≤ 2",
                 "I"
                ],
                "prog": "c := c + 1",
                "lines": [
                 31
                ],
                "marks": {
                 "pre": [
                  "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ <span class=\"sb\">c + 1</span> ∧ <span class=\"sb\">c + 1</span> ≤ 6 ∧ 0 ≤ 0 ∧ 0 ≤ 5 ∧ 2 − (k + 1) &lt; z6 ∧ k + 1 ≤ 2",
                  "I"
                 ],
                 "post": [
                  "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ <span class=\"sbx\">c</span> ∧ <span class=\"sbx\">c</span> ≤ 6 ∧ 0 ≤ 0 ∧ 0 ≤ 5 ∧ 2 − (k + 1) &lt; z6 ∧ k + 1 ≤ 2",
                  "I"
                 ],
                 "subst": "[<span class=\"sb\">c + 1</span>/<span class=\"sbx\">c</span>]"
                },
                "kids": []
               }
              ]
             },
             {
              "id": "n147_seqconseq",
              "rule": "Seq + Conseq",
              "status": "rule",
              "note": "",
              "pre": [
               "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c ≤ 6 ∧ 0 ≤ 0 ∧ 0 ≤ 5 ∧ 2 − (k + 1) &lt; z6 ∧ k + 1 ≤ 2 ∧ c &lt; 6 ∧ 6 − c = z9",
               "I"
              ],
              "post": [
               "6 − c &lt; z9",
               "I"
              ],
              "prog": "<span class=\"nm\" data-def=\"SGN\">sgn(c<sub>c</sub>)</span>[a[c]]; i := 0; <b>while</b> i &lt; 2 <b>do</b> <span class=\"sub\"><span class=\"nm\" data-def=\"CP\">C-(P<sub>c</sub>)<sub>i</sub></span>[a[c], s[i]]; i := i + 1</span> <b>od</b>; c := c + 1",
              "lines": [
               25,
               26,
               27,
               28,
               29,
               30,
               31
              ],
              "kids": [
               {
                "id": "n146_ent",
                "rule": "Conseq",
                "status": "tested",
                "note": "classical: Z3; quantum: numeric only: 256-dimensional, 3 random samples in each of 6 classical state(s), floating point (lowest eigenvalue 0.0e+00)",
                "entail": true,
                "lhs": [
                 "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c ≤ 6 ∧ 0 ≤ 0 ∧ 0 ≤ 5 ∧ 2 − (k + 1) &lt; z6 ∧ k + 1 ≤ 2 ∧ c &lt; 6 ∧ 6 − c = z9",
                 "I"
                ],
                "rhs": [
                 "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c &lt; 6 ∧ 0 ≤ 0 ∧ 0 ≤ 2 ∧ 6 − (c + 1) &lt; z9 ∧ c + 1 ≤ 6",
                 "<span class=\"nm\" data-def=\"SGN\">sgn(c<sub>c</sub>)</span>[a[c]]<sup>†</sup>I<span class=\"nm\" data-def=\"SGN\">sgn(c<sub>c</sub>)</span>[a[c]]"
                ],
                "lines": [],
                "kids": []
               },
               {
                "id": "n144_uni",
                "rule": "Uni",
                "status": "rule",
                "note": "",
                "pre": [
                 "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c &lt; 6 ∧ 0 ≤ 0 ∧ 0 ≤ 2 ∧ 6 − (c + 1) &lt; z9 ∧ c + 1 ≤ 6",
                 "<span class=\"nm\" data-def=\"SGN\">sgn(c<sub>c</sub>)</span>[a[c]]<sup>†</sup>I<span class=\"nm\" data-def=\"SGN\">sgn(c<sub>c</sub>)</span>[a[c]]"
                ],
                "post": [
                 "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c &lt; 6 ∧ 0 ≤ 0 ∧ 0 ≤ 2 ∧ 6 − (c + 1) &lt; z9 ∧ c + 1 ≤ 6",
                 "I"
                ],
                "prog": "<span class=\"nm\" data-def=\"SGN\">sgn(c<sub>c</sub>)</span>[a[c]]",
                "lines": [
                 25
                ],
                "kids": []
               },
               {
                "id": "n143_ass",
                "rule": "Ass",
                "status": "rule",
                "note": "",
                "pre": [
                 "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c &lt; 6 ∧ 0 ≤ 0 ∧ 0 ≤ 2 ∧ 6 − (c + 1) &lt; z9 ∧ c + 1 ≤ 6",
                 "I"
                ],
                "post": [
                 "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c &lt; 6 ∧ 0 ≤ i ∧ i ≤ 2 ∧ 6 − (c + 1) &lt; z9 ∧ c + 1 ≤ 6",
                 "I"
                ],
                "prog": "i := 0",
                "lines": [
                 26
                ],
                "marks": {
                 "pre": [
                  "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c &lt; 6 ∧ 0 ≤ <span class=\"sb\">0</span> ∧ <span class=\"sb\">0</span> ≤ 2 ∧ 6 − (c + 1) &lt; z9 ∧ c + 1 ≤ 6",
                  "I"
                 ],
                 "post": [
                  "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c &lt; 6 ∧ 0 ≤ <span class=\"sbx\">i</span> ∧ <span class=\"sbx\">i</span> ≤ 2 ∧ 6 − (c + 1) &lt; z9 ∧ c + 1 ≤ 6",
                  "I"
                 ],
                 "subst": "[<span class=\"sb\">0</span>/<span class=\"sbx\">i</span>]"
                },
                "kids": []
               },
               {
                "id": "n142_conseq",
                "rule": "Conseq",
                "status": "rule",
                "note": "",
                "pre": [
                 "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c &lt; 6 ∧ 0 ≤ i ∧ i ≤ 2 ∧ 6 − (c + 1) &lt; z9 ∧ c + 1 ≤ 6",
                 "I"
                ],
                "post": [
                 "6 − (c + 1) &lt; z9 ∧ c + 1 ≤ 6",
                 "I"
                ],
                "prog": "<b>while</b> i &lt; 2 <b>do</b> <span class=\"sub\"><span class=\"nm\" data-def=\"CP\">C-(P<sub>c</sub>)<sub>i</sub></span>[a[c], s[i]]; i := i + 1</span> <b>od</b>",
                "lines": [
                 27,
                 28,
                 29,
                 30
                ],
                "kids": [
                 {
                  "id": "n140_looptot",
                  "rule": "Loop-tot",
                  "status": "rule",
                  "note": "",
                  "pre": [
                   "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c &lt; 6 ∧ 0 ≤ i ∧ i ≤ 2 ∧ 6 − (c + 1) &lt; z9 ∧ c + 1 ≤ 6",
                   "I"
                  ],
                  "post": [
                   "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c &lt; 6 ∧ 0 ≤ i ∧ i ≤ 2 ∧ 6 − (c + 1) &lt; z9 ∧ c + 1 ≤ 6 ∧ ¬(i &lt; 2)",
                   "I"
                  ],
                  "prog": "<b>while</b> i &lt; 2 <b>do</b> <span class=\"sub\"><span class=\"nm\" data-def=\"CP\">C-(P<sub>c</sub>)<sub>i</sub></span>[a[c], s[i]]; i := i + 1</span> <b>od</b>",
                  "lines": [
                   27,
                   28,
                   29,
                   30
                  ],
                  "kids": [
                   {
                    "id": "n133_seqconseq",
                    "rule": "Seq + Conseq",
                    "status": "rule",
                    "note": "",
                    "pre": [
                     "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c &lt; 6 ∧ 0 ≤ i ∧ i ≤ 2 ∧ 6 − (c + 1) &lt; z9 ∧ c + 1 ≤ 6 ∧ i &lt; 2",
                     "I"
                    ],
                    "post": [
                     "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c &lt; 6 ∧ 0 ≤ i ∧ i ≤ 2 ∧ 6 − (c + 1) &lt; z9 ∧ c + 1 ≤ 6",
                     "I"
                    ],
                    "prog": "<span class=\"nm\" data-def=\"CP\">C-(P<sub>c</sub>)<sub>i</sub></span>[a[c], s[i]]; i := i + 1",
                    "lines": [
                     28,
                     29
                    ],
                    "kids": [
                     {
                      "id": "n132_ent",
                      "rule": "Conseq",
                      "status": "tested",
                      "note": "classical: Z3; quantum: numeric only: 256-dimensional, 3 random samples in each of 12 classical state(s), floating point (lowest eigenvalue 0.0e+00)",
                      "entail": true,
                      "lhs": [
                       "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c &lt; 6 ∧ 0 ≤ i ∧ i ≤ 2 ∧ 6 − (c + 1) &lt; z9 ∧ c + 1 ≤ 6 ∧ i &lt; 2",
                       "I"
                      ],
                      "rhs": [
                       "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c &lt; 6 ∧ 0 ≤ i + 1 ∧ i + 1 ≤ 2 ∧ 6 − (c + 1) &lt; z9 ∧ c + 1 ≤ 6",
                       "<span class=\"nm\" data-def=\"CP\">C-(P<sub>c</sub>)<sub>i</sub></span>[a[c], s[i]]<sup>†</sup>I<span class=\"nm\" data-def=\"CP\">C-(P<sub>c</sub>)<sub>i</sub></span>[a[c], s[i]]"
                      ],
                      "lines": [],
                      "kids": []
                     },
                     {
                      "id": "n130_uni",
                      "rule": "Uni",
                      "status": "rule",
                      "note": "",
                      "pre": [
                       "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c &lt; 6 ∧ 0 ≤ i + 1 ∧ i + 1 ≤ 2 ∧ 6 − (c + 1) &lt; z9 ∧ c + 1 ≤ 6",
                       "<span class=\"nm\" data-def=\"CP\">C-(P<sub>c</sub>)<sub>i</sub></span>[a[c], s[i]]<sup>†</sup>I<span class=\"nm\" data-def=\"CP\">C-(P<sub>c</sub>)<sub>i</sub></span>[a[c], s[i]]"
                      ],
                      "post": [
                       "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c &lt; 6 ∧ 0 ≤ i + 1 ∧ i + 1 ≤ 2 ∧ 6 − (c + 1) &lt; z9 ∧ c + 1 ≤ 6",
                       "I"
                      ],
                      "prog": "<span class=\"nm\" data-def=\"CP\">C-(P<sub>c</sub>)<sub>i</sub></span>[a[c], s[i]]",
                      "lines": [
                       28
                      ],
                      "kids": []
                     },
                     {
                      "id": "n129_ass",
                      "rule": "Ass",
                      "status": "rule",
                      "note": "",
                      "pre": [
                       "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c &lt; 6 ∧ 0 ≤ i + 1 ∧ i + 1 ≤ 2 ∧ 6 − (c + 1) &lt; z9 ∧ c + 1 ≤ 6",
                       "I"
                      ],
                      "post": [
                       "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c &lt; 6 ∧ 0 ≤ i ∧ i ≤ 2 ∧ 6 − (c + 1) &lt; z9 ∧ c + 1 ≤ 6",
                       "I"
                      ],
                      "prog": "i := i + 1",
                      "lines": [
                       29
                      ],
                      "marks": {
                       "pre": [
                        "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c &lt; 6 ∧ 0 ≤ <span class=\"sb\">i + 1</span> ∧ <span class=\"sb\">i + 1</span> ≤ 2 ∧ 6 − (c + 1) &lt; z9 ∧ c + 1 ≤ 6",
                        "I"
                       ],
                       "post": [
                        "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c &lt; 6 ∧ 0 ≤ <span class=\"sbx\">i</span> ∧ <span class=\"sbx\">i</span> ≤ 2 ∧ 6 − (c + 1) &lt; z9 ∧ c + 1 ≤ 6",
                        "I"
                       ],
                       "subst": "[<span class=\"sb\">i + 1</span>/<span class=\"sbx\">i</span>]"
                      },
                      "kids": []
                     }
                    ]
                   },
                   {
                    "id": "n138_seqconseq",
                    "rule": "Seq + Conseq",
                    "status": "rule",
                    "note": "",
                    "pre": [
                     "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c &lt; 6 ∧ 0 ≤ i ∧ i ≤ 2 ∧ 6 − (c + 1) &lt; z9 ∧ c + 1 ≤ 6 ∧ i &lt; 2 ∧ 2 − i = z10",
                     "I"
                    ],
                    "post": [
                     "2 − i &lt; z10",
                     "I"
                    ],
                    "prog": "<span class=\"nm\" data-def=\"CP\">C-(P<sub>c</sub>)<sub>i</sub></span>[a[c], s[i]]; i := i + 1",
                    "lines": [
                     28,
                     29
                    ],
                    "kids": [
                     {
                      "id": "n137_ent",
                      "rule": "Conseq",
                      "status": "tested",
                      "note": "classical: Z3; quantum: numeric only: 256-dimensional, 3 random samples in each of 12 classical state(s), floating point (lowest eigenvalue 0.0e+00)",
                      "entail": true,
                      "lhs": [
                       "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c &lt; 6 ∧ 0 ≤ i ∧ i ≤ 2 ∧ 6 − (c + 1) &lt; z9 ∧ c + 1 ≤ 6 ∧ i &lt; 2 ∧ 2 − i = z10",
                       "I"
                      ],
                      "rhs": [
                       "2 − (i + 1) &lt; z10 ∧ i + 1 ≤ 2",
                       "<span class=\"nm\" data-def=\"CP\">C-(P<sub>c</sub>)<sub>i</sub></span>[a[c], s[i]]<sup>†</sup>I<span class=\"nm\" data-def=\"CP\">C-(P<sub>c</sub>)<sub>i</sub></span>[a[c], s[i]]"
                      ],
                      "lines": [],
                      "kids": []
                     },
                     {
                      "id": "n135_uni",
                      "rule": "Uni",
                      "status": "rule",
                      "note": "",
                      "pre": [
                       "2 − (i + 1) &lt; z10 ∧ i + 1 ≤ 2",
                       "<span class=\"nm\" data-def=\"CP\">C-(P<sub>c</sub>)<sub>i</sub></span>[a[c], s[i]]<sup>†</sup>I<span class=\"nm\" data-def=\"CP\">C-(P<sub>c</sub>)<sub>i</sub></span>[a[c], s[i]]"
                      ],
                      "post": [
                       "2 − (i + 1) &lt; z10 ∧ i + 1 ≤ 2",
                       "I"
                      ],
                      "prog": "<span class=\"nm\" data-def=\"CP\">C-(P<sub>c</sub>)<sub>i</sub></span>[a[c], s[i]]",
                      "lines": [
                       28
                      ],
                      "kids": []
                     },
                     {
                      "id": "n134_ass",
                      "rule": "Ass",
                      "status": "rule",
                      "note": "",
                      "pre": [
                       "2 − (i + 1) &lt; z10 ∧ i + 1 ≤ 2",
                       "I"
                      ],
                      "post": [
                       "2 − i &lt; z10",
                       "I"
                      ],
                      "prog": "i := i + 1",
                      "lines": [
                       29
                      ],
                      "marks": {
                       "pre": [
                        "2 − <span class=\"sb\">(i + 1)</span> &lt; z10 ∧ <span class=\"sb\">i + 1</span> ≤ 2",
                        "I"
                       ],
                       "post": [
                        "2 − <span class=\"sbx\">i</span> &lt; z10",
                        "I"
                       ],
                       "subst": "[<span class=\"sb\">i + 1</span>/<span class=\"sbx\">i</span>]"
                      },
                      "kids": []
                     }
                    ]
                   },
                   {
                    "id": "n139_ent",
                    "rule": "arith",
                    "status": "checked",
                    "note": "classical: Z3; quantum: same predicate",
                    "entail": true,
                    "lhs": [
                     "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c &lt; 6 ∧ 0 ≤ i ∧ i ≤ 2 ∧ 6 − (c + 1) &lt; z9 ∧ c + 1 ≤ 6",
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
                  "id": "n141_ent",
                  "rule": "Conseq",
                  "status": "checked",
                  "note": "classical: Z3; quantum: same predicate",
                  "entail": true,
                  "lhs": [
                   "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c &lt; 6 ∧ 0 ≤ i ∧ i ≤ 2 ∧ 6 − (c + 1) &lt; z9 ∧ c + 1 ≤ 6 ∧ ¬(i &lt; 2)",
                   "I"
                  ],
                  "rhs": [
                   "6 − (c + 1) &lt; z9 ∧ c + 1 ≤ 6",
                   "I"
                  ],
                  "lines": [],
                  "kids": []
                 }
                ]
               },
               {
                "id": "n128_ass",
                "rule": "Ass",
                "status": "rule",
                "note": "",
                "pre": [
                 "6 − (c + 1) &lt; z9 ∧ c + 1 ≤ 6",
                 "I"
                ],
                "post": [
                 "6 − c &lt; z9",
                 "I"
                ],
                "prog": "c := c + 1",
                "lines": [
                 31
                ],
                "marks": {
                 "pre": [
                  "6 − <span class=\"sb\">(c + 1)</span> &lt; z9 ∧ <span class=\"sb\">c + 1</span> ≤ 6",
                  "I"
                 ],
                 "post": [
                  "6 − <span class=\"sbx\">c</span> &lt; z9",
                  "I"
                 ],
                 "subst": "[<span class=\"sb\">c + 1</span>/<span class=\"sbx\">c</span>]"
                },
                "kids": []
               }
              ]
             },
             {
              "id": "n148_ent",
              "rule": "arith",
              "status": "checked",
              "note": "classical: Z3; quantum: same predicate",
              "entail": true,
              "lhs": [
               "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c ≤ 6 ∧ 0 ≤ 0 ∧ 0 ≤ 5 ∧ 2 − (k + 1) &lt; z6 ∧ k + 1 ≤ 2",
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
            "id": "n150_ent",
            "rule": "Conseq",
            "status": "checked",
            "note": "classical: Z3; quantum: same predicate",
            "entail": true,
            "lhs": [
             "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c ≤ 6 ∧ 0 ≤ 0 ∧ 0 ≤ 5 ∧ 2 − (k + 1) &lt; z6 ∧ k + 1 ≤ 2 ∧ ¬(c &lt; 6)",
             "I"
            ],
            "rhs": [
             "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ 0 ∧ 0 ≤ 5 ∧ 2 − (k + 1) &lt; z6 ∧ k + 1 ≤ 2",
             "I"
            ],
            "lines": [],
            "kids": []
           }
          ]
         },
         {
          "id": "n107_ass",
          "rule": "Ass",
          "status": "rule",
          "note": "",
          "pre": [
           "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ 0 ∧ 0 ≤ 5 ∧ 2 − (k + 1) &lt; z6 ∧ k + 1 ≤ 2",
           "I"
          ],
          "post": [
           "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c ≤ 5 ∧ 2 − (k + 1) &lt; z6 ∧ k + 1 ≤ 2",
           "I"
          ],
          "prog": "c := 0",
          "lines": [
           33
          ],
          "marks": {
           "pre": [
            "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ <span class=\"sb\">0</span> ∧ <span class=\"sb\">0</span> ≤ 5 ∧ 2 − (k + 1) &lt; z6 ∧ k + 1 ≤ 2",
            "I"
           ],
           "post": [
            "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ <span class=\"sbx\">c</span> ∧ <span class=\"sbx\">c</span> ≤ 5 ∧ 2 − (k + 1) &lt; z6 ∧ k + 1 ≤ 2",
            "I"
           ],
           "subst": "[<span class=\"sb\">0</span>/<span class=\"sbx\">c</span>]"
          },
          "kids": []
         },
         {
          "id": "n106_conseq",
          "rule": "Conseq",
          "status": "rule",
          "note": "",
          "pre": [
           "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c ≤ 5 ∧ 2 − (k + 1) &lt; z6 ∧ k + 1 ≤ 2",
           "I"
          ],
          "post": [
           "2 − (k + 1) &lt; z6 ∧ k + 1 ≤ 2",
           "X[a[0]]<sup>†</sup>(<span class=\"sub\">Z[a[0]]<sup>†</sup>IZ[a[0]]</span>)X[a[0]]"
          ],
          "prog": "<b>while</b> c &lt; 5 <b>do</b> <span class=\"sub\"><span class=\"nm\" data-def=\"G\">G(−θ<sub>4 − c</sub>)</span>[a[4 − c], a[5 − c]]; c := c + 1</span> <b>od</b>",
          "lines": [
           34,
           35,
           36,
           37
          ],
          "kids": [
           {
            "id": "n104_looptot",
            "rule": "Loop-tot",
            "status": "rule",
            "note": "",
            "pre": [
             "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c ≤ 5 ∧ 2 − (k + 1) &lt; z6 ∧ k + 1 ≤ 2",
             "I"
            ],
            "post": [
             "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c ≤ 5 ∧ 2 − (k + 1) &lt; z6 ∧ k + 1 ≤ 2 ∧ ¬(c &lt; 5)",
             "I"
            ],
            "prog": "<b>while</b> c &lt; 5 <b>do</b> <span class=\"sub\"><span class=\"nm\" data-def=\"G\">G(−θ<sub>4 − c</sub>)</span>[a[4 − c], a[5 − c]]; c := c + 1</span> <b>od</b>",
            "lines": [
             34,
             35,
             36,
             37
            ],
            "kids": [
             {
              "id": "n96_seqconseq",
              "rule": "Seq + Conseq",
              "status": "rule",
              "note": "",
              "pre": [
               "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c ≤ 5 ∧ 2 − (k + 1) &lt; z6 ∧ k + 1 ≤ 2 ∧ c &lt; 5",
               "I"
              ],
              "post": [
               "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c ≤ 5 ∧ 2 − (k + 1) &lt; z6 ∧ k + 1 ≤ 2",
               "I"
              ],
              "prog": "<span class=\"nm\" data-def=\"G\">G(−θ<sub>4 − c</sub>)</span>[a[4 − c], a[5 − c]]; c := c + 1",
              "lines": [
               35,
               36
              ],
              "kids": [
               {
                "id": "n95_ent",
                "rule": "Conseq",
                "status": "tested",
                "note": "classical: Z3; quantum: numeric only: 256-dimensional, 3 random samples in each of 5 classical state(s), floating point (lowest eigenvalue -1.2e-16)",
                "entail": true,
                "lhs": [
                 "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c ≤ 5 ∧ 2 − (k + 1) &lt; z6 ∧ k + 1 ≤ 2 ∧ c &lt; 5",
                 "I"
                ],
                "rhs": [
                 "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c + 1 ∧ c + 1 ≤ 5 ∧ 2 − (k + 1) &lt; z6 ∧ k + 1 ≤ 2 ∧ c + 1 ≤ 6",
                 "<span class=\"nm\" data-def=\"G\">G(−θ<sub>4 − c</sub>)</span>[a[4 − c], a[5 − c]]<sup>†</sup>I<span class=\"nm\" data-def=\"G\">G(−θ<sub>4 − c</sub>)</span>[a[4 − c], a[5 − c]]"
                ],
                "lines": [],
                "kids": []
               },
               {
                "id": "n94_dist",
                "rule": "Dist",
                "status": "checked",
                "note": "different qubits: Z3",
                "entail": true,
                "lhs": [
                 "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c ≤ 5 ∧ 2 − (k + 1) &lt; z6 ∧ k + 1 ≤ 2 ∧ c &lt; 5",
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
                "id": "n92_uni",
                "rule": "Uni",
                "status": "rule",
                "note": "",
                "pre": [
                 "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c + 1 ∧ c + 1 ≤ 5 ∧ 2 − (k + 1) &lt; z6 ∧ k + 1 ≤ 2 ∧ c + 1 ≤ 6",
                 "<span class=\"nm\" data-def=\"G\">G(−θ<sub>4 − c</sub>)</span>[a[4 − c], a[5 − c]]<sup>†</sup>I<span class=\"nm\" data-def=\"G\">G(−θ<sub>4 − c</sub>)</span>[a[4 − c], a[5 − c]]"
                ],
                "post": [
                 "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c + 1 ∧ c + 1 ≤ 5 ∧ 2 − (k + 1) &lt; z6 ∧ k + 1 ≤ 2 ∧ c + 1 ≤ 6",
                 "I"
                ],
                "prog": "<span class=\"nm\" data-def=\"G\">G(−θ<sub>4 − c</sub>)</span>[a[4 − c], a[5 − c]]",
                "lines": [
                 35
                ],
                "kids": []
               },
               {
                "id": "n91_ass",
                "rule": "Ass",
                "status": "rule",
                "note": "",
                "pre": [
                 "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c + 1 ∧ c + 1 ≤ 5 ∧ 2 − (k + 1) &lt; z6 ∧ k + 1 ≤ 2 ∧ c + 1 ≤ 6",
                 "I"
                ],
                "post": [
                 "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c ≤ 5 ∧ 2 − (k + 1) &lt; z6 ∧ k + 1 ≤ 2",
                 "I"
                ],
                "prog": "c := c + 1",
                "lines": [
                 36
                ],
                "marks": {
                 "pre": [
                  "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ <span class=\"sb\">c + 1</span> ∧ <span class=\"sb\">c + 1</span> ≤ 5 ∧ 2 − (k + 1) &lt; z6 ∧ k + 1 ≤ 2 ∧ <span class=\"sb\">c + 1</span> ≤ 6",
                  "I"
                 ],
                 "post": [
                  "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ <span class=\"sbx\">c</span> ∧ <span class=\"sbx\">c</span> ≤ 5 ∧ 2 − (k + 1) &lt; z6 ∧ k + 1 ≤ 2",
                  "I"
                 ],
                 "subst": "[<span class=\"sb\">c + 1</span>/<span class=\"sbx\">c</span>]"
                },
                "kids": []
               }
              ]
             },
             {
              "id": "n102_seqconseq",
              "rule": "Seq + Conseq",
              "status": "rule",
              "note": "",
              "pre": [
               "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c ≤ 5 ∧ 2 − (k + 1) &lt; z6 ∧ k + 1 ≤ 2 ∧ c &lt; 5 ∧ 5 − c = z7",
               "I"
              ],
              "post": [
               "5 − c &lt; z7",
               "I"
              ],
              "prog": "<span class=\"nm\" data-def=\"G\">G(−θ<sub>4 − c</sub>)</span>[a[4 − c], a[5 − c]]; c := c + 1",
              "lines": [
               35,
               36
              ],
              "kids": [
               {
                "id": "n101_ent",
                "rule": "Conseq",
                "status": "tested",
                "note": "classical: Z3; quantum: numeric only: 256-dimensional, 3 random samples in each of 5 classical state(s), floating point (lowest eigenvalue -1.2e-16)",
                "entail": true,
                "lhs": [
                 "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c ≤ 5 ∧ 2 − (k + 1) &lt; z6 ∧ k + 1 ≤ 2 ∧ c &lt; 5 ∧ 5 − c = z7",
                 "I"
                ],
                "rhs": [
                 "5 − (c + 1) &lt; z7 ∧ c + 1 ≤ 6",
                 "<span class=\"nm\" data-def=\"G\">G(−θ<sub>4 − c</sub>)</span>[a[4 − c], a[5 − c]]<sup>†</sup>I<span class=\"nm\" data-def=\"G\">G(−θ<sub>4 − c</sub>)</span>[a[4 − c], a[5 − c]]"
                ],
                "lines": [],
                "kids": []
               },
               {
                "id": "n100_dist",
                "rule": "Dist",
                "status": "checked",
                "note": "different qubits: Z3",
                "entail": true,
                "lhs": [
                 "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c ≤ 5 ∧ 2 − (k + 1) &lt; z6 ∧ k + 1 ≤ 2 ∧ c &lt; 5 ∧ 5 − c = z7",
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
                "id": "n98_uni",
                "rule": "Uni",
                "status": "rule",
                "note": "",
                "pre": [
                 "5 − (c + 1) &lt; z7 ∧ c + 1 ≤ 6",
                 "<span class=\"nm\" data-def=\"G\">G(−θ<sub>4 − c</sub>)</span>[a[4 − c], a[5 − c]]<sup>†</sup>I<span class=\"nm\" data-def=\"G\">G(−θ<sub>4 − c</sub>)</span>[a[4 − c], a[5 − c]]"
                ],
                "post": [
                 "5 − (c + 1) &lt; z7 ∧ c + 1 ≤ 6",
                 "I"
                ],
                "prog": "<span class=\"nm\" data-def=\"G\">G(−θ<sub>4 − c</sub>)</span>[a[4 − c], a[5 − c]]",
                "lines": [
                 35
                ],
                "kids": []
               },
               {
                "id": "n97_ass",
                "rule": "Ass",
                "status": "rule",
                "note": "",
                "pre": [
                 "5 − (c + 1) &lt; z7 ∧ c + 1 ≤ 6",
                 "I"
                ],
                "post": [
                 "5 − c &lt; z7",
                 "I"
                ],
                "prog": "c := c + 1",
                "lines": [
                 36
                ],
                "marks": {
                 "pre": [
                  "5 − <span class=\"sb\">(c + 1)</span> &lt; z7 ∧ <span class=\"sb\">c + 1</span> ≤ 6",
                  "I"
                 ],
                 "post": [
                  "5 − <span class=\"sbx\">c</span> &lt; z7",
                  "I"
                 ],
                 "subst": "[<span class=\"sb\">c + 1</span>/<span class=\"sbx\">c</span>]"
                },
                "kids": []
               }
              ]
             },
             {
              "id": "n103_ent",
              "rule": "arith",
              "status": "checked",
              "note": "classical: Z3; quantum: same predicate",
              "entail": true,
              "lhs": [
               "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c ≤ 5 ∧ 2 − (k + 1) &lt; z6 ∧ k + 1 ≤ 2",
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
            "id": "n105_ent",
            "rule": "Conseq",
            "status": "tested",
            "note": "classical: Z3; quantum: numeric only: 256-dimensional, 3 random samples in each of 1 classical state(s), floating point (lowest eigenvalue 0.0e+00)",
            "entail": true,
            "lhs": [
             "0 ≤ k ∧ k &lt; 2 ∧ 0 ≤ c ∧ c ≤ 5 ∧ 2 − (k + 1) &lt; z6 ∧ k + 1 ≤ 2 ∧ ¬(c &lt; 5)",
             "I"
            ],
            "rhs": [
             "2 − (k + 1) &lt; z6 ∧ k + 1 ≤ 2",
             "X[a[0]]<sup>†</sup>(<span class=\"sub\">Z[a[0]]<sup>†</sup>IZ[a[0]]</span>)X[a[0]]"
            ],
            "lines": [],
            "kids": []
           }
          ]
         },
         {
          "id": "n90_uni",
          "rule": "Uni",
          "status": "rule",
          "note": "",
          "pre": [
           "2 − (k + 1) &lt; z6 ∧ k + 1 ≤ 2",
           "X[a[0]]<sup>†</sup>(<span class=\"sub\">Z[a[0]]<sup>†</sup>IZ[a[0]]</span>)X[a[0]]"
          ],
          "post": [
           "2 − (k + 1) &lt; z6 ∧ k + 1 ≤ 2",
           "Z[a[0]]<sup>†</sup>IZ[a[0]]"
          ],
          "prog": "X[a[0]]",
          "lines": [
           38
          ],
          "kids": []
         },
         {
          "id": "n89_uni",
          "rule": "Uni",
          "status": "rule",
          "note": "",
          "pre": [
           "2 − (k + 1) &lt; z6 ∧ k + 1 ≤ 2",
           "Z[a[0]]<sup>†</sup>IZ[a[0]]"
          ],
          "post": [
           "2 − (k + 1) &lt; z6 ∧ k + 1 ≤ 2",
           "I"
          ],
          "prog": "Z[a[0]]",
          "lines": [
           39
          ],
          "kids": []
         },
         {
          "id": "n88_ass",
          "rule": "Ass",
          "status": "rule",
          "note": "",
          "pre": [
           "2 − (k + 1) &lt; z6 ∧ k + 1 ≤ 2",
           "I"
          ],
          "post": [
           "2 − k &lt; z6",
           "I"
          ],
          "prog": "k := k + 1",
          "lines": [
           40
          ],
          "marks": {
           "pre": [
            "2 − <span class=\"sb\">(k + 1)</span> &lt; z6 ∧ <span class=\"sb\">k + 1</span> ≤ 2",
            "I"
           ],
           "post": [
            "2 − <span class=\"sbx\">k</span> &lt; z6",
            "I"
           ],
           "subst": "[<span class=\"sb\">k + 1</span>/<span class=\"sbx\">k</span>]"
          },
          "kids": []
         }
        ]
       },
       {
        "id": "n175_ent",
        "rule": "arith",
        "status": "checked",
        "note": "classical: Z3; quantum: same predicate",
        "entail": true,
        "lhs": [
         "0 ≤ k ∧ k ≤ 2",
         "I"
        ],
        "rhs": [
         "2 − k ≥ 0",
         "I"
        ],
        "lines": [],
        "kids": []
       }
      ]
     },
     {
      "id": "n177_ent",
      "rule": "Conseq",
      "status": "tested",
      "note": "classical: Z3; quantum: numeric only: 256-dimensional, 3 random samples in each of 1 classical state(s), floating point (lowest eigenvalue 0.0e+00)",
      "entail": true,
      "lhs": [
       "0 ≤ k ∧ k ≤ 2 ∧ ¬(k &lt; 2)",
       "|<span class=\"nm\" data-def=\"qsp\">qsp</span><sub>k</sub>⟩⟨⋯|"
      ],
      "rhs": [
       "true",
       "|<span class=\"nm\" data-def=\"xi\">Ξ</span><sub>out</sub>⟩⟨Ξ<sub>out</sub>|"
      ],
      "lines": [],
      "kids": []
     }
    ]
   }
  ]
 },
 "counts": {
  "rule": 147,
  "tested": 44,
  "checked": 41
 },
 "matrixNotes": [
  "Predicate BA: Hermitian, positive semidefinite and at most I only tested on random samples (numeric evidence), 3 samples, for BA(0, 0), BA(0, 1), BA(0, 2).",
  "Predicate BJ: Hermitian, positive semidefinite and at most I only tested on random samples (numeric evidence), 3 samples, for BJ(0), BJ(1).",
  "Predicate Mid: Hermitian, positive semidefinite and at most I only tested on random samples (numeric evidence), 3 samples, for Mid(0, 0, 0), Mid(0, 0, 1), Mid(0, 0, 2), Mid(0, 1, 0) and 32 more.",
  "Predicate Post: Hermitian, positive semidefinite and at most I only tested on random samples (numeric evidence), 3 samples.",
  "Predicate Pre: Hermitian, positive semidefinite and at most I only tested on random samples (numeric evidence), 3 samples.",
  "Predicate Prep: Hermitian, positive semidefinite and at most I only tested on random samples (numeric evidence), 3 samples, for Prep(0, 0), Prep(0, 1), Prep(0, 2), Prep(0, 3) and 8 more.",
  "Predicate Q: Hermitian, positive semidefinite and at most I only tested on random samples (numeric evidence), 3 samples, for Q(0), Q(1), Q(2).",
  "Predicate Sel: Hermitian, positive semidefinite and at most I only tested on random samples (numeric evidence), 3 samples, for Sel(0, 0), Sel(0, 1), Sel(0, 2), Sel(0, 3) and 10 more.",
  "Predicate Unprep: Hermitian, positive semidefinite and at most I only tested on random samples (numeric evidence), 3 samples, for Unprep(0, 0), Unprep(0, 1), Unprep(0, 2), Unprep(0, 3) and 8 more.",
  "Gate CNOT: unitary only tested in floating point (numeric evidence).",
  "Gate CP: unitary only tested on random samples (numeric evidence), 3 samples, for CP(0, 0), CP(0, 1), CP(1, 0), CP(1, 1) and 8 more.",
  "Gate G: unitary only tested on random samples (numeric evidence), 3 samples, for G(0), G(1), G(2), G(3) and 1 more.",
  "Gate GI: unitary only tested on random samples (numeric evidence), 3 samples, for GI(0), GI(1), GI(2), GI(3) and 1 more.",
  "Gate PH: unitary only tested on random samples (numeric evidence), 3 samples, for PH(0), PH(1).",
  "Gate SGN: unitary only tested on random samples (numeric evidence), 3 samples, for SGN(0), SGN(1), SGN(2), SGN(3) and 2 more.",
  "Gate X: unitary only tested in floating point (numeric evidence).",
  "Gate Z: unitary only tested in floating point (numeric evidence).",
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
     "c": 0,
     "i": 0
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
     "c": 0,
     "i": 0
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
     "c": 0,
     "i": 0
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
     "c": 0,
     "i": 0
    },
    "rule": [
     "G-Merge"
    ],
    "why": [
     "no case above applies to s[0], s[1], so their loci merge into one EN locus"
    ]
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
     "c": 0,
     "i": 0
    }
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
     "c": 0,
     "i": 1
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
     "c": 0,
     "i": 1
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
     "c": 0,
     "i": 2
    }
   },
   "12": {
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
     "c": 1,
     "i": 2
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
     "c": 1,
     "i": 2
    }
   },
   "14": {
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
     "c": 1,
     "i": 2,
     "k": 0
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
     "c": 1,
     "i": 2,
     "k": 0
    },
    "rule": [
     "T-While"
    ],
    "why": []
   },
   "16": {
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
     "c": 1,
     "i": 2,
     "k": 0
    },
    "rule": [
     "G-One"
    ],
    "why": [
     "a[0] stays Nor"
    ]
   },
   "17": {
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
     "c": 1,
     "i": 2,
     "k": 0
    },
    "rule": [
     "G-One"
    ],
    "why": [
     "a[0] stays Nor"
    ]
   },
   "18": {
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
     "c": 0,
     "i": 2,
     "k": 0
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
     "c": 0,
     "i": 2,
     "k": 0
    },
    "rule": [
     "T-While"
    ],
    "why": []
   },
   "20": {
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
     "c": 0,
     "i": 2,
     "k": 0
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
   "21": {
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
     "c": 1,
     "i": 2,
     "k": 0
    },
    "rule": [
     "T-Assign"
    ],
    "why": []
   },
   "22": {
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
     "c": 5,
     "i": 2,
     "k": 0
    }
   },
   "23": {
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
     "i": 2,
     "k": 0
    },
    "rule": [
     "T-Assign"
    ],
    "why": []
   },
   "24": {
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
     "i": 2,
     "k": 0
    },
    "rule": [
     "T-While"
    ],
    "why": []
   },
   "25": {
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
     "i": 2,
     "k": 0
    },
    "rule": [
     "G-One"
    ],
    "why": [
     "a one-qubit gate on a[0] leaves its EN locus as it is"
    ]
   },
   "26": {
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
     "i": 0,
     "k": 0
    },
    "rule": [
     "T-Assign"
    ],
    "why": []
   },
   "27": {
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
     "i": 0,
     "k": 0
    },
    "rule": [
     "T-While"
    ],
    "why": []
   },
   "28": {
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
     "i": 0,
     "k": 0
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
   "29": {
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
     "i": 1,
     "k": 0
    },
    "rule": [
     "T-Assign"
    ],
    "why": []
   },
   "30": {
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
     "i": 2,
     "k": 0
    }
   },
   "31": {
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
     "i": 2,
     "k": 0
    },
    "rule": [
     "T-Assign"
    ],
    "why": []
   },
   "32": {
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
     "i": 2,
     "k": 0
    }
   },
   "33": {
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
     "i": 2,
     "k": 0
    },
    "rule": [
     "T-Assign"
    ],
    "why": []
   },
   "34": {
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
     "i": 2,
     "k": 0
    },
    "rule": [
     "T-While"
    ],
    "why": []
   },
   "35": {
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
     "i": 2,
     "k": 0
    },
    "rule": [
     "G-Merge"
    ],
    "why": [
     "no case above applies to a[4], a[5], so their loci merge into one EN locus"
    ]
   },
   "36": {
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
     "i": 2,
     "k": 0
    },
    "rule": [
     "T-Assign"
    ],
    "why": []
   },
   "37": {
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
     "i": 2,
     "k": 0
    }
   },
   "38": {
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
     "i": 2,
     "k": 0
    },
    "rule": [
     "G-One"
    ],
    "why": [
     "a one-qubit gate on a[0] leaves its EN locus as it is"
    ]
   },
   "39": {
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
     "i": 2,
     "k": 0
    },
    "rule": [
     "G-One"
    ],
    "why": [
     "a one-qubit gate on a[0] leaves its EN locus as it is"
    ]
   },
   "40": {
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
     "i": 2,
     "k": 1
    },
    "rule": [
     "T-Assign"
    ],
    "why": []
   },
   "41": {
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
     "i": 2,
     "k": 2
    }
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
   "6": "5",
   "8": "5",
   "10": "9",
   "12": "11",
   "14": "13",
   "15": "14",
   "16": "15",
   "17": "16",
   "18": "17",
   "19": "18",
   "20": "19",
   "21": "20",
   "23": "22",
   "24": "23",
   "25": "24",
   "26": "25",
   "27": "26",
   "28": "27",
   "29": "28",
   "31": "30",
   "33": "32",
   "34": "33",
   "35": "34",
   "36": "35",
   "38": "37",
   "39": "38",
   "40": "39"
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
   "15": [
    {
     "env": {
      "c": 1,
      "i": 2,
      "k": 0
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
      "c": 5,
      "i": 2,
      "k": 1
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
   "16": [
    {
     "env": {
      "c": 1,
      "i": 2,
      "k": 0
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
      "G-One"
     ],
     "why": [
      "a[0] stays Nor"
     ]
    },
    {
     "env": {
      "c": 5,
      "i": 2,
      "k": 1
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
      "a one-qubit gate on a[0] leaves its EN locus as it is"
     ]
    }
   ],
   "17": [
    {
     "env": {
      "c": 1,
      "i": 2,
      "k": 0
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
      "G-One"
     ],
     "why": [
      "a[0] stays Nor"
     ]
    },
    {
     "env": {
      "c": 5,
      "i": 2,
      "k": 1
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
      "a one-qubit gate on a[0] leaves its EN locus as it is"
     ]
    }
   ],
   "18": [
    {
     "env": {
      "c": 0,
      "i": 2,
      "k": 0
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
      "T-Assign"
     ],
     "why": []
    },
    {
     "env": {
      "c": 0,
      "i": 2,
      "k": 1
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
   "19": [
    {
     "env": {
      "c": 0,
      "i": 2,
      "k": 0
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
      "c": 1,
      "i": 2,
      "k": 0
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
      "c": 2,
      "i": 2,
      "k": 0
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
      "c": 3,
      "i": 2,
      "k": 0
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
      "c": 4,
      "i": 2,
      "k": 0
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
    },
    {
     "env": {
      "c": 0,
      "i": 2,
      "k": 1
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
      "i": 2,
      "k": 1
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
      "i": 2,
      "k": 1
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
      "i": 2,
      "k": 1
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
      "i": 2,
      "k": 1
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
   "20": [
    {
     "env": {
      "c": 0,
      "i": 2,
      "k": 0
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
      "c": 1,
      "i": 2,
      "k": 0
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
      "c": 2,
      "i": 2,
      "k": 0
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
      "c": 3,
      "i": 2,
      "k": 0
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
      "c": 4,
      "i": 2,
      "k": 0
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
    },
    {
     "env": {
      "c": 0,
      "i": 2,
      "k": 1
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
    },
    {
     "env": {
      "c": 1,
      "i": 2,
      "k": 1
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
      "c": 2,
      "i": 2,
      "k": 1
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
      "i": 2,
      "k": 1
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
      "c": 4,
      "i": 2,
      "k": 1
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
    }
   ],
   "21": [
    {
     "env": {
      "c": 1,
      "i": 2,
      "k": 0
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
      "c": 2,
      "i": 2,
      "k": 0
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
      "c": 3,
      "i": 2,
      "k": 0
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
      "c": 4,
      "i": 2,
      "k": 0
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
      "c": 5,
      "i": 2,
      "k": 0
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
      "i": 2,
      "k": 1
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
      "i": 2,
      "k": 1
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
      "i": 2,
      "k": 1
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
      "i": 2,
      "k": 1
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
      "i": 2,
      "k": 1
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
   "22": [
    {
     "env": {
      "c": 5,
      "i": 2,
      "k": 0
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
     ]
    },
    {
     "env": {
      "c": 5,
      "i": 2,
      "k": 1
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
     ]
    }
   ],
   "23": [
    {
     "env": {
      "c": 0,
      "i": 2,
      "k": 0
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
      "c": 0,
      "i": 2,
      "k": 1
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
   "24": [
    {
     "env": {
      "c": 0,
      "i": 2,
      "k": 0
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
      "i": 2,
      "k": 0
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
      "i": 2,
      "k": 0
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
      "i": 2,
      "k": 0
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
      "i": 2,
      "k": 0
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
      "i": 2,
      "k": 0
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
      "c": 0,
      "i": 2,
      "k": 1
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
      "i": 2,
      "k": 1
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
      "i": 2,
      "k": 1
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
      "i": 2,
      "k": 1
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
      "i": 2,
      "k": 1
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
      "i": 2,
      "k": 1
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
   "25": [
    {
     "env": {
      "c": 0,
      "i": 2,
      "k": 0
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
      "i": 2,
      "k": 0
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
      "i": 2,
      "k": 0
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
      "i": 2,
      "k": 0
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
      "i": 2,
      "k": 0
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
      "i": 2,
      "k": 0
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
    },
    {
     "env": {
      "c": 0,
      "i": 2,
      "k": 1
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
      "a one-qubit gate on a[0] leaves its EN locus as it is"
     ]
    },
    {
     "env": {
      "c": 1,
      "i": 2,
      "k": 1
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
      "i": 2,
      "k": 1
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
      "i": 2,
      "k": 1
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
      "i": 2,
      "k": 1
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
      "i": 2,
      "k": 1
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
   "26": [
    {
     "env": {
      "c": 0,
      "i": 0,
      "k": 0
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
      "i": 0,
      "k": 0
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
      "i": 0,
      "k": 0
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
      "i": 0,
      "k": 0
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
      "i": 0,
      "k": 0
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
      "i": 0,
      "k": 0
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
      "c": 0,
      "i": 0,
      "k": 1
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
      "c": 1,
      "i": 0,
      "k": 1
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
      "i": 0,
      "k": 1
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
      "i": 0,
      "k": 1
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
      "i": 0,
      "k": 1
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
      "i": 0,
      "k": 1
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
   "27": [
    {
     "env": {
      "c": 0,
      "i": 0,
      "k": 0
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
      "i": 1,
      "k": 0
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
      "i": 0,
      "k": 0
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
      "i": 1,
      "k": 0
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
      "i": 0,
      "k": 0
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
      "i": 1,
      "k": 0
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
      "i": 0,
      "k": 0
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
      "i": 1,
      "k": 0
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
      "i": 0,
      "k": 0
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
      "i": 1,
      "k": 0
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
      "i": 0,
      "k": 0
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
      "i": 1,
      "k": 0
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
      "c": 0,
      "i": 0,
      "k": 1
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
      "c": 0,
      "i": 1,
      "k": 1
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
      "i": 0,
      "k": 1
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
      "i": 1,
      "k": 1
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
      "i": 0,
      "k": 1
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
      "i": 1,
      "k": 1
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
      "i": 0,
      "k": 1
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
      "i": 1,
      "k": 1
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
      "i": 0,
      "k": 1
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
      "i": 1,
      "k": 1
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
      "i": 0,
      "k": 1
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
      "i": 1,
      "k": 1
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
   "28": [
    {
     "env": {
      "c": 0,
      "i": 0,
      "k": 0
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
      "i": 1,
      "k": 0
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
      "i": 0,
      "k": 0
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
      "i": 1,
      "k": 0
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
      "i": 0,
      "k": 0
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
      "i": 1,
      "k": 0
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
      "i": 0,
      "k": 0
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
      "i": 1,
      "k": 0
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
      "i": 0,
      "k": 0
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
      "i": 1,
      "k": 0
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
      "i": 0,
      "k": 0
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
      "i": 1,
      "k": 0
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
    },
    {
     "env": {
      "c": 0,
      "i": 0,
      "k": 1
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
     ]
    },
    {
     "env": {
      "c": 0,
      "i": 1,
      "k": 1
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
      "i": 0,
      "k": 1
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
      "i": 1,
      "k": 1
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
      "i": 0,
      "k": 1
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
      "i": 1,
      "k": 1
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
      "i": 0,
      "k": 1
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
      "i": 1,
      "k": 1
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
      "i": 0,
      "k": 1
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
      "i": 1,
      "k": 1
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
      "i": 0,
      "k": 1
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
      "i": 1,
      "k": 1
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
   "35": [
    {
     "env": {
      "c": 0,
      "i": 2,
      "k": 0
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
      "i": 2,
      "k": 0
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
      "i": 2,
      "k": 0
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
      "i": 2,
      "k": 0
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
      "i": 2,
      "k": 0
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
    },
    {
     "env": {
      "c": 0,
      "i": 2,
      "k": 1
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
      "i": 2,
      "k": 1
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
      "i": 2,
      "k": 1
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
      "i": 2,
      "k": 1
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
      "i": 2,
      "k": 1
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
