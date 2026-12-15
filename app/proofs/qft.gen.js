(window.QHL_EXAMPLES = window.QHL_EXAMPLES || {})["qft"] = {
 "title": "Quantum Fourier transform, n = 3 (Ying, Example 5.2)",
 "source": [
  "{ H[q[1]];",
  "  assert P1;",
  "  CR2[q[2], q[1]];",
  "  CR3[q[3], q[1]];",
  "  assert Q1;",
  "  { H[q[2]];",
  "    assert Q1P2;",
  "    CR2[q[3], q[2]];",
  "    assert Q1Q2;",
  "    { H[q[3]] } } };",
  "assert Bs;",
  "SWAP[q[1], q[3]]"
 ],
 "qubits": [
  "q[1]",
  "q[2]",
  "q[3]"
 ],
 "cvars": {
  "j1": "bit",
  "j2": "bit",
  "j3": "bit"
 },
 "outcomes": {},
 "defs": {
  "j": "j = j<sub>1</sub>j<sub>2</sub>j<sub>3</sub>, the input bits, with j<sub>1</sub> the most significant. They are classical, the program never changes them, and the derivation holds for every j. 0.j<sub>1</sub>j<sub>2</sub> is the binary fraction j<sub>1</sub>/2 + j<sub>2</sub>/4",
  "A": "A(j, k : l) = |j<sub>k</sub> … j<sub>l</sub>⟩<sub>q[k:l]</sub>⟨j<sub>k</sub> … j<sub>l</sub>|, the input basis state on q[k], …, q[l]; j = j<sub>1</sub>j<sub>2</sub>j<sub>3</sub> is a classical bit string",
  "phi": "|φ<sub>m</sub>⟩ = (|0⟩ + e<sup>2πi·0.j<sub>m</sub></sup>|1⟩)/√2, the state of q[m] right after H[q[m]]",
  "psi": "|ψ<sub>m</sub>⟩ = (|0⟩ + e<sup>2πi·0.j<sub>m</sub>…j<sub>3</sub></sup>|1⟩)/√2, the state of q[m] after its controlled rotations",
  "Bstar": "B*(j, 1 : 3) = |ψ<sub>1</sub>⟩⟨ψ<sub>1</sub>| ⊗ |ψ<sub>2</sub>⟩⟨ψ<sub>2</sub>| ⊗ |ψ<sub>3</sub>⟩⟨ψ<sub>3</sub>|, the QFT output before the qubits are reversed",
  "B": "B(j, 1 : 3) = |ψ<sub>3</sub>⟩⟨ψ<sub>3</sub>| ⊗ |ψ<sub>2</sub>⟩⟨ψ<sub>2</sub>| ⊗ |ψ<sub>1</sub>⟩⟨ψ<sub>1</sub>|, the QFT of |j⟩",
  "CR": "C(R<sub>l</sub>)[c, t]: controlled phase, |11⟩ ↦ e<sup>2πi/2<sup>l</sup></sup>|11⟩, other basis states unchanged"
 },
 "program": {
  "sid": "s1",
  "line": 1,
  "node": "n26_seqconseq",
  "text": "H[q[1]]; <span class=\"nm\" data-def=\"CR\">C(R<sub>2</sub>)</span>[q[2], q[1]]; <span class=\"nm\" data-def=\"CR\">C(R<sub>3</sub>)</span>[q[3], q[1]]; H[q[2]]; <span class=\"nm\" data-def=\"CR\">C(R<sub>2</sub>)</span>[q[3], q[2]]; H[q[3]]; SWAP[q[1], q[3]]",
  "kind": "seq",
  "items": [
   {
    "sid": "s2",
    "line": 1,
    "node": "n23_seq",
    "text": "H[q[1]]; <span class=\"nm\" data-def=\"CR\">C(R<sub>2</sub>)</span>[q[2], q[1]]; <span class=\"nm\" data-def=\"CR\">C(R<sub>3</sub>)</span>[q[3], q[1]]; H[q[2]]; <span class=\"nm\" data-def=\"CR\">C(R<sub>2</sub>)</span>[q[3], q[2]]; H[q[3]]",
    "kind": "seq",
    "items": [
     {
      "sid": "s3",
      "line": 1,
      "node": "n21_uni",
      "text": "H[q[1]]",
      "kind": "unitary",
      "gate": "H",
      "qs": [
       "q[1]"
      ]
     },
     {
      "sid": "s4",
      "line": 2,
      "node": null,
      "text": "",
      "kind": "assert",
      "name": "P1",
      "assertion": [
       "true",
       "|<span class=\"nm\" data-def=\"phi\">φ</span><sub>1</sub>⟩⟨φ<sub>1</sub>| ⊗ <span class=\"nm\" data-def=\"A\">A</span>(j, 2 : 3)"
      ]
     },
     {
      "sid": "s5",
      "line": 3,
      "node": "n17_uni",
      "text": "<span class=\"nm\" data-def=\"CR\">C(R<sub>2</sub>)</span>[q[2], q[1]]",
      "kind": "unitary",
      "gate": "CR2",
      "qs": [
       "q[2]",
       "q[1]"
      ]
     },
     {
      "sid": "s6",
      "line": 4,
      "node": "n16_uni",
      "text": "<span class=\"nm\" data-def=\"CR\">C(R<sub>3</sub>)</span>[q[3], q[1]]",
      "kind": "unitary",
      "gate": "CR3",
      "qs": [
       "q[3]",
       "q[1]"
      ]
     },
     {
      "sid": "s7",
      "line": 5,
      "node": null,
      "text": "",
      "kind": "assert",
      "name": "Q1",
      "assertion": [
       "true",
       "|<span class=\"nm\" data-def=\"psi\">ψ</span><sub>1</sub>⟩⟨ψ<sub>1</sub>| ⊗ <span class=\"nm\" data-def=\"A\">A</span>(j, 2 : 3)"
      ]
     },
     {
      "sid": "s8",
      "line": 6,
      "node": "n15_seqconseq",
      "text": "H[q[2]]; <span class=\"nm\" data-def=\"CR\">C(R<sub>2</sub>)</span>[q[3], q[2]]; H[q[3]]",
      "kind": "seq",
      "items": [
       {
        "sid": "s9",
        "line": 6,
        "node": "n11_uni",
        "text": "H[q[2]]",
        "kind": "unitary",
        "gate": "H",
        "qs": [
         "q[2]"
        ]
       },
       {
        "sid": "s10",
        "line": 7,
        "node": null,
        "text": "",
        "kind": "assert",
        "name": "Q1P2",
        "assertion": [
         "true",
         "|<span class=\"nm\" data-def=\"psi\">ψ</span><sub>1</sub>⟩⟨ψ<sub>1</sub>| ⊗ |<span class=\"nm\" data-def=\"phi\">φ</span><sub>2</sub>⟩⟨φ<sub>2</sub>| ⊗ <span class=\"nm\" data-def=\"A\">A</span>(j, 3 : 3)"
        ]
       },
       {
        "sid": "s11",
        "line": 8,
        "node": "n8_uni",
        "text": "<span class=\"nm\" data-def=\"CR\">C(R<sub>2</sub>)</span>[q[3], q[2]]",
        "kind": "unitary",
        "gate": "CR2",
        "qs": [
         "q[3]",
         "q[2]"
        ]
       },
       {
        "sid": "s12",
        "line": 9,
        "node": null,
        "text": "",
        "kind": "assert",
        "name": "Q1Q2",
        "assertion": [
         "true",
         "|<span class=\"nm\" data-def=\"psi\">ψ</span><sub>1</sub>⟩⟨ψ<sub>1</sub>| ⊗ |<span class=\"nm\" data-def=\"psi\">ψ</span><sub>2</sub>⟩⟨ψ<sub>2</sub>| ⊗ <span class=\"nm\" data-def=\"A\">A</span>(j, 3 : 3)"
        ]
       },
       {
        "sid": "s13",
        "line": 10,
        "node": "n7_seqconseq",
        "text": "H[q[3]]",
        "kind": "seq",
        "items": [
         {
          "sid": "s14",
          "line": 10,
          "node": "n4_uni",
          "text": "H[q[3]]",
          "kind": "unitary",
          "gate": "H",
          "qs": [
           "q[3]"
          ]
         }
        ]
       }
      ]
     }
    ]
   },
   {
    "sid": "s15",
    "line": 11,
    "node": null,
    "text": "",
    "kind": "assert",
    "name": "Bs",
    "assertion": [
     "true",
     "<span class=\"nm\" data-def=\"Bstar\">B*</span>(j, 1 : 3)"
    ]
   },
   {
    "sid": "s16",
    "line": 12,
    "node": "n1_uni",
    "text": "SWAP[q[1], q[3]]",
    "kind": "unitary",
    "gate": "SWAP",
    "qs": [
     "q[1]",
     "q[3]"
    ]
   }
  ]
 },
 "tree": {
  "id": "n26_seqconseq",
  "rule": "Seq + Conseq",
  "status": "rule",
  "note": "",
  "pre": [
   "true",
   "<span class=\"nm\" data-def=\"A\">A</span>(j, 1 : 3)"
  ],
  "post": [
   "true",
   "<span class=\"nm\" data-def=\"B\">B</span>(j, 1 : 3)"
  ],
  "prog": "H[q[1]]; <span class=\"nm\" data-def=\"CR\">C(R<sub>2</sub>)</span>[q[2], q[1]]; <span class=\"nm\" data-def=\"CR\">C(R<sub>3</sub>)</span>[q[3], q[1]]; H[q[2]]; <span class=\"nm\" data-def=\"CR\">C(R<sub>2</sub>)</span>[q[3], q[2]]; H[q[3]]; SWAP[q[1], q[3]]",
  "lines": [
   1,
   3,
   4,
   6,
   8,
   10,
   12
  ],
  "kids": [
   {
    "id": "n25_ent",
    "rule": "Conseq",
    "status": "checked",
    "note": "classical: Z3; quantum: equal for j1=0, j2=0, j3=0 (SymPy); equal for j1=0, j2=0, j3=1 (SymPy); equal for j1=0, j2=1, j3=0 (SymPy); equal for j1=0, j2=1, j3=1 (SymPy); equal for j1=1, j2=0, j3=0 (SymPy); equal for j1=1, j2=0, j3=1 (SymPy); equal for j1=1, j2=1, j3=0 (SymPy); equal for j1=1, j2=1, j3=1 (SymPy)",
    "entail": true,
    "lhs": [
     "true",
     "<span class=\"nm\" data-def=\"A\">A</span>(j, 1 : 3)"
    ],
    "rhs": [
     "true",
     "H[q[1]]<sup>†</sup>(<span class=\"sub\">|<span class=\"nm\" data-def=\"phi\">φ</span><sub>1</sub>⟩⟨φ<sub>1</sub>| ⊗ <span class=\"nm\" data-def=\"A\">A</span>(j, 2 : 3)</span>)H[q[1]]"
    ],
    "lines": [],
    "kids": []
   },
   {
    "id": "n23_seq",
    "rule": "Seq",
    "status": "rule",
    "note": "",
    "pre": [
     "true",
     "H[q[1]]<sup>†</sup>(<span class=\"sub\">|<span class=\"nm\" data-def=\"phi\">φ</span><sub>1</sub>⟩⟨φ<sub>1</sub>| ⊗ <span class=\"nm\" data-def=\"A\">A</span>(j, 2 : 3)</span>)H[q[1]]"
    ],
    "post": [
     "true",
     "<span class=\"nm\" data-def=\"Bstar\">B*</span>(j, 1 : 3)"
    ],
    "prog": "H[q[1]]; <span class=\"nm\" data-def=\"CR\">C(R<sub>2</sub>)</span>[q[2], q[1]]; <span class=\"nm\" data-def=\"CR\">C(R<sub>3</sub>)</span>[q[3], q[1]]; H[q[2]]; <span class=\"nm\" data-def=\"CR\">C(R<sub>2</sub>)</span>[q[3], q[2]]; H[q[3]]",
    "lines": [
     1,
     3,
     4,
     6,
     8,
     10
    ],
    "kids": [
     {
      "id": "n21_uni",
      "rule": "Uni",
      "status": "rule",
      "note": "",
      "pre": [
       "true",
       "H[q[1]]<sup>†</sup>(<span class=\"sub\">|<span class=\"nm\" data-def=\"phi\">φ</span><sub>1</sub>⟩⟨φ<sub>1</sub>| ⊗ <span class=\"nm\" data-def=\"A\">A</span>(j, 2 : 3)</span>)H[q[1]]"
      ],
      "post": [
       "true",
       "|<span class=\"nm\" data-def=\"phi\">φ</span><sub>1</sub>⟩⟨φ<sub>1</sub>| ⊗ <span class=\"nm\" data-def=\"A\">A</span>(j, 2 : 3)"
      ],
      "prog": "H[q[1]]",
      "lines": [
       1
      ],
      "kids": []
     },
     {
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
      "prog": "<span class=\"nm\" data-def=\"CR\">C(R<sub>2</sub>)</span>[q[2], q[1]]; <span class=\"nm\" data-def=\"CR\">C(R<sub>3</sub>)</span>[q[3], q[1]]",
      "lines": [
       3,
       4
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
         "true",
         "<span class=\"nm\" data-def=\"CR\">C(R<sub>2</sub>)</span>[q[2], q[1]]<sup>†</sup>(<span class=\"sub\"><span class=\"nm\" data-def=\"CR\">C(R<sub>3</sub>)</span>[q[3], q[1]]<sup>†</sup>(<span class=\"sub\">|<span class=\"nm\" data-def=\"psi\">ψ</span><sub>1</sub>⟩⟨ψ<sub>1</sub>| ⊗ <span class=\"nm\" data-def=\"A\">A</span>(j, 2 : 3)</span>)<span class=\"nm\" data-def=\"CR\">C(R<sub>3</sub>)</span>[q[3], q[1]]</span>)<span class=\"nm\" data-def=\"CR\">C(R<sub>2</sub>)</span>[q[2], q[1]]"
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
         "true",
         "<span class=\"nm\" data-def=\"CR\">C(R<sub>2</sub>)</span>[q[2], q[1]]<sup>†</sup>(<span class=\"sub\"><span class=\"nm\" data-def=\"CR\">C(R<sub>3</sub>)</span>[q[3], q[1]]<sup>†</sup>(<span class=\"sub\">|<span class=\"nm\" data-def=\"psi\">ψ</span><sub>1</sub>⟩⟨ψ<sub>1</sub>| ⊗ <span class=\"nm\" data-def=\"A\">A</span>(j, 2 : 3)</span>)<span class=\"nm\" data-def=\"CR\">C(R<sub>3</sub>)</span>[q[3], q[1]]</span>)<span class=\"nm\" data-def=\"CR\">C(R<sub>2</sub>)</span>[q[2], q[1]]"
        ],
        "post": [
         "true",
         "<span class=\"nm\" data-def=\"CR\">C(R<sub>3</sub>)</span>[q[3], q[1]]<sup>†</sup>(<span class=\"sub\">|<span class=\"nm\" data-def=\"psi\">ψ</span><sub>1</sub>⟩⟨ψ<sub>1</sub>| ⊗ <span class=\"nm\" data-def=\"A\">A</span>(j, 2 : 3)</span>)<span class=\"nm\" data-def=\"CR\">C(R<sub>3</sub>)</span>[q[3], q[1]]"
        ],
        "prog": "<span class=\"nm\" data-def=\"CR\">C(R<sub>2</sub>)</span>[q[2], q[1]]",
        "lines": [
         3
        ],
        "kids": []
       },
       {
        "id": "n16_uni",
        "rule": "Uni",
        "status": "rule",
        "note": "",
        "pre": [
         "true",
         "<span class=\"nm\" data-def=\"CR\">C(R<sub>3</sub>)</span>[q[3], q[1]]<sup>†</sup>(<span class=\"sub\">|<span class=\"nm\" data-def=\"psi\">ψ</span><sub>1</sub>⟩⟨ψ<sub>1</sub>| ⊗ <span class=\"nm\" data-def=\"A\">A</span>(j, 2 : 3)</span>)<span class=\"nm\" data-def=\"CR\">C(R<sub>3</sub>)</span>[q[3], q[1]]"
        ],
        "post": [
         "true",
         "|<span class=\"nm\" data-def=\"psi\">ψ</span><sub>1</sub>⟩⟨ψ<sub>1</sub>| ⊗ <span class=\"nm\" data-def=\"A\">A</span>(j, 2 : 3)"
        ],
        "prog": "<span class=\"nm\" data-def=\"CR\">C(R<sub>3</sub>)</span>[q[3], q[1]]",
        "lines": [
         4
        ],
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
       "true",
       "|<span class=\"nm\" data-def=\"psi\">ψ</span><sub>1</sub>⟩⟨ψ<sub>1</sub>| ⊗ <span class=\"nm\" data-def=\"A\">A</span>(j, 2 : 3)"
      ],
      "post": [
       "true",
       "<span class=\"nm\" data-def=\"Bstar\">B*</span>(j, 1 : 3)"
      ],
      "prog": "H[q[2]]; <span class=\"nm\" data-def=\"CR\">C(R<sub>2</sub>)</span>[q[3], q[2]]; H[q[3]]",
      "lines": [
       6,
       8,
       10
      ],
      "kids": [
       {
        "id": "n14_ent",
        "rule": "Conseq",
        "status": "checked",
        "note": "classical: Z3; quantum: equal for j1=0, j2=0, j3=0 (SymPy); equal for j1=0, j2=0, j3=1 (SymPy); equal for j1=0, j2=1, j3=0 (SymPy); equal for j1=0, j2=1, j3=1 (SymPy); equal for j1=1, j2=0, j3=0 (SymPy); equal for j1=1, j2=0, j3=1 (SymPy); equal for j1=1, j2=1, j3=0 (SymPy); equal for j1=1, j2=1, j3=1 (SymPy)",
        "entail": true,
        "lhs": [
         "true",
         "|<span class=\"nm\" data-def=\"psi\">ψ</span><sub>1</sub>⟩⟨ψ<sub>1</sub>| ⊗ <span class=\"nm\" data-def=\"A\">A</span>(j, 2 : 3)"
        ],
        "rhs": [
         "true",
         "H[q[2]]<sup>†</sup>(<span class=\"sub\">|<span class=\"nm\" data-def=\"psi\">ψ</span><sub>1</sub>⟩⟨ψ<sub>1</sub>| ⊗ |<span class=\"nm\" data-def=\"phi\">φ</span><sub>2</sub>⟩⟨φ<sub>2</sub>| ⊗ <span class=\"nm\" data-def=\"A\">A</span>(j, 3 : 3)</span>)H[q[2]]"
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
         "true",
         "H[q[2]]<sup>†</sup>(<span class=\"sub\">|<span class=\"nm\" data-def=\"psi\">ψ</span><sub>1</sub>⟩⟨ψ<sub>1</sub>| ⊗ |<span class=\"nm\" data-def=\"phi\">φ</span><sub>2</sub>⟩⟨φ<sub>2</sub>| ⊗ <span class=\"nm\" data-def=\"A\">A</span>(j, 3 : 3)</span>)H[q[2]]"
        ],
        "post": [
         "true",
         "|<span class=\"nm\" data-def=\"psi\">ψ</span><sub>1</sub>⟩⟨ψ<sub>1</sub>| ⊗ |<span class=\"nm\" data-def=\"phi\">φ</span><sub>2</sub>⟩⟨φ<sub>2</sub>| ⊗ <span class=\"nm\" data-def=\"A\">A</span>(j, 3 : 3)"
        ],
        "prog": "H[q[2]]",
        "lines": [
         6
        ],
        "kids": []
       },
       {
        "id": "n10_conseq",
        "rule": "Conseq",
        "status": "rule",
        "note": "",
        "pre": [
         "true",
         "|<span class=\"nm\" data-def=\"psi\">ψ</span><sub>1</sub>⟩⟨ψ<sub>1</sub>| ⊗ |<span class=\"nm\" data-def=\"phi\">φ</span><sub>2</sub>⟩⟨φ<sub>2</sub>| ⊗ <span class=\"nm\" data-def=\"A\">A</span>(j, 3 : 3)"
        ],
        "post": [
         "true",
         "|<span class=\"nm\" data-def=\"psi\">ψ</span><sub>1</sub>⟩⟨ψ<sub>1</sub>| ⊗ |<span class=\"nm\" data-def=\"psi\">ψ</span><sub>2</sub>⟩⟨ψ<sub>2</sub>| ⊗ <span class=\"nm\" data-def=\"A\">A</span>(j, 3 : 3)"
        ],
        "prog": "<span class=\"nm\" data-def=\"CR\">C(R<sub>2</sub>)</span>[q[3], q[2]]",
        "lines": [
         8
        ],
        "kids": [
         {
          "id": "n9_ent",
          "rule": "Conseq",
          "status": "checked",
          "note": "classical: Z3; quantum: equal for j1=0, j2=0, j3=0 (SymPy); equal for j1=0, j2=0, j3=1 (SymPy); equal for j1=0, j2=1, j3=0 (SymPy); equal for j1=0, j2=1, j3=1 (SymPy); equal for j1=1, j2=0, j3=0 (SymPy); equal for j1=1, j2=0, j3=1 (SymPy); equal for j1=1, j2=1, j3=0 (SymPy); equal for j1=1, j2=1, j3=1 (SymPy)",
          "entail": true,
          "lhs": [
           "true",
           "|<span class=\"nm\" data-def=\"psi\">ψ</span><sub>1</sub>⟩⟨ψ<sub>1</sub>| ⊗ |<span class=\"nm\" data-def=\"phi\">φ</span><sub>2</sub>⟩⟨φ<sub>2</sub>| ⊗ <span class=\"nm\" data-def=\"A\">A</span>(j, 3 : 3)"
          ],
          "rhs": [
           "true",
           "<span class=\"nm\" data-def=\"CR\">C(R<sub>2</sub>)</span>[q[3], q[2]]<sup>†</sup>(<span class=\"sub\">|<span class=\"nm\" data-def=\"psi\">ψ</span><sub>1</sub>⟩⟨ψ<sub>1</sub>| ⊗ |<span class=\"nm\" data-def=\"psi\">ψ</span><sub>2</sub>⟩⟨ψ<sub>2</sub>| ⊗ <span class=\"nm\" data-def=\"A\">A</span>(j, 3 : 3)</span>)<span class=\"nm\" data-def=\"CR\">C(R<sub>2</sub>)</span>[q[3], q[2]]"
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
           "true",
           "<span class=\"nm\" data-def=\"CR\">C(R<sub>2</sub>)</span>[q[3], q[2]]<sup>†</sup>(<span class=\"sub\">|<span class=\"nm\" data-def=\"psi\">ψ</span><sub>1</sub>⟩⟨ψ<sub>1</sub>| ⊗ |<span class=\"nm\" data-def=\"psi\">ψ</span><sub>2</sub>⟩⟨ψ<sub>2</sub>| ⊗ <span class=\"nm\" data-def=\"A\">A</span>(j, 3 : 3)</span>)<span class=\"nm\" data-def=\"CR\">C(R<sub>2</sub>)</span>[q[3], q[2]]"
          ],
          "post": [
           "true",
           "|<span class=\"nm\" data-def=\"psi\">ψ</span><sub>1</sub>⟩⟨ψ<sub>1</sub>| ⊗ |<span class=\"nm\" data-def=\"psi\">ψ</span><sub>2</sub>⟩⟨ψ<sub>2</sub>| ⊗ <span class=\"nm\" data-def=\"A\">A</span>(j, 3 : 3)"
          ],
          "prog": "<span class=\"nm\" data-def=\"CR\">C(R<sub>2</sub>)</span>[q[3], q[2]]",
          "lines": [
           8
          ],
          "kids": []
         }
        ]
       },
       {
        "id": "n7_seqconseq",
        "rule": "Seq + Conseq",
        "status": "rule",
        "note": "",
        "pre": [
         "true",
         "|<span class=\"nm\" data-def=\"psi\">ψ</span><sub>1</sub>⟩⟨ψ<sub>1</sub>| ⊗ |<span class=\"nm\" data-def=\"psi\">ψ</span><sub>2</sub>⟩⟨ψ<sub>2</sub>| ⊗ <span class=\"nm\" data-def=\"A\">A</span>(j, 3 : 3)"
        ],
        "post": [
         "true",
         "<span class=\"nm\" data-def=\"Bstar\">B*</span>(j, 1 : 3)"
        ],
        "prog": "H[q[3]]",
        "lines": [
         10
        ],
        "kids": [
         {
          "id": "n6_ent",
          "rule": "Conseq",
          "status": "checked",
          "note": "classical: Z3; quantum: equal for j1=0, j2=0, j3=0 (SymPy); equal for j1=0, j2=0, j3=1 (SymPy); equal for j1=0, j2=1, j3=0 (SymPy); equal for j1=0, j2=1, j3=1 (SymPy); equal for j1=1, j2=0, j3=0 (SymPy); equal for j1=1, j2=0, j3=1 (SymPy); equal for j1=1, j2=1, j3=0 (SymPy); equal for j1=1, j2=1, j3=1 (SymPy)",
          "entail": true,
          "lhs": [
           "true",
           "|<span class=\"nm\" data-def=\"psi\">ψ</span><sub>1</sub>⟩⟨ψ<sub>1</sub>| ⊗ |<span class=\"nm\" data-def=\"psi\">ψ</span><sub>2</sub>⟩⟨ψ<sub>2</sub>| ⊗ <span class=\"nm\" data-def=\"A\">A</span>(j, 3 : 3)"
          ],
          "rhs": [
           "true",
           "H[q[3]]<sup>†</sup>(<span class=\"sub\"><span class=\"nm\" data-def=\"Bstar\">B*</span>(j, 1 : 3)</span>)H[q[3]]"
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
           "true",
           "H[q[3]]<sup>†</sup>(<span class=\"sub\"><span class=\"nm\" data-def=\"Bstar\">B*</span>(j, 1 : 3)</span>)H[q[3]]"
          ],
          "post": [
           "true",
           "<span class=\"nm\" data-def=\"Bstar\">B*</span>(j, 1 : 3)"
          ],
          "prog": "H[q[3]]",
          "lines": [
           10
          ],
          "kids": []
         }
        ]
       }
      ]
     }
    ]
   },
   {
    "id": "n3_conseq",
    "rule": "Conseq",
    "status": "rule",
    "note": "",
    "pre": [
     "true",
     "<span class=\"nm\" data-def=\"Bstar\">B*</span>(j, 1 : 3)"
    ],
    "post": [
     "true",
     "<span class=\"nm\" data-def=\"B\">B</span>(j, 1 : 3)"
    ],
    "prog": "SWAP[q[1], q[3]]",
    "lines": [
     12
    ],
    "kids": [
     {
      "id": "n2_ent",
      "rule": "Conseq",
      "status": "checked",
      "note": "classical: Z3; quantum: equal for j1=0, j2=0, j3=0 (SymPy); equal for j1=0, j2=0, j3=1 (SymPy); equal for j1=0, j2=1, j3=0 (SymPy); equal for j1=0, j2=1, j3=1 (SymPy); equal for j1=1, j2=0, j3=0 (SymPy); equal for j1=1, j2=0, j3=1 (SymPy); equal for j1=1, j2=1, j3=0 (SymPy); equal for j1=1, j2=1, j3=1 (SymPy)",
      "entail": true,
      "lhs": [
       "true",
       "<span class=\"nm\" data-def=\"Bstar\">B*</span>(j, 1 : 3)"
      ],
      "rhs": [
       "true",
       "SWAP[q[1], q[3]]<sup>†</sup>(<span class=\"sub\"><span class=\"nm\" data-def=\"B\">B</span>(j, 1 : 3)</span>)SWAP[q[1], q[3]]"
      ],
      "lines": [],
      "kids": []
     },
     {
      "id": "n1_uni",
      "rule": "Uni",
      "status": "rule",
      "note": "",
      "pre": [
       "true",
       "SWAP[q[1], q[3]]<sup>†</sup>(<span class=\"sub\"><span class=\"nm\" data-def=\"B\">B</span>(j, 1 : 3)</span>)SWAP[q[1], q[3]]"
      ],
      "post": [
       "true",
       "<span class=\"nm\" data-def=\"B\">B</span>(j, 1 : 3)"
      ],
      "prog": "SWAP[q[1], q[3]]",
      "lines": [
       12
      ],
      "kids": []
     }
    ]
   }
  ]
 },
 "counts": {
  "rule": 14,
  "checked": 6
 },
 "matrixNotes": [],
 "states": {
  "pre": {
   "q[1]": "|<span class=\"nm\" data-def=\"j\">j₁</span>⟩",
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
   "q[1]": "(|0⟩ + e<sup>2πi·0.j₁j₂</sup>|1⟩)/√2",
   "q[2]": "|<span class=\"nm\" data-def=\"j\">j₂</span>⟩",
   "q[3]": "|<span class=\"nm\" data-def=\"j\">j₃</span>⟩"
  },
  "4": {
   "q[1]": "|<span class=\"nm\" data-def=\"psi\">ψ₁</span>⟩",
   "q[2]": "|<span class=\"nm\" data-def=\"j\">j₂</span>⟩",
   "q[3]": "|<span class=\"nm\" data-def=\"j\">j₃</span>⟩"
  },
  "5": {
   "q[1]": "|<span class=\"nm\" data-def=\"psi\">ψ₁</span>⟩",
   "q[2]": "|<span class=\"nm\" data-def=\"j\">j₂</span>⟩",
   "q[3]": "|<span class=\"nm\" data-def=\"j\">j₃</span>⟩"
  },
  "6": {
   "q[1]": "|<span class=\"nm\" data-def=\"psi\">ψ₁</span>⟩",
   "q[2]": "|<span class=\"nm\" data-def=\"phi\">φ₂</span>⟩",
   "q[3]": "|<span class=\"nm\" data-def=\"j\">j₃</span>⟩"
  },
  "7": {
   "q[1]": "|<span class=\"nm\" data-def=\"psi\">ψ₁</span>⟩",
   "q[2]": "|<span class=\"nm\" data-def=\"phi\">φ₂</span>⟩",
   "q[3]": "|<span class=\"nm\" data-def=\"j\">j₃</span>⟩"
  },
  "8": {
   "q[1]": "|<span class=\"nm\" data-def=\"psi\">ψ₁</span>⟩",
   "q[2]": "|<span class=\"nm\" data-def=\"psi\">ψ₂</span>⟩",
   "q[3]": "|<span class=\"nm\" data-def=\"j\">j₃</span>⟩"
  },
  "9": {
   "q[1]": "|<span class=\"nm\" data-def=\"psi\">ψ₁</span>⟩",
   "q[2]": "|<span class=\"nm\" data-def=\"psi\">ψ₂</span>⟩",
   "q[3]": "|<span class=\"nm\" data-def=\"j\">j₃</span>⟩"
  },
  "10": {
   "q[1]": "|<span class=\"nm\" data-def=\"psi\">ψ₁</span>⟩",
   "q[2]": "|<span class=\"nm\" data-def=\"psi\">ψ₂</span>⟩",
   "q[3]": "|<span class=\"nm\" data-def=\"psi\">ψ₃</span>⟩"
  },
  "11": {
   "q[1]": "|<span class=\"nm\" data-def=\"psi\">ψ₁</span>⟩",
   "q[2]": "|<span class=\"nm\" data-def=\"psi\">ψ₂</span>⟩",
   "q[3]": "|<span class=\"nm\" data-def=\"psi\">ψ₃</span>⟩"
  },
  "12": {
   "q[1]": "|<span class=\"nm\" data-def=\"psi\">ψ₃</span>⟩",
   "q[2]": "|<span class=\"nm\" data-def=\"psi\">ψ₂</span>⟩",
   "q[3]": "|<span class=\"nm\" data-def=\"psi\">ψ₁</span>⟩"
  },
  "post": {
   "q[1]": "|<span class=\"nm\" data-def=\"psi\">ψ₃</span>⟩",
   "q[2]": "|<span class=\"nm\" data-def=\"psi\">ψ₂</span>⟩",
   "q[3]": "|<span class=\"nm\" data-def=\"psi\">ψ₁</span>⟩"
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
      "Nor",
      "j₁"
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
    "rule": [
     "G-One"
    ],
    "why": [
     "q[1] goes from Nor(j₁) to Had(0.j₁): a Hadamard-like gate on a basis state"
    ]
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
    "rule": [
     "T-Skip"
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
   "4": {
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
    "rule": [
     "T-Skip"
    ],
    "why": []
   },
   "6": {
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
      "Had",
      "0.j₂"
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
     "G-One"
    ],
    "why": [
     "q[2] goes from Nor(j₂) to Had(0.j₂): a Hadamard-like gate on a basis state"
    ]
   },
   "7": {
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
      "Had",
      "0.j₂"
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
     "T-Skip"
    ],
    "why": []
   },
   "8": {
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
      "Had",
      "0.j₂j₃"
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
     "q[2] goes from Had(0.j₂) to Had(0.j₂j₃): the gate maps basis states to basis states"
    ]
   },
   "9": {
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
      "Had",
      "0.j₂j₃"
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
     "T-Skip"
    ],
    "why": []
   },
   "10": {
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
      "Had",
      "0.j₂j₃"
     ],
     [
      [
       "q[3]"
      ],
      "Had",
      "0.j₃"
     ]
    ],
    "rule": [
     "G-One"
    ],
    "why": [
     "q[3] goes from Nor(j₃) to Had(0.j₃): a Hadamard-like gate on a basis state"
    ]
   },
   "11": {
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
      "Had",
      "0.j₂j₃"
     ],
     [
      [
       "q[3]"
      ],
      "Had",
      "0.j₃"
     ]
    ],
    "rule": [
     "T-Skip"
    ],
    "why": []
   },
   "12": {
    "gamma": [
     [
      [
       "q[1]"
      ],
      "Had",
      "0.j₃"
     ],
     [
      [
       "q[2]"
      ],
      "Had",
      "0.j₂j₃"
     ],
     [
      [
       "q[3]"
      ],
      "Had",
      "0.j₁j₂j₃"
     ]
    ],
    "rule": [
     "G-Perm"
    ],
    "why": [
     "the gate permutes q[1], q[3]: loci and types move with them"
    ]
   },
   "post": {
    "gamma": [
     [
      [
       "q[1]"
      ],
      "Had",
      "0.j₃"
     ],
     [
      [
       "q[2]"
      ],
      "Had",
      "0.j₂j₃"
     ],
     [
      [
       "q[3]"
      ],
      "Had",
      "0.j₁j₂j₃"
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
   "8": "7",
   "9": "8",
   "10": "9",
   "11": "10",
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
  "1": "q[1] : |<span class=\"nm\" data-def=\"j\">j₁</span>⟩, q[2] : |<span class=\"nm\" data-def=\"j\">j₂</span>⟩, q[3] : |<span class=\"nm\" data-def=\"j\">j₃</span>⟩ ↦ q[1] : |<span class=\"nm\" data-def=\"phi\">φ₁</span>⟩, q[2] : |<span class=\"nm\" data-def=\"j\">j₂</span>⟩, q[3] : |<span class=\"nm\" data-def=\"j\">j₃</span>⟩",
  "3": "q[1] : |<span class=\"nm\" data-def=\"phi\">φ₁</span>⟩, q[2] : |<span class=\"nm\" data-def=\"j\">j₂</span>⟩, q[3] : |<span class=\"nm\" data-def=\"j\">j₃</span>⟩ ↦ q[1] : (|0⟩ + e<sup>2πi·0.j₁j₂</sup>|1⟩)/√2, q[2] : |<span class=\"nm\" data-def=\"j\">j₂</span>⟩, q[3] : |<span class=\"nm\" data-def=\"j\">j₃</span>⟩",
  "4": "q[1] : (|0⟩ + e<sup>2πi·0.j₁j₂</sup>|1⟩)/√2, q[2] : |<span class=\"nm\" data-def=\"j\">j₂</span>⟩, q[3] : |<span class=\"nm\" data-def=\"j\">j₃</span>⟩ ↦ q[1] : |<span class=\"nm\" data-def=\"psi\">ψ₁</span>⟩, q[2] : |<span class=\"nm\" data-def=\"j\">j₂</span>⟩, q[3] : |<span class=\"nm\" data-def=\"j\">j₃</span>⟩",
  "6": "q[1] : |<span class=\"nm\" data-def=\"psi\">ψ₁</span>⟩, q[2] : |<span class=\"nm\" data-def=\"j\">j₂</span>⟩, q[3] : |<span class=\"nm\" data-def=\"j\">j₃</span>⟩ ↦ q[1] : |<span class=\"nm\" data-def=\"psi\">ψ₁</span>⟩, q[2] : |<span class=\"nm\" data-def=\"phi\">φ₂</span>⟩, q[3] : |<span class=\"nm\" data-def=\"j\">j₃</span>⟩",
  "8": "q[1] : |<span class=\"nm\" data-def=\"psi\">ψ₁</span>⟩, q[2] : |<span class=\"nm\" data-def=\"phi\">φ₂</span>⟩, q[3] : |<span class=\"nm\" data-def=\"j\">j₃</span>⟩ ↦ q[1] : |<span class=\"nm\" data-def=\"psi\">ψ₁</span>⟩, q[2] : |<span class=\"nm\" data-def=\"psi\">ψ₂</span>⟩, q[3] : |<span class=\"nm\" data-def=\"j\">j₃</span>⟩",
  "10": "q[1] : |<span class=\"nm\" data-def=\"psi\">ψ₁</span>⟩, q[2] : |<span class=\"nm\" data-def=\"psi\">ψ₂</span>⟩, q[3] : |<span class=\"nm\" data-def=\"j\">j₃</span>⟩ ↦ q[1] : |<span class=\"nm\" data-def=\"psi\">ψ₁</span>⟩, q[2] : |<span class=\"nm\" data-def=\"psi\">ψ₂</span>⟩, q[3] : |<span class=\"nm\" data-def=\"psi\">ψ₃</span>⟩",
  "12": "q[1] : |<span class=\"nm\" data-def=\"psi\">ψ₁</span>⟩, q[2] : |<span class=\"nm\" data-def=\"psi\">ψ₂</span>⟩, q[3] : |<span class=\"nm\" data-def=\"psi\">ψ₃</span>⟩ ↦ q[1] : |<span class=\"nm\" data-def=\"psi\">ψ₃</span>⟩, q[2] : |<span class=\"nm\" data-def=\"psi\">ψ₂</span>⟩, q[3] : |<span class=\"nm\" data-def=\"psi\">ψ₁</span>⟩"
 },
 "probs": {},
 "statesNote": "computed by symbolic simulation"
};
