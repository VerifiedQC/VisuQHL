(window.QHL_EXAMPLES = window.QHL_EXAMPLES || {})["qftloop-loose"] = {
 "title": "QFT rotations on q[1] as a loop: invariant bound too loose (Dist fails)",
 "source": [
  "l := 1;",
  "while l < 3 do",
  "  l := l + 1;",
  "  CR(l)[q[l], q[1]]",
  "od"
 ],
 "qubits": [
  "q[1]",
  "q[2]",
  "q[3]"
 ],
 "cvars": {
  "j1": "bit",
  "j2": "bit",
  "j3": "bit",
  "l": [
   0,
   3
  ]
 },
 "outcomes": {},
 "defs": {
  "j": "j = j<sub>1</sub>j<sub>2</sub>j<sub>3</sub>, the input bits, with j<sub>1</sub> the most significant. They are classical, the program never changes them, and the derivation holds for every j. 0.j<sub>1</sub>j<sub>2</sub> is the binary fraction j<sub>1</sub>/2 + j<sub>2</sub>/4",
  "chi": "|χ<sub>l</sub>⟩ = (|0⟩ + e<sup>2πi·0.j<sub>1</sub>…j<sub>l</sub></sup>|1⟩)/√2, the state of q[1] once the rotations up to R<sub>l</sub> are done, so χ<sub>1</sub> = φ<sub>1</sub> and χ<sub>3</sub> = ψ<sub>1</sub>. With 1 ≤ l ≤ 3 it is the loop invariant, given by the user",
  "phi": "|φ<sub>1</sub>⟩ = (|0⟩ + e<sup>2πi·0.j<sub>1</sub></sup>|1⟩)/√2, the state of q[1] right after H[q[1]]",
  "psi": "|ψ<sub>1</sub>⟩ = (|0⟩ + e<sup>2πi·0.j<sub>1</sub>j<sub>2</sub>j<sub>3</sub></sup>|1⟩)/√2, the state of q[1] after all its controlled rotations",
  "A": "A(j, 2 : 3) = |j<sub>2</sub>j<sub>3</sub>⟩<sub>q[2:3]</sub>⟨j<sub>2</sub>j<sub>3</sub>|, the input basis state on q[2], q[3]; j = j<sub>1</sub>j<sub>2</sub>j<sub>3</sub> is a classical bit string",
  "CR": "C(R<sub>l</sub>)[c, t]: controlled phase on control c and target t, |11⟩ ↦ e<sup>2πi/2<sup>l</sup></sup>|11⟩, other basis states unchanged. The parameter l is a classical integer"
 },
 "program": {
  "sid": "s1",
  "line": 1,
  "node": "n20_seqconseq",
  "text": "l := 1; <b>while</b> l &lt; 3 <b>do</b> <span class=\"sub\">l := l + 1; <span class=\"nm\" data-def=\"CR\">C(R<sub>l</sub>)</span>[q[l], q[1]]</span> <b>od</b>",
  "kind": "seq",
  "items": [
   {
    "sid": "s2",
    "line": 1,
    "node": "n17_ass",
    "text": "l := 1",
    "kind": "assign",
    "x": "l",
    "e": {
     "t": "num",
     "v": 1
    }
   },
   {
    "sid": "s3",
    "line": 2,
    "node": "n14_looptot",
    "text": "<b>while</b> l &lt; 3 <b>do</b> <span class=\"sub\">l := l + 1; <span class=\"nm\" data-def=\"CR\">C(R<sub>l</sub>)</span>[q[l], q[1]]</span> <b>od</b>",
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
      "v": 3
     }
    },
    "condText": "l &lt; 3",
    "end": 5,
    "body": {
     "sid": "s4",
     "line": 3,
     "node": "n6_seqconseq",
     "text": "l := l + 1; <span class=\"nm\" data-def=\"CR\">C(R<sub>l</sub>)</span>[q[l], q[1]]",
     "kind": "seq",
     "items": [
      {
       "sid": "s5",
       "line": 3,
       "node": "n2_ass",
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
      },
      {
       "sid": "s6",
       "line": 4,
       "node": "n1_uni",
       "text": "<span class=\"nm\" data-def=\"CR\">C(R<sub>l</sub>)</span>[q[l], q[1]]",
       "kind": "unitary",
       "gate": "CR",
       "qs": [
        "q[l]",
        "q[1]"
       ],
       "params": [
        {
         "t": "var",
         "n": "l"
        }
       ],
       "glabel": "CR(l)",
       "dyn": true,
       "may": [
        "q[1]",
        "q[2]",
        "q[3]"
       ],
       "refs": [
        {
         "arr": "q",
         "idx": {
          "t": "var",
          "n": "l"
         }
        },
        {
         "q": "q[1]"
        }
       ]
      }
     ]
    }
   }
  ]
 },
 "tree": {
  "id": "n20_seqconseq",
  "rule": "Seq + Conseq",
  "status": "rule",
  "note": "",
  "pre": [
   "true",
   "|<span class=\"nm\" data-def=\"phi\">φ</span><sub>1</sub>⟩⟨φ<sub>1</sub>| ⊗ <span class=\"nm\" data-def=\"A\">A</span>(j, 2 : 3)"
  ],
  "post": [
   "true",
   "|<span class=\"nm\" data-def=\"psi\">ψ</span><sub>1</sub>⟩⟨ψ<sub>1</sub>| ⊗ <span class=\"nm\" data-def=\"A\">A</span>(j, 2 : 3)"
  ],
  "prog": "l := 1; <b>while</b> l &lt; 3 <b>do</b> <span class=\"sub\">l := l + 1; <span class=\"nm\" data-def=\"CR\">C(R<sub>l</sub>)</span>[q[l], q[1]]</span> <b>od</b>",
  "lines": [
   1,
   2,
   3,
   4,
   5
  ],
  "kids": [
   {
    "id": "n19_ent",
    "rule": "Conseq",
    "status": "checked",
    "note": "classical: Z3; quantum: equal for j1=0, j2=0, j3=0 (SymPy); equal for j1=0, j2=0, j3=1 (SymPy); equal for j1=0, j2=1, j3=0 (SymPy); equal for j1=0, j2=1, j3=1 (SymPy); equal for j1=1, j2=0, j3=0 (SymPy); equal for j1=1, j2=0, j3=1 (SymPy); equal for j1=1, j2=1, j3=0 (SymPy); equal for j1=1, j2=1, j3=1 (SymPy)",
    "entail": true,
    "lhs": [
     "true",
     "|<span class=\"nm\" data-def=\"phi\">φ</span><sub>1</sub>⟩⟨φ<sub>1</sub>| ⊗ <span class=\"nm\" data-def=\"A\">A</span>(j, 2 : 3)"
    ],
    "rhs": [
     "0 ≤ 1 ∧ 1 ≤ 3",
     "|<span class=\"nm\" data-def=\"chi\">χ</span><sub>1</sub>⟩⟨χ<sub>1</sub>| ⊗ <span class=\"nm\" data-def=\"A\">A</span>(j, 2 : 3)"
    ],
    "lines": [],
    "kids": []
   },
   {
    "id": "n17_ass",
    "rule": "Ass",
    "status": "rule",
    "note": "",
    "pre": [
     "0 ≤ 1 ∧ 1 ≤ 3",
     "|<span class=\"nm\" data-def=\"chi\">χ</span><sub>1</sub>⟩⟨χ<sub>1</sub>| ⊗ <span class=\"nm\" data-def=\"A\">A</span>(j, 2 : 3)"
    ],
    "post": [
     "0 ≤ l ∧ l ≤ 3",
     "|<span class=\"nm\" data-def=\"chi\">χ</span><sub>l</sub>⟩⟨χ<sub>l</sub>| ⊗ <span class=\"nm\" data-def=\"A\">A</span>(j, 2 : 3)"
    ],
    "prog": "l := 1",
    "lines": [
     1
    ],
    "marks": {
     "pre": [
      "0 ≤ <span class=\"sb\">1</span> ∧ <span class=\"sb\">1</span> ≤ 3",
      "|<span class=\"nm\" data-def=\"chi\">χ</span><sub><span class=\"sb\">1</span></sub>⟩⟨χ<sub><span class=\"sb\">1</span></sub>| ⊗ <span class=\"nm\" data-def=\"A\">A</span>(j, 2 : 3)"
     ],
     "post": [
      "0 ≤ <span class=\"sbx\">l</span> ∧ <span class=\"sbx\">l</span> ≤ 3",
      "|<span class=\"nm\" data-def=\"chi\">χ</span><sub><span class=\"sbx\">l</span></sub>⟩⟨χ<sub><span class=\"sbx\">l</span></sub>| ⊗ <span class=\"nm\" data-def=\"A\">A</span>(j, 2 : 3)"
     ],
     "subst": "[<span class=\"sb\">1</span>/<span class=\"sbx\">l</span>]"
    },
    "kids": []
   },
   {
    "id": "n16_conseq",
    "rule": "Conseq",
    "status": "rule",
    "note": "",
    "pre": [
     "0 ≤ l ∧ l ≤ 3",
     "|<span class=\"nm\" data-def=\"chi\">χ</span><sub>l</sub>⟩⟨χ<sub>l</sub>| ⊗ <span class=\"nm\" data-def=\"A\">A</span>(j, 2 : 3)"
    ],
    "post": [
     "true",
     "|<span class=\"nm\" data-def=\"psi\">ψ</span><sub>1</sub>⟩⟨ψ<sub>1</sub>| ⊗ <span class=\"nm\" data-def=\"A\">A</span>(j, 2 : 3)"
    ],
    "prog": "<b>while</b> l &lt; 3 <b>do</b> <span class=\"sub\">l := l + 1; <span class=\"nm\" data-def=\"CR\">C(R<sub>l</sub>)</span>[q[l], q[1]]</span> <b>od</b>",
    "lines": [
     2,
     3,
     4,
     5
    ],
    "kids": [
     {
      "id": "n14_looptot",
      "rule": "Loop-tot",
      "status": "rule",
      "note": "",
      "pre": [
       "0 ≤ l ∧ l ≤ 3",
       "|<span class=\"nm\" data-def=\"chi\">χ</span><sub>l</sub>⟩⟨χ<sub>l</sub>| ⊗ <span class=\"nm\" data-def=\"A\">A</span>(j, 2 : 3)"
      ],
      "post": [
       "0 ≤ l ∧ l ≤ 3 ∧ ¬(l &lt; 3)",
       "|<span class=\"nm\" data-def=\"chi\">χ</span><sub>l</sub>⟩⟨χ<sub>l</sub>| ⊗ <span class=\"nm\" data-def=\"A\">A</span>(j, 2 : 3)"
      ],
      "prog": "<b>while</b> l &lt; 3 <b>do</b> <span class=\"sub\">l := l + 1; <span class=\"nm\" data-def=\"CR\">C(R<sub>l</sub>)</span>[q[l], q[1]]</span> <b>od</b>",
      "lines": [
       2,
       3,
       4,
       5
      ],
      "kids": [
       {
        "id": "n6_seqconseq",
        "rule": "Seq + Conseq",
        "status": "rule",
        "note": "",
        "pre": [
         "0 ≤ l ∧ l ≤ 3 ∧ l &lt; 3",
         "|<span class=\"nm\" data-def=\"chi\">χ</span><sub>l</sub>⟩⟨χ<sub>l</sub>| ⊗ <span class=\"nm\" data-def=\"A\">A</span>(j, 2 : 3)"
        ],
        "post": [
         "0 ≤ l ∧ l ≤ 3",
         "|<span class=\"nm\" data-def=\"chi\">χ</span><sub>l</sub>⟩⟨χ<sub>l</sub>| ⊗ <span class=\"nm\" data-def=\"A\">A</span>(j, 2 : 3)"
        ],
        "prog": "l := l + 1; <span class=\"nm\" data-def=\"CR\">C(R<sub>l</sub>)</span>[q[l], q[1]]",
        "lines": [
         3,
         4
        ],
        "kids": [
         {
          "id": "n5_ent",
          "rule": "Conseq",
          "status": "checked",
          "note": "classical: Z3; quantum: equal for j1=0, j2=0, j3=0, l=1 (SymPy); equal for j1=0, j2=0, j3=0, l=2 (SymPy); equal for j1=0, j2=0, j3=1, l=1 (SymPy); equal for j1=0, j2=0, j3=1, l=2 (SymPy); equal for j1=0, j2=1, j3=0, l=1 (SymPy); equal for j1=0, j2=1, j3=0, l=2 (SymPy); equal for j1=0, j2=1, j3=1, l=1 (SymPy); equal for j1=0, j2=1, j3=1, l=2 (SymPy); equal for j1=1, j2=0, j3=0, l=1 (SymPy); equal for j1=1, j2=0, j3=0, l=2 (SymPy); equal for j1=1, j2=0, j3=1, l=1 (SymPy); equal for j1=1, j2=0, j3=1, l=2 (SymPy); equal for j1=1, j2=1, j3=0, l=1 (SymPy); equal for j1=1, j2=1, j3=0, l=2 (SymPy); equal for j1=1, j2=1, j3=1, l=1 (SymPy); equal for j1=1, j2=1, j3=1, l=2 (SymPy); not compared where a side is undefined (l=0), see Dist",
          "entail": true,
          "lhs": [
           "0 ≤ l ∧ l ≤ 3 ∧ l &lt; 3",
           "|<span class=\"nm\" data-def=\"chi\">χ</span><sub>l</sub>⟩⟨χ<sub>l</sub>| ⊗ <span class=\"nm\" data-def=\"A\">A</span>(j, 2 : 3)"
          ],
          "rhs": [
           "0 ≤ l + 1 ∧ l + 1 ≤ 3",
           "<span class=\"nm\" data-def=\"CR\">C(R<sub>l + 1</sub>)</span>[q[l + 1], q[1]]<sup>†</sup>(<span class=\"sub\">|<span class=\"nm\" data-def=\"chi\">χ</span><sub>l + 1</sub>⟩⟨χ<sub>l + 1</sub>| ⊗ <span class=\"nm\" data-def=\"A\">A</span>(j, 2 : 3)</span>)<span class=\"nm\" data-def=\"CR\">C(R<sub>l + 1</sub>)</span>[q[l + 1], q[1]]"
          ],
          "lines": [],
          "kids": []
         },
         {
          "id": "n4_dist",
          "rule": "Dist",
          "status": "fails",
          "note": "different qubits: counterexample l=0",
          "entail": true,
          "lhs": [
           "0 ≤ l ∧ l ≤ 3 ∧ l &lt; 3",
           ""
          ],
          "rhs": [
           "Dist(q[l + 1], q[1])",
           ""
          ],
          "lines": [],
          "kids": []
         },
         {
          "id": "n2_ass",
          "rule": "Ass",
          "status": "rule",
          "note": "",
          "pre": [
           "0 ≤ l + 1 ∧ l + 1 ≤ 3",
           "<span class=\"nm\" data-def=\"CR\">C(R<sub>l + 1</sub>)</span>[q[l + 1], q[1]]<sup>†</sup>(<span class=\"sub\">|<span class=\"nm\" data-def=\"chi\">χ</span><sub>l + 1</sub>⟩⟨χ<sub>l + 1</sub>| ⊗ <span class=\"nm\" data-def=\"A\">A</span>(j, 2 : 3)</span>)<span class=\"nm\" data-def=\"CR\">C(R<sub>l + 1</sub>)</span>[q[l + 1], q[1]]"
          ],
          "post": [
           "0 ≤ l ∧ l ≤ 3",
           "<span class=\"nm\" data-def=\"CR\">C(R<sub>l</sub>)</span>[q[l], q[1]]<sup>†</sup>(<span class=\"sub\">|<span class=\"nm\" data-def=\"chi\">χ</span><sub>l</sub>⟩⟨χ<sub>l</sub>| ⊗ <span class=\"nm\" data-def=\"A\">A</span>(j, 2 : 3)</span>)<span class=\"nm\" data-def=\"CR\">C(R<sub>l</sub>)</span>[q[l], q[1]]"
          ],
          "prog": "l := l + 1",
          "lines": [
           3
          ],
          "marks": {
           "pre": [
            "0 ≤ <span class=\"sb\">l + 1</span> ∧ <span class=\"sb\">l + 1</span> ≤ 3",
            "<span class=\"nm\" data-def=\"CR\">C(R<sub><span class=\"sb\">l + 1</span></sub>)</span>[q[<span class=\"sb\">l + 1</span>], q[1]]<sup>†</sup>(<span class=\"sub\">|<span class=\"nm\" data-def=\"chi\">χ</span><sub><span class=\"sb\">l + 1</span></sub>⟩⟨χ<sub><span class=\"sb\">l + 1</span></sub>| ⊗ <span class=\"nm\" data-def=\"A\">A</span>(j, 2 : 3)</span>)<span class=\"nm\" data-def=\"CR\">C(R<sub><span class=\"sb\">l + 1</span></sub>)</span>[q[<span class=\"sb\">l + 1</span>], q[1]]"
           ],
           "post": [
            "0 ≤ <span class=\"sbx\">l</span> ∧ <span class=\"sbx\">l</span> ≤ 3",
            "<span class=\"nm\" data-def=\"CR\">C(R<sub><span class=\"sbx\">l</span></sub>)</span>[q[<span class=\"sbx\">l</span>], q[1]]<sup>†</sup>(<span class=\"sub\">|<span class=\"nm\" data-def=\"chi\">χ</span><sub><span class=\"sbx\">l</span></sub>⟩⟨χ<sub><span class=\"sbx\">l</span></sub>| ⊗ <span class=\"nm\" data-def=\"A\">A</span>(j, 2 : 3)</span>)<span class=\"nm\" data-def=\"CR\">C(R<sub><span class=\"sbx\">l</span></sub>)</span>[q[<span class=\"sbx\">l</span>], q[1]]"
           ],
           "subst": "[<span class=\"sb\">l + 1</span>/<span class=\"sbx\">l</span>]"
          },
          "kids": []
         },
         {
          "id": "n1_uni",
          "rule": "Uni",
          "status": "rule",
          "note": "",
          "pre": [
           "0 ≤ l ∧ l ≤ 3",
           "<span class=\"nm\" data-def=\"CR\">C(R<sub>l</sub>)</span>[q[l], q[1]]<sup>†</sup>(<span class=\"sub\">|<span class=\"nm\" data-def=\"chi\">χ</span><sub>l</sub>⟩⟨χ<sub>l</sub>| ⊗ <span class=\"nm\" data-def=\"A\">A</span>(j, 2 : 3)</span>)<span class=\"nm\" data-def=\"CR\">C(R<sub>l</sub>)</span>[q[l], q[1]]"
          ],
          "post": [
           "0 ≤ l ∧ l ≤ 3",
           "|<span class=\"nm\" data-def=\"chi\">χ</span><sub>l</sub>⟩⟨χ<sub>l</sub>| ⊗ <span class=\"nm\" data-def=\"A\">A</span>(j, 2 : 3)"
          ],
          "prog": "<span class=\"nm\" data-def=\"CR\">C(R<sub>l</sub>)</span>[q[l], q[1]]",
          "lines": [
           4
          ],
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
         "0 ≤ l ∧ l ≤ 3 ∧ l &lt; 3 ∧ 3 − l = z1",
         "I"
        ],
        "post": [
         "3 − l &lt; z1",
         "I"
        ],
        "prog": "l := l + 1; <span class=\"nm\" data-def=\"CR\">C(R<sub>l</sub>)</span>[q[l], q[1]]",
        "lines": [
         3,
         4
        ],
        "kids": [
         {
          "id": "n11_ent",
          "rule": "Conseq",
          "status": "checked",
          "note": "classical: Z3; quantum: equal for l=1 (SymPy); equal for l=2 (SymPy); not compared where a side is undefined (l=0), see Dist",
          "entail": true,
          "lhs": [
           "0 ≤ l ∧ l ≤ 3 ∧ l &lt; 3 ∧ 3 − l = z1",
           "I"
          ],
          "rhs": [
           "3 − (l + 1) &lt; z1",
           "<span class=\"nm\" data-def=\"CR\">C(R<sub>l + 1</sub>)</span>[q[l + 1], q[1]]<sup>†</sup>I<span class=\"nm\" data-def=\"CR\">C(R<sub>l + 1</sub>)</span>[q[l + 1], q[1]]"
          ],
          "lines": [],
          "kids": []
         },
         {
          "id": "n10_dist",
          "rule": "Dist",
          "status": "fails",
          "note": "different qubits: counterexample z1=3, l=0",
          "entail": true,
          "lhs": [
           "0 ≤ l ∧ l ≤ 3 ∧ l &lt; 3 ∧ 3 − l = z1",
           ""
          ],
          "rhs": [
           "Dist(q[l + 1], q[1])",
           ""
          ],
          "lines": [],
          "kids": []
         },
         {
          "id": "n8_ass",
          "rule": "Ass",
          "status": "rule",
          "note": "",
          "pre": [
           "3 − (l + 1) &lt; z1",
           "<span class=\"nm\" data-def=\"CR\">C(R<sub>l + 1</sub>)</span>[q[l + 1], q[1]]<sup>†</sup>I<span class=\"nm\" data-def=\"CR\">C(R<sub>l + 1</sub>)</span>[q[l + 1], q[1]]"
          ],
          "post": [
           "3 − l &lt; z1",
           "<span class=\"nm\" data-def=\"CR\">C(R<sub>l</sub>)</span>[q[l], q[1]]<sup>†</sup>I<span class=\"nm\" data-def=\"CR\">C(R<sub>l</sub>)</span>[q[l], q[1]]"
          ],
          "prog": "l := l + 1",
          "lines": [
           3
          ],
          "marks": {
           "pre": [
            "3 − <span class=\"sb\">(l + 1)</span> &lt; z1",
            "<span class=\"nm\" data-def=\"CR\">C(R<sub><span class=\"sb\">l + 1</span></sub>)</span>[q[<span class=\"sb\">l + 1</span>], q[1]]<sup>†</sup>I<span class=\"nm\" data-def=\"CR\">C(R<sub><span class=\"sb\">l + 1</span></sub>)</span>[q[<span class=\"sb\">l + 1</span>], q[1]]"
           ],
           "post": [
            "3 − <span class=\"sbx\">l</span> &lt; z1",
            "<span class=\"nm\" data-def=\"CR\">C(R<sub><span class=\"sbx\">l</span></sub>)</span>[q[<span class=\"sbx\">l</span>], q[1]]<sup>†</sup>I<span class=\"nm\" data-def=\"CR\">C(R<sub><span class=\"sbx\">l</span></sub>)</span>[q[<span class=\"sbx\">l</span>], q[1]]"
           ],
           "subst": "[<span class=\"sb\">l + 1</span>/<span class=\"sbx\">l</span>]"
          },
          "kids": []
         },
         {
          "id": "n7_uni",
          "rule": "Uni",
          "status": "rule",
          "note": "",
          "pre": [
           "3 − l &lt; z1",
           "<span class=\"nm\" data-def=\"CR\">C(R<sub>l</sub>)</span>[q[l], q[1]]<sup>†</sup>I<span class=\"nm\" data-def=\"CR\">C(R<sub>l</sub>)</span>[q[l], q[1]]"
          ],
          "post": [
           "3 − l &lt; z1",
           "I"
          ],
          "prog": "<span class=\"nm\" data-def=\"CR\">C(R<sub>l</sub>)</span>[q[l], q[1]]",
          "lines": [
           4
          ],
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
         "0 ≤ l ∧ l ≤ 3",
         "I"
        ],
        "rhs": [
         "3 − l ≥ 0",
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
      "note": "classical: Z3; quantum: equal for j1=0, j2=0, j3=0, l=3 (SymPy); equal for j1=0, j2=0, j3=1, l=3 (SymPy); equal for j1=0, j2=1, j3=0, l=3 (SymPy); equal for j1=0, j2=1, j3=1, l=3 (SymPy); equal for j1=1, j2=0, j3=0, l=3 (SymPy); equal for j1=1, j2=0, j3=1, l=3 (SymPy); equal for j1=1, j2=1, j3=0, l=3 (SymPy); equal for j1=1, j2=1, j3=1, l=3 (SymPy)",
      "entail": true,
      "lhs": [
       "0 ≤ l ∧ l ≤ 3 ∧ ¬(l &lt; 3)",
       "|<span class=\"nm\" data-def=\"chi\">χ</span><sub>l</sub>⟩⟨χ<sub>l</sub>| ⊗ <span class=\"nm\" data-def=\"A\">A</span>(j, 2 : 3)"
      ],
      "rhs": [
       "true",
       "|<span class=\"nm\" data-def=\"psi\">ψ</span><sub>1</sub>⟩⟨ψ<sub>1</sub>| ⊗ <span class=\"nm\" data-def=\"A\">A</span>(j, 2 : 3)"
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
  "checked": 5,
  "fails": 2
 },
 "matrixNotes": [],
 "states": {
  "pre": {
   "q[1]": "|<span class=\"nm\" data-def=\"phi\">φ₁</span>⟩",
   "q[2]": "|<span class=\"nm\" data-def=\"j\">j₂</span>⟩",
   "q[3]": "|<span class=\"nm\" data-def=\"j\">j₃</span>⟩"
  },
  "1": {
   "q[1]": "|<span class=\"nm\" data-def=\"phi\">φ₁</span>⟩",
   "q[2]": "|<span class=\"nm\" data-def=\"j\">j₂</span>⟩",
   "q[3]": "|<span class=\"nm\" data-def=\"j\">j₃</span>⟩"
  },
  "2": {
   "q[1]": "|<span class=\"nm\" data-def=\"phi\">φ₁</span>⟩",
   "q[2]": "|<span class=\"nm\" data-def=\"j\">j₂</span>⟩",
   "q[3]": "|<span class=\"nm\" data-def=\"j\">j₃</span>⟩"
  },
  "3": {
   "q[1]": "|<span class=\"nm\" data-def=\"phi\">φ₁</span>⟩",
   "q[2]": "|<span class=\"nm\" data-def=\"j\">j₂</span>⟩",
   "q[3]": "|<span class=\"nm\" data-def=\"j\">j₃</span>⟩"
  },
  "4": {
   "q[1]": "|<span class=\"nm\" data-def=\"chi\">χ₂</span>⟩",
   "q[2]": "|<span class=\"nm\" data-def=\"j\">j₂</span>⟩",
   "q[3]": "|<span class=\"nm\" data-def=\"j\">j₃</span>⟩"
  },
  "5": {
   "q[1]": "|<span class=\"nm\" data-def=\"psi\">ψ₁</span>⟩",
   "q[2]": "|<span class=\"nm\" data-def=\"j\">j₂</span>⟩",
   "q[3]": "|<span class=\"nm\" data-def=\"j\">j₃</span>⟩"
  },
  "post": {
   "q[1]": "|<span class=\"nm\" data-def=\"psi\">ψ₁</span>⟩",
   "q[2]": "|<span class=\"nm\" data-def=\"j\">j₂</span>⟩",
   "q[3]": "|<span class=\"nm\" data-def=\"j\">j₃</span>⟩"
  },
  "byEnv": {
   "4": [
    {
     "env": {
      "l": 2
     },
     "q[1]": "|<span class=\"nm\" data-def=\"chi\">χ₂</span>⟩",
     "q[2]": "|<span class=\"nm\" data-def=\"j\">j₂</span>⟩",
     "q[3]": "|<span class=\"nm\" data-def=\"j\">j₃</span>⟩"
    },
    {
     "env": {
      "l": 3
     },
     "q[1]": "|<span class=\"nm\" data-def=\"psi\">ψ₁</span>⟩",
     "q[2]": "|<span class=\"nm\" data-def=\"j\">j₂</span>⟩",
     "q[3]": "|<span class=\"nm\" data-def=\"j\">j₃</span>⟩"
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
       "q[1]"
      ],
      "Had",
      "0.j₁"
     ],
     [
      [
       "q[2]"
      ],
      "Nor",
      "j₂"
     ],
     [
      [
       "q[3]"
      ],
      "Nor",
      "j₃"
     ]
    ]
   },
   "1": {
    "gamma": [
     [
      [
       "q[1]"
      ],
      "Had",
      "0.j₁"
     ],
     [
      [
       "q[2]"
      ],
      "Nor",
      "j₂"
     ],
     [
      [
       "q[3]"
      ],
      "Nor",
      "j₃"
     ]
    ],
    "env": {
     "l": 1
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
       "q[1]"
      ],
      "Had",
      "0.j₁"
     ],
     [
      [
       "q[2]"
      ],
      "Nor",
      "j₂"
     ],
     [
      [
       "q[3]"
      ],
      "Nor",
      "j₃"
     ]
    ],
    "env": {
     "l": 1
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
       "q[1]"
      ],
      "Had",
      "0.j₁"
     ],
     [
      [
       "q[2]"
      ],
      "Nor",
      "j₂"
     ],
     [
      [
       "q[3]"
      ],
      "Nor",
      "j₃"
     ]
    ],
    "env": {
     "l": 2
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
       "q[1]"
      ],
      "Had",
      "0.j₁j₂"
     ],
     [
      [
       "q[2]"
      ],
      "Nor",
      "j₂"
     ],
     [
      [
       "q[3]"
      ],
      "Nor",
      "j₃"
     ]
    ],
    "env": {
     "l": 2
    },
    "rule": [
     "G-Ctrl",
     "G-One"
    ],
    "why": [
     "q[2] is Nor(j₂) and a control of the gate, so it stays Nor(j₂)",
     "q[1] goes from Had(0.j₁) to Had(0.j₁j₂): the gate maps basis states to basis states"
    ]
   },
   "5": {
    "gamma": [
     [
      [
       "q[1]"
      ],
      "Had",
      "0.j₁j₂j₃"
     ],
     [
      [
       "q[2]"
      ],
      "Nor",
      "j₂"
     ],
     [
      [
       "q[3]"
      ],
      "Nor",
      "j₃"
     ]
    ],
    "env": {
     "l": 3
    }
   },
   "post": {
    "gamma": [
     [
      [
       "q[1]"
      ],
      "Had",
      "0.j₁j₂j₃"
     ],
     [
      [
       "q[2]"
      ],
      "Nor",
      "j₂"
     ],
     [
      [
       "q[3]"
      ],
      "Nor",
      "j₃"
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
   "type-CH": "CH: any state of the session's qubits, which may be entangled (Qafny v1's CH; EN in the ECOOP version). Nor(b) ⊑ Nor ⊑ CH and Had(r) ⊑ Had ⊑ CH: Nor ⊑ CH and Had ⊑ CH are Qafny's, and the steps Nor(b) ⊑ Nor and Had(r) ⊑ Had are ours.",
   "rule-G-Ctrl": "(G-Ctrl, ours) While the gate acts on two or more qubits: a qubit of type Nor(b) on which it is block-diagonal (a control: the gate is |0⟩⟨0| ⊗ U<sub>0</sub> + |1⟩⟨1| ⊗ U<sub>1</sub> on it) stays Nor(b) and joins no session. On a basis state the gate only applies U<sub>b</sub> to the other qubits, which are typed next: with U<sub>0</sub> where b = 0 and with U<sub>1</sub> where b = 1. Qafny's T-If, its rule for a quantum conditional, has guard and body in one CH session here.",
   "rule-G-One": "(G-One, ours; for H on Nor(b), Had(b/2) is the state that the proof rule PH-N of Qafny's arXiv version gives) One qubit is left, so no session changes; its type follows from the gate's entries. A gate with one nonzero entry per column keeps Nor and Had: a diagonal one adds its relative phase to Had(r), an anti-diagonal one flips the bit of Nor(b). A Hadamard-like gate (every entry of modulus 1/√2) turns Nor(b) into Had, and turns Had(r) back into Nor(b′) when the phase r, plus the relative phase of the gate's first row, is 0 or ½ (for H: r ≡ b′/2). Any other gate makes the qubit CH. A qubit inside a CH session leaves the session as it is.",
   "rule-G-Perm": "(G-Perm, ours) The gate only permutes qubits (SWAP): sessions and types move with the qubits.",
   "rule-G-Basis": "(G-Basis, ours; in Qafny's oracle semantics a Nor value goes to a Nor value; its T-Oracle asks for a CH session) The qubits left are all Nor and the gate maps basis states to basis states (one nonzero entry per column): they stay Nor, with the bits the gate computes.",
   "rule-G-Merge": "(G-Merge, ours; Qafny merges sessions with T-Par and the join line of its environment order ⪯) Otherwise the sessions of the qubits left merge into one CH session.",
   "rule-T-Meas": "(T-Meas, adapted from Qafny T-Mea) m := M[q] with every outcome a computational basis state: q leaves its session and is Nor; the rest of the session stays CH. When the measured qubits come from several sessions, what is left of these sessions merges into one CH session. In Qafny the measured qubits leave the environment; here q stays, in a basis state. Any other measurement merges the sessions of the measured qubits.",
   "rule-T-Init": "(T-Init, ours; Qafny's TInit only allocates fresh qubits) q := |0⟩: q leaves its session and is Nor(0); the rest of the session stays CH.",
   "rule-T-Assign": "(T-Assign, ours; Qafny substitutes classical values while type checking (T-Exp)) x := e changes no session; the value of x is tracked.",
   "rule-T-Skip": "(T-Skip, Qafny TSkip; the assert case is ours) skip and assertions change nothing.",
   "rule-T-Seq": "(T-Seq, Qafny T-Seq) S₁; S₂: the sessions after S₁ are the sessions before S₂.",
   "rule-T-If": "(T-If, ours) Classical if (not Qafny's T-If, which types a quantum conditional): each branch is typed in the classical states that take it, and where both run, the results are joined.",
   "rule-T-While": "(T-While, ours) A loop whose counter is known is typed pass by pass, one pass for each value of the counter (Qafny's T-Loop, for for-loops, also has a premise for each j, over one environment with the loop variable free). Any other loop is typed by the least fixpoint over the lattice (joins).",
   "rule-Join": "(Join, ours) Join of two type environments: equal types stay; Nor(b) and Nor(b′) with b ≠ b′ give Nor, likewise Had; Nor and Had give CH. Two partitions join by merging the sessions that overlap.",
   "session": "A session is a group of qubits that may be entangled; a type environment Γ says that the state is a tensor product across its sessions (Qafny's session, arXiv 2211.06411v1; the ECOOP 2024 version calls it a locus). Sessions here are derived by the typing rules, not computed from states.",
   "conservative": "The rules keep these qubits in one session, but on this line the computed state factors between them: the rules over-approximate here. They never split finer than the computed state; generation stops with an error if they do."
  },
  "input": "the input state of the simulation",
  "byEnv": {
   "2": [
    {
     "env": {
      "l": 1
     },
     "gamma": [
      [
       [
        "q[1]"
       ],
       "Had",
       "0.j₁"
      ],
      [
       [
        "q[2]"
       ],
       "Nor",
       "j₂"
      ],
      [
       [
        "q[3]"
       ],
       "Nor",
       "j₃"
      ]
     ],
     "rule": [
      "T-While"
     ],
     "why": []
    },
    {
     "env": {
      "l": 2
     },
     "gamma": [
      [
       [
        "q[1]"
       ],
       "Had",
       "0.j₁j₂"
      ],
      [
       [
        "q[2]"
       ],
       "Nor",
       "j₂"
      ],
      [
       [
        "q[3]"
       ],
       "Nor",
       "j₃"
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
      "l": 2
     },
     "gamma": [
      [
       [
        "q[1]"
       ],
       "Had",
       "0.j₁"
      ],
      [
       [
        "q[2]"
       ],
       "Nor",
       "j₂"
      ],
      [
       [
        "q[3]"
       ],
       "Nor",
       "j₃"
      ]
     ],
     "rule": [
      "T-Assign"
     ],
     "why": []
    },
    {
     "env": {
      "l": 3
     },
     "gamma": [
      [
       [
        "q[1]"
       ],
       "Had",
       "0.j₁j₂"
      ],
      [
       [
        "q[2]"
       ],
       "Nor",
       "j₂"
      ],
      [
       [
        "q[3]"
       ],
       "Nor",
       "j₃"
      ]
     ],
     "rule": [
      "T-Assign"
     ],
     "why": []
    }
   ],
   "4": [
    {
     "env": {
      "l": 2
     },
     "gamma": [
      [
       [
        "q[1]"
       ],
       "Had",
       "0.j₁j₂"
      ],
      [
       [
        "q[2]"
       ],
       "Nor",
       "j₂"
      ],
      [
       [
        "q[3]"
       ],
       "Nor",
       "j₃"
      ]
     ],
     "rule": [
      "G-Ctrl",
      "G-One"
     ],
     "why": [
      "q[2] is Nor(j₂) and a control of the gate, so it stays Nor(j₂)",
      "q[1] goes from Had(0.j₁) to Had(0.j₁j₂): the gate maps basis states to basis states"
     ]
    },
    {
     "env": {
      "l": 3
     },
     "gamma": [
      [
       [
        "q[1]"
       ],
       "Had",
       "0.j₁j₂j₃"
      ],
      [
       [
        "q[2]"
       ],
       "Nor",
       "j₂"
      ],
      [
       [
        "q[3]"
       ],
       "Nor",
       "j₃"
      ]
     ],
     "rule": [
      "G-Ctrl",
      "G-One"
     ],
     "why": [
      "q[3] is Nor(j₃) and a control of the gate, so it stays Nor(j₃)",
      "q[1] goes from Had(0.j₁j₂) to Had(0.j₁j₂j₃): the gate maps basis states to basis states"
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
  "4": "q[1] : |<span class=\"nm\" data-def=\"phi\">φ₁</span>⟩, q[2] : |<span class=\"nm\" data-def=\"j\">j₂</span>⟩, q[3] : |<span class=\"nm\" data-def=\"j\">j₃</span>⟩ ↦ q[1] : |<span class=\"nm\" data-def=\"chi\">χ₂</span>⟩, q[2] : |<span class=\"nm\" data-def=\"j\">j₂</span>⟩, q[3] : |<span class=\"nm\" data-def=\"j\">j₃</span>⟩"
 },
 "probs": {},
 "statesNote": "computed by symbolic simulation",
 "group": "Ours",
 "variantOf": "qftloop",
 "variantLabel": "invariant bound too loose (Dist fails)"
};
