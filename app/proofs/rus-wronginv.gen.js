(window.QHL_EXAMPLES = window.QHL_EXAMPLES || {})["rus-wronginv"] = {
 "title": "Repeat-until-success (RUS): wrong loop invariant (fails)",
 "source": [
  "m := 1;",
  "k := 0;",
  "while m = 1 and k < N do",
  "  a := |0>;",
  "  W[a, d];",
  "  m := M[a];",
  "  k := k + 1",
  "od"
 ],
 "qubits": [
  "a",
  "d"
 ],
 "cvars": {
  "m": "bit",
  "k": "nat",
  "N": "nat"
 },
 "outcomes": {
  "M": 2
 },
 "defs": {
  "psi": "|ψ⟩ = c<sub>0</sub>|0⟩ + c<sub>1</sub>|1⟩, any state of d; c<sub>0</sub> and c<sub>1</sub> stay symbolic",
  "V": "V: the gate that a successful round applies to d. Checked with V = R<sub>y</sub>(χ)R<sub>z</sub>(λ), with χ and λ symbolic",
  "J": "J(m) = |0⟩⟨0|<sub>a</sub> ⊗ |Vψ⟩⟨Vψ|<sub>d</sub> if m = 0, and I<sub>a</sub> ⊗ |ψ⟩⟨ψ|<sub>d</sub> if m = 1 (the loop invariant)",
  "W": "W(|0⟩<sub>a</sub> ⊗ |φ⟩<sub>d</sub>) = α|0⟩<sub>a</sub> ⊗ V|φ⟩<sub>d</sub> + β|1⟩<sub>a</sub> ⊗ |φ⟩<sub>d</sub> for every |φ⟩, with |α|² + |β|² = 1. Checked with W = (|0⟩⟨0| ⊗ V + |1⟩⟨1| ⊗ I)(R<sub>y</sub>(θ) ⊗ I), α = cos θ/2, β = sin θ/2, V = R<sub>y</sub>(χ)R<sub>z</sub>(λ)",
  "M": "measurement of a in the computational basis: M<sub>0</sub> = |0⟩⟨0|<sub>a</sub>, M<sub>1</sub> = |1⟩⟨1|<sub>a</sub>",
  "F_B": "F<sub>B</sub>[q](X) = Σ<sub>n</sub> |n⟩⟨0|<sub>q</sub> X |0⟩⟨n|<sub>q</sub>, the precondition of q := |0⟩ (Axiom-Init)"
 },
 "program": {
  "sid": "s1",
  "line": 1,
  "node": "n21_seq",
  "text": "m := 1; k := 0; <b>while</b> m = 1 ∧ k &lt; N <b>do</b> <span class=\"sub\">a := |0⟩; <span class=\"nm\" data-def=\"W\">W</span>[a, d]; m := <span class=\"nm\" data-def=\"M\">M</span>[a]; k := k + 1</span> <b>od</b>",
  "kind": "seq",
  "items": [
   {
    "sid": "s2",
    "line": 1,
    "node": "n20_ass",
    "text": "m := 1",
    "kind": "assign",
    "x": "m",
    "e": {
     "t": "num",
     "v": 1
    }
   },
   {
    "sid": "s3",
    "line": 2,
    "node": "n19_ass",
    "text": "k := 0",
    "kind": "assign",
    "x": "k",
    "e": {
     "t": "num",
     "v": 0
    }
   },
   {
    "sid": "s4",
    "line": 3,
    "node": "n16_looptot",
    "text": "<b>while</b> m = 1 ∧ k &lt; N <b>do</b> <span class=\"sub\">a := |0⟩; <span class=\"nm\" data-def=\"W\">W</span>[a, d]; m := <span class=\"nm\" data-def=\"M\">M</span>[a]; k := k + 1</span> <b>od</b>",
    "kind": "while",
    "cond": {
     "t": "bin",
     "op": "and",
     "l": {
      "t": "bin",
      "op": "=",
      "l": {
       "t": "var",
       "n": "m"
      },
      "r": {
       "t": "num",
       "v": 1
      }
     },
     "r": {
      "t": "bin",
      "op": "<",
      "l": {
       "t": "var",
       "n": "k"
      },
      "r": {
       "t": "var",
       "n": "N"
      }
     }
    },
    "condText": "m = 1 ∧ k &lt; N",
    "end": 8,
    "body": {
     "sid": "s5",
     "line": 4,
     "node": "n7_seqconseq",
     "text": "a := |0⟩; <span class=\"nm\" data-def=\"W\">W</span>[a, d]; m := <span class=\"nm\" data-def=\"M\">M</span>[a]; k := k + 1",
     "kind": "seq",
     "items": [
      {
       "sid": "s6",
       "line": 4,
       "node": "n4_init",
       "text": "a := |0⟩",
       "kind": "init",
       "qs": [
        "a"
       ]
      },
      {
       "sid": "s7",
       "line": 5,
       "node": "n3_uni",
       "text": "<span class=\"nm\" data-def=\"W\">W</span>[a, d]",
       "kind": "unitary",
       "gate": "W",
       "qs": [
        "a",
        "d"
       ]
      },
      {
       "sid": "s8",
       "line": 6,
       "node": "n2_meas",
       "text": "m := <span class=\"nm\" data-def=\"M\">M</span>[a]",
       "kind": "measure",
       "x": "m",
       "meas": "M",
       "qs": [
        "a"
       ],
       "outcomes": [
        {
         "m": 0,
         "assertion": [
          "m = 0",
          "I<sub>a</sub> ⊗ |<span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨ψ|<sub>d</sub>"
         ]
        },
        {
         "m": 1,
         "assertion": [
          "m = 1",
          "I<sub>a</sub> ⊗ |<span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨ψ|<sub>d</sub>"
         ]
        }
       ]
      },
      {
       "sid": "s9",
       "line": 7,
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
  "id": "n21_seq",
  "rule": "Seq",
  "status": "rule",
  "note": "",
  "pre": [
   "true",
   "I<sub>a</sub> ⊗ |<span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨ψ|<sub>d</sub>"
  ],
  "post": [
   "¬(m = 1 ∧ k &lt; N)",
   "<span class=\"nm\" data-def=\"J\">J(m)</span>"
  ],
  "prog": "m := 1; k := 0; <b>while</b> m = 1 ∧ k &lt; N <b>do</b> <span class=\"sub\">a := |0⟩; <span class=\"nm\" data-def=\"W\">W</span>[a, d]; m := <span class=\"nm\" data-def=\"M\">M</span>[a]; k := k + 1</span> <b>od</b>",
  "lines": [
   1,
   2,
   3,
   4,
   5,
   6,
   7,
   8
  ],
  "kids": [
   {
    "id": "n20_ass",
    "rule": "Ass",
    "status": "rule",
    "note": "",
    "pre": [
     "true",
     "I<sub>a</sub> ⊗ |<span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨ψ|<sub>d</sub>"
    ],
    "post": [
     "true",
     "I<sub>a</sub> ⊗ |<span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨ψ|<sub>d</sub>"
    ],
    "prog": "m := 1",
    "lines": [
     1
    ],
    "kids": []
   },
   {
    "id": "n19_ass",
    "rule": "Ass",
    "status": "rule",
    "note": "",
    "pre": [
     "true",
     "I<sub>a</sub> ⊗ |<span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨ψ|<sub>d</sub>"
    ],
    "post": [
     "true",
     "I<sub>a</sub> ⊗ |<span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨ψ|<sub>d</sub>"
    ],
    "prog": "k := 0",
    "lines": [
     2
    ],
    "kids": []
   },
   {
    "id": "n18_conseq",
    "rule": "Conseq",
    "status": "rule",
    "note": "",
    "pre": [
     "true",
     "I<sub>a</sub> ⊗ |<span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨ψ|<sub>d</sub>"
    ],
    "post": [
     "¬(m = 1 ∧ k &lt; N)",
     "<span class=\"nm\" data-def=\"J\">J(m)</span>"
    ],
    "prog": "<b>while</b> m = 1 ∧ k &lt; N <b>do</b> <span class=\"sub\">a := |0⟩; <span class=\"nm\" data-def=\"W\">W</span>[a, d]; m := <span class=\"nm\" data-def=\"M\">M</span>[a]; k := k + 1</span> <b>od</b>",
    "lines": [
     3,
     4,
     5,
     6,
     7,
     8
    ],
    "kids": [
     {
      "id": "n16_looptot",
      "rule": "Loop-tot",
      "status": "rule",
      "note": "",
      "pre": [
       "true",
       "I<sub>a</sub> ⊗ |<span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨ψ|<sub>d</sub>"
      ],
      "post": [
       "¬(m = 1 ∧ k &lt; N)",
       "I<sub>a</sub> ⊗ |<span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨ψ|<sub>d</sub>"
      ],
      "prog": "<b>while</b> m = 1 ∧ k &lt; N <b>do</b> <span class=\"sub\">a := |0⟩; <span class=\"nm\" data-def=\"W\">W</span>[a, d]; m := <span class=\"nm\" data-def=\"M\">M</span>[a]; k := k + 1</span> <b>od</b>",
      "lines": [
       3,
       4,
       5,
       6,
       7,
       8
      ],
      "kids": [
       {
        "id": "n7_seqconseq",
        "rule": "Seq + Conseq",
        "status": "rule",
        "note": "",
        "pre": [
         "m = 1 ∧ k &lt; N",
         "I<sub>a</sub> ⊗ |<span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨ψ|<sub>d</sub>"
        ],
        "post": [
         "true",
         "I<sub>a</sub> ⊗ |<span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨ψ|<sub>d</sub>"
        ],
        "prog": "a := |0⟩; <span class=\"nm\" data-def=\"W\">W</span>[a, d]; m := <span class=\"nm\" data-def=\"M\">M</span>[a]; k := k + 1",
        "lines": [
         4,
         5,
         6,
         7
        ],
        "kids": [
         {
          "id": "n6_ent",
          "rule": "Conseq",
          "status": "fails",
          "note": "classical: Z3; quantum: not positive at c0=-0.37+0.74j, c1=-0.33-0.46j, chi=3.37, lambda=2.3, theta=0.364",
          "entail": true,
          "lhs": [
           "m = 1 ∧ k &lt; N",
           "I<sub>a</sub> ⊗ |<span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨ψ|<sub>d</sub>"
          ],
          "rhs": [
           "true",
           "<span class=\"nm\" data-def=\"F_B\">F<sub>B</sub></span>[a](<span class=\"sub\"><span class=\"nm\" data-def=\"W\">W</span>[a, d]<sup>†</sup>(<span class=\"sub\"><span class=\"nm\" data-def=\"M\">M</span><sub>0</sub>[a]<sup>†</sup>(<span class=\"sub\">I<sub>a</sub> ⊗ |<span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨ψ|<sub>d</sub></span>)<span class=\"nm\" data-def=\"M\">M</span><sub>0</sub>[a] + <span class=\"nm\" data-def=\"M\">M</span><sub>1</sub>[a]<sup>†</sup>(<span class=\"sub\">I<sub>a</sub> ⊗ |<span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨ψ|<sub>d</sub></span>)<span class=\"nm\" data-def=\"M\">M</span><sub>1</sub>[a]</span>)<span class=\"nm\" data-def=\"W\">W</span>[a, d]</span>)"
          ],
          "lines": [],
          "kids": []
         },
         {
          "id": "n4_init",
          "rule": "Init",
          "status": "rule",
          "note": "",
          "pre": [
           "true",
           "<span class=\"nm\" data-def=\"F_B\">F<sub>B</sub></span>[a](<span class=\"sub\"><span class=\"nm\" data-def=\"W\">W</span>[a, d]<sup>†</sup>(<span class=\"sub\"><span class=\"nm\" data-def=\"M\">M</span><sub>0</sub>[a]<sup>†</sup>(<span class=\"sub\">I<sub>a</sub> ⊗ |<span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨ψ|<sub>d</sub></span>)<span class=\"nm\" data-def=\"M\">M</span><sub>0</sub>[a] + <span class=\"nm\" data-def=\"M\">M</span><sub>1</sub>[a]<sup>†</sup>(<span class=\"sub\">I<sub>a</sub> ⊗ |<span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨ψ|<sub>d</sub></span>)<span class=\"nm\" data-def=\"M\">M</span><sub>1</sub>[a]</span>)<span class=\"nm\" data-def=\"W\">W</span>[a, d]</span>)"
          ],
          "post": [
           "true",
           "<span class=\"nm\" data-def=\"W\">W</span>[a, d]<sup>†</sup>(<span class=\"sub\"><span class=\"nm\" data-def=\"M\">M</span><sub>0</sub>[a]<sup>†</sup>(<span class=\"sub\">I<sub>a</sub> ⊗ |<span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨ψ|<sub>d</sub></span>)<span class=\"nm\" data-def=\"M\">M</span><sub>0</sub>[a] + <span class=\"nm\" data-def=\"M\">M</span><sub>1</sub>[a]<sup>†</sup>(<span class=\"sub\">I<sub>a</sub> ⊗ |<span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨ψ|<sub>d</sub></span>)<span class=\"nm\" data-def=\"M\">M</span><sub>1</sub>[a]</span>)<span class=\"nm\" data-def=\"W\">W</span>[a, d]"
          ],
          "prog": "a := |0⟩",
          "lines": [
           4
          ],
          "kids": []
         },
         {
          "id": "n3_uni",
          "rule": "Uni",
          "status": "rule",
          "note": "",
          "pre": [
           "true",
           "<span class=\"nm\" data-def=\"W\">W</span>[a, d]<sup>†</sup>(<span class=\"sub\"><span class=\"nm\" data-def=\"M\">M</span><sub>0</sub>[a]<sup>†</sup>(<span class=\"sub\">I<sub>a</sub> ⊗ |<span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨ψ|<sub>d</sub></span>)<span class=\"nm\" data-def=\"M\">M</span><sub>0</sub>[a] + <span class=\"nm\" data-def=\"M\">M</span><sub>1</sub>[a]<sup>†</sup>(<span class=\"sub\">I<sub>a</sub> ⊗ |<span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨ψ|<sub>d</sub></span>)<span class=\"nm\" data-def=\"M\">M</span><sub>1</sub>[a]</span>)<span class=\"nm\" data-def=\"W\">W</span>[a, d]"
          ],
          "post": [
           "true",
           "<span class=\"nm\" data-def=\"M\">M</span><sub>0</sub>[a]<sup>†</sup>(<span class=\"sub\">I<sub>a</sub> ⊗ |<span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨ψ|<sub>d</sub></span>)<span class=\"nm\" data-def=\"M\">M</span><sub>0</sub>[a] + <span class=\"nm\" data-def=\"M\">M</span><sub>1</sub>[a]<sup>†</sup>(<span class=\"sub\">I<sub>a</sub> ⊗ |<span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨ψ|<sub>d</sub></span>)<span class=\"nm\" data-def=\"M\">M</span><sub>1</sub>[a]"
          ],
          "prog": "<span class=\"nm\" data-def=\"W\">W</span>[a, d]",
          "lines": [
           5
          ],
          "kids": []
         },
         {
          "id": "n2_meas",
          "rule": "MeasΣ",
          "status": "rule",
          "note": "",
          "pre": [
           "true",
           "<span class=\"nm\" data-def=\"M\">M</span><sub>0</sub>[a]<sup>†</sup>(<span class=\"sub\">I<sub>a</sub> ⊗ |<span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨ψ|<sub>d</sub></span>)<span class=\"nm\" data-def=\"M\">M</span><sub>0</sub>[a] + <span class=\"nm\" data-def=\"M\">M</span><sub>1</sub>[a]<sup>†</sup>(<span class=\"sub\">I<sub>a</sub> ⊗ |<span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨ψ|<sub>d</sub></span>)<span class=\"nm\" data-def=\"M\">M</span><sub>1</sub>[a]"
          ],
          "post": [
           "true",
           "I<sub>a</sub> ⊗ |<span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨ψ|<sub>d</sub>"
          ],
          "prog": "m := <span class=\"nm\" data-def=\"M\">M</span>[a]",
          "lines": [
           6
          ],
          "kids": []
         },
         {
          "id": "n1_ass",
          "rule": "Ass",
          "status": "rule",
          "note": "",
          "pre": [
           "true",
           "I<sub>a</sub> ⊗ |<span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨ψ|<sub>d</sub>"
          ],
          "post": [
           "true",
           "I<sub>a</sub> ⊗ |<span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨ψ|<sub>d</sub>"
          ],
          "prog": "k := k + 1",
          "lines": [
           7
          ],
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
         "m = 1 ∧ k &lt; N ∧ N ∸ k = z1",
         "I"
        ],
        "post": [
         "N ∸ k &lt; z1",
         "I"
        ],
        "prog": "a := |0⟩; <span class=\"nm\" data-def=\"W\">W</span>[a, d]; m := <span class=\"nm\" data-def=\"M\">M</span>[a]; k := k + 1",
        "lines": [
         4,
         5,
         6,
         7
        ],
        "kids": [
         {
          "id": "n13_ent",
          "rule": "Conseq",
          "status": "checked",
          "note": "classical: Z3; quantum: equal (SymPy)",
          "entail": true,
          "lhs": [
           "m = 1 ∧ k &lt; N ∧ N ∸ k = z1",
           "I"
          ],
          "rhs": [
           "N ∸ (k + 1) &lt; z1",
           "<span class=\"nm\" data-def=\"F_B\">F<sub>B</sub></span>[a](<span class=\"sub\"><span class=\"nm\" data-def=\"W\">W</span>[a, d]<sup>†</sup>(<span class=\"sub\"><span class=\"nm\" data-def=\"M\">M</span><sub>0</sub>[a]<sup>†</sup>I<span class=\"nm\" data-def=\"M\">M</span><sub>0</sub>[a] + <span class=\"nm\" data-def=\"M\">M</span><sub>1</sub>[a]<sup>†</sup>I<span class=\"nm\" data-def=\"M\">M</span><sub>1</sub>[a]</span>)<span class=\"nm\" data-def=\"W\">W</span>[a, d]</span>)"
          ],
          "lines": [],
          "kids": []
         },
         {
          "id": "n11_init",
          "rule": "Init",
          "status": "rule",
          "note": "",
          "pre": [
           "N ∸ (k + 1) &lt; z1",
           "<span class=\"nm\" data-def=\"F_B\">F<sub>B</sub></span>[a](<span class=\"sub\"><span class=\"nm\" data-def=\"W\">W</span>[a, d]<sup>†</sup>(<span class=\"sub\"><span class=\"nm\" data-def=\"M\">M</span><sub>0</sub>[a]<sup>†</sup>I<span class=\"nm\" data-def=\"M\">M</span><sub>0</sub>[a] + <span class=\"nm\" data-def=\"M\">M</span><sub>1</sub>[a]<sup>†</sup>I<span class=\"nm\" data-def=\"M\">M</span><sub>1</sub>[a]</span>)<span class=\"nm\" data-def=\"W\">W</span>[a, d]</span>)"
          ],
          "post": [
           "N ∸ (k + 1) &lt; z1",
           "<span class=\"nm\" data-def=\"W\">W</span>[a, d]<sup>†</sup>(<span class=\"sub\"><span class=\"nm\" data-def=\"M\">M</span><sub>0</sub>[a]<sup>†</sup>I<span class=\"nm\" data-def=\"M\">M</span><sub>0</sub>[a] + <span class=\"nm\" data-def=\"M\">M</span><sub>1</sub>[a]<sup>†</sup>I<span class=\"nm\" data-def=\"M\">M</span><sub>1</sub>[a]</span>)<span class=\"nm\" data-def=\"W\">W</span>[a, d]"
          ],
          "prog": "a := |0⟩",
          "lines": [
           4
          ],
          "kids": []
         },
         {
          "id": "n10_uni",
          "rule": "Uni",
          "status": "rule",
          "note": "",
          "pre": [
           "N ∸ (k + 1) &lt; z1",
           "<span class=\"nm\" data-def=\"W\">W</span>[a, d]<sup>†</sup>(<span class=\"sub\"><span class=\"nm\" data-def=\"M\">M</span><sub>0</sub>[a]<sup>†</sup>I<span class=\"nm\" data-def=\"M\">M</span><sub>0</sub>[a] + <span class=\"nm\" data-def=\"M\">M</span><sub>1</sub>[a]<sup>†</sup>I<span class=\"nm\" data-def=\"M\">M</span><sub>1</sub>[a]</span>)<span class=\"nm\" data-def=\"W\">W</span>[a, d]"
          ],
          "post": [
           "N ∸ (k + 1) &lt; z1",
           "<span class=\"nm\" data-def=\"M\">M</span><sub>0</sub>[a]<sup>†</sup>I<span class=\"nm\" data-def=\"M\">M</span><sub>0</sub>[a] + <span class=\"nm\" data-def=\"M\">M</span><sub>1</sub>[a]<sup>†</sup>I<span class=\"nm\" data-def=\"M\">M</span><sub>1</sub>[a]"
          ],
          "prog": "<span class=\"nm\" data-def=\"W\">W</span>[a, d]",
          "lines": [
           5
          ],
          "kids": []
         },
         {
          "id": "n9_meas",
          "rule": "MeasΣ",
          "status": "rule",
          "note": "",
          "pre": [
           "N ∸ (k + 1) &lt; z1",
           "<span class=\"nm\" data-def=\"M\">M</span><sub>0</sub>[a]<sup>†</sup>I<span class=\"nm\" data-def=\"M\">M</span><sub>0</sub>[a] + <span class=\"nm\" data-def=\"M\">M</span><sub>1</sub>[a]<sup>†</sup>I<span class=\"nm\" data-def=\"M\">M</span><sub>1</sub>[a]"
          ],
          "post": [
           "N ∸ (k + 1) &lt; z1",
           "I"
          ],
          "prog": "m := <span class=\"nm\" data-def=\"M\">M</span>[a]",
          "lines": [
           6
          ],
          "kids": []
         },
         {
          "id": "n8_ass",
          "rule": "Ass",
          "status": "rule",
          "note": "",
          "pre": [
           "N ∸ (k + 1) &lt; z1",
           "I"
          ],
          "post": [
           "N ∸ k &lt; z1",
           "I"
          ],
          "prog": "k := k + 1",
          "lines": [
           7
          ],
          "marks": {
           "pre": [
            "N ∸ <span class=\"sb\">(k + 1)</span> &lt; z1",
            "I"
           ],
           "post": [
            "N ∸ <span class=\"sbx\">k</span> &lt; z1",
            "I"
           ],
           "subst": "[<span class=\"sb\">k + 1</span>/<span class=\"sbx\">k</span>]"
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
         "true",
         "I"
        ],
        "rhs": [
         "N ∸ k ≥ 0",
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
      "status": "fails",
      "note": "classical: Z3; quantum: not positive for m=0 at c0=-0.67+0.69j, c1=0.25+0.1j, chi=1.29, lambda=4.28",
      "entail": true,
      "lhs": [
       "¬(m = 1 ∧ k &lt; N)",
       "I<sub>a</sub> ⊗ |<span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨ψ|<sub>d</sub>"
      ],
      "rhs": [
       "¬(m = 1 ∧ k &lt; N)",
       "<span class=\"nm\" data-def=\"J\">J(m)</span>"
      ],
      "lines": [],
      "kids": []
     }
    ]
   }
  ]
 },
 "counts": {
  "rule": 15,
  "fails": 2,
  "checked": 2
 },
 "matrixNotes": [],
 "run": {
  "N": 3
 },
 "states": {
  "pre": {
   "a": "any",
   "d": "|<span class=\"nm\" data-def=\"psi\">ψ</span>⟩"
  },
  "1": {
   "a": "any",
   "d": "|<span class=\"nm\" data-def=\"psi\">ψ</span>⟩"
  },
  "2": {
   "a": "any",
   "d": "|<span class=\"nm\" data-def=\"psi\">ψ</span>⟩"
  },
  "3": {
   "a": "any",
   "d": "|<span class=\"nm\" data-def=\"psi\">ψ</span>⟩"
  },
  "4": {
   "a": "|0⟩",
   "d": "|<span class=\"nm\" data-def=\"psi\">ψ</span>⟩"
  },
  "5": {
   "a,d": "<span class=\"nm\" data-def=\"W\">α</span>|0⟩<span class=\"nm\" data-def=\"V\">V</span>|<span class=\"nm\" data-def=\"psi\">ψ</span>⟩ + <span class=\"nm\" data-def=\"W\">β</span>|1⟩|<span class=\"nm\" data-def=\"psi\">ψ</span>⟩"
  },
  "6": {
   "branches": [
    {
     "m": 0,
     "label": "m=0",
     "path": "6:m=0",
     "a": "|0⟩",
     "d": "<span class=\"nm\" data-def=\"V\">V</span>|<span class=\"nm\" data-def=\"psi\">ψ</span>⟩"
    },
    {
     "m": 1,
     "label": "m=1",
     "path": "6:m=1",
     "a": "|1⟩",
     "d": "|<span class=\"nm\" data-def=\"psi\">ψ</span>⟩"
    }
   ]
  },
  "7": {
   "branches": [
    {
     "m": 0,
     "label": "m=0",
     "path": "6:m=0",
     "a": "|0⟩",
     "d": "<span class=\"nm\" data-def=\"V\">V</span>|<span class=\"nm\" data-def=\"psi\">ψ</span>⟩"
    },
    {
     "m": 1,
     "label": "m=1",
     "path": "6:m=1",
     "a": "|1⟩",
     "d": "|<span class=\"nm\" data-def=\"psi\">ψ</span>⟩"
    }
   ]
  },
  "8": {
   "branches": [
    {
     "m": 0,
     "label": "m=0",
     "path": "6:m=0",
     "a": "|0⟩",
     "d": "<span class=\"nm\" data-def=\"V\">V</span>|<span class=\"nm\" data-def=\"psi\">ψ</span>⟩"
    },
    {
     "m": 0,
     "label": "m=1, m=0",
     "path": "6:m=1 6:m=0",
     "a": "|0⟩",
     "d": "<span class=\"nm\" data-def=\"V\">V</span>|<span class=\"nm\" data-def=\"psi\">ψ</span>⟩"
    },
    {
     "m": 0,
     "label": "m=1, m=1, m=0",
     "path": "6:m=1 6:m=1 6:m=0",
     "a": "|0⟩",
     "d": "<span class=\"nm\" data-def=\"V\">V</span>|<span class=\"nm\" data-def=\"psi\">ψ</span>⟩"
    },
    {
     "m": 1,
     "label": "m=1, m=1, m=1",
     "path": "6:m=1 6:m=1 6:m=1",
     "a": "|1⟩",
     "d": "|<span class=\"nm\" data-def=\"psi\">ψ</span>⟩"
    }
   ]
  },
  "post": {
   "branches": [
    {
     "m": 0,
     "label": "m=0",
     "path": "6:m=0",
     "a": "|0⟩",
     "d": "<span class=\"nm\" data-def=\"V\">V</span>|<span class=\"nm\" data-def=\"psi\">ψ</span>⟩"
    },
    {
     "m": 0,
     "label": "m=1, m=0",
     "path": "6:m=1 6:m=0",
     "a": "|0⟩",
     "d": "<span class=\"nm\" data-def=\"V\">V</span>|<span class=\"nm\" data-def=\"psi\">ψ</span>⟩"
    },
    {
     "m": 0,
     "label": "m=1, m=1, m=0",
     "path": "6:m=1 6:m=1 6:m=0",
     "a": "|0⟩",
     "d": "<span class=\"nm\" data-def=\"V\">V</span>|<span class=\"nm\" data-def=\"psi\">ψ</span>⟩"
    },
    {
     "m": 1,
     "label": "m=1, m=1, m=1",
     "path": "6:m=1 6:m=1 6:m=1",
     "a": "|1⟩",
     "d": "|<span class=\"nm\" data-def=\"psi\">ψ</span>⟩"
    }
   ]
  },
  "byEnv": {
   "4": [
    {
     "env": {
      "N": 3,
      "k": 0,
      "m": 1
     },
     "a": "|0⟩",
     "d": "|<span class=\"nm\" data-def=\"psi\">ψ</span>⟩"
    },
    {
     "env": {
      "N": 3,
      "k": 1,
      "m": 1
     },
     "path": "6:m=1",
     "a": "|0⟩",
     "d": "|<span class=\"nm\" data-def=\"psi\">ψ</span>⟩"
    },
    {
     "env": {
      "N": 3,
      "k": 2,
      "m": 1
     },
     "path": "6:m=1 6:m=1",
     "a": "|0⟩",
     "d": "|<span class=\"nm\" data-def=\"psi\">ψ</span>⟩"
    }
   ],
   "5": [
    {
     "env": {
      "N": 3,
      "k": 0,
      "m": 1
     },
     "a,d": "<span class=\"nm\" data-def=\"W\">α</span>|0⟩<span class=\"nm\" data-def=\"V\">V</span>|<span class=\"nm\" data-def=\"psi\">ψ</span>⟩ + <span class=\"nm\" data-def=\"W\">β</span>|1⟩|<span class=\"nm\" data-def=\"psi\">ψ</span>⟩"
    },
    {
     "env": {
      "N": 3,
      "k": 1,
      "m": 1
     },
     "path": "6:m=1",
     "a,d": "<span class=\"nm\" data-def=\"W\">α</span>|0⟩<span class=\"nm\" data-def=\"V\">V</span>|<span class=\"nm\" data-def=\"psi\">ψ</span>⟩ + <span class=\"nm\" data-def=\"W\">β</span>|1⟩|<span class=\"nm\" data-def=\"psi\">ψ</span>⟩"
    },
    {
     "env": {
      "N": 3,
      "k": 2,
      "m": 1
     },
     "path": "6:m=1 6:m=1",
     "a,d": "<span class=\"nm\" data-def=\"W\">α</span>|0⟩<span class=\"nm\" data-def=\"V\">V</span>|<span class=\"nm\" data-def=\"psi\">ψ</span>⟩ + <span class=\"nm\" data-def=\"W\">β</span>|1⟩|<span class=\"nm\" data-def=\"psi\">ψ</span>⟩"
    }
   ],
   "6": [
    {
     "env": {
      "N": 3,
      "k": 0,
      "m": 0
     },
     "path": "6:m=0",
     "a": "|0⟩",
     "d": "<span class=\"nm\" data-def=\"V\">V</span>|<span class=\"nm\" data-def=\"psi\">ψ</span>⟩"
    },
    {
     "env": {
      "N": 3,
      "k": 0,
      "m": 1
     },
     "path": "6:m=1",
     "a": "|1⟩",
     "d": "|<span class=\"nm\" data-def=\"psi\">ψ</span>⟩"
    },
    {
     "env": {
      "N": 3,
      "k": 1,
      "m": 0
     },
     "path": "6:m=1 6:m=0",
     "a": "|0⟩",
     "d": "<span class=\"nm\" data-def=\"V\">V</span>|<span class=\"nm\" data-def=\"psi\">ψ</span>⟩"
    },
    {
     "env": {
      "N": 3,
      "k": 1,
      "m": 1
     },
     "path": "6:m=1 6:m=1",
     "a": "|1⟩",
     "d": "|<span class=\"nm\" data-def=\"psi\">ψ</span>⟩"
    },
    {
     "env": {
      "N": 3,
      "k": 2,
      "m": 0
     },
     "path": "6:m=1 6:m=1 6:m=0",
     "a": "|0⟩",
     "d": "<span class=\"nm\" data-def=\"V\">V</span>|<span class=\"nm\" data-def=\"psi\">ψ</span>⟩"
    },
    {
     "env": {
      "N": 3,
      "k": 2,
      "m": 1
     },
     "path": "6:m=1 6:m=1 6:m=1",
     "a": "|1⟩",
     "d": "|<span class=\"nm\" data-def=\"psi\">ψ</span>⟩"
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
       "a"
      ],
      "EN",
      null
     ],
     [
      [
       "d"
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
       "a"
      ],
      "EN",
      null
     ],
     [
      [
       "d"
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
   "2": {
    "gamma": [
     [
      [
       "a"
      ],
      "EN",
      null
     ],
     [
      [
       "d"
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
   "3": {
    "gamma": [
     [
      [
       "a"
      ],
      "EN",
      null
     ],
     [
      [
       "d"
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
   "4": {
    "gamma": [
     [
      [
       "a"
      ],
      "Nor",
      "0"
     ],
     [
      [
       "d"
      ],
      "EN",
      null
     ]
    ],
    "rule": [
     "T-Init"
    ],
    "why": [
     "a is reset to |0⟩: it leaves its locus as Nor(0)"
    ]
   },
   "5": {
    "gamma": [
     [
      [
       "a",
       "d"
      ],
      "EN",
      null
     ]
    ],
    "rule": [
     "G-Merge"
    ],
    "why": [
     "no case above applies to a, d, so their loci merge into one EN locus"
    ],
    "merge": [
     "a",
     "d"
    ]
   },
   "6": {
    "gamma": [
     [
      [
       "a"
      ],
      "Nor",
      null
     ],
     [
      [
       "d"
      ],
      "EN",
      null
     ]
    ],
    "rule": [
     "T-Meas"
    ],
    "why": [
     "a has a computational basis output for each outcome and is typed Nor"
    ],
    "split": [
     "a"
    ]
   },
   "7": {
    "gamma": [
     [
      [
       "a"
      ],
      "Nor",
      null
     ],
     [
      [
       "d"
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
   "8": {
    "gamma": [
     [
      [
       "a"
      ],
      "EN",
      null
     ],
     [
      [
       "d"
      ],
      "EN",
      null
     ]
    ]
   },
   "post": {
    "gamma": [
     [
      [
       "a"
      ],
      "EN",
      null
     ],
     [
      [
       "d"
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
   "7": "6"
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
    "post": {
     "status": "agree",
     "coarse": []
    }
   },
   "agree": 10,
   "conservative": 0
  }
 },
 "evo": {
  "4": "a : any, d : |<span class=\"nm\" data-def=\"psi\">ψ</span>⟩ ↦ a : |0⟩, d : |<span class=\"nm\" data-def=\"psi\">ψ</span>⟩",
  "5": "a : |0⟩, d : |<span class=\"nm\" data-def=\"psi\">ψ</span>⟩ ↦ (a, d) : <span class=\"nm\" data-def=\"W\">α</span>|0⟩<span class=\"nm\" data-def=\"V\">V</span>|<span class=\"nm\" data-def=\"psi\">ψ</span>⟩ + <span class=\"nm\" data-def=\"W\">β</span>|1⟩|<span class=\"nm\" data-def=\"psi\">ψ</span>⟩",
  "6": "m=0 with probability |α|² ; m=1 with probability |β|² — m=0: a : |0⟩, d : <span class=\"nm\" data-def=\"V\">V</span>|<span class=\"nm\" data-def=\"psi\">ψ</span>⟩; m=1: a : |1⟩, d : |<span class=\"nm\" data-def=\"psi\">ψ</span>⟩"
 },
 "probs": {
  "6": {
   "": {
    "x": "m",
    "meas": "M",
    "qs": [
     "a"
    ],
    "env": {
     "N": 3,
     "k": 0,
     "m": 1
    },
    "p": [
     "|α|²",
     "|β|²"
    ],
    "pn": [
     null,
     null
    ]
   },
   "6:m=1": {
    "x": "m",
    "meas": "M",
    "qs": [
     "a"
    ],
    "env": {
     "N": 3,
     "k": 1,
     "m": 1
    },
    "p": [
     "|α|²",
     "|β|²"
    ],
    "pn": [
     null,
     null
    ]
   },
   "6:m=1 6:m=1": {
    "x": "m",
    "meas": "M",
    "qs": [
     "a"
    ],
    "env": {
     "N": 3,
     "k": 2,
     "m": 1
    },
    "p": [
     "|α|²",
     "|β|²"
    ],
    "pn": [
     null,
     null
    ]
   }
  }
 },
 "statesNote": "computed by symbolic simulation",
 "group": "QEDIA",
 "variantOf": "rus",
 "variantLabel": "wrong loop invariant (fails)"
};
