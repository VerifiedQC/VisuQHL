(window.QHL_EXAMPLES = window.QHL_EXAMPLES || {})["trotter"] = {
 "title": "Trotter product formula, TFIM, 3 qubits (QEDIA)",
 "source": [
  "i := 0;",
  "while i < 2 do",
  "  j := 0;",
  "  while j < 3 do",
  "    RX(j)[q[j]];",
  "    j := j + 1",
  "  od;",
  "  j := 0;",
  "  while j < 2 do",
  "    RZZ(j)[q[j], q[j + 1]];",
  "    j := j + 1",
  "  od;",
  "  i := i + 1",
  "od;",
  "assert PF"
 ],
 "qubits": [
  "q[0]",
  "q[1]",
  "q[2]"
 ],
 "cvars": {
  "i": [
   0,
   2
  ],
  "j": [
   0,
   3
  ]
 },
 "outcomes": {},
 "defs": {
  "psi": "|ψ⟩: any state of q[0], q[1], q[2]. The checks draw it at random (eight complex Gaussian amplitudes, normalized); the Γ column uses eight symbolic amplitudes c<sub>0</sub>, …, c<sub>7</sub>",
  "W": "W = BA, one slice of the first-order product formula for H = Σ a<sub>j</sub>X<sub>j</sub> + Σ b<sub>j</sub>Z<sub>j</sub>Z<sub>j+1</sub>: all R<sub>x</sub> gates, then all R<sub>zz</sub> gates (QEDIA Register/TFIM.lean, WOp). N = 2 slices here",
  "Aj": "A<sub>j</sub>: the first j gates of the R<sub>x</sub> layer (QEDIA aPart); A = A<sub>3</sub> is the whole layer",
  "Bj": "B<sub>j</sub>: the first j gates of the R<sub>zz</sub> layer (QEDIA bPart); B = B<sub>2</sub> is the whole layer",
  "RX": "R<sub>x</sub>(φ) = e<sup>−iφX/2</sup> on q[j]; φ = 2a<sub>j</sub>θ/N, with a<sub>j</sub>, θ parameters of the specification",
  "RZZ": "R<sub>zz</sub>(φ) = e<sup>−iφZ⊗Z/2</sup> on q[j], q[j+1]; φ = 2b<sub>j</sub>θ/N, with b<sub>j</sub>, θ parameters of the specification",
  "c": "c = 1/(1 + ε): the factor of QEDIA's approximation triple. Every predicate of the derivation carries it, so that the postcondition c(|U<sub>θ</sub>ψ⟩⟨U<sub>θ</sub>ψ| + εI) is at most I (QEDIA scaledSourceDeriv)",
  "eps": "ε: the target error. QEDIA's classical precondition Φ<sub>ε</sub> requires N ≥ 1 and ε ≥ θ<sup>2</sup>‖[H<sub>X</sub>, H<sub>ZZ</sub>]‖/(2N), the first-order Trotter error bound, where H<sub>X</sub> = Σ a<sub>j</sub>X<sub>j</sub>, H<sub>ZZ</sub> = Σ b<sub>j</sub>Z<sub>j</sub>Z<sub>j+1</sub>, [H<sub>X</sub>, H<sub>ZZ</sub>] = H<sub>X</sub>H<sub>ZZ</sub> − H<sub>ZZ</sub>H<sub>X</sub> and ‖·‖ is the operator norm (QEDIA trotterErrorBound). Here Φ<sub>ε</sub> is a condition on the samples: each draws θ so that the bound lies between 0.01 and 0.9 and sets ε to the bound computed from the sample, the smallest ε that Φ<sub>ε</sub> allows. The last verification condition is tested on these samples; QEDIA proves it from the bound ‖W<sup>N</sup> − U<sub>θ</sub>‖ ≤ θ<sup>2</sup>‖[H<sub>X</sub>, H<sub>ZZ</sub>]‖/(2N)",
  "U": "U<sub>θ</sub> = e<sup>−iθH</sup>, H = H<sub>X</sub> + H<sub>ZZ</sub> = Σ a<sub>j</sub>X<sub>j</sub> + Σ b<sub>j</sub>Z<sub>j</sub>Z<sub>j+1</sub>: the evolution that the circuit approximates (QEDIA evolution), computed for each sample by diagonalizing H"
 },
 "program": {
  "sid": "s1",
  "line": 1,
  "node": "n82_seqconseq",
  "text": "i := 0; <b>while</b> i &lt; 2 <b>do</b> <span class=\"sub\">j := 0; <b>while</b> j &lt; 3 <b>do</b> <span class=\"sub\"><span class=\"nm\" data-def=\"RX\">R<sub>x</sub>(2a<sub>j</sub>θ/N)</span>[q[j]]; j := j + 1</span> <b>od</b>; j := 0; <b>while</b> j &lt; 2 <b>do</b> <span class=\"sub\"><span class=\"nm\" data-def=\"RZZ\">R<sub>zz</sub>(2b<sub>j</sub>θ/N)</span>[q[j], q[j + 1]]; j := j + 1</span> <b>od</b>; i := i + 1</span> <b>od</b>",
  "kind": "seq",
  "items": [
   {
    "sid": "s2",
    "line": 1,
    "node": "n78_ass",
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
    "node": "n75_looptot",
    "text": "<b>while</b> i &lt; 2 <b>do</b> <span class=\"sub\">j := 0; <b>while</b> j &lt; 3 <b>do</b> <span class=\"sub\"><span class=\"nm\" data-def=\"RX\">R<sub>x</sub>(2a<sub>j</sub>θ/N)</span>[q[j]]; j := j + 1</span> <b>od</b>; j := 0; <b>while</b> j &lt; 2 <b>do</b> <span class=\"sub\"><span class=\"nm\" data-def=\"RZZ\">R<sub>zz</sub>(2b<sub>j</sub>θ/N)</span>[q[j], q[j + 1]]; j := j + 1</span> <b>od</b>; i := i + 1</span> <b>od</b>",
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
     "sid": "s4",
     "line": 3,
     "node": "n37_seqconseq",
     "text": "j := 0; <b>while</b> j &lt; 3 <b>do</b> <span class=\"sub\"><span class=\"nm\" data-def=\"RX\">R<sub>x</sub>(2a<sub>j</sub>θ/N)</span>[q[j]]; j := j + 1</span> <b>od</b>; j := 0; <b>while</b> j &lt; 2 <b>do</b> <span class=\"sub\"><span class=\"nm\" data-def=\"RZZ\">R<sub>zz</sub>(2b<sub>j</sub>θ/N)</span>[q[j], q[j + 1]]; j := j + 1</span> <b>od</b>; i := i + 1",
     "kind": "seq",
     "items": [
      {
       "sid": "s5",
       "line": 3,
       "node": "n34_ass",
       "text": "j := 0",
       "kind": "assign",
       "x": "j",
       "e": {
        "t": "num",
        "v": 0
       }
      },
      {
       "sid": "s6",
       "line": 4,
       "node": "n31_looptot",
       "text": "<b>while</b> j &lt; 3 <b>do</b> <span class=\"sub\"><span class=\"nm\" data-def=\"RX\">R<sub>x</sub>(2a<sub>j</sub>θ/N)</span>[q[j]]; j := j + 1</span> <b>od</b>",
       "kind": "while",
       "cond": {
        "t": "bin",
        "op": "<",
        "l": {
         "t": "var",
         "n": "j"
        },
        "r": {
         "t": "num",
         "v": 3
        }
       },
       "condText": "j &lt; 3",
       "end": 7,
       "body": {
        "sid": "s7",
        "line": 5,
        "node": "n24_seqconseq",
        "text": "<span class=\"nm\" data-def=\"RX\">R<sub>x</sub>(2a<sub>j</sub>θ/N)</span>[q[j]]; j := j + 1",
        "kind": "seq",
        "items": [
         {
          "sid": "s8",
          "line": 5,
          "node": "n21_uni",
          "text": "<span class=\"nm\" data-def=\"RX\">R<sub>x</sub>(2a<sub>j</sub>θ/N)</span>[q[j]]",
          "kind": "unitary",
          "gate": "RX",
          "qs": [
           "q[j]"
          ],
          "params": [
           {
            "t": "var",
            "n": "j"
           }
          ],
          "glabel": "RX(j)",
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
             "n": "j"
            }
           }
          ]
         },
         {
          "sid": "s9",
          "line": 6,
          "node": "n20_ass",
          "text": "j := j + 1",
          "kind": "assign",
          "x": "j",
          "e": {
           "t": "bin",
           "op": "+",
           "l": {
            "t": "var",
            "n": "j"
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
       "sid": "s10",
       "line": 8,
       "node": "n19_ass",
       "text": "j := 0",
       "kind": "assign",
       "x": "j",
       "e": {
        "t": "num",
        "v": 0
       }
      },
      {
       "sid": "s11",
       "line": 9,
       "node": "n16_looptot",
       "text": "<b>while</b> j &lt; 2 <b>do</b> <span class=\"sub\"><span class=\"nm\" data-def=\"RZZ\">R<sub>zz</sub>(2b<sub>j</sub>θ/N)</span>[q[j], q[j + 1]]; j := j + 1</span> <b>od</b>",
       "kind": "while",
       "cond": {
        "t": "bin",
        "op": "<",
        "l": {
         "t": "var",
         "n": "j"
        },
        "r": {
         "t": "num",
         "v": 2
        }
       },
       "condText": "j &lt; 2",
       "end": 12,
       "body": {
        "sid": "s12",
        "line": 10,
        "node": "n8_seqconseq",
        "text": "<span class=\"nm\" data-def=\"RZZ\">R<sub>zz</sub>(2b<sub>j</sub>θ/N)</span>[q[j], q[j + 1]]; j := j + 1",
        "kind": "seq",
        "items": [
         {
          "sid": "s13",
          "line": 10,
          "node": "n4_uni",
          "text": "<span class=\"nm\" data-def=\"RZZ\">R<sub>zz</sub>(2b<sub>j</sub>θ/N)</span>[q[j], q[j + 1]]",
          "kind": "unitary",
          "gate": "RZZ",
          "qs": [
           "q[j]",
           "q[j + 1]"
          ],
          "params": [
           {
            "t": "var",
            "n": "j"
           }
          ],
          "glabel": "RZZ(j)",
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
             "n": "j"
            }
           },
           {
            "arr": "q",
            "idx": {
             "t": "bin",
             "op": "+",
             "l": {
              "t": "var",
              "n": "j"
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
          "sid": "s14",
          "line": 11,
          "node": "n3_ass",
          "text": "j := j + 1",
          "kind": "assign",
          "x": "j",
          "e": {
           "t": "bin",
           "op": "+",
           "l": {
            "t": "var",
            "n": "j"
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
       "node": "n2_ass",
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
    "sid": "s16",
    "line": 15,
    "node": null,
    "text": "",
    "kind": "assert",
    "name": "PF",
    "assertion": [
     "true",
     "<span class=\"nm\" data-def=\"c\">c</span>|<span class=\"nm\" data-def=\"W\">W</span><sup>N</sup><span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨W<sup>N</sup>ψ|"
    ]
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
   "<span class=\"nm\" data-def=\"c\">c</span>|<span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨ψ|"
  ],
  "post": [
   "true",
   "<span class=\"nm\" data-def=\"c\">c</span>(|<span class=\"nm\" data-def=\"U\">U<sub>θ</sub></span><span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨U<sub>θ</sub>ψ| + <span class=\"nm\" data-def=\"eps\">ε</span>I)"
  ],
  "prog": "i := 0; <b>while</b> i &lt; 2 <b>do</b> <span class=\"sub\">j := 0; <b>while</b> j &lt; 3 <b>do</b> <span class=\"sub\"><span class=\"nm\" data-def=\"RX\">R<sub>x</sub>(2a<sub>j</sub>θ/N)</span>[q[j]]; j := j + 1</span> <b>od</b>; j := 0; <b>while</b> j &lt; 2 <b>do</b> <span class=\"sub\"><span class=\"nm\" data-def=\"RZZ\">R<sub>zz</sub>(2b<sub>j</sub>θ/N)</span>[q[j], q[j + 1]]; j := j + 1</span> <b>od</b>; i := i + 1</span> <b>od</b>",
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
   14
  ],
  "kids": [
   {
    "id": "n81_ent",
    "rule": "Conseq",
    "status": "tested",
    "note": "classical: Z3; quantum: numeric only: 8-dimensional, 8 random samples in each of 1 classical state(s), floating point (lowest eigenvalue 0.0e+00)",
    "entail": true,
    "lhs": [
     "true",
     "<span class=\"nm\" data-def=\"c\">c</span>|<span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨ψ|"
    ],
    "rhs": [
     "0 ≤ 0 ∧ 0 ≤ 2",
     "<span class=\"nm\" data-def=\"c\">c</span>|<span class=\"nm\" data-def=\"W\">W</span><sup>0</sup><span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨W<sup>0</sup>ψ|"
    ],
    "lines": [],
    "kids": []
   },
   {
    "id": "n78_ass",
    "rule": "Ass",
    "status": "rule",
    "note": "",
    "pre": [
     "0 ≤ 0 ∧ 0 ≤ 2",
     "<span class=\"nm\" data-def=\"c\">c</span>|<span class=\"nm\" data-def=\"W\">W</span><sup>0</sup><span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨W<sup>0</sup>ψ|"
    ],
    "post": [
     "0 ≤ i ∧ i ≤ 2",
     "<span class=\"nm\" data-def=\"c\">c</span>|<span class=\"nm\" data-def=\"W\">W</span><sup>i</sup><span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨W<sup>i</sup>ψ|"
    ],
    "prog": "i := 0",
    "lines": [
     1
    ],
    "marks": {
     "pre": [
      "0 ≤ <span class=\"sb\">0</span> ∧ <span class=\"sb\">0</span> ≤ 2",
      "<span class=\"nm\" data-def=\"c\">c</span>|<span class=\"nm\" data-def=\"W\">W</span><sup><span class=\"sb\">0</span></sup><span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨W<sup><span class=\"sb\">0</span></sup>ψ|"
     ],
     "post": [
      "0 ≤ <span class=\"sbx\">i</span> ∧ <span class=\"sbx\">i</span> ≤ 2",
      "<span class=\"nm\" data-def=\"c\">c</span>|<span class=\"nm\" data-def=\"W\">W</span><sup><span class=\"sbx\">i</span></sup><span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨W<sup><span class=\"sbx\">i</span></sup>ψ|"
     ],
     "subst": "[<span class=\"sb\">0</span>/<span class=\"sbx\">i</span>]"
    },
    "kids": []
   },
   {
    "id": "n77_conseq",
    "rule": "Conseq",
    "status": "rule",
    "note": "",
    "pre": [
     "0 ≤ i ∧ i ≤ 2",
     "<span class=\"nm\" data-def=\"c\">c</span>|<span class=\"nm\" data-def=\"W\">W</span><sup>i</sup><span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨W<sup>i</sup>ψ|"
    ],
    "post": [
     "true",
     "<span class=\"nm\" data-def=\"c\">c</span>|<span class=\"nm\" data-def=\"W\">W</span><sup>N</sup><span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨W<sup>N</sup>ψ|"
    ],
    "prog": "<b>while</b> i &lt; 2 <b>do</b> <span class=\"sub\">j := 0; <b>while</b> j &lt; 3 <b>do</b> <span class=\"sub\"><span class=\"nm\" data-def=\"RX\">R<sub>x</sub>(2a<sub>j</sub>θ/N)</span>[q[j]]; j := j + 1</span> <b>od</b>; j := 0; <b>while</b> j &lt; 2 <b>do</b> <span class=\"sub\"><span class=\"nm\" data-def=\"RZZ\">R<sub>zz</sub>(2b<sub>j</sub>θ/N)</span>[q[j], q[j + 1]]; j := j + 1</span> <b>od</b>; i := i + 1</span> <b>od</b>",
    "lines": [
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
     14
    ],
    "kids": [
     {
      "id": "n75_looptot",
      "rule": "Loop-tot",
      "status": "rule",
      "note": "",
      "pre": [
       "0 ≤ i ∧ i ≤ 2",
       "<span class=\"nm\" data-def=\"c\">c</span>|<span class=\"nm\" data-def=\"W\">W</span><sup>i</sup><span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨W<sup>i</sup>ψ|"
      ],
      "post": [
       "0 ≤ i ∧ i ≤ 2 ∧ ¬(i &lt; 2)",
       "<span class=\"nm\" data-def=\"c\">c</span>|<span class=\"nm\" data-def=\"W\">W</span><sup>i</sup><span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨W<sup>i</sup>ψ|"
      ],
      "prog": "<b>while</b> i &lt; 2 <b>do</b> <span class=\"sub\">j := 0; <b>while</b> j &lt; 3 <b>do</b> <span class=\"sub\"><span class=\"nm\" data-def=\"RX\">R<sub>x</sub>(2a<sub>j</sub>θ/N)</span>[q[j]]; j := j + 1</span> <b>od</b>; j := 0; <b>while</b> j &lt; 2 <b>do</b> <span class=\"sub\"><span class=\"nm\" data-def=\"RZZ\">R<sub>zz</sub>(2b<sub>j</sub>θ/N)</span>[q[j], q[j + 1]]; j := j + 1</span> <b>od</b>; i := i + 1</span> <b>od</b>",
      "lines": [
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
       14
      ],
      "kids": [
       {
        "id": "n37_seqconseq",
        "rule": "Seq + Conseq",
        "status": "rule",
        "note": "",
        "pre": [
         "0 ≤ i ∧ i ≤ 2 ∧ i &lt; 2",
         "<span class=\"nm\" data-def=\"c\">c</span>|<span class=\"nm\" data-def=\"W\">W</span><sup>i</sup><span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨W<sup>i</sup>ψ|"
        ],
        "post": [
         "0 ≤ i ∧ i ≤ 2",
         "<span class=\"nm\" data-def=\"c\">c</span>|<span class=\"nm\" data-def=\"W\">W</span><sup>i</sup><span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨W<sup>i</sup>ψ|"
        ],
        "prog": "j := 0; <b>while</b> j &lt; 3 <b>do</b> <span class=\"sub\"><span class=\"nm\" data-def=\"RX\">R<sub>x</sub>(2a<sub>j</sub>θ/N)</span>[q[j]]; j := j + 1</span> <b>od</b>; j := 0; <b>while</b> j &lt; 2 <b>do</b> <span class=\"sub\"><span class=\"nm\" data-def=\"RZZ\">R<sub>zz</sub>(2b<sub>j</sub>θ/N)</span>[q[j], q[j + 1]]; j := j + 1</span> <b>od</b>; i := i + 1",
        "lines": [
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
         13
        ],
        "kids": [
         {
          "id": "n36_ent",
          "rule": "Conseq",
          "status": "tested",
          "note": "classical: Z3; quantum: numeric only: 8-dimensional, 8 random samples in each of 2 classical state(s), floating point (lowest eigenvalue 0.0e+00)",
          "entail": true,
          "lhs": [
           "0 ≤ i ∧ i ≤ 2 ∧ i &lt; 2",
           "<span class=\"nm\" data-def=\"c\">c</span>|<span class=\"nm\" data-def=\"W\">W</span><sup>i</sup><span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨W<sup>i</sup>ψ|"
          ],
          "rhs": [
           "0 ≤ i ∧ i &lt; 2 ∧ 0 ≤ 0 ∧ 0 ≤ 3",
           "<span class=\"nm\" data-def=\"c\">c</span>|<span class=\"nm\" data-def=\"Aj\">A</span><sub>0</sub>W<sup>i</sup>ψ⟩⟨⋯|"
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
           "0 ≤ i ∧ i &lt; 2 ∧ 0 ≤ 0 ∧ 0 ≤ 3",
           "<span class=\"nm\" data-def=\"c\">c</span>|<span class=\"nm\" data-def=\"Aj\">A</span><sub>0</sub>W<sup>i</sup>ψ⟩⟨⋯|"
          ],
          "post": [
           "0 ≤ i ∧ i &lt; 2 ∧ 0 ≤ j ∧ j ≤ 3",
           "<span class=\"nm\" data-def=\"c\">c</span>|<span class=\"nm\" data-def=\"Aj\">A</span><sub>j</sub>W<sup>i</sup>ψ⟩⟨⋯|"
          ],
          "prog": "j := 0",
          "lines": [
           3
          ],
          "marks": {
           "pre": [
            "0 ≤ i ∧ i &lt; 2 ∧ 0 ≤ <span class=\"sb\">0</span> ∧ <span class=\"sb\">0</span> ≤ 3",
            "<span class=\"nm\" data-def=\"c\">c</span>|<span class=\"nm\" data-def=\"Aj\">A</span><sub><span class=\"sb\">0</span></sub>W<sup>i</sup>ψ⟩⟨⋯|"
           ],
           "post": [
            "0 ≤ i ∧ i &lt; 2 ∧ 0 ≤ <span class=\"sbx\">j</span> ∧ <span class=\"sbx\">j</span> ≤ 3",
            "<span class=\"nm\" data-def=\"c\">c</span>|<span class=\"nm\" data-def=\"Aj\">A</span><sub><span class=\"sbx\">j</span></sub>W<sup>i</sup>ψ⟩⟨⋯|"
           ],
           "subst": "[<span class=\"sb\">0</span>/<span class=\"sbx\">j</span>]"
          },
          "kids": []
         },
         {
          "id": "n33_conseq",
          "rule": "Conseq",
          "status": "rule",
          "note": "",
          "pre": [
           "0 ≤ i ∧ i &lt; 2 ∧ 0 ≤ j ∧ j ≤ 3",
           "<span class=\"nm\" data-def=\"c\">c</span>|<span class=\"nm\" data-def=\"Aj\">A</span><sub>j</sub>W<sup>i</sup>ψ⟩⟨⋯|"
          ],
          "post": [
           "0 ≤ i ∧ i &lt; 2 ∧ 0 ≤ 0 ∧ 0 ≤ 2",
           "<span class=\"nm\" data-def=\"c\">c</span>|<span class=\"nm\" data-def=\"Bj\">B</span><sub>0</sub>AW<sup>i</sup>ψ⟩⟨⋯|"
          ],
          "prog": "<b>while</b> j &lt; 3 <b>do</b> <span class=\"sub\"><span class=\"nm\" data-def=\"RX\">R<sub>x</sub>(2a<sub>j</sub>θ/N)</span>[q[j]]; j := j + 1</span> <b>od</b>",
          "lines": [
           4,
           5,
           6,
           7
          ],
          "kids": [
           {
            "id": "n31_looptot",
            "rule": "Loop-tot",
            "status": "rule",
            "note": "",
            "pre": [
             "0 ≤ i ∧ i &lt; 2 ∧ 0 ≤ j ∧ j ≤ 3",
             "<span class=\"nm\" data-def=\"c\">c</span>|<span class=\"nm\" data-def=\"Aj\">A</span><sub>j</sub>W<sup>i</sup>ψ⟩⟨⋯|"
            ],
            "post": [
             "0 ≤ i ∧ i &lt; 2 ∧ 0 ≤ j ∧ j ≤ 3 ∧ ¬(j &lt; 3)",
             "<span class=\"nm\" data-def=\"c\">c</span>|<span class=\"nm\" data-def=\"Aj\">A</span><sub>j</sub>W<sup>i</sup>ψ⟩⟨⋯|"
            ],
            "prog": "<b>while</b> j &lt; 3 <b>do</b> <span class=\"sub\"><span class=\"nm\" data-def=\"RX\">R<sub>x</sub>(2a<sub>j</sub>θ/N)</span>[q[j]]; j := j + 1</span> <b>od</b>",
            "lines": [
             4,
             5,
             6,
             7
            ],
            "kids": [
             {
              "id": "n24_seqconseq",
              "rule": "Seq + Conseq",
              "status": "rule",
              "note": "",
              "pre": [
               "0 ≤ i ∧ i &lt; 2 ∧ 0 ≤ j ∧ j ≤ 3 ∧ j &lt; 3",
               "<span class=\"nm\" data-def=\"c\">c</span>|<span class=\"nm\" data-def=\"Aj\">A</span><sub>j</sub>W<sup>i</sup>ψ⟩⟨⋯|"
              ],
              "post": [
               "0 ≤ i ∧ i &lt; 2 ∧ 0 ≤ j ∧ j ≤ 3",
               "<span class=\"nm\" data-def=\"c\">c</span>|<span class=\"nm\" data-def=\"Aj\">A</span><sub>j</sub>W<sup>i</sup>ψ⟩⟨⋯|"
              ],
              "prog": "<span class=\"nm\" data-def=\"RX\">R<sub>x</sub>(2a<sub>j</sub>θ/N)</span>[q[j]]; j := j + 1",
              "lines": [
               5,
               6
              ],
              "kids": [
               {
                "id": "n23_ent",
                "rule": "Conseq",
                "status": "tested",
                "note": "classical: Z3; quantum: numeric only: 8-dimensional, 8 random samples in each of 6 classical state(s), floating point (lowest eigenvalue -2.9e-16)",
                "entail": true,
                "lhs": [
                 "0 ≤ i ∧ i &lt; 2 ∧ 0 ≤ j ∧ j ≤ 3 ∧ j &lt; 3",
                 "<span class=\"nm\" data-def=\"c\">c</span>|<span class=\"nm\" data-def=\"Aj\">A</span><sub>j</sub>W<sup>i</sup>ψ⟩⟨⋯|"
                ],
                "rhs": [
                 "0 ≤ i ∧ i &lt; 2 ∧ 0 ≤ j + 1 ∧ j + 1 ≤ 3",
                 "<span class=\"nm\" data-def=\"RX\">R<sub>x</sub>(2a<sub>j</sub>θ/N)</span>[q[j]]<sup>†</sup>(<span class=\"sub\"><span class=\"nm\" data-def=\"c\">c</span>|<span class=\"nm\" data-def=\"Aj\">A</span><sub>j + 1</sub>W<sup>i</sup>ψ⟩⟨⋯|</span>)<span class=\"nm\" data-def=\"RX\">R<sub>x</sub>(2a<sub>j</sub>θ/N)</span>[q[j]]"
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
                 "0 ≤ i ∧ i &lt; 2 ∧ 0 ≤ j + 1 ∧ j + 1 ≤ 3",
                 "<span class=\"nm\" data-def=\"RX\">R<sub>x</sub>(2a<sub>j</sub>θ/N)</span>[q[j]]<sup>†</sup>(<span class=\"sub\"><span class=\"nm\" data-def=\"c\">c</span>|<span class=\"nm\" data-def=\"Aj\">A</span><sub>j + 1</sub>W<sup>i</sup>ψ⟩⟨⋯|</span>)<span class=\"nm\" data-def=\"RX\">R<sub>x</sub>(2a<sub>j</sub>θ/N)</span>[q[j]]"
                ],
                "post": [
                 "0 ≤ i ∧ i &lt; 2 ∧ 0 ≤ j + 1 ∧ j + 1 ≤ 3",
                 "<span class=\"nm\" data-def=\"c\">c</span>|<span class=\"nm\" data-def=\"Aj\">A</span><sub>j + 1</sub>W<sup>i</sup>ψ⟩⟨⋯|"
                ],
                "prog": "<span class=\"nm\" data-def=\"RX\">R<sub>x</sub>(2a<sub>j</sub>θ/N)</span>[q[j]]",
                "lines": [
                 5
                ],
                "kids": []
               },
               {
                "id": "n20_ass",
                "rule": "Ass",
                "status": "rule",
                "note": "",
                "pre": [
                 "0 ≤ i ∧ i &lt; 2 ∧ 0 ≤ j + 1 ∧ j + 1 ≤ 3",
                 "<span class=\"nm\" data-def=\"c\">c</span>|<span class=\"nm\" data-def=\"Aj\">A</span><sub>j + 1</sub>W<sup>i</sup>ψ⟩⟨⋯|"
                ],
                "post": [
                 "0 ≤ i ∧ i &lt; 2 ∧ 0 ≤ j ∧ j ≤ 3",
                 "<span class=\"nm\" data-def=\"c\">c</span>|<span class=\"nm\" data-def=\"Aj\">A</span><sub>j</sub>W<sup>i</sup>ψ⟩⟨⋯|"
                ],
                "prog": "j := j + 1",
                "lines": [
                 6
                ],
                "marks": {
                 "pre": [
                  "0 ≤ i ∧ i &lt; 2 ∧ 0 ≤ <span class=\"sb\">j + 1</span> ∧ <span class=\"sb\">j + 1</span> ≤ 3",
                  "<span class=\"nm\" data-def=\"c\">c</span>|<span class=\"nm\" data-def=\"Aj\">A</span><sub><span class=\"sb\">j + 1</span></sub>W<sup>i</sup>ψ⟩⟨⋯|"
                 ],
                 "post": [
                  "0 ≤ i ∧ i &lt; 2 ∧ 0 ≤ <span class=\"sbx\">j</span> ∧ <span class=\"sbx\">j</span> ≤ 3",
                  "<span class=\"nm\" data-def=\"c\">c</span>|<span class=\"nm\" data-def=\"Aj\">A</span><sub><span class=\"sbx\">j</span></sub>W<sup>i</sup>ψ⟩⟨⋯|"
                 ],
                 "subst": "[<span class=\"sb\">j + 1</span>/<span class=\"sbx\">j</span>]"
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
               "0 ≤ i ∧ i &lt; 2 ∧ 0 ≤ j ∧ j ≤ 3 ∧ j &lt; 3 ∧ 3 − j = z2",
               "I"
              ],
              "post": [
               "3 − j &lt; z2",
               "I"
              ],
              "prog": "<span class=\"nm\" data-def=\"RX\">R<sub>x</sub>(2a<sub>j</sub>θ/N)</span>[q[j]]; j := j + 1",
              "lines": [
               5,
               6
              ],
              "kids": [
               {
                "id": "n28_ent",
                "rule": "Conseq",
                "status": "tested",
                "note": "classical: Z3; quantum: numeric only: 8-dimensional, 8 random samples in each of 3 classical state(s), floating point (lowest eigenvalue -1.1e-16)",
                "entail": true,
                "lhs": [
                 "0 ≤ i ∧ i &lt; 2 ∧ 0 ≤ j ∧ j ≤ 3 ∧ j &lt; 3 ∧ 3 − j = z2",
                 "I"
                ],
                "rhs": [
                 "3 − (j + 1) &lt; z2 ∧ j + 1 ≤ 3",
                 "<span class=\"nm\" data-def=\"RX\">R<sub>x</sub>(2a<sub>j</sub>θ/N)</span>[q[j]]<sup>†</sup>I<span class=\"nm\" data-def=\"RX\">R<sub>x</sub>(2a<sub>j</sub>θ/N)</span>[q[j]]"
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
                 "3 − (j + 1) &lt; z2 ∧ j + 1 ≤ 3",
                 "<span class=\"nm\" data-def=\"RX\">R<sub>x</sub>(2a<sub>j</sub>θ/N)</span>[q[j]]<sup>†</sup>I<span class=\"nm\" data-def=\"RX\">R<sub>x</sub>(2a<sub>j</sub>θ/N)</span>[q[j]]"
                ],
                "post": [
                 "3 − (j + 1) &lt; z2 ∧ j + 1 ≤ 3",
                 "I"
                ],
                "prog": "<span class=\"nm\" data-def=\"RX\">R<sub>x</sub>(2a<sub>j</sub>θ/N)</span>[q[j]]",
                "lines": [
                 5
                ],
                "kids": []
               },
               {
                "id": "n25_ass",
                "rule": "Ass",
                "status": "rule",
                "note": "",
                "pre": [
                 "3 − (j + 1) &lt; z2 ∧ j + 1 ≤ 3",
                 "I"
                ],
                "post": [
                 "3 − j &lt; z2",
                 "I"
                ],
                "prog": "j := j + 1",
                "lines": [
                 6
                ],
                "marks": {
                 "pre": [
                  "3 − <span class=\"sb\">(j + 1)</span> &lt; z2 ∧ <span class=\"sb\">j + 1</span> ≤ 3",
                  "I"
                 ],
                 "post": [
                  "3 − <span class=\"sbx\">j</span> &lt; z2",
                  "I"
                 ],
                 "subst": "[<span class=\"sb\">j + 1</span>/<span class=\"sbx\">j</span>]"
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
               "0 ≤ i ∧ i &lt; 2 ∧ 0 ≤ j ∧ j ≤ 3",
               "I"
              ],
              "rhs": [
               "3 − j ≥ 0",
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
            "note": "classical: Z3; quantum: numeric only: 8-dimensional, 8 random samples in each of 2 classical state(s), floating point (lowest eigenvalue 0.0e+00)",
            "entail": true,
            "lhs": [
             "0 ≤ i ∧ i &lt; 2 ∧ 0 ≤ j ∧ j ≤ 3 ∧ ¬(j &lt; 3)",
             "<span class=\"nm\" data-def=\"c\">c</span>|<span class=\"nm\" data-def=\"Aj\">A</span><sub>j</sub>W<sup>i</sup>ψ⟩⟨⋯|"
            ],
            "rhs": [
             "0 ≤ i ∧ i &lt; 2 ∧ 0 ≤ 0 ∧ 0 ≤ 2",
             "<span class=\"nm\" data-def=\"c\">c</span>|<span class=\"nm\" data-def=\"Bj\">B</span><sub>0</sub>AW<sup>i</sup>ψ⟩⟨⋯|"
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
           "0 ≤ i ∧ i &lt; 2 ∧ 0 ≤ 0 ∧ 0 ≤ 2",
           "<span class=\"nm\" data-def=\"c\">c</span>|<span class=\"nm\" data-def=\"Bj\">B</span><sub>0</sub>AW<sup>i</sup>ψ⟩⟨⋯|"
          ],
          "post": [
           "0 ≤ i ∧ i &lt; 2 ∧ 0 ≤ j ∧ j ≤ 2",
           "<span class=\"nm\" data-def=\"c\">c</span>|<span class=\"nm\" data-def=\"Bj\">B</span><sub>j</sub>AW<sup>i</sup>ψ⟩⟨⋯|"
          ],
          "prog": "j := 0",
          "lines": [
           8
          ],
          "marks": {
           "pre": [
            "0 ≤ i ∧ i &lt; 2 ∧ 0 ≤ <span class=\"sb\">0</span> ∧ <span class=\"sb\">0</span> ≤ 2",
            "<span class=\"nm\" data-def=\"c\">c</span>|<span class=\"nm\" data-def=\"Bj\">B</span><sub><span class=\"sb\">0</span></sub>AW<sup>i</sup>ψ⟩⟨⋯|"
           ],
           "post": [
            "0 ≤ i ∧ i &lt; 2 ∧ 0 ≤ <span class=\"sbx\">j</span> ∧ <span class=\"sbx\">j</span> ≤ 2",
            "<span class=\"nm\" data-def=\"c\">c</span>|<span class=\"nm\" data-def=\"Bj\">B</span><sub><span class=\"sbx\">j</span></sub>AW<sup>i</sup>ψ⟩⟨⋯|"
           ],
           "subst": "[<span class=\"sb\">0</span>/<span class=\"sbx\">j</span>]"
          },
          "kids": []
         },
         {
          "id": "n18_conseq",
          "rule": "Conseq",
          "status": "rule",
          "note": "",
          "pre": [
           "0 ≤ i ∧ i &lt; 2 ∧ 0 ≤ j ∧ j ≤ 2",
           "<span class=\"nm\" data-def=\"c\">c</span>|<span class=\"nm\" data-def=\"Bj\">B</span><sub>j</sub>AW<sup>i</sup>ψ⟩⟨⋯|"
          ],
          "post": [
           "0 ≤ i + 1 ∧ i + 1 ≤ 2",
           "<span class=\"nm\" data-def=\"c\">c</span>|<span class=\"nm\" data-def=\"W\">W</span><sup>i + 1</sup><span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨W<sup>i + 1</sup>ψ|"
          ],
          "prog": "<b>while</b> j &lt; 2 <b>do</b> <span class=\"sub\"><span class=\"nm\" data-def=\"RZZ\">R<sub>zz</sub>(2b<sub>j</sub>θ/N)</span>[q[j], q[j + 1]]; j := j + 1</span> <b>od</b>",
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
             "0 ≤ i ∧ i &lt; 2 ∧ 0 ≤ j ∧ j ≤ 2",
             "<span class=\"nm\" data-def=\"c\">c</span>|<span class=\"nm\" data-def=\"Bj\">B</span><sub>j</sub>AW<sup>i</sup>ψ⟩⟨⋯|"
            ],
            "post": [
             "0 ≤ i ∧ i &lt; 2 ∧ 0 ≤ j ∧ j ≤ 2 ∧ ¬(j &lt; 2)",
             "<span class=\"nm\" data-def=\"c\">c</span>|<span class=\"nm\" data-def=\"Bj\">B</span><sub>j</sub>AW<sup>i</sup>ψ⟩⟨⋯|"
            ],
            "prog": "<b>while</b> j &lt; 2 <b>do</b> <span class=\"sub\"><span class=\"nm\" data-def=\"RZZ\">R<sub>zz</sub>(2b<sub>j</sub>θ/N)</span>[q[j], q[j + 1]]; j := j + 1</span> <b>od</b>",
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
               "0 ≤ i ∧ i &lt; 2 ∧ 0 ≤ j ∧ j ≤ 2 ∧ j &lt; 2",
               "<span class=\"nm\" data-def=\"c\">c</span>|<span class=\"nm\" data-def=\"Bj\">B</span><sub>j</sub>AW<sup>i</sup>ψ⟩⟨⋯|"
              ],
              "post": [
               "0 ≤ i ∧ i &lt; 2 ∧ 0 ≤ j ∧ j ≤ 2",
               "<span class=\"nm\" data-def=\"c\">c</span>|<span class=\"nm\" data-def=\"Bj\">B</span><sub>j</sub>AW<sup>i</sup>ψ⟩⟨⋯|"
              ],
              "prog": "<span class=\"nm\" data-def=\"RZZ\">R<sub>zz</sub>(2b<sub>j</sub>θ/N)</span>[q[j], q[j + 1]]; j := j + 1",
              "lines": [
               10,
               11
              ],
              "kids": [
               {
                "id": "n7_ent",
                "rule": "Conseq",
                "status": "tested",
                "note": "classical: Z3; quantum: numeric only: 8-dimensional, 8 random samples in each of 4 classical state(s), floating point (lowest eigenvalue -3.4e-16)",
                "entail": true,
                "lhs": [
                 "0 ≤ i ∧ i &lt; 2 ∧ 0 ≤ j ∧ j ≤ 2 ∧ j &lt; 2",
                 "<span class=\"nm\" data-def=\"c\">c</span>|<span class=\"nm\" data-def=\"Bj\">B</span><sub>j</sub>AW<sup>i</sup>ψ⟩⟨⋯|"
                ],
                "rhs": [
                 "0 ≤ i ∧ i &lt; 2 ∧ 0 ≤ j + 1 ∧ j + 1 ≤ 2 ∧ j + 1 ≤ 3",
                 "<span class=\"nm\" data-def=\"RZZ\">R<sub>zz</sub>(2b<sub>j</sub>θ/N)</span>[q[j], q[j + 1]]<sup>†</sup>(<span class=\"sub\"><span class=\"nm\" data-def=\"c\">c</span>|<span class=\"nm\" data-def=\"Bj\">B</span><sub>j + 1</sub>AW<sup>i</sup>ψ⟩⟨⋯|</span>)<span class=\"nm\" data-def=\"RZZ\">R<sub>zz</sub>(2b<sub>j</sub>θ/N)</span>[q[j], q[j + 1]]"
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
                 "0 ≤ i ∧ i &lt; 2 ∧ 0 ≤ j ∧ j ≤ 2 ∧ j &lt; 2",
                 ""
                ],
                "rhs": [
                 "Dist(q[j], q[j + 1])",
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
                 "0 ≤ i ∧ i &lt; 2 ∧ 0 ≤ j + 1 ∧ j + 1 ≤ 2 ∧ j + 1 ≤ 3",
                 "<span class=\"nm\" data-def=\"RZZ\">R<sub>zz</sub>(2b<sub>j</sub>θ/N)</span>[q[j], q[j + 1]]<sup>†</sup>(<span class=\"sub\"><span class=\"nm\" data-def=\"c\">c</span>|<span class=\"nm\" data-def=\"Bj\">B</span><sub>j + 1</sub>AW<sup>i</sup>ψ⟩⟨⋯|</span>)<span class=\"nm\" data-def=\"RZZ\">R<sub>zz</sub>(2b<sub>j</sub>θ/N)</span>[q[j], q[j + 1]]"
                ],
                "post": [
                 "0 ≤ i ∧ i &lt; 2 ∧ 0 ≤ j + 1 ∧ j + 1 ≤ 2 ∧ j + 1 ≤ 3",
                 "<span class=\"nm\" data-def=\"c\">c</span>|<span class=\"nm\" data-def=\"Bj\">B</span><sub>j + 1</sub>AW<sup>i</sup>ψ⟩⟨⋯|"
                ],
                "prog": "<span class=\"nm\" data-def=\"RZZ\">R<sub>zz</sub>(2b<sub>j</sub>θ/N)</span>[q[j], q[j + 1]]",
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
                 "0 ≤ i ∧ i &lt; 2 ∧ 0 ≤ j + 1 ∧ j + 1 ≤ 2 ∧ j + 1 ≤ 3",
                 "<span class=\"nm\" data-def=\"c\">c</span>|<span class=\"nm\" data-def=\"Bj\">B</span><sub>j + 1</sub>AW<sup>i</sup>ψ⟩⟨⋯|"
                ],
                "post": [
                 "0 ≤ i ∧ i &lt; 2 ∧ 0 ≤ j ∧ j ≤ 2",
                 "<span class=\"nm\" data-def=\"c\">c</span>|<span class=\"nm\" data-def=\"Bj\">B</span><sub>j</sub>AW<sup>i</sup>ψ⟩⟨⋯|"
                ],
                "prog": "j := j + 1",
                "lines": [
                 11
                ],
                "marks": {
                 "pre": [
                  "0 ≤ i ∧ i &lt; 2 ∧ 0 ≤ <span class=\"sb\">j + 1</span> ∧ <span class=\"sb\">j + 1</span> ≤ 2 ∧ <span class=\"sb\">j + 1</span> ≤ 3",
                  "<span class=\"nm\" data-def=\"c\">c</span>|<span class=\"nm\" data-def=\"Bj\">B</span><sub><span class=\"sb\">j + 1</span></sub>AW<sup>i</sup>ψ⟩⟨⋯|"
                 ],
                 "post": [
                  "0 ≤ i ∧ i &lt; 2 ∧ 0 ≤ <span class=\"sbx\">j</span> ∧ <span class=\"sbx\">j</span> ≤ 2",
                  "<span class=\"nm\" data-def=\"c\">c</span>|<span class=\"nm\" data-def=\"Bj\">B</span><sub><span class=\"sbx\">j</span></sub>AW<sup>i</sup>ψ⟩⟨⋯|"
                 ],
                 "subst": "[<span class=\"sb\">j + 1</span>/<span class=\"sbx\">j</span>]"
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
               "0 ≤ i ∧ i &lt; 2 ∧ 0 ≤ j ∧ j ≤ 2 ∧ j &lt; 2 ∧ 2 − j = z1",
               "I"
              ],
              "post": [
               "2 − j &lt; z1",
               "I"
              ],
              "prog": "<span class=\"nm\" data-def=\"RZZ\">R<sub>zz</sub>(2b<sub>j</sub>θ/N)</span>[q[j], q[j + 1]]; j := j + 1",
              "lines": [
               10,
               11
              ],
              "kids": [
               {
                "id": "n13_ent",
                "rule": "Conseq",
                "status": "tested",
                "note": "classical: Z3; quantum: numeric only: 8-dimensional, 8 random samples in each of 2 classical state(s), floating point (lowest eigenvalue -3.3e-16)",
                "entail": true,
                "lhs": [
                 "0 ≤ i ∧ i &lt; 2 ∧ 0 ≤ j ∧ j ≤ 2 ∧ j &lt; 2 ∧ 2 − j = z1",
                 "I"
                ],
                "rhs": [
                 "2 − (j + 1) &lt; z1 ∧ j + 1 ≤ 3",
                 "<span class=\"nm\" data-def=\"RZZ\">R<sub>zz</sub>(2b<sub>j</sub>θ/N)</span>[q[j], q[j + 1]]<sup>†</sup>I<span class=\"nm\" data-def=\"RZZ\">R<sub>zz</sub>(2b<sub>j</sub>θ/N)</span>[q[j], q[j + 1]]"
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
                 "0 ≤ i ∧ i &lt; 2 ∧ 0 ≤ j ∧ j ≤ 2 ∧ j &lt; 2 ∧ 2 − j = z1",
                 ""
                ],
                "rhs": [
                 "Dist(q[j], q[j + 1])",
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
                 "2 − (j + 1) &lt; z1 ∧ j + 1 ≤ 3",
                 "<span class=\"nm\" data-def=\"RZZ\">R<sub>zz</sub>(2b<sub>j</sub>θ/N)</span>[q[j], q[j + 1]]<sup>†</sup>I<span class=\"nm\" data-def=\"RZZ\">R<sub>zz</sub>(2b<sub>j</sub>θ/N)</span>[q[j], q[j + 1]]"
                ],
                "post": [
                 "2 − (j + 1) &lt; z1 ∧ j + 1 ≤ 3",
                 "I"
                ],
                "prog": "<span class=\"nm\" data-def=\"RZZ\">R<sub>zz</sub>(2b<sub>j</sub>θ/N)</span>[q[j], q[j + 1]]",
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
                 "2 − (j + 1) &lt; z1 ∧ j + 1 ≤ 3",
                 "I"
                ],
                "post": [
                 "2 − j &lt; z1",
                 "I"
                ],
                "prog": "j := j + 1",
                "lines": [
                 11
                ],
                "marks": {
                 "pre": [
                  "2 − <span class=\"sb\">(j + 1)</span> &lt; z1 ∧ <span class=\"sb\">j + 1</span> ≤ 3",
                  "I"
                 ],
                 "post": [
                  "2 − <span class=\"sbx\">j</span> &lt; z1",
                  "I"
                 ],
                 "subst": "[<span class=\"sb\">j + 1</span>/<span class=\"sbx\">j</span>]"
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
               "0 ≤ i ∧ i &lt; 2 ∧ 0 ≤ j ∧ j ≤ 2",
               "I"
              ],
              "rhs": [
               "2 − j ≥ 0",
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
            "status": "tested",
            "note": "classical: Z3; quantum: numeric only: 8-dimensional, 8 random samples in each of 2 classical state(s), floating point (lowest eigenvalue 0.0e+00)",
            "entail": true,
            "lhs": [
             "0 ≤ i ∧ i &lt; 2 ∧ 0 ≤ j ∧ j ≤ 2 ∧ ¬(j &lt; 2)",
             "<span class=\"nm\" data-def=\"c\">c</span>|<span class=\"nm\" data-def=\"Bj\">B</span><sub>j</sub>AW<sup>i</sup>ψ⟩⟨⋯|"
            ],
            "rhs": [
             "0 ≤ i + 1 ∧ i + 1 ≤ 2",
             "<span class=\"nm\" data-def=\"c\">c</span>|<span class=\"nm\" data-def=\"W\">W</span><sup>i + 1</sup><span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨W<sup>i + 1</sup>ψ|"
            ],
            "lines": [],
            "kids": []
           }
          ]
         },
         {
          "id": "n2_ass",
          "rule": "Ass",
          "status": "rule",
          "note": "",
          "pre": [
           "0 ≤ i + 1 ∧ i + 1 ≤ 2",
           "<span class=\"nm\" data-def=\"c\">c</span>|<span class=\"nm\" data-def=\"W\">W</span><sup>i + 1</sup><span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨W<sup>i + 1</sup>ψ|"
          ],
          "post": [
           "0 ≤ i ∧ i ≤ 2",
           "<span class=\"nm\" data-def=\"c\">c</span>|<span class=\"nm\" data-def=\"W\">W</span><sup>i</sup><span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨W<sup>i</sup>ψ|"
          ],
          "prog": "i := i + 1",
          "lines": [
           13
          ],
          "marks": {
           "pre": [
            "0 ≤ <span class=\"sb\">i + 1</span> ∧ <span class=\"sb\">i + 1</span> ≤ 2",
            "<span class=\"nm\" data-def=\"c\">c</span>|<span class=\"nm\" data-def=\"W\">W</span><sup><span class=\"sb\">i + 1</span></sup><span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨W<sup><span class=\"sb\">i + 1</span></sup>ψ|"
           ],
           "post": [
            "0 ≤ <span class=\"sbx\">i</span> ∧ <span class=\"sbx\">i</span> ≤ 2",
            "<span class=\"nm\" data-def=\"c\">c</span>|<span class=\"nm\" data-def=\"W\">W</span><sup><span class=\"sbx\">i</span></sup><span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨W<sup><span class=\"sbx\">i</span></sup>ψ|"
           ],
           "subst": "[<span class=\"sb\">i + 1</span>/<span class=\"sbx\">i</span>]"
          },
          "kids": []
         }
        ]
       },
       {
        "id": "n73_seqconseq",
        "rule": "Seq + Conseq",
        "status": "rule",
        "note": "",
        "pre": [
         "0 ≤ i ∧ i ≤ 2 ∧ i &lt; 2 ∧ 2 − i = z3",
         "I"
        ],
        "post": [
         "2 − i &lt; z3",
         "I"
        ],
        "prog": "j := 0; <b>while</b> j &lt; 3 <b>do</b> <span class=\"sub\"><span class=\"nm\" data-def=\"RX\">R<sub>x</sub>(2a<sub>j</sub>θ/N)</span>[q[j]]; j := j + 1</span> <b>od</b>; j := 0; <b>while</b> j &lt; 2 <b>do</b> <span class=\"sub\"><span class=\"nm\" data-def=\"RZZ\">R<sub>zz</sub>(2b<sub>j</sub>θ/N)</span>[q[j], q[j + 1]]; j := j + 1</span> <b>od</b>; i := i + 1",
        "lines": [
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
         13
        ],
        "kids": [
         {
          "id": "n72_ent",
          "rule": "Conseq",
          "status": "checked",
          "note": "classical: Z3; quantum: same predicate",
          "entail": true,
          "lhs": [
           "0 ≤ i ∧ i ≤ 2 ∧ i &lt; 2 ∧ 2 − i = z3",
           "I"
          ],
          "rhs": [
           "0 ≤ i ∧ i &lt; 2 ∧ 0 ≤ 0 ∧ 0 ≤ 3 ∧ 0 ≤ 2 ∧ 2 − (i + 1) &lt; z3 ∧ i + 1 ≤ 2",
           "I"
          ],
          "lines": [],
          "kids": []
         },
         {
          "id": "n70_ass",
          "rule": "Ass",
          "status": "rule",
          "note": "",
          "pre": [
           "0 ≤ i ∧ i &lt; 2 ∧ 0 ≤ 0 ∧ 0 ≤ 3 ∧ 0 ≤ 2 ∧ 2 − (i + 1) &lt; z3 ∧ i + 1 ≤ 2",
           "I"
          ],
          "post": [
           "0 ≤ i ∧ i &lt; 2 ∧ 0 ≤ j ∧ j ≤ 3 ∧ 0 ≤ 0 ∧ 0 ≤ 2 ∧ 2 − (i + 1) &lt; z3 ∧ i + 1 ≤ 2",
           "I"
          ],
          "prog": "j := 0",
          "lines": [
           3
          ],
          "marks": {
           "pre": [
            "0 ≤ i ∧ i &lt; 2 ∧ 0 ≤ <span class=\"sb\">0</span> ∧ <span class=\"sb\">0</span> ≤ 3 ∧ 0 ≤ 0 ∧ 0 ≤ 2 ∧ 2 − (i + 1) &lt; z3 ∧ i + 1 ≤ 2",
            "I"
           ],
           "post": [
            "0 ≤ i ∧ i &lt; 2 ∧ 0 ≤ <span class=\"sbx\">j</span> ∧ <span class=\"sbx\">j</span> ≤ 3 ∧ 0 ≤ 0 ∧ 0 ≤ 2 ∧ 2 − (i + 1) &lt; z3 ∧ i + 1 ≤ 2",
            "I"
           ],
           "subst": "[<span class=\"sb\">0</span>/<span class=\"sbx\">j</span>]"
          },
          "kids": []
         },
         {
          "id": "n69_conseq",
          "rule": "Conseq",
          "status": "rule",
          "note": "",
          "pre": [
           "0 ≤ i ∧ i &lt; 2 ∧ 0 ≤ j ∧ j ≤ 3 ∧ 0 ≤ 0 ∧ 0 ≤ 2 ∧ 2 − (i + 1) &lt; z3 ∧ i + 1 ≤ 2",
           "I"
          ],
          "post": [
           "0 ≤ i ∧ i &lt; 2 ∧ 0 ≤ 0 ∧ 0 ≤ 2 ∧ 2 − (i + 1) &lt; z3 ∧ i + 1 ≤ 2",
           "I"
          ],
          "prog": "<b>while</b> j &lt; 3 <b>do</b> <span class=\"sub\"><span class=\"nm\" data-def=\"RX\">R<sub>x</sub>(2a<sub>j</sub>θ/N)</span>[q[j]]; j := j + 1</span> <b>od</b>",
          "lines": [
           4,
           5,
           6,
           7
          ],
          "kids": [
           {
            "id": "n67_looptot",
            "rule": "Loop-tot",
            "status": "rule",
            "note": "",
            "pre": [
             "0 ≤ i ∧ i &lt; 2 ∧ 0 ≤ j ∧ j ≤ 3 ∧ 0 ≤ 0 ∧ 0 ≤ 2 ∧ 2 − (i + 1) &lt; z3 ∧ i + 1 ≤ 2",
             "I"
            ],
            "post": [
             "0 ≤ i ∧ i &lt; 2 ∧ 0 ≤ j ∧ j ≤ 3 ∧ 0 ≤ 0 ∧ 0 ≤ 2 ∧ 2 − (i + 1) &lt; z3 ∧ i + 1 ≤ 2 ∧ ¬(j &lt; 3)",
             "I"
            ],
            "prog": "<b>while</b> j &lt; 3 <b>do</b> <span class=\"sub\"><span class=\"nm\" data-def=\"RX\">R<sub>x</sub>(2a<sub>j</sub>θ/N)</span>[q[j]]; j := j + 1</span> <b>od</b>",
            "lines": [
             4,
             5,
             6,
             7
            ],
            "kids": [
             {
              "id": "n60_seqconseq",
              "rule": "Seq + Conseq",
              "status": "rule",
              "note": "",
              "pre": [
               "0 ≤ i ∧ i &lt; 2 ∧ 0 ≤ j ∧ j ≤ 3 ∧ 0 ≤ 0 ∧ 0 ≤ 2 ∧ 2 − (i + 1) &lt; z3 ∧ i + 1 ≤ 2 ∧ j &lt; 3",
               "I"
              ],
              "post": [
               "0 ≤ i ∧ i &lt; 2 ∧ 0 ≤ j ∧ j ≤ 3 ∧ 0 ≤ 0 ∧ 0 ≤ 2 ∧ 2 − (i + 1) &lt; z3 ∧ i + 1 ≤ 2",
               "I"
              ],
              "prog": "<span class=\"nm\" data-def=\"RX\">R<sub>x</sub>(2a<sub>j</sub>θ/N)</span>[q[j]]; j := j + 1",
              "lines": [
               5,
               6
              ],
              "kids": [
               {
                "id": "n59_ent",
                "rule": "Conseq",
                "status": "tested",
                "note": "classical: Z3; quantum: numeric only: 8-dimensional, 8 random samples in each of 3 classical state(s), floating point (lowest eigenvalue -1.1e-16)",
                "entail": true,
                "lhs": [
                 "0 ≤ i ∧ i &lt; 2 ∧ 0 ≤ j ∧ j ≤ 3 ∧ 0 ≤ 0 ∧ 0 ≤ 2 ∧ 2 − (i + 1) &lt; z3 ∧ i + 1 ≤ 2 ∧ j &lt; 3",
                 "I"
                ],
                "rhs": [
                 "0 ≤ i ∧ i &lt; 2 ∧ 0 ≤ j + 1 ∧ j + 1 ≤ 3 ∧ 0 ≤ 0 ∧ 0 ≤ 2 ∧ 2 − (i + 1) &lt; z3 ∧ i + 1 ≤ 2",
                 "<span class=\"nm\" data-def=\"RX\">R<sub>x</sub>(2a<sub>j</sub>θ/N)</span>[q[j]]<sup>†</sup>I<span class=\"nm\" data-def=\"RX\">R<sub>x</sub>(2a<sub>j</sub>θ/N)</span>[q[j]]"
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
                 "0 ≤ i ∧ i &lt; 2 ∧ 0 ≤ j + 1 ∧ j + 1 ≤ 3 ∧ 0 ≤ 0 ∧ 0 ≤ 2 ∧ 2 − (i + 1) &lt; z3 ∧ i + 1 ≤ 2",
                 "<span class=\"nm\" data-def=\"RX\">R<sub>x</sub>(2a<sub>j</sub>θ/N)</span>[q[j]]<sup>†</sup>I<span class=\"nm\" data-def=\"RX\">R<sub>x</sub>(2a<sub>j</sub>θ/N)</span>[q[j]]"
                ],
                "post": [
                 "0 ≤ i ∧ i &lt; 2 ∧ 0 ≤ j + 1 ∧ j + 1 ≤ 3 ∧ 0 ≤ 0 ∧ 0 ≤ 2 ∧ 2 − (i + 1) &lt; z3 ∧ i + 1 ≤ 2",
                 "I"
                ],
                "prog": "<span class=\"nm\" data-def=\"RX\">R<sub>x</sub>(2a<sub>j</sub>θ/N)</span>[q[j]]",
                "lines": [
                 5
                ],
                "kids": []
               },
               {
                "id": "n56_ass",
                "rule": "Ass",
                "status": "rule",
                "note": "",
                "pre": [
                 "0 ≤ i ∧ i &lt; 2 ∧ 0 ≤ j + 1 ∧ j + 1 ≤ 3 ∧ 0 ≤ 0 ∧ 0 ≤ 2 ∧ 2 − (i + 1) &lt; z3 ∧ i + 1 ≤ 2",
                 "I"
                ],
                "post": [
                 "0 ≤ i ∧ i &lt; 2 ∧ 0 ≤ j ∧ j ≤ 3 ∧ 0 ≤ 0 ∧ 0 ≤ 2 ∧ 2 − (i + 1) &lt; z3 ∧ i + 1 ≤ 2",
                 "I"
                ],
                "prog": "j := j + 1",
                "lines": [
                 6
                ],
                "marks": {
                 "pre": [
                  "0 ≤ i ∧ i &lt; 2 ∧ 0 ≤ <span class=\"sb\">j + 1</span> ∧ <span class=\"sb\">j + 1</span> ≤ 3 ∧ 0 ≤ 0 ∧ 0 ≤ 2 ∧ 2 − (i + 1) &lt; z3 ∧ i + 1 ≤ 2",
                  "I"
                 ],
                 "post": [
                  "0 ≤ i ∧ i &lt; 2 ∧ 0 ≤ <span class=\"sbx\">j</span> ∧ <span class=\"sbx\">j</span> ≤ 3 ∧ 0 ≤ 0 ∧ 0 ≤ 2 ∧ 2 − (i + 1) &lt; z3 ∧ i + 1 ≤ 2",
                  "I"
                 ],
                 "subst": "[<span class=\"sb\">j + 1</span>/<span class=\"sbx\">j</span>]"
                },
                "kids": []
               }
              ]
             },
             {
              "id": "n65_seqconseq",
              "rule": "Seq + Conseq",
              "status": "rule",
              "note": "",
              "pre": [
               "0 ≤ i ∧ i &lt; 2 ∧ 0 ≤ j ∧ j ≤ 3 ∧ 0 ≤ 0 ∧ 0 ≤ 2 ∧ 2 − (i + 1) &lt; z3 ∧ i + 1 ≤ 2 ∧ j &lt; 3 ∧ 3 − j = z5",
               "I"
              ],
              "post": [
               "3 − j &lt; z5",
               "I"
              ],
              "prog": "<span class=\"nm\" data-def=\"RX\">R<sub>x</sub>(2a<sub>j</sub>θ/N)</span>[q[j]]; j := j + 1",
              "lines": [
               5,
               6
              ],
              "kids": [
               {
                "id": "n64_ent",
                "rule": "Conseq",
                "status": "tested",
                "note": "classical: Z3; quantum: numeric only: 8-dimensional, 8 random samples in each of 3 classical state(s), floating point (lowest eigenvalue -1.1e-16)",
                "entail": true,
                "lhs": [
                 "0 ≤ i ∧ i &lt; 2 ∧ 0 ≤ j ∧ j ≤ 3 ∧ 0 ≤ 0 ∧ 0 ≤ 2 ∧ 2 − (i + 1) &lt; z3 ∧ i + 1 ≤ 2 ∧ j &lt; 3 ∧ 3 − j = z5",
                 "I"
                ],
                "rhs": [
                 "3 − (j + 1) &lt; z5 ∧ j + 1 ≤ 3",
                 "<span class=\"nm\" data-def=\"RX\">R<sub>x</sub>(2a<sub>j</sub>θ/N)</span>[q[j]]<sup>†</sup>I<span class=\"nm\" data-def=\"RX\">R<sub>x</sub>(2a<sub>j</sub>θ/N)</span>[q[j]]"
                ],
                "lines": [],
                "kids": []
               },
               {
                "id": "n62_uni",
                "rule": "Uni",
                "status": "rule",
                "note": "",
                "pre": [
                 "3 − (j + 1) &lt; z5 ∧ j + 1 ≤ 3",
                 "<span class=\"nm\" data-def=\"RX\">R<sub>x</sub>(2a<sub>j</sub>θ/N)</span>[q[j]]<sup>†</sup>I<span class=\"nm\" data-def=\"RX\">R<sub>x</sub>(2a<sub>j</sub>θ/N)</span>[q[j]]"
                ],
                "post": [
                 "3 − (j + 1) &lt; z5 ∧ j + 1 ≤ 3",
                 "I"
                ],
                "prog": "<span class=\"nm\" data-def=\"RX\">R<sub>x</sub>(2a<sub>j</sub>θ/N)</span>[q[j]]",
                "lines": [
                 5
                ],
                "kids": []
               },
               {
                "id": "n61_ass",
                "rule": "Ass",
                "status": "rule",
                "note": "",
                "pre": [
                 "3 − (j + 1) &lt; z5 ∧ j + 1 ≤ 3",
                 "I"
                ],
                "post": [
                 "3 − j &lt; z5",
                 "I"
                ],
                "prog": "j := j + 1",
                "lines": [
                 6
                ],
                "marks": {
                 "pre": [
                  "3 − <span class=\"sb\">(j + 1)</span> &lt; z5 ∧ <span class=\"sb\">j + 1</span> ≤ 3",
                  "I"
                 ],
                 "post": [
                  "3 − <span class=\"sbx\">j</span> &lt; z5",
                  "I"
                 ],
                 "subst": "[<span class=\"sb\">j + 1</span>/<span class=\"sbx\">j</span>]"
                },
                "kids": []
               }
              ]
             },
             {
              "id": "n66_ent",
              "rule": "arith",
              "status": "checked",
              "note": "classical: Z3; quantum: same predicate",
              "entail": true,
              "lhs": [
               "0 ≤ i ∧ i &lt; 2 ∧ 0 ≤ j ∧ j ≤ 3 ∧ 0 ≤ 0 ∧ 0 ≤ 2 ∧ 2 − (i + 1) &lt; z3 ∧ i + 1 ≤ 2",
               "I"
              ],
              "rhs": [
               "3 − j ≥ 0",
               "I"
              ],
              "lines": [],
              "kids": []
             }
            ]
           },
           {
            "id": "n68_ent",
            "rule": "Conseq",
            "status": "checked",
            "note": "classical: Z3; quantum: same predicate",
            "entail": true,
            "lhs": [
             "0 ≤ i ∧ i &lt; 2 ∧ 0 ≤ j ∧ j ≤ 3 ∧ 0 ≤ 0 ∧ 0 ≤ 2 ∧ 2 − (i + 1) &lt; z3 ∧ i + 1 ≤ 2 ∧ ¬(j &lt; 3)",
             "I"
            ],
            "rhs": [
             "0 ≤ i ∧ i &lt; 2 ∧ 0 ≤ 0 ∧ 0 ≤ 2 ∧ 2 − (i + 1) &lt; z3 ∧ i + 1 ≤ 2",
             "I"
            ],
            "lines": [],
            "kids": []
           }
          ]
         },
         {
          "id": "n55_ass",
          "rule": "Ass",
          "status": "rule",
          "note": "",
          "pre": [
           "0 ≤ i ∧ i &lt; 2 ∧ 0 ≤ 0 ∧ 0 ≤ 2 ∧ 2 − (i + 1) &lt; z3 ∧ i + 1 ≤ 2",
           "I"
          ],
          "post": [
           "0 ≤ i ∧ i &lt; 2 ∧ 0 ≤ j ∧ j ≤ 2 ∧ 2 − (i + 1) &lt; z3 ∧ i + 1 ≤ 2",
           "I"
          ],
          "prog": "j := 0",
          "lines": [
           8
          ],
          "marks": {
           "pre": [
            "0 ≤ i ∧ i &lt; 2 ∧ 0 ≤ <span class=\"sb\">0</span> ∧ <span class=\"sb\">0</span> ≤ 2 ∧ 2 − (i + 1) &lt; z3 ∧ i + 1 ≤ 2",
            "I"
           ],
           "post": [
            "0 ≤ i ∧ i &lt; 2 ∧ 0 ≤ <span class=\"sbx\">j</span> ∧ <span class=\"sbx\">j</span> ≤ 2 ∧ 2 − (i + 1) &lt; z3 ∧ i + 1 ≤ 2",
            "I"
           ],
           "subst": "[<span class=\"sb\">0</span>/<span class=\"sbx\">j</span>]"
          },
          "kids": []
         },
         {
          "id": "n54_conseq",
          "rule": "Conseq",
          "status": "rule",
          "note": "",
          "pre": [
           "0 ≤ i ∧ i &lt; 2 ∧ 0 ≤ j ∧ j ≤ 2 ∧ 2 − (i + 1) &lt; z3 ∧ i + 1 ≤ 2",
           "I"
          ],
          "post": [
           "2 − (i + 1) &lt; z3 ∧ i + 1 ≤ 2",
           "I"
          ],
          "prog": "<b>while</b> j &lt; 2 <b>do</b> <span class=\"sub\"><span class=\"nm\" data-def=\"RZZ\">R<sub>zz</sub>(2b<sub>j</sub>θ/N)</span>[q[j], q[j + 1]]; j := j + 1</span> <b>od</b>",
          "lines": [
           9,
           10,
           11,
           12
          ],
          "kids": [
           {
            "id": "n52_looptot",
            "rule": "Loop-tot",
            "status": "rule",
            "note": "",
            "pre": [
             "0 ≤ i ∧ i &lt; 2 ∧ 0 ≤ j ∧ j ≤ 2 ∧ 2 − (i + 1) &lt; z3 ∧ i + 1 ≤ 2",
             "I"
            ],
            "post": [
             "0 ≤ i ∧ i &lt; 2 ∧ 0 ≤ j ∧ j ≤ 2 ∧ 2 − (i + 1) &lt; z3 ∧ i + 1 ≤ 2 ∧ ¬(j &lt; 2)",
             "I"
            ],
            "prog": "<b>while</b> j &lt; 2 <b>do</b> <span class=\"sub\"><span class=\"nm\" data-def=\"RZZ\">R<sub>zz</sub>(2b<sub>j</sub>θ/N)</span>[q[j], q[j + 1]]; j := j + 1</span> <b>od</b>",
            "lines": [
             9,
             10,
             11,
             12
            ],
            "kids": [
             {
              "id": "n44_seqconseq",
              "rule": "Seq + Conseq",
              "status": "rule",
              "note": "",
              "pre": [
               "0 ≤ i ∧ i &lt; 2 ∧ 0 ≤ j ∧ j ≤ 2 ∧ 2 − (i + 1) &lt; z3 ∧ i + 1 ≤ 2 ∧ j &lt; 2",
               "I"
              ],
              "post": [
               "0 ≤ i ∧ i &lt; 2 ∧ 0 ≤ j ∧ j ≤ 2 ∧ 2 − (i + 1) &lt; z3 ∧ i + 1 ≤ 2",
               "I"
              ],
              "prog": "<span class=\"nm\" data-def=\"RZZ\">R<sub>zz</sub>(2b<sub>j</sub>θ/N)</span>[q[j], q[j + 1]]; j := j + 1",
              "lines": [
               10,
               11
              ],
              "kids": [
               {
                "id": "n43_ent",
                "rule": "Conseq",
                "status": "tested",
                "note": "classical: Z3; quantum: numeric only: 8-dimensional, 8 random samples in each of 2 classical state(s), floating point (lowest eigenvalue -2.2e-16)",
                "entail": true,
                "lhs": [
                 "0 ≤ i ∧ i &lt; 2 ∧ 0 ≤ j ∧ j ≤ 2 ∧ 2 − (i + 1) &lt; z3 ∧ i + 1 ≤ 2 ∧ j &lt; 2",
                 "I"
                ],
                "rhs": [
                 "0 ≤ i ∧ i &lt; 2 ∧ 0 ≤ j + 1 ∧ j + 1 ≤ 2 ∧ 2 − (i + 1) &lt; z3 ∧ i + 1 ≤ 2 ∧ j + 1 ≤ 3",
                 "<span class=\"nm\" data-def=\"RZZ\">R<sub>zz</sub>(2b<sub>j</sub>θ/N)</span>[q[j], q[j + 1]]<sup>†</sup>I<span class=\"nm\" data-def=\"RZZ\">R<sub>zz</sub>(2b<sub>j</sub>θ/N)</span>[q[j], q[j + 1]]"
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
                 "0 ≤ i ∧ i &lt; 2 ∧ 0 ≤ j ∧ j ≤ 2 ∧ 2 − (i + 1) &lt; z3 ∧ i + 1 ≤ 2 ∧ j &lt; 2",
                 ""
                ],
                "rhs": [
                 "Dist(q[j], q[j + 1])",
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
                 "0 ≤ i ∧ i &lt; 2 ∧ 0 ≤ j + 1 ∧ j + 1 ≤ 2 ∧ 2 − (i + 1) &lt; z3 ∧ i + 1 ≤ 2 ∧ j + 1 ≤ 3",
                 "<span class=\"nm\" data-def=\"RZZ\">R<sub>zz</sub>(2b<sub>j</sub>θ/N)</span>[q[j], q[j + 1]]<sup>†</sup>I<span class=\"nm\" data-def=\"RZZ\">R<sub>zz</sub>(2b<sub>j</sub>θ/N)</span>[q[j], q[j + 1]]"
                ],
                "post": [
                 "0 ≤ i ∧ i &lt; 2 ∧ 0 ≤ j + 1 ∧ j + 1 ≤ 2 ∧ 2 − (i + 1) &lt; z3 ∧ i + 1 ≤ 2 ∧ j + 1 ≤ 3",
                 "I"
                ],
                "prog": "<span class=\"nm\" data-def=\"RZZ\">R<sub>zz</sub>(2b<sub>j</sub>θ/N)</span>[q[j], q[j + 1]]",
                "lines": [
                 10
                ],
                "kids": []
               },
               {
                "id": "n39_ass",
                "rule": "Ass",
                "status": "rule",
                "note": "",
                "pre": [
                 "0 ≤ i ∧ i &lt; 2 ∧ 0 ≤ j + 1 ∧ j + 1 ≤ 2 ∧ 2 − (i + 1) &lt; z3 ∧ i + 1 ≤ 2 ∧ j + 1 ≤ 3",
                 "I"
                ],
                "post": [
                 "0 ≤ i ∧ i &lt; 2 ∧ 0 ≤ j ∧ j ≤ 2 ∧ 2 − (i + 1) &lt; z3 ∧ i + 1 ≤ 2",
                 "I"
                ],
                "prog": "j := j + 1",
                "lines": [
                 11
                ],
                "marks": {
                 "pre": [
                  "0 ≤ i ∧ i &lt; 2 ∧ 0 ≤ <span class=\"sb\">j + 1</span> ∧ <span class=\"sb\">j + 1</span> ≤ 2 ∧ 2 − (i + 1) &lt; z3 ∧ i + 1 ≤ 2 ∧ <span class=\"sb\">j + 1</span> ≤ 3",
                  "I"
                 ],
                 "post": [
                  "0 ≤ i ∧ i &lt; 2 ∧ 0 ≤ <span class=\"sbx\">j</span> ∧ <span class=\"sbx\">j</span> ≤ 2 ∧ 2 − (i + 1) &lt; z3 ∧ i + 1 ≤ 2",
                  "I"
                 ],
                 "subst": "[<span class=\"sb\">j + 1</span>/<span class=\"sbx\">j</span>]"
                },
                "kids": []
               }
              ]
             },
             {
              "id": "n50_seqconseq",
              "rule": "Seq + Conseq",
              "status": "rule",
              "note": "",
              "pre": [
               "0 ≤ i ∧ i &lt; 2 ∧ 0 ≤ j ∧ j ≤ 2 ∧ 2 − (i + 1) &lt; z3 ∧ i + 1 ≤ 2 ∧ j &lt; 2 ∧ 2 − j = z4",
               "I"
              ],
              "post": [
               "2 − j &lt; z4",
               "I"
              ],
              "prog": "<span class=\"nm\" data-def=\"RZZ\">R<sub>zz</sub>(2b<sub>j</sub>θ/N)</span>[q[j], q[j + 1]]; j := j + 1",
              "lines": [
               10,
               11
              ],
              "kids": [
               {
                "id": "n49_ent",
                "rule": "Conseq",
                "status": "tested",
                "note": "classical: Z3; quantum: numeric only: 8-dimensional, 8 random samples in each of 2 classical state(s), floating point (lowest eigenvalue -3.3e-16)",
                "entail": true,
                "lhs": [
                 "0 ≤ i ∧ i &lt; 2 ∧ 0 ≤ j ∧ j ≤ 2 ∧ 2 − (i + 1) &lt; z3 ∧ i + 1 ≤ 2 ∧ j &lt; 2 ∧ 2 − j = z4",
                 "I"
                ],
                "rhs": [
                 "2 − (j + 1) &lt; z4 ∧ j + 1 ≤ 3",
                 "<span class=\"nm\" data-def=\"RZZ\">R<sub>zz</sub>(2b<sub>j</sub>θ/N)</span>[q[j], q[j + 1]]<sup>†</sup>I<span class=\"nm\" data-def=\"RZZ\">R<sub>zz</sub>(2b<sub>j</sub>θ/N)</span>[q[j], q[j + 1]]"
                ],
                "lines": [],
                "kids": []
               },
               {
                "id": "n48_dist",
                "rule": "Dist",
                "status": "checked",
                "note": "different qubits: Z3",
                "entail": true,
                "lhs": [
                 "0 ≤ i ∧ i &lt; 2 ∧ 0 ≤ j ∧ j ≤ 2 ∧ 2 − (i + 1) &lt; z3 ∧ i + 1 ≤ 2 ∧ j &lt; 2 ∧ 2 − j = z4",
                 ""
                ],
                "rhs": [
                 "Dist(q[j], q[j + 1])",
                 ""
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
                 "2 − (j + 1) &lt; z4 ∧ j + 1 ≤ 3",
                 "<span class=\"nm\" data-def=\"RZZ\">R<sub>zz</sub>(2b<sub>j</sub>θ/N)</span>[q[j], q[j + 1]]<sup>†</sup>I<span class=\"nm\" data-def=\"RZZ\">R<sub>zz</sub>(2b<sub>j</sub>θ/N)</span>[q[j], q[j + 1]]"
                ],
                "post": [
                 "2 − (j + 1) &lt; z4 ∧ j + 1 ≤ 3",
                 "I"
                ],
                "prog": "<span class=\"nm\" data-def=\"RZZ\">R<sub>zz</sub>(2b<sub>j</sub>θ/N)</span>[q[j], q[j + 1]]",
                "lines": [
                 10
                ],
                "kids": []
               },
               {
                "id": "n45_ass",
                "rule": "Ass",
                "status": "rule",
                "note": "",
                "pre": [
                 "2 − (j + 1) &lt; z4 ∧ j + 1 ≤ 3",
                 "I"
                ],
                "post": [
                 "2 − j &lt; z4",
                 "I"
                ],
                "prog": "j := j + 1",
                "lines": [
                 11
                ],
                "marks": {
                 "pre": [
                  "2 − <span class=\"sb\">(j + 1)</span> &lt; z4 ∧ <span class=\"sb\">j + 1</span> ≤ 3",
                  "I"
                 ],
                 "post": [
                  "2 − <span class=\"sbx\">j</span> &lt; z4",
                  "I"
                 ],
                 "subst": "[<span class=\"sb\">j + 1</span>/<span class=\"sbx\">j</span>]"
                },
                "kids": []
               }
              ]
             },
             {
              "id": "n51_ent",
              "rule": "arith",
              "status": "checked",
              "note": "classical: Z3; quantum: same predicate",
              "entail": true,
              "lhs": [
               "0 ≤ i ∧ i &lt; 2 ∧ 0 ≤ j ∧ j ≤ 2 ∧ 2 − (i + 1) &lt; z3 ∧ i + 1 ≤ 2",
               "I"
              ],
              "rhs": [
               "2 − j ≥ 0",
               "I"
              ],
              "lines": [],
              "kids": []
             }
            ]
           },
           {
            "id": "n53_ent",
            "rule": "Conseq",
            "status": "checked",
            "note": "classical: Z3; quantum: same predicate",
            "entail": true,
            "lhs": [
             "0 ≤ i ∧ i &lt; 2 ∧ 0 ≤ j ∧ j ≤ 2 ∧ 2 − (i + 1) &lt; z3 ∧ i + 1 ≤ 2 ∧ ¬(j &lt; 2)",
             "I"
            ],
            "rhs": [
             "2 − (i + 1) &lt; z3 ∧ i + 1 ≤ 2",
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
           "2 − (i + 1) &lt; z3 ∧ i + 1 ≤ 2",
           "I"
          ],
          "post": [
           "2 − i &lt; z3",
           "I"
          ],
          "prog": "i := i + 1",
          "lines": [
           13
          ],
          "marks": {
           "pre": [
            "2 − <span class=\"sb\">(i + 1)</span> &lt; z3 ∧ <span class=\"sb\">i + 1</span> ≤ 2",
            "I"
           ],
           "post": [
            "2 − <span class=\"sbx\">i</span> &lt; z3",
            "I"
           ],
           "subst": "[<span class=\"sb\">i + 1</span>/<span class=\"sbx\">i</span>]"
          },
          "kids": []
         }
        ]
       },
       {
        "id": "n74_ent",
        "rule": "arith",
        "status": "checked",
        "note": "classical: Z3; quantum: same predicate",
        "entail": true,
        "lhs": [
         "0 ≤ i ∧ i ≤ 2",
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
      "id": "n76_ent",
      "rule": "Conseq",
      "status": "tested",
      "note": "classical: Z3; quantum: numeric only: 8-dimensional, 8 random samples in each of 1 classical state(s), floating point (lowest eigenvalue 0.0e+00)",
      "entail": true,
      "lhs": [
       "0 ≤ i ∧ i ≤ 2 ∧ ¬(i &lt; 2)",
       "<span class=\"nm\" data-def=\"c\">c</span>|<span class=\"nm\" data-def=\"W\">W</span><sup>i</sup><span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨W<sup>i</sup>ψ|"
      ],
      "rhs": [
       "true",
       "<span class=\"nm\" data-def=\"c\">c</span>|<span class=\"nm\" data-def=\"W\">W</span><sup>N</sup><span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨W<sup>N</sup>ψ|"
      ],
      "lines": [],
      "kids": []
     }
    ]
   },
   {
    "id": "n1_ent",
    "rule": "Conseq",
    "status": "tested",
    "note": "classical: Z3; quantum: numeric only: 8-dimensional, 8 random samples in each of 1 classical state(s), floating point (lowest eigenvalue 0.0e+00)",
    "entail": true,
    "lhs": [
     "true",
     "<span class=\"nm\" data-def=\"c\">c</span>|<span class=\"nm\" data-def=\"W\">W</span><sup>N</sup><span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨W<sup>N</sup>ψ|"
    ],
    "rhs": [
     "true",
     "<span class=\"nm\" data-def=\"c\">c</span>(|<span class=\"nm\" data-def=\"U\">U<sub>θ</sub></span><span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨U<sub>θ</sub>ψ| + <span class=\"nm\" data-def=\"eps\">ε</span>I)"
    ],
    "lines": [],
    "kids": []
   }
  ]
 },
 "counts": {
  "rule": 44,
  "tested": 14,
  "checked": 12
 },
 "matrixNotes": [
  "Predicate PF: Hermitian, positive semidefinite and at most I only tested on random samples (numeric evidence), 8 samples.",
  "Predicate Post: Hermitian, positive semidefinite and at most I only tested on random samples (numeric evidence), 8 samples.",
  "Predicate Pre: Hermitian, positive semidefinite and at most I only tested on random samples (numeric evidence), 8 samples.",
  "Predicate S: Hermitian, positive semidefinite and at most I only tested on random samples (numeric evidence), 8 samples, for S(0), S(1), S(2).",
  "Predicate SX: Hermitian, positive semidefinite and at most I only tested on random samples (numeric evidence), 8 samples, for SX(0, 0), SX(0, 1), SX(0, 2), SX(0, 3) and 4 more.",
  "Predicate SZ: Hermitian, positive semidefinite and at most I only tested on random samples (numeric evidence), 8 samples, for SZ(0, 0), SZ(0, 1), SZ(0, 2), SZ(1, 0) and 2 more.",
  "Gate RX: unitary only tested on random samples (numeric evidence), 8 samples, for RX(0), RX(1), RX(2).",
  "Gate RZZ: unitary only tested on random samples (numeric evidence), 8 samples, for RZZ(0), RZZ(1).",
  "Γ column: the rule for each gate is chosen on random samples of its matrix, so the loci and types are tested, not proved."
 ],
 "states": {
  "pre": {
   "q[0],q[1],q[2]": "|<span class=\"nm\" data-def=\"psi\">ψ</span>⟩"
  },
  "1": {
   "q[0],q[1],q[2]": "|<span class=\"nm\" data-def=\"psi\">ψ</span>⟩"
  },
  "2": {
   "q[0],q[1],q[2]": "|<span class=\"nm\" data-def=\"psi\">ψ</span>⟩"
  },
  "3": {
   "q[0],q[1],q[2]": "|<span class=\"nm\" data-def=\"psi\">ψ</span>⟩"
  },
  "4": {
   "q[0],q[1],q[2]": "|<span class=\"nm\" data-def=\"psi\">ψ</span>⟩"
  },
  "5": {
   "q[0],q[1],q[2]": "<span class=\"nm\" data-def=\"Aj\">A<sub>1</sub></span>|<span class=\"nm\" data-def=\"psi\">ψ</span>⟩"
  },
  "6": {
   "q[0],q[1],q[2]": "<span class=\"nm\" data-def=\"Aj\">A<sub>1</sub></span>|<span class=\"nm\" data-def=\"psi\">ψ</span>⟩"
  },
  "7": {
   "q[0],q[1],q[2]": "<span class=\"nm\" data-def=\"Aj\">A</span>|<span class=\"nm\" data-def=\"psi\">ψ</span>⟩"
  },
  "8": {
   "q[0],q[1],q[2]": "<span class=\"nm\" data-def=\"Aj\">A</span>|<span class=\"nm\" data-def=\"psi\">ψ</span>⟩"
  },
  "9": {
   "q[0],q[1],q[2]": "<span class=\"nm\" data-def=\"Aj\">A</span>|<span class=\"nm\" data-def=\"psi\">ψ</span>⟩"
  },
  "10": {
   "q[0],q[1],q[2]": "<span class=\"nm\" data-def=\"Bj\">B<sub>1</sub></span><span class=\"nm\" data-def=\"Aj\">A</span>|<span class=\"nm\" data-def=\"psi\">ψ</span>⟩"
  },
  "11": {
   "q[0],q[1],q[2]": "<span class=\"nm\" data-def=\"Bj\">B<sub>1</sub></span><span class=\"nm\" data-def=\"Aj\">A</span>|<span class=\"nm\" data-def=\"psi\">ψ</span>⟩"
  },
  "12": {
   "q[0],q[1],q[2]": "<span class=\"nm\" data-def=\"W\">W</span>|<span class=\"nm\" data-def=\"psi\">ψ</span>⟩"
  },
  "13": {
   "q[0],q[1],q[2]": "<span class=\"nm\" data-def=\"W\">W</span>|<span class=\"nm\" data-def=\"psi\">ψ</span>⟩"
  },
  "14": {
   "q[0],q[1],q[2]": "<span class=\"nm\" data-def=\"W\">W</span>²|<span class=\"nm\" data-def=\"psi\">ψ</span>⟩"
  },
  "15": {
   "q[0],q[1],q[2]": "<span class=\"nm\" data-def=\"W\">W</span>²|<span class=\"nm\" data-def=\"psi\">ψ</span>⟩"
  },
  "post": {
   "q[0],q[1],q[2]": "<span class=\"nm\" data-def=\"W\">W</span>²|<span class=\"nm\" data-def=\"psi\">ψ</span>⟩"
  },
  "byEnv": {
   "5": [
    {
     "env": {
      "i": 0,
      "j": 0
     },
     "q[0],q[1],q[2]": "<span class=\"nm\" data-def=\"Aj\">A<sub>1</sub></span>|<span class=\"nm\" data-def=\"psi\">ψ</span>⟩"
    },
    {
     "env": {
      "i": 0,
      "j": 1
     },
     "q[0],q[1],q[2]": "<span class=\"nm\" data-def=\"Aj\">A<sub>2</sub></span>|<span class=\"nm\" data-def=\"psi\">ψ</span>⟩"
    },
    {
     "env": {
      "i": 0,
      "j": 2
     },
     "q[0],q[1],q[2]": "<span class=\"nm\" data-def=\"Aj\">A</span>|<span class=\"nm\" data-def=\"psi\">ψ</span>⟩"
    },
    {
     "env": {
      "i": 1,
      "j": 0
     },
     "q[0],q[1],q[2]": "<span class=\"nm\" data-def=\"Aj\">A<sub>1</sub></span><span class=\"nm\" data-def=\"W\">W</span>|<span class=\"nm\" data-def=\"psi\">ψ</span>⟩"
    },
    {
     "env": {
      "i": 1,
      "j": 1
     },
     "q[0],q[1],q[2]": "<span class=\"nm\" data-def=\"Aj\">A<sub>2</sub></span><span class=\"nm\" data-def=\"W\">W</span>|<span class=\"nm\" data-def=\"psi\">ψ</span>⟩"
    },
    {
     "env": {
      "i": 1,
      "j": 2
     },
     "q[0],q[1],q[2]": "<span class=\"nm\" data-def=\"Aj\">A</span><span class=\"nm\" data-def=\"W\">W</span>|<span class=\"nm\" data-def=\"psi\">ψ</span>⟩"
    }
   ],
   "10": [
    {
     "env": {
      "i": 0,
      "j": 0
     },
     "q[0],q[1],q[2]": "<span class=\"nm\" data-def=\"Bj\">B<sub>1</sub></span><span class=\"nm\" data-def=\"Aj\">A</span>|<span class=\"nm\" data-def=\"psi\">ψ</span>⟩"
    },
    {
     "env": {
      "i": 0,
      "j": 1
     },
     "q[0],q[1],q[2]": "<span class=\"nm\" data-def=\"W\">W</span>|<span class=\"nm\" data-def=\"psi\">ψ</span>⟩"
    },
    {
     "env": {
      "i": 1,
      "j": 0
     },
     "q[0],q[1],q[2]": "<span class=\"nm\" data-def=\"Bj\">B<sub>1</sub></span><span class=\"nm\" data-def=\"Aj\">A</span><span class=\"nm\" data-def=\"W\">W</span>|<span class=\"nm\" data-def=\"psi\">ψ</span>⟩"
    },
    {
     "env": {
      "i": 1,
      "j": 1
     },
     "q[0],q[1],q[2]": "<span class=\"nm\" data-def=\"W\">W</span>²|<span class=\"nm\" data-def=\"psi\">ψ</span>⟩"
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
       "q[2]"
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
       "q[2]"
      ],
      "EN",
      null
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
       "q[0]",
       "q[1]",
       "q[2]"
      ],
      "EN",
      null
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
       "q[0]",
       "q[1]",
       "q[2]"
      ],
      "EN",
      null
     ]
    ],
    "env": {
     "i": 0,
     "j": 0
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
       "q[2]"
      ],
      "EN",
      null
     ]
    ],
    "env": {
     "i": 0,
     "j": 0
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
       "q[2]"
      ],
      "EN",
      null
     ]
    ],
    "env": {
     "i": 0,
     "j": 0
    },
    "rule": [
     "G-One"
    ],
    "why": [
     "a one-qubit gate on q[0] leaves its EN locus as it is"
    ]
   },
   "6": {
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
     "i": 0,
     "j": 1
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
       "q[0]",
       "q[1]",
       "q[2]"
      ],
      "EN",
      null
     ]
    ],
    "env": {
     "i": 0,
     "j": 3
    }
   },
   "8": {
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
     "i": 0,
     "j": 0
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
       "q[0]",
       "q[1]",
       "q[2]"
      ],
      "EN",
      null
     ]
    ],
    "env": {
     "i": 0,
     "j": 0
    },
    "rule": [
     "T-While"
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
     "i": 0,
     "j": 0
    },
    "rule": [
     "G-Merge"
    ],
    "why": [
     "no case above applies to q[0], q[1], so their loci merge into one EN locus"
    ]
   },
   "11": {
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
     "i": 0,
     "j": 1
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
       "q[0]",
       "q[1]",
       "q[2]"
      ],
      "EN",
      null
     ]
    ],
    "env": {
     "i": 0,
     "j": 2
    }
   },
   "13": {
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
     "i": 1,
     "j": 2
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
       "q[0]",
       "q[1]",
       "q[2]"
      ],
      "EN",
      null
     ]
    ],
    "env": {
     "i": 2,
     "j": 2
    }
   },
   "15": {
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
     "i": 2,
     "j": 2
    },
    "rule": [
     "T-Skip"
    ],
    "why": []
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
   "5": "4",
   "6": "5",
   "8": "7",
   "9": "8",
   "10": "9",
   "11": "10",
   "13": "12",
   "15": "14"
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
   "5": [
    {
     "env": {
      "i": 0,
      "j": 0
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
      "G-One"
     ],
     "why": [
      "a one-qubit gate on q[0] leaves its EN locus as it is"
     ]
    },
    {
     "env": {
      "i": 0,
      "j": 1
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
      "G-One"
     ],
     "why": [
      "a one-qubit gate on q[1] leaves its EN locus as it is"
     ]
    },
    {
     "env": {
      "i": 0,
      "j": 2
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
      "G-One"
     ],
     "why": [
      "a one-qubit gate on q[2] leaves its EN locus as it is"
     ]
    },
    {
     "env": {
      "i": 1,
      "j": 0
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
      "G-One"
     ],
     "why": [
      "a one-qubit gate on q[0] leaves its EN locus as it is"
     ]
    },
    {
     "env": {
      "i": 1,
      "j": 1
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
      "G-One"
     ],
     "why": [
      "a one-qubit gate on q[1] leaves its EN locus as it is"
     ]
    },
    {
     "env": {
      "i": 1,
      "j": 2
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
      "G-One"
     ],
     "why": [
      "a one-qubit gate on q[2] leaves its EN locus as it is"
     ]
    }
   ],
   "10": [
    {
     "env": {
      "i": 0,
      "j": 0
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
      "no case above applies to q[0], q[1], so their loci merge into one EN locus"
     ]
    },
    {
     "env": {
      "i": 0,
      "j": 1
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
     ]
    },
    {
     "env": {
      "i": 1,
      "j": 0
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
      "no case above applies to q[0], q[1], so their loci merge into one EN locus"
     ]
    },
    {
     "env": {
      "i": 1,
      "j": 1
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
  "5": "(q[0], q[1], q[2]) : |<span class=\"nm\" data-def=\"psi\">ψ</span>⟩ ↦ (q[0], q[1], q[2]) : <span class=\"nm\" data-def=\"Aj\">A<sub>1</sub></span>|<span class=\"nm\" data-def=\"psi\">ψ</span>⟩",
  "10": "(q[0], q[1], q[2]) : <span class=\"nm\" data-def=\"Aj\">A</span>|<span class=\"nm\" data-def=\"psi\">ψ</span>⟩ ↦ (q[0], q[1], q[2]) : <span class=\"nm\" data-def=\"Bj\">B<sub>1</sub></span><span class=\"nm\" data-def=\"Aj\">A</span>|<span class=\"nm\" data-def=\"psi\">ψ</span>⟩"
 },
 "probs": {},
 "statesNote": "computed by symbolic simulation",
 "group": "QEDIA"
};
