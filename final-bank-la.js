window.STUDY_FINAL_BANK = window.STUDY_FINAL_BANK || {};
window.STUDY_FINAL_BANK.la = [
  [
    "If A is a 3 × 5 matrix and B is a 3 × 5 matrix, what is the size of A + B?",
    [
      "3 × 5",
      "5 × 3",
      "3 × 3",
      "The sum is undefined"
    ],
    0,
    "Matrix operations"
  ],
  [
    "If A is 2 × 5 and B is 5 × 5, what is the size of AB?",
    [
      "5 × 2",
      "2 × 5",
      "5 × 5",
      "The product is undefined"
    ],
    1,
    "Matrix operations"
  ],
  [
    "For A = [[1, -2, 2], [2, -1, -1], [1, 1, 0]], what is det(A)?",
    [
      "-9",
      "0",
      "9",
      "18"
    ],
    2,
    "Determinants"
  ],
  [
    "For A = [[1, -2, 2], [2, -1, -1], [1, 1, 0]], which is the first row of A⁻¹?",
    [
      "[1/9, 2/9, 4/9]",
      "[-1/9, -2/9, 5/9]",
      "[1/3, -1/3, 1/3]",
      "[1, 2, 4]"
    ],
    0,
    "Inverse of a matrix"
  ],
  [
    "For u=(2,0,1), v=(-3,1,-1), and w=(0,-2,-1), which coefficients give au+bv+cw=0 with c=1?",
    [
      "a=1, b=2",
      "a=2, b=3",
      "a=3, b=2",
      "a=-3, b=2"
    ],
    2,
    "Linear dependence"
  ],
  [
    "Solve the system 2x₁ − x₂ − 5x₃ = 2, x₂ − 3x₃ = −4, and 3x₃ = 2.",
    [
      "(x₁,x₂,x₃)=(5/3,-2,2/3)",
      "(2,-4,3)",
      "(5/3,2,2/3)",
      "(1,-2,1)"
    ],
    0,
    "Cramer's rule"
  ],
  [
    "Express t=(2,-7,9) as a linear combination of u=(1,-2,2), v=(3,0,1), and w=(1,-1,2). What are the coefficients (a,b,c)?",
    [
      "(1,2,3)",
      "(2,-1,3)",
      "(2,1,-3)",
      "(-2,1,3)"
    ],
    1,
    "Linear combinations"
  ],
  [
    "For A = [[5,-3],[2,0]], what are the eigenvalues?",
    [
      "-2 and -4",
      "2 and 4",
      "-2 and 3",
      "2 and 3"
    ],
    3,
    "Eigenvalues"
  ],
  [
    "For A = [[5,-3],[2,0]], an eigenvector corresponding to λ=2 is:",
    [
      "(1,1)",
      "(3,2)",
      "(2,3)",
      "(1,-1)"
    ],
    0,
    "Eigenvectors"
  ],
  [
    "For A = [[5,-3],[2,0]], an eigenvector corresponding to λ=3 is proportional to:",
    [
      "(1,1)",
      "(3,2)",
      "(2,3)",
      "(1,0)"
    ],
    1,
    "Eigenvectors"
  ],
  [
    "For A = [[5,-3],[2,0]], which matrix P diagonalizes A using eigenvectors for λ=2 and λ=3 as columns?",
    [
      "[[1,1],[3,2]]",
      "[[1,3],[1,2]]",
      "[[2,3],[1,1]]",
      "[[1,2],[3,1]]"
    ],
    1,
    "Diagonalization"
  ],
  [
    "What is the determinant of the 3 × 3 diagonal matrix diag(10,10,10)?",
    [
      "10",
      "100",
      "1000",
      "3000"
    ],
    2,
    "Determinants"
  ],
  [
    "Two matrices are row-equivalent when:",
    [
      "They have the same entries in every position",
      "One can be obtained from the other by elementary row operations",
      "Their determinants must be different",
      "They have the same number of columns only"
    ],
    1,
    "Gaussian elimination"
  ],
  [
    "In reduced row-echelon form (RREF), each pivot must:",
    [
      "Be zero",
      "Be 1 and be the only nonzero entry in its column",
      "Be in the last column",
      "Have nonzero entries below it"
    ],
    1,
    "Gaussian elimination"
  ],
  [
    "If a system of linear equations produces a row [0 0 0 | 5] in its augmented matrix, the system is:",
    [
      "Consistent with a unique solution",
      "Consistent with infinitely many solutions",
      "Inconsistent",
      "Homogeneous"
    ],
    2,
    "Systems of linear equations"
  ],
  [
    "The matrix equation Ax=b represents:",
    [
      "A linear system using matrix multiplication",
      "Only a determinant calculation",
      "A nonlinear system",
      "A matrix inverse by definition"
    ],
    0,
    "Systems of linear equations"
  ],
  [
    "For any square matrix A, the transpose of a product satisfies:",
    [
      "(AB)ᵀ = AᵀBᵀ",
      "(AB)ᵀ = BᵀAᵀ",
      "(AB)ᵀ = AB",
      "(AB)ᵀ = A+B"
    ],
    1,
    "Matrix properties"
  ],
  [
    "A matrix A is symmetric when:",
    [
      "Aᵀ = -A",
      "Aᵀ = A",
      "A² = I",
      "det(A)=0"
    ],
    1,
    "Matrix properties"
  ],
  [
    "The dot product of two nonzero vectors u and v is zero when the vectors are:",
    [
      "Parallel",
      "Orthogonal",
      "Equal",
      "Linearly dependent"
    ],
    1,
    "Inner products"
  ],
  [
    "A set of vectors is linearly independent when:",
    [
      "At least one vector is a linear combination of the others",
      "The only solution to a₁v₁+…+aₙvₙ=0 is all coefficients zero",
      "Every vector is zero",
      "The vectors must have equal lengths"
    ],
    1,
    "Linear independence"
  ],
  [
    "Explain the three possible outcomes of a linear system and how a row of the form [0 0 0 | c], where c is nonzero, identifies one of them.",
    [],
    null,
    "Systems of linear equations",
    "essay",
    "A system may have a unique solution, infinitely many solutions, or no solution. The row [0 0 0 | c] represents 0=c with c≠0, so the system is inconsistent and has no solution."
  ],
  [
    "Describe the steps of Gaussian elimination to solve a system of linear equations.",
    [],
    null,
    "Gaussian elimination",
    "essay",
    "Write the augmented matrix, use elementary row operations to obtain row-echelon form, identify pivots and free variables, then use back-substitution. For reduced row-echelon form, continue until each pivot is the only nonzero entry in its column."
  ],
  [
    "Explain what it means for a set of vectors to be linearly independent and how the homogeneous equation tests independence.",
    [],
    null,
    "Linear independence",
    "essay",
    "Vectors are linearly independent if a1v1+...+anvn=0 has only the trivial solution where every coefficient is zero. A nontrivial solution means the vectors are dependent."
  ],
  [
    "If det(A) = 6 and two rows of A are interchanged, what is the determinant of the resulting matrix?",
    [
      "6",
      "−6",
      "12",
      "0"
    ],
    1,
    "Determinants and row operations"
  ]
];
