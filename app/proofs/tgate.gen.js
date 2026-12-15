(window.QHL_EXAMPLES = window.QHL_EXAMPLES || {})["tgate"] = {
 "title": "T gate by magic-state injection",
 "source": [
  "CNOT[q, a];",
  "m := M[a];",
  "if m = 1 then",
  "  S[q]",
  "else",
  "  skip",
  "fi"
 ],
 "qubits": [
  "q",
  "a"
 ],
 "cvars": {
  "m": "bit"
 },
 "outcomes": {
  "M": 2
 },
 "defs": {
  "psi": "|ψ⟩ = c<sub>0</sub>|0⟩ + c<sub>1</sub>|1⟩, any state of q (c<sub>0</sub>, c<sub>1</sub> stay symbolic)",
  "Tst": "|T⟩ = T|+⟩ = (|0⟩ + e<sup>iπ/4</sup>|1⟩)/√2, the magic state held by a",
  "T": "T = |0⟩⟨0| + e<sup>iπ/4</sup>|1⟩⟨1|, the T gate; the program applies it to q without using it",
  "S": "S = |0⟩⟨0| + i|1⟩⟨1| = T<sup>2</sup>, the correction",
  "CNOT": "CNOT[c, t] flips t when c is 1",
  "M": "measurement of a in the computational basis: M<sub>0</sub> = |0⟩⟨0|<sub>a</sub>, M<sub>1</sub> = |1⟩⟨1|<sub>a</sub>"
 },
 "program": {
  "sid": "s1",
  "line": 1,
  "node": "n12_seqconseq",
  "text": "<span class=\"nm\" data-def=\"CNOT\">CNOT</span>[q, a]; m := <span class=\"nm\" data-def=\"M\">M</span>[a]; <b>if</b> m = 1 <b>then</b> <span class=\"nm\" data-def=\"S\">S</span>[q] <b>else</b> <b>skip</b> <b>fi</b>",
  "kind": "seq",
  "items": [
   {
    "sid": "s2",
    "line": 1,
    "node": "n9_uni",
    "text": "<span class=\"nm\" data-def=\"CNOT\">CNOT</span>[q, a]",
    "kind": "unitary",
    "gate": "CNOT",
    "qs": [
     "q",
     "a"
    ]
   },
   {
    "sid": "s3",
    "line": 2,
    "node": "n8_meas",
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
       "|<span class=\"nm\" data-def=\"T\">T</span>ψ⟩⟨Tψ|<sub>q</sub> ⊗ I<sub>a</sub>"
      ]
     },
     {
      "m": 1,
      "assertion": [
       "m = 1",
       "<span class=\"nm\" data-def=\"S\">S</span>[q]<sup>†</sup>(<span class=\"sub\">|<span class=\"nm\" data-def=\"T\">T</span>ψ⟩⟨Tψ|<sub>q</sub> ⊗ I<sub>a</sub></span>)<span class=\"nm\" data-def=\"S\">S</span>[q]"
      ]
     }
    ]
   },
   {
    "sid": "s4",
    "line": 3,
    "node": "n7_cond",
    "text": "<b>if</b> m = 1 <b>then</b> <span class=\"nm\" data-def=\"S\">S</span>[q] <b>else</b> <b>skip</b> <b>fi</b>",
    "kind": "if",
    "cond": {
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
    "condText": "m = 1",
    "end": 7,
    "s1": {
     "sid": "s5",
     "line": 4,
     "node": "n1_uni",
     "text": "<span class=\"nm\" data-def=\"S\">S</span>[q]",
     "kind": "unitary",
     "gate": "S",
     "qs": [
      "q"
     ]
    },
    "s0": {
     "sid": "s6",
     "line": 6,
     "node": "n2_skip",
     "text": "<b>skip</b>",
     "kind": "skip"
    }
   }
  ]
 },
 "tree": {
  "id": "n12_seqconseq",
  "rule": "Seq + Conseq",
  "status": "rule",
  "note": "",
  "pre": [
   "true",
   "|<span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨ψ|<sub>q</sub> ⊗ |<span class=\"nm\" data-def=\"Tst\">T</span>⟩⟨T|<sub>a</sub>"
  ],
  "post": [
   "true",
   "|<span class=\"nm\" data-def=\"T\">T</span>ψ⟩⟨Tψ|<sub>q</sub> ⊗ I<sub>a</sub>"
  ],
  "prog": "<span class=\"nm\" data-def=\"CNOT\">CNOT</span>[q, a]; m := <span class=\"nm\" data-def=\"M\">M</span>[a]; <b>if</b> m = 1 <b>then</b> <span class=\"nm\" data-def=\"S\">S</span>[q] <b>else</b> <b>skip</b> <b>fi</b>",
  "lines": [
   1,
   2,
   3,
   4,
   6,
   7
  ],
  "kids": [
   {
    "id": "n11_ent",
    "rule": "Conseq",
    "status": "checked",
    "note": "classical: Z3; quantum: A is c times a projector and B·A = c·A (SymPy)",
    "entail": true,
    "lhs": [
     "true",
     "|<span class=\"nm\" data-def=\"psi\">ψ</span>⟩⟨ψ|<sub>q</sub> ⊗ |<span class=\"nm\" data-def=\"Tst\">T</span>⟩⟨T|<sub>a</sub>"
    ],
    "rhs": [
     "true",
     "<span class=\"nm\" data-def=\"CNOT\">CNOT</span>[q, a]<sup>†</sup>(<span class=\"sub\"><span class=\"nm\" data-def=\"M\">M</span><sub>0</sub>[a]<sup>†</sup>(<span class=\"sub\">|<span class=\"nm\" data-def=\"T\">T</span>ψ⟩⟨Tψ|<sub>q</sub> ⊗ I<sub>a</sub></span>)<span class=\"nm\" data-def=\"M\">M</span><sub>0</sub>[a] + <span class=\"nm\" data-def=\"M\">M</span><sub>1</sub>[a]<sup>†</sup>(<span class=\"sub\"><span class=\"nm\" data-def=\"S\">S</span>[q]<sup>†</sup>(<span class=\"sub\">|<span class=\"nm\" data-def=\"T\">T</span>ψ⟩⟨Tψ|<sub>q</sub> ⊗ I<sub>a</sub></span>)<span class=\"nm\" data-def=\"S\">S</span>[q]</span>)<span class=\"nm\" data-def=\"M\">M</span><sub>1</sub>[a]</span>)<span class=\"nm\" data-def=\"CNOT\">CNOT</span>[q, a]"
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
     "true",
     "<span class=\"nm\" data-def=\"CNOT\">CNOT</span>[q, a]<sup>†</sup>(<span class=\"sub\"><span class=\"nm\" data-def=\"M\">M</span><sub>0</sub>[a]<sup>†</sup>(<span class=\"sub\">|<span class=\"nm\" data-def=\"T\">T</span>ψ⟩⟨Tψ|<sub>q</sub> ⊗ I<sub>a</sub></span>)<span class=\"nm\" data-def=\"M\">M</span><sub>0</sub>[a] + <span class=\"nm\" data-def=\"M\">M</span><sub>1</sub>[a]<sup>†</sup>(<span class=\"sub\"><span class=\"nm\" data-def=\"S\">S</span>[q]<sup>†</sup>(<span class=\"sub\">|<span class=\"nm\" data-def=\"T\">T</span>ψ⟩⟨Tψ|<sub>q</sub> ⊗ I<sub>a</sub></span>)<span class=\"nm\" data-def=\"S\">S</span>[q]</span>)<span class=\"nm\" data-def=\"M\">M</span><sub>1</sub>[a]</span>)<span class=\"nm\" data-def=\"CNOT\">CNOT</span>[q, a]"
    ],
    "post": [
     "true",
     "<span class=\"nm\" data-def=\"M\">M</span><sub>0</sub>[a]<sup>†</sup>(<span class=\"sub\">|<span class=\"nm\" data-def=\"T\">T</span>ψ⟩⟨Tψ|<sub>q</sub> ⊗ I<sub>a</sub></span>)<span class=\"nm\" data-def=\"M\">M</span><sub>0</sub>[a] + <span class=\"nm\" data-def=\"M\">M</span><sub>1</sub>[a]<sup>†</sup>(<span class=\"sub\"><span class=\"nm\" data-def=\"S\">S</span>[q]<sup>†</sup>(<span class=\"sub\">|<span class=\"nm\" data-def=\"T\">T</span>ψ⟩⟨Tψ|<sub>q</sub> ⊗ I<sub>a</sub></span>)<span class=\"nm\" data-def=\"S\">S</span>[q]</span>)<span class=\"nm\" data-def=\"M\">M</span><sub>1</sub>[a]"
    ],
    "prog": "<span class=\"nm\" data-def=\"CNOT\">CNOT</span>[q, a]",
    "lines": [
     1
    ],
    "kids": []
   },
   {
    "id": "n8_meas",
    "rule": "MeasΣ",
    "status": "rule",
    "note": "",
    "pre": [
     "true",
     "<span class=\"nm\" data-def=\"M\">M</span><sub>0</sub>[a]<sup>†</sup>(<span class=\"sub\">|<span class=\"nm\" data-def=\"T\">T</span>ψ⟩⟨Tψ|<sub>q</sub> ⊗ I<sub>a</sub></span>)<span class=\"nm\" data-def=\"M\">M</span><sub>0</sub>[a] + <span class=\"nm\" data-def=\"M\">M</span><sub>1</sub>[a]<sup>†</sup>(<span class=\"sub\"><span class=\"nm\" data-def=\"S\">S</span>[q]<sup>†</sup>(<span class=\"sub\">|<span class=\"nm\" data-def=\"T\">T</span>ψ⟩⟨Tψ|<sub>q</sub> ⊗ I<sub>a</sub></span>)<span class=\"nm\" data-def=\"S\">S</span>[q]</span>)<span class=\"nm\" data-def=\"M\">M</span><sub>1</sub>[a]"
    ],
    "post": [
     "true",
     "(<b>if</b> m = 1 <b>then</b> <span class=\"sub\"><span class=\"nm\" data-def=\"S\">S</span>[q]<sup>†</sup>(<span class=\"sub\">|<span class=\"nm\" data-def=\"T\">T</span>ψ⟩⟨Tψ|<sub>q</sub> ⊗ I<sub>a</sub></span>)<span class=\"nm\" data-def=\"S\">S</span>[q]</span> <b>else</b> <span class=\"sub\">|<span class=\"nm\" data-def=\"T\">T</span>ψ⟩⟨Tψ|<sub>q</sub> ⊗ I<sub>a</sub></span>)"
    ],
    "prog": "m := <span class=\"nm\" data-def=\"M\">M</span>[a]",
    "lines": [
     2
    ],
    "marks": {
     "pre": [
      "true",
      "<span class=\"nm\" data-def=\"M\">M</span><sub>0</sub>[a]<sup>†</sup>(<span class=\"sub\"><span class=\"sb\">|<span class=\"nm\" data-def=\"T\">T</span>ψ⟩⟨Tψ|<sub>q</sub> ⊗ I<sub>a</sub></span></span>)<span class=\"nm\" data-def=\"M\">M</span><sub>0</sub>[a] + <span class=\"nm\" data-def=\"M\">M</span><sub>1</sub>[a]<sup>†</sup>(<span class=\"sub\"><span class=\"sb\"><span class=\"nm\" data-def=\"S\">S</span>[q]<sup>†</sup>(<span class=\"sub\">|<span class=\"nm\" data-def=\"T\">T</span>ψ⟩⟨Tψ|<sub>q</sub> ⊗ I<sub>a</sub></span>)<span class=\"nm\" data-def=\"S\">S</span>[q]</span></span>)<span class=\"nm\" data-def=\"M\">M</span><sub>1</sub>[a]"
     ],
     "post": [
      "true",
      "(<b>if</b> <span class=\"sbx\">m</span> = 1 <b>then</b> <span class=\"sub\"><span class=\"nm\" data-def=\"S\">S</span>[q]<sup>†</sup>(<span class=\"sub\">|<span class=\"nm\" data-def=\"T\">T</span>ψ⟩⟨Tψ|<sub>q</sub> ⊗ I<sub>a</sub></span>)<span class=\"nm\" data-def=\"S\">S</span>[q]</span> <b>else</b> <span class=\"sub\">|<span class=\"nm\" data-def=\"T\">T</span>ψ⟩⟨Tψ|<sub>q</sub> ⊗ I<sub>a</sub></span>)"
     ],
     "subst": "[<span class=\"sb\">0</span>/<span class=\"sbx\">m</span>], [<span class=\"sb\">1</span>/<span class=\"sbx\">m</span>]"
    },
    "kids": []
   },
   {
    "id": "n7_cond",
    "rule": "Cond",
    "status": "rule",
    "note": "",
    "pre": [
     "true",
     "(<b>if</b> m = 1 <b>then</b> <span class=\"sub\"><span class=\"nm\" data-def=\"S\">S</span>[q]<sup>†</sup>(<span class=\"sub\">|<span class=\"nm\" data-def=\"T\">T</span>ψ⟩⟨Tψ|<sub>q</sub> ⊗ I<sub>a</sub></span>)<span class=\"nm\" data-def=\"S\">S</span>[q]</span> <b>else</b> <span class=\"sub\">|<span class=\"nm\" data-def=\"T\">T</span>ψ⟩⟨Tψ|<sub>q</sub> ⊗ I<sub>a</sub></span>)"
    ],
    "post": [
     "true",
     "|<span class=\"nm\" data-def=\"T\">T</span>ψ⟩⟨Tψ|<sub>q</sub> ⊗ I<sub>a</sub>"
    ],
    "prog": "<b>if</b> m = 1 <b>then</b> <span class=\"nm\" data-def=\"S\">S</span>[q] <b>else</b> <b>skip</b> <b>fi</b>",
    "lines": [
     3,
     4,
     6,
     7
    ],
    "kids": [
     {
      "id": "n4_conseq",
      "rule": "Conseq",
      "status": "rule",
      "note": "",
      "pre": [
       "m = 1",
       "(<b>if</b> m = 1 <b>then</b> <span class=\"sub\"><span class=\"nm\" data-def=\"S\">S</span>[q]<sup>†</sup>(<span class=\"sub\">|<span class=\"nm\" data-def=\"T\">T</span>ψ⟩⟨Tψ|<sub>q</sub> ⊗ I<sub>a</sub></span>)<span class=\"nm\" data-def=\"S\">S</span>[q]</span> <b>else</b> <span class=\"sub\">|<span class=\"nm\" data-def=\"T\">T</span>ψ⟩⟨Tψ|<sub>q</sub> ⊗ I<sub>a</sub></span>)"
      ],
      "post": [
       "true",
       "|<span class=\"nm\" data-def=\"T\">T</span>ψ⟩⟨Tψ|<sub>q</sub> ⊗ I<sub>a</sub>"
      ],
      "prog": "<span class=\"nm\" data-def=\"S\">S</span>[q]",
      "lines": [
       4
      ],
      "kids": [
       {
        "id": "n3_ent",
        "rule": "Conseq",
        "status": "checked",
        "note": "classical: Z3; quantum: equal for m=1 (SymPy)",
        "entail": true,
        "lhs": [
         "m = 1",
         "(<b>if</b> m = 1 <b>then</b> <span class=\"sub\"><span class=\"nm\" data-def=\"S\">S</span>[q]<sup>†</sup>(<span class=\"sub\">|<span class=\"nm\" data-def=\"T\">T</span>ψ⟩⟨Tψ|<sub>q</sub> ⊗ I<sub>a</sub></span>)<span class=\"nm\" data-def=\"S\">S</span>[q]</span> <b>else</b> <span class=\"sub\">|<span class=\"nm\" data-def=\"T\">T</span>ψ⟩⟨Tψ|<sub>q</sub> ⊗ I<sub>a</sub></span>)"
        ],
        "rhs": [
         "true",
         "<span class=\"nm\" data-def=\"S\">S</span>[q]<sup>†</sup>(<span class=\"sub\">|<span class=\"nm\" data-def=\"T\">T</span>ψ⟩⟨Tψ|<sub>q</sub> ⊗ I<sub>a</sub></span>)<span class=\"nm\" data-def=\"S\">S</span>[q]"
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
         "<span class=\"nm\" data-def=\"S\">S</span>[q]<sup>†</sup>(<span class=\"sub\">|<span class=\"nm\" data-def=\"T\">T</span>ψ⟩⟨Tψ|<sub>q</sub> ⊗ I<sub>a</sub></span>)<span class=\"nm\" data-def=\"S\">S</span>[q]"
        ],
        "post": [
         "true",
         "|<span class=\"nm\" data-def=\"T\">T</span>ψ⟩⟨Tψ|<sub>q</sub> ⊗ I<sub>a</sub>"
        ],
        "prog": "<span class=\"nm\" data-def=\"S\">S</span>[q]",
        "lines": [
         4
        ],
        "kids": []
       }
      ]
     },
     {
      "id": "n6_conseq",
      "rule": "Conseq",
      "status": "rule",
      "note": "",
      "pre": [
       "¬(m = 1)",
       "(<b>if</b> m = 1 <b>then</b> <span class=\"sub\"><span class=\"nm\" data-def=\"S\">S</span>[q]<sup>†</sup>(<span class=\"sub\">|<span class=\"nm\" data-def=\"T\">T</span>ψ⟩⟨Tψ|<sub>q</sub> ⊗ I<sub>a</sub></span>)<span class=\"nm\" data-def=\"S\">S</span>[q]</span> <b>else</b> <span class=\"sub\">|<span class=\"nm\" data-def=\"T\">T</span>ψ⟩⟨Tψ|<sub>q</sub> ⊗ I<sub>a</sub></span>)"
      ],
      "post": [
       "true",
       "|<span class=\"nm\" data-def=\"T\">T</span>ψ⟩⟨Tψ|<sub>q</sub> ⊗ I<sub>a</sub>"
      ],
      "prog": "<b>skip</b>",
      "lines": [
       6
      ],
      "kids": [
       {
        "id": "n5_ent",
        "rule": "Conseq",
        "status": "checked",
        "note": "classical: Z3; quantum: equal for m=0 (SymPy)",
        "entail": true,
        "lhs": [
         "¬(m = 1)",
         "(<b>if</b> m = 1 <b>then</b> <span class=\"sub\"><span class=\"nm\" data-def=\"S\">S</span>[q]<sup>†</sup>(<span class=\"sub\">|<span class=\"nm\" data-def=\"T\">T</span>ψ⟩⟨Tψ|<sub>q</sub> ⊗ I<sub>a</sub></span>)<span class=\"nm\" data-def=\"S\">S</span>[q]</span> <b>else</b> <span class=\"sub\">|<span class=\"nm\" data-def=\"T\">T</span>ψ⟩⟨Tψ|<sub>q</sub> ⊗ I<sub>a</sub></span>)"
        ],
        "rhs": [
         "true",
         "|<span class=\"nm\" data-def=\"T\">T</span>ψ⟩⟨Tψ|<sub>q</sub> ⊗ I<sub>a</sub>"
        ],
        "lines": [],
        "kids": []
       },
       {
        "id": "n2_skip",
        "rule": "Skip",
        "status": "rule",
        "note": "",
        "pre": [
         "true",
         "|<span class=\"nm\" data-def=\"T\">T</span>ψ⟩⟨Tψ|<sub>q</sub> ⊗ I<sub>a</sub>"
        ],
        "post": [
         "true",
         "|<span class=\"nm\" data-def=\"T\">T</span>ψ⟩⟨Tψ|<sub>q</sub> ⊗ I<sub>a</sub>"
        ],
        "prog": "<b>skip</b>",
        "lines": [
         6
        ],
        "kids": []
       }
      ]
     }
    ]
   }
  ]
 },
 "counts": {
  "rule": 8,
  "checked": 3
 },
 "matrixNotes": [],
 "states": {
  "pre": {
   "q": "|<span class=\"nm\" data-def=\"psi\">ψ</span>⟩",
   "a": "|<span class=\"nm\" data-def=\"Tst\">T</span>⟩"
  },
  "1": {
   "q,a": "<span class=\"nm\" data-def=\"psi\">c₀</span>|0⟩|<span class=\"nm\" data-def=\"Tst\">T</span>⟩ + <span class=\"nm\" data-def=\"psi\">c₁</span>|1⟩X|<span class=\"nm\" data-def=\"Tst\">T</span>⟩"
  },
  "2": {
   "branches": [
    {
     "m": 0,
     "label": "m=0",
     "path": "2:m=0",
     "q": "<span class=\"nm\" data-def=\"T\">T</span>|<span class=\"nm\" data-def=\"psi\">ψ</span>⟩",
     "a": "|0⟩"
    },
    {
     "m": 1,
     "label": "m=1",
     "path": "2:m=1",
     "q": "<span class=\"nm\" data-def=\"T\">T</span><sup>†</sup>|<span class=\"nm\" data-def=\"psi\">ψ</span>⟩",
     "a": "|1⟩"
    }
   ]
  },
  "3": {
   "branches": [
    {
     "m": 0,
     "label": "m=0",
     "path": "2:m=0",
     "q": "<span class=\"nm\" data-def=\"T\">T</span>|<span class=\"nm\" data-def=\"psi\">ψ</span>⟩",
     "a": "|0⟩"
    },
    {
     "m": 1,
     "label": "m=1",
     "path": "2:m=1",
     "q": "<span class=\"nm\" data-def=\"T\">T</span><sup>†</sup>|<span class=\"nm\" data-def=\"psi\">ψ</span>⟩",
     "a": "|1⟩"
    }
   ]
  },
  "6": {
   "branches": [
    {
     "m": 0,
     "label": "m=0",
     "path": "2:m=0",
     "q": "<span class=\"nm\" data-def=\"T\">T</span>|<span class=\"nm\" data-def=\"psi\">ψ</span>⟩",
     "a": "|0⟩"
    }
   ]
  },
  "4": {
   "branches": [
    {
     "m": 1,
     "label": "m=1",
     "path": "2:m=1",
     "q": "<span class=\"nm\" data-def=\"T\">T</span>|<span class=\"nm\" data-def=\"psi\">ψ</span>⟩",
     "a": "|1⟩"
    }
   ]
  },
  "7": {
   "branches": [
    {
     "m": 0,
     "label": "m=0",
     "path": "2:m=0",
     "q": "<span class=\"nm\" data-def=\"T\">T</span>|<span class=\"nm\" data-def=\"psi\">ψ</span>⟩",
     "a": "|0⟩"
    },
    {
     "m": 1,
     "label": "m=1",
     "path": "2:m=1",
     "q": "<span class=\"nm\" data-def=\"T\">T</span>|<span class=\"nm\" data-def=\"psi\">ψ</span>⟩",
     "a": "|1⟩"
    }
   ]
  },
  "post": {
   "branches": [
    {
     "m": 0,
     "label": "m=0",
     "path": "2:m=0",
     "q": "<span class=\"nm\" data-def=\"T\">T</span>|<span class=\"nm\" data-def=\"psi\">ψ</span>⟩",
     "a": "|0⟩"
    },
    {
     "m": 1,
     "label": "m=1",
     "path": "2:m=1",
     "q": "<span class=\"nm\" data-def=\"T\">T</span>|<span class=\"nm\" data-def=\"psi\">ψ</span>⟩",
     "a": "|1⟩"
    }
   ]
  },
  "byEnv": {
   "2": [
    {
     "env": {
      "m": 0
     },
     "path": "2:m=0",
     "q": "<span class=\"nm\" data-def=\"T\">T</span>|<span class=\"nm\" data-def=\"psi\">ψ</span>⟩",
     "a": "|0⟩"
    },
    {
     "env": {
      "m": 1
     },
     "path": "2:m=1",
     "q": "<span class=\"nm\" data-def=\"T\">T</span><sup>†</sup>|<span class=\"nm\" data-def=\"psi\">ψ</span>⟩",
     "a": "|1⟩"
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
       "q"
      ],
      "EN",
      null
     ],
     [
      [
       "a"
      ],
      "Had",
      "0.001"
     ]
    ]
   },
   "1": {
    "gamma": [
     [
      [
       "q",
       "a"
      ],
      "EN",
      null
     ]
    ],
    "rule": [
     "G-Merge"
    ],
    "why": [
     "no case above applies to q, a, so their loci merge into one EN locus"
    ],
    "merge": [
     "q",
     "a"
    ]
   },
   "2": {
    "gamma": [
     [
      [
       "q"
      ],
      "EN",
      null
     ],
     [
      [
       "a"
      ],
      "Nor",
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
   "3": {
    "gamma": [
     [
      [
       "q"
      ],
      "EN",
      null
     ],
     [
      [
       "a"
      ],
      "Nor",
      null
     ]
    ],
    "rule": [
     "T-If"
    ],
    "why": []
   },
   "4": {
    "gamma": [
     [
      [
       "q"
      ],
      "EN",
      null
     ],
     [
      [
       "a"
      ],
      "Nor",
      null
     ]
    ],
    "rule": [
     "G-One"
    ],
    "why": [
     "q stays EN"
    ]
   },
   "6": {
    "gamma": [
     [
      [
       "q"
      ],
      "EN",
      null
     ],
     [
      [
       "a"
      ],
      "Nor",
      null
     ]
    ],
    "rule": [
     "T-Skip"
    ],
    "why": []
   },
   "7": {
    "gamma": [
     [
      [
       "q"
      ],
      "EN",
      null
     ],
     [
      [
       "a"
      ],
      "Nor",
      null
     ]
    ]
   },
   "post": {
    "gamma": [
     [
      [
       "q"
      ],
      "EN",
      null
     ],
     [
      [
       "a"
      ],
      "Nor",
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
   "6": "3"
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
    "6": {
     "status": "agree",
     "coarse": []
    },
    "4": {
     "status": "agree",
     "coarse": []
    },
    "7": {
     "status": "agree",
     "coarse": []
    },
    "post": {
     "status": "agree",
     "coarse": []
    }
   },
   "agree": 8,
   "conservative": 0
  }
 },
 "evo": {
  "1": "q : |<span class=\"nm\" data-def=\"psi\">ψ</span>⟩, a : |<span class=\"nm\" data-def=\"Tst\">T</span>⟩ ↦ (q, a) : <span class=\"nm\" data-def=\"psi\">c₀</span>|0⟩|<span class=\"nm\" data-def=\"Tst\">T</span>⟩ + <span class=\"nm\" data-def=\"psi\">c₁</span>|1⟩X|<span class=\"nm\" data-def=\"Tst\">T</span>⟩",
  "2": "m=0 with probability 1/2 ; m=1 with probability 1/2 — m=0: q : <span class=\"nm\" data-def=\"T\">T</span>|<span class=\"nm\" data-def=\"psi\">ψ</span>⟩, a : |0⟩; m=1: q : <span class=\"nm\" data-def=\"T\">T</span><sup>†</sup>|<span class=\"nm\" data-def=\"psi\">ψ</span>⟩, a : |1⟩",
  "4": "m=1: q : <span class=\"nm\" data-def=\"T\">T</span><sup>†</sup>|<span class=\"nm\" data-def=\"psi\">ψ</span>⟩, a : |1⟩ ↦ m=1: q : <span class=\"nm\" data-def=\"T\">T</span>|<span class=\"nm\" data-def=\"psi\">ψ</span>⟩, a : |1⟩"
 },
 "probs": {
  "2": {
   "": {
    "x": "m",
    "meas": "M",
    "qs": [
     "a"
    ],
    "env": {},
    "p": [
     "1/2",
     "1/2"
    ],
    "pn": [
     0.5,
     0.5
    ]
   }
  }
 },
 "statesNote": "computed by symbolic simulation"
};
