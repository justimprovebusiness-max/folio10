// Folio 10 — V2 Part 2: Textbook-Grade Deep Mathematics Notes & +108 Verified PYQs
window.FOLIO10_V2_MATHS_DEEP = {
  "noteEnrichments": {
    "note_cbse_m_ch1": {
      "detailedSections": [
        {
          "heading": "1. Fundamental Theorem of Arithmetic (FTA)",
          "body": "Every composite number can be expressed (factorised) as a product of primes, and this factorisation is unique, apart from the order in which the prime factors occur.\n\nBoard application: For any number of the form a^n (such as 4^n, 6^n, 12^n) to end with the digit 0, it must be divisible by 10 = 2 × 5, so its prime factorisation MUST contain both 2 and 5. Since 6^n = (2 × 3)^n lacks the prime factor 5, by uniqueness of FTA, 6^n can never end with 0."
        },
        {
          "heading": "2. HCF & LCM by Prime Factorisation",
          "body": "HCF is the product of the smallest power of each COMMON prime factor involved in the numbers. LCM is the product of the greatest power of EACH prime factor involved in the numbers.\n\nCrucial identity (valid strictly for TWO positive integers a and b): HCF(a, b) × LCM(a, b) = a × b. Note that for THREE numbers a, b, c, HCF × LCM is NOT equal to a × b × c."
        },
        {
          "heading": "3. Revisiting Irrational Numbers (Proof by Contradiction)",
          "body": "Key Lemma: If a prime p divides a^2, then p divides a (where a is a positive integer).\n\nStandard 3-Mark Proof Structure for √p (e.g., √2, √3, √5): (i) Assume √p = a/b where a, b are coprime integers (b ≠ 0). (ii) Square both sides: p·b^2 = a^2 => p divides a^2 => p divides a. (iii) Put a = p·c => p·b^2 = p^2·c^2 => b^2 = p·c^2 => p divides b. (iv) Thus p is a common factor of a and b, contradicting that a and b are coprime. Hence √p is irrational."
        }
      ],
      "compareTable": {
        "title": "HCF vs LCM — Board Quick Reference",
        "headers": [
          "Property",
          "HCF (Highest Common Factor)",
          "LCM (Lowest Common Multiple)"
        ],
        "rows": [
          [
            "Prime Factor Rule",
            "Smallest power of COMMON primes",
            "Greatest power of ALL primes"
          ],
          [
            "Word Problem Cues",
            "Maximum, largest, greatest, equal rows/columns",
            "Minimum, together again, bells ringing, circular track"
          ],
          [
            "Relation (2 numbers)",
            "HCF(a, b) = (a × b) / LCM(a, b)",
            "LCM(a, b) = (a × b) / HCF(a, b)"
          ],
          [
            "Divisibility Rule",
            "HCF ALWAYS divides LCM evenly",
            "LCM is ALWAYS a multiple of HCF"
          ]
        ]
      },
      "keywords": [
        "Fundamental Theorem of Arithmetic",
        "Unique prime factorisation",
        "Coprime integers",
        "Proof by contradiction",
        "HCF × LCM = a × b"
      ],
      "commonMistakes": [
        "Applying HCF × LCM = a × b × c to three numbers — that identity holds ONLY for two numbers.",
        "Skipping the word 'coprime' in the assumption √p = a/b during irrationality proofs (costs ½ mark)."
      ],
      "extraSolvedExamples": [
        {
          "q": "Prove that 3 + 2√5 is irrational, given that √5 is irrational.",
          "marksSplit": "½M + 1M + ½M = 2M",
          "steps": "Assume 3 + 2√5 is rational => 3 + 2√5 = a/b (a, b integers, b ≠ 0) [½M].\nRearranging: 2√5 = (a/b) − 3 = (a − 3b)/b => √5 = (a − 3b)/(2b) [1M].\nSince a, b are integers, (a − 3b)/(2b) is rational, which implies √5 is rational — contradicting the given fact that √5 is irrational. Hence 3 + 2√5 is irrational [½M]."
        },
        {
          "q": "Three bells toll at intervals of 9, 12, and 15 minutes respectively. If they start tolling together, after what time will they next toll together?",
          "marksSplit": "1M + 1M = 2M",
          "steps": "Prime factorisations: 9 = 3², 12 = 2² × 3, 15 = 3 × 5 [1M].\nRequired time = LCM(9, 12, 15) = 2² × 3² × 5 = 4 × 9 × 5 = 180 minutes = 3 hours [1M]."
        }
      ]
    },
    "note_cbse_m_ch2": {
      "detailedSections": [
        {
          "heading": "1. Geometrical Meaning of Zeroes of a Polynomial",
          "body": "The zeroes of a polynomial y = p(x) are precisely the x-coordinates of the points where the graph of y = p(x) intersects the x-axis. A polynomial of degree n has AT MOST n real zeroes. For a quadratic polynomial ax² + bx + c (a ≠ 0), the graph is a parabola opening upwards if a > 0 and downwards if a < 0."
        },
        {
          "heading": "2. Relationship Between Zeroes & Coefficients",
          "body": "If α and β are zeroes of quadratic polynomial p(x) = ax² + bx + c:\n• Sum of zeroes: α + β = −b/a = −(coefficient of x) / (coefficient of x²)\n• Product of zeroes: αβ = c/a = (constant term) / (coefficient of x²)\n\nForming a quadratic polynomial from given sum S = α + β and product P = αβ: p(x) = k[x² − Sx + P], where k is any non-zero real constant."
        },
        {
          "heading": "3. Symmetric Expressions in α and β (High-Yield Board Algebra)",
          "body": "Examiners frequently ask for expressions without finding α and β individually:\n• α² + β² = (α + β)² − 2αβ\n• 1/α + 1/β = (α + β) / (αβ)\n• (α − β)² = (α + β)² − 4αβ\n• α³ + β³ = (α + β)³ − 3αβ(α + β)"
        }
      ],
      "compareTable": {
        "title": "Polynomial Types & Maximum Real Zeroes",
        "headers": [
          "Type",
          "General Form",
          "Degree",
          "Graph Shape",
          "Max Zeroes"
        ],
        "rows": [
          [
            "Linear",
            "ax + b (a ≠ 0)",
            "1",
            "Straight line",
            "1"
          ],
          [
            "Quadratic",
            "ax² + bx + c (a ≠ 0)",
            "2",
            "Parabola (up/down)",
            "2"
          ],
          [
            "Cubic",
            "ax³ + bx² + cx + d (a ≠ 0)",
            "3",
            "S-shaped curve",
            "3"
          ]
        ]
      },
      "keywords": [
        "x-axis intersections",
        "Sum of zeroes −b/a",
        "Product of zeroes c/a",
        "k(x² − Sx + P)",
        "Parabola"
      ],
      "commonMistakes": [
        "Forgetting the minus sign in α + β = −b/a when b is already negative.",
        "Counting y-axis intersections instead of x-axis intersections in graph-based 1-mark MCQs."
      ],
      "extraSolvedExamples": [
        {
          "q": "If α and β are zeroes of 2x² − 5x + 7, find a quadratic polynomial whose zeroes are 2α + 3β and 3α + 2β.",
          "marksSplit": "1M + 1M + 1M = 3M",
          "steps": "From 2x² − 5x + 7: α + β = 5/2 and αβ = 7/2 [1M].\nNew sum S = (2α + 3β) + (3α + 2β) = 5(α + β) = 25/2.\nNew product P = (2α + 3β)(3α + 2β) = 6(α² + β²) + 13αβ = 6[(α+β)² − 2αβ] + 13αβ = 6(α+β)² + αβ = 6(25/4) + 7/2 = 75/2 + 7/2 = 41 [1M].\nRequired polynomial: k(x² − (25/2)x + 41), or 2x² − 25x + 82 [1M]."
        },
        {
          "q": "Find the value of k if the zeroes of x² − (k + 6)x + 2(2k − 1) satisfy α + β = (1/2)αβ.",
          "marksSplit": "1M + 1M = 2M",
          "steps": "Here α + β = k + 6 and αβ = 2(2k − 1) [1M].\nGiven k + 6 = (1/2)·2(2k − 1) => k + 6 = 2k − 1 => k = 7 [1M]."
        }
      ]
    },
    "note_cbse_m_ch3": {
      "detailedSections": [
        {
          "heading": "1. Consistency Conditions for Pair of Linear Equations",
          "body": "For a₁x + b₁y + c₁ = 0 and a₂x + b₂y + c₂ = 0:\n• Unique Solution (Intersecting lines, Consistent): a₁/a₂ ≠ b₁/b₂\n• Infinitely Many Solutions (Coincident lines, Dependent & Consistent): a₁/a₂ = b₁/b₂ = c₁/c₂\n• No Solution (Parallel lines, Inconsistent): a₁/a₂ = b₁/b₂ ≠ c₁/c₂"
        },
        {
          "heading": "2. Algebraic Methods: Substitution & Elimination",
          "body": "Substitution: Express one variable in terms of the other from the simpler equation and substitute into the second equation.\nElimination: Multiply equations by suitable constants to equalize the coefficients of x or y, then add (opposite signs) or subtract (same signs) to eliminate one variable.\nSpecial Symmetric Pattern (e.g., 217x + 131y = 913 and 131x + 217y = 827): First ADD both equations to get x + y, then SUBTRACT them to get x − y — saves 5+ minutes!"
        },
        {
          "heading": "3. High-Yield Word Problem Templates",
          "body": "• Two-digit number: 10x + y (reversed: 10y + x), where x = tens digit, y = units digit.\n• Fraction: x/y.\n• Fixed + Variable Charge (taxi/library/hostel): Fixed charge x + (rate y × extra days/km).\n• Ages: After t years => (x + t); t years ago => (x − t)."
        }
      ],
      "compareTable": {
        "title": "Ratio Comparison & Graphical Nature",
        "headers": [
          "Ratio Condition",
          "Graph",
          "Solutions",
          "Consistency"
        ],
        "rows": [
          [
            "a₁/a₂ ≠ b₁/b₂",
            "Intersecting lines",
            "Exactly one (unique)",
            "Consistent"
          ],
          [
            "a₁/a₂ = b₁/b₂ = c₁/c₂",
            "Coincident lines",
            "Infinitely many",
            "Consistent (Dependent)"
          ],
          [
            "a₁/a₂ = b₁/b₂ ≠ c₁/c₂",
            "Parallel lines",
            "No solution",
            "Inconsistent"
          ]
        ]
      },
      "keywords": [
        "Consistent system",
        "Inconsistent (Parallel)",
        "Coincident lines",
        "Elimination method",
        "Symmetric equations"
      ],
      "commonMistakes": [
        "Forgetting to move constant c to the same side (both LHS or both RHS) before comparing c₁/c₂.",
        "Writing a two-digit number as xy instead of 10x + y."
      ],
      "extraSolvedExamples": [
        {
          "q": "Find the value of k for which kx + 3y − (k − 3) = 0 and 12x + ky − k = 0 have infinitely many solutions.",
          "marksSplit": "1M + 1M + 1M = 3M",
          "steps": "For infinitely many solutions: k/12 = 3/k = (k − 3)/k [1M].\nFrom k/12 = 3/k => k² = 36 => k = ±6 [1M].\nCheck with 3/k = (k − 3)/k => 3 = k − 3 => k = 6 (rejects k = −6). Hence k = 6 [1M]."
        },
        {
          "q": "The sum of a two-digit number and the number obtained by reversing its digits is 66. If the digits differ by 2, find the number.",
          "marksSplit": "1M + 1M + 1M = 3M",
          "steps": "Let tens digit = x, units digit = y. (10x + y) + (10y + x) = 66 => 11(x + y) = 66 => x + y = 6 [1M].\nCase 1: x − y = 2 => 2x = 8 => x = 4, y = 2 => number = 42 [1M].\nCase 2: y − x = 2 => 2y = 8 => y = 4, x = 2 => number = 24. Thus the numbers are 42 or 24 [1M]."
        }
      ]
    },
    "note_cbse_m_ch4": {
      "detailedSections": [
        {
          "heading": "1. Standard Form & Roots by Factorisation",
          "body": "Standard form: ax² + bx + c = 0 where a, b, c ∈ R and a ≠ 0. To factorise by splitting the middle term, find two numbers p, q such that p + q = b and p × q = a × c. Always equate each linear factor to zero separately to obtain both roots."
        },
        {
          "heading": "2. Quadratic Formula & Discriminant Analysis",
          "body": "Quadratic formula: x = (−b ± √(b² − 4ac)) / (2a), where D = b² − 4ac is the discriminant.\n• D > 0 => Two distinct real roots.\n• D = 0 => Two equal real roots (each root = −b / 2a).\n• D < 0 => No real roots (roots are imaginary)."
        },
        {
          "heading": "3. Board Speed–Distance–Time & Tap-Filling Word Problems",
          "body": "Always write Time = Distance / Speed. When speed increases by Δv, time decreases by Δt: D/x − D/(x + Δv) = Δt. For two taps filling a tank together in T hours where one takes d hours less: 1/x + 1/(x − d) = 1/T. Always reject negative speed/time/length with an explicit reason."
        }
      ],
      "compareTable": {
        "title": "Discriminant D = b² − 4ac Decision Table",
        "headers": [
          "Discriminant (D)",
          "Nature of Roots",
          "Formula Value",
          "x-axis Intersections"
        ],
        "rows": [
          [
            "D > 0 (Perfect square)",
            "Two distinct rational roots",
            "(−b ± √D) / 2a",
            "Cuts x-axis at 2 points"
          ],
          [
            "D > 0 (Non-square)",
            "Two distinct irrational roots",
            "(−b ± √D) / 2a",
            "Cuts x-axis at 2 points"
          ],
          [
            "D = 0",
            "Two equal real roots",
            "−b / 2a, −b / 2a",
            "Touches x-axis at 1 point"
          ],
          [
            "D < 0",
            "No real roots",
            "Not real",
            "Does not meet x-axis"
          ]
        ]
      },
      "keywords": [
        "Discriminant D = b² − 4ac",
        "Two equal real roots",
        "Quadratic formula",
        "Splitting the middle term",
        "Reject negative root"
      ],
      "commonMistakes": [
        "Forgetting to check a ≠ 0 when finding k for equal roots (e.g., kx(x − 2) + 6 = 0 gives k = 0 or 6; k = 0 MUST be rejected!).",
        "Writing D/x − D/(x − 5) = 1 instead of D/(x − 5) − D/x = 1 (slower speed takes MORE time)."
      ],
      "extraSolvedExamples": [
        {
          "q": "Find the value of k for which the quadratic equation kx(x − 2) + 6 = 0 has two equal real roots.",
          "marksSplit": "½M + 1M + ½M = 2M",
          "steps": "Expand: kx² − 2kx + 6 = 0 (a = k, b = −2k, c = 6) [½M].\nFor equal roots, D = 0 => (−2k)² − 4(k)(6) = 0 => 4k² − 24k = 0 => 4k(k − 6) = 0 [1M].\nSince k ≠ 0 for a quadratic equation, k = 6 [½M]."
        },
        {
          "q": "A train travels 360 km at a uniform speed. If the speed had been 5 km/h more, it would have taken 1 hour less for the same journey. Find the speed of the train.",
          "marksSplit": "1M + 2M + 1M = 4M",
          "steps": "Let original speed = x km/h. Equation: 360/x − 360/(x + 5) = 1 [1M].\n360(x + 5 − x) = x(x + 5) => x² + 5x − 1800 = 0 => (x + 45)(x − 40) = 0 [2M].\nSince speed > 0, reject x = −45 => x = 40 km/h [1M]."
        }
      ]
    },
    "note_cbse_m_ch5": {
      "detailedSections": [
        {
          "heading": "1. nth Term (General Term) & Common Difference",
          "body": "An Arithmetic Progression (AP) has constant difference d = a_(n+1) − a_n. General term: a_n = a + (n − 1)d.\n• nth term from the END of a finite AP with last term l: l − (n − 1)d.\n• Condition for three terms a, b, c to be in AP: 2b = a + c (b is the arithmetic mean)."
        },
        {
          "heading": "2. Sum of First n Terms (S_n) & Extracting a_n from S_n",
          "body": "Two forms of sum: S_n = (n/2)[2a + (n − 1)d] and S_n = (n/2)(a + l).\nGolden Board Identity: When S_n is given as a formula in n, ALWAYS find a_n = S_n − S_(n−1) (with a₁ = S₁ and d = a₂ − a₁). For example, if S_n = 3n² + 5n, then a₁ = S₁ = 8, S₂ = 22 => a₂ = 14 => d = 6."
        },
        {
          "heading": "3. Smart Symmetric Assumptions for Word Problems",
          "body": "When sum of terms is given, assume symmetrically so d cancels immediately:\n• 3 terms in AP: (a − d), a, (a + d)\n• 4 terms in AP: (a − 3d), (a − d), (a + d), (a + 3d) (common difference = 2d)\n• 5 terms in AP: (a − 2d), (a − d), a, (a + d), (a + 2d)."
        }
      ],
      "compareTable": {
        "title": "Essential AP Formulas & When to Use Them",
        "headers": [
          "Formula",
          "Use Case",
          "Key Trap to Watch"
        ],
        "rows": [
          [
            "a_n = a + (n − 1)d",
            "Find nth term, number of terms n, or check if k is a term",
            "n must be a positive integer"
          ],
          [
            "S_n = (n/2)[2a + (n − 1)d]",
            "Sum when a, d, n are known",
            "Don't forget factor 2 before a"
          ],
          [
            "S_n = (n/2)(a + l)",
            "Fast sum when first & last terms are known",
            "Must find n first using l = a + (n − 1)d"
          ],
          [
            "a_n = S_n − S_(n−1)",
            "Find nth term or d directly from S_n expression",
            "a₁ = S₁ (not S₁ − S₀)"
          ]
        ]
      },
      "keywords": [
        "Common difference d",
        "a_n = a + (n − 1)d",
        "S_n = (n/2)[2a + (n − 1)d]",
        "a_n = S_n − S_(n−1)",
        "n ∈ Natural numbers"
      ],
      "commonMistakes": [
        "Confusing S_n (sum of n terms) with a_n (the nth term).",
        "Forgetting that when solving a quadratic for n in decreasing APs, BOTH positive integer values of n can be valid (terms cancel to zero in between!)."
      ],
      "extraSolvedExamples": [
        {
          "q": "How many three-digit numbers are divisible by 7?",
          "marksSplit": "1M + 1M + 1M = 3M",
          "steps": "First 3-digit multiple of 7 = 105; last = 994; d = 7 [1M].\na_n = 105 + (n − 1)7 = 994 => (n − 1)7 = 889 => n − 1 = 127 [1M].\nTherefore n = 128 three-digit numbers [1M]."
        },
        {
          "q": "If the sum of the first n terms of an AP is 4n − n², find the first term, the second term, and the nth term.",
          "marksSplit": "1M + 1M + 1M = 3M",
          "steps": "S₁ = 4(1) − 1² = 3 => a₁ = 3 [1M].\nS₂ = 4(2) − 2² = 4 => a₂ = S₂ − S₁ = 4 − 3 = 1 => d = 1 − 3 = −2 [1M].\na_n = 3 + (n − 1)(−2) = 5 − 2n [1M]."
        }
      ]
    },
    "note_cbse_m_ch6": {
      "detailedSections": [
        {
          "heading": "1. Basic Proportionality Theorem (Thales Theorem — Guaranteed 5M Proof)",
          "body": "Statement: If a line is drawn parallel to one side of a triangle to intersect the other two sides in distinct points, the other two sides are divided in the same ratio (AD/DB = AE/EC).\n\nProof Blueprint: Draw DE ∥ BC, join BE and CD, draw DM ⊥ AC and EN ⊥ AB. Show ar(△ADE)/ar(△BDE) = AD/DB and ar(△ADE)/ar(△DEC) = AE/EC. Since △BDE and △DEC lie on the same base DE and between the same parallels DE ∥ BC, their areas are equal => AD/DB = AE/EC."
        },
        {
          "heading": "2. Criteria for Similarity of Triangles",
          "body": "Two triangles are similar (△ABC ~ △DEF) if corresponding angles are equal and corresponding sides are proportional:\n• AAA / AA Similarity: If two angles of one triangle equal two angles of another.\n• SSS Similarity: All three pairs of corresponding sides are in the same ratio.\n• SAS Similarity: One angle equals one angle AND the sides INCLUDING those angles are proportional."
        },
        {
          "heading": "3. Important Corollaries Used in Board Riders",
          "body": "From BPT (DE ∥ BC): AD/DB = AE/EC, AD/AB = AE/AC, and DB/AB = EC/AC.\nAlso remember: If two triangles are similar, the ratio of their corresponding altitudes, medians, angle bisectors, and perimeters equals the ratio of their corresponding sides."
        }
      ],
      "compareTable": {
        "title": "Triangle Similarity Criteria Summary",
        "headers": [
          "Criterion",
          "Required Conditions",
          "Common Board Use"
        ],
        "rows": [
          [
            "AA / AAA",
            "2 pairs of equal corresponding angles",
            "Shadow/lamp-post, parallel lines, vertical angles"
          ],
          [
            "SAS",
            "2 pairs of proportional sides + equal INCLUDED angle",
            "Median/ratio riders, shared vertex angle"
          ],
          [
            "SSS",
            "All 3 pairs of sides in same ratio",
            "Coordinate/numerical side-length verification"
          ]
        ]
      },
      "keywords": [
        "Basic Proportionality Theorem (BPT)",
        "Converse of BPT",
        "AA Similarity",
        "Corresponding vertex order",
        "Proportional sides"
      ],
      "commonMistakes": [
        "Writing vertex order carelessly (e.g., △ABC ~ △FED instead of △DEF) — breaks side ratios immediately.",
        "Using BPT on the parallel segments DE/BC = AD/DB instead of the correct similarity ratio DE/BC = AD/AB!"
      ],
      "extraSolvedExamples": [
        {
          "q": "In △ABC, DE ∥ BC with AD = x, DB = x − 2, AE = x + 2, and EC = x − 1. Find x.",
          "marksSplit": "1M + 1M = 2M",
          "steps": "By BPT: AD/DB = AE/EC => x/(x − 2) = (x + 2)/(x − 1) [1M].\nCross-multiply: x(x − 1) = (x − 2)(x + 2) => x² − x = x² − 4 => x = 4 [1M]."
        },
        {
          "q": "A vertical pole of length 6 m casts a shadow 4 m long on the ground and at the same time a tower casts a shadow 28 m long. Find the height of the tower.",
          "marksSplit": "1M + 1M = 2M",
          "steps": "At the same time, sun's elevation angle is equal and both stand at 90°, so the right triangles are similar by AA similarity [1M].\nHeight of tower / 6 = 28 / 4 = 7 => Height = 42 m [1M]."
        }
      ]
    },
    "note_cbse_m_ch7": {
      "detailedSections": [
        {
          "heading": "1. Distance Formula & Collinearity / Quadrilateral Tests",
          "body": "Distance between P(x₁, y₁) and Q(x₂, y₂): PQ = √[(x₂ − x₁)² + (y₂ − y₁)²]. Distance from origin: √(x² + y²).\n• Collinear points A, B, C: AB + BC = AC.\n• Square: All 4 sides equal AND both diagonals equal.\n• Rhombus: All 4 sides equal, diagonals unequal.\n• Rectangle: Opposite sides equal AND diagonals equal."
        },
        {
          "heading": "2. Section Formula & Finding Unknown Ratios (k : 1 Trick)",
          "body": "Internal division of AB in ratio m₁ : m₂: P(x, y) = ((m₁x₂ + m₂x₁)/(m₁ + m₂), (m₁y₂ + m₂y₁)/(m₁ + m₂)).\nWhen asked to find the ratio in which a point or axis divides AB, ALWAYS assume ratio k : 1! For x-axis division, set y-coordinate = 0; for y-axis division, set x-coordinate = 0."
        },
        {
          "heading": "3. Midpoint & Centroid Shortcuts",
          "body": "Midpoint M = ((x₁ + x₂)/2, (y₁ + y₂)/2). In any parallelogram ABCD, the diagonals AC and BD bisect each other, so Midpoint(AC) = Midpoint(BD) — the fastest way to find a missing 4th vertex!"
        }
      ],
      "compareTable": {
        "title": "Coordinate Geometry Axis & Shape Rules",
        "headers": [
          "Scenario",
          "Coordinate Form / Condition",
          "Board Shortcut"
        ],
        "rows": [
          [
            "Point on x-axis",
            "(x, 0)",
            "y = 0"
          ],
          [
            "Point on y-axis",
            "(0, y)",
            "x = 0"
          ],
          [
            "Parallelogram 4th vertex",
            "Midpoint(AC) = Midpoint(BD)",
            "x₁ + x₃ = x₂ + x₄; y₁ + y₃ = y₂ + y₄"
          ],
          [
            "Trisection points",
            "Ratios 1 : 2 and 2 : 1",
            "Apply section formula twice"
          ]
        ]
      },
      "keywords": [
        "Distance formula",
        "Section formula",
        "k : 1 ratio method",
        "Midpoint of diagonals",
        "Equidistant point"
      ],
      "commonMistakes": [
        "Mixing up m₁x₂ + m₂x₁ with m₁x₁ + m₂x₂ (always cross-multiply ratio with the OPPOSITE endpoint!).",
        "Forgetting that a point on the x-axis has y = 0, not x = 0."
      ],
      "extraSolvedExamples": [
        {
          "q": "Find the ratio in which the y-axis divides the line segment joining (5, −6) and (−1, −4). Also find the point of intersection.",
          "marksSplit": "1M + 1M + 1M = 3M",
          "steps": "Let ratio be k : 1. Point on y-axis is (0, y) [1M].\nx-coordinate = (−k + 5)/(k + 1) = 0 => k = 5 => ratio is 5 : 1 [1M].\ny = (5(−4) + 1(−6))/(5 + 1) = −26/6 = −13/3. Point = (0, −13/3) [1M]."
        },
        {
          "q": "If (1, 2), (4, y), (x, 6), and (3, 5) are the vertices of a parallelogram taken in order, find x and y.",
          "marksSplit": "1M + 1M = 2M",
          "steps": "Diagonals bisect each other: Midpoint(AC) = Midpoint(BD) => ((1 + x)/2, (2 + 6)/2) = ((4 + 3)/2, (y + 5)/2) [1M].\nComparing coordinates: 1 + x = 7 => x = 6; and 8 = y + 5 => y = 3 [1M]."
        }
      ]
    },
    "note_cbse_m_ch8": {
      "detailedSections": [
        {
          "heading": "1. Six Trigonometric Ratios & Reciprocal Links",
          "body": "In a right triangle for acute angle θ: sin θ = P/H, cos θ = B/H, tan θ = P/B = sin θ / cos θ; cosec θ = 1/sin θ, sec θ = 1/cos θ, cot θ = 1/tan θ = cos θ / sin θ.\nImportant: When given a ratio like tan A = 3/4, ALWAYS take P = 3k and B = 4k (not 3 and 4) to preserve full marks in CBSE marking schemes."
        },
        {
          "heading": "2. Exact Values at Standard Angles (0°, 30°, 45°, 60°, 90°)",
          "body": "Remember the √0/2, √1/2, √2/2, √3/2, √4/2 sequence for sin θ (0, 1/2, 1/√2, √3/2, 1), reverse it for cos θ, and divide sin/cos for tan θ (0, 1/√3, 1, √3, not defined)."
        },
        {
          "heading": "3. Three Pythagorean Identities & Proving Strategy",
          "body": "• sin²θ + cos²θ = 1\n• 1 + tan²θ = sec²θ  =>  sec²θ − tan²θ = (sec θ − tan θ)(sec θ + tan θ) = 1\n• 1 + cot²θ = cosec²θ  =>  cosec²θ − cot²θ = (cosec θ − cot θ)(cosec θ + cot θ) = 1\n\nProving Strategy: Convert everything to sin θ and cos θ, take LCM, factorise using a² − b² or a³ ± b³, and simplify cleanly from LHS to RHS."
        }
      ],
      "compareTable": {
        "title": "Standard Trigonometric Values Table",
        "headers": [
          "Ratio",
          "0°",
          "30°",
          "45°",
          "60°",
          "90°"
        ],
        "rows": [
          [
            "sin θ",
            "0",
            "1/2",
            "1/√2",
            "√3/2",
            "1"
          ],
          [
            "cos θ",
            "1",
            "√3/2",
            "1/√2",
            "1/2",
            "0"
          ],
          [
            "tan θ",
            "0",
            "1/√3",
            "1",
            "√3",
            "Not defined"
          ]
        ]
      },
      "keywords": [
        "sin²θ + cos²θ = 1",
        "sec²θ − tan²θ = 1",
        "cosec²θ − cot²θ = 1",
        "Standard angle values",
        "Convert to sin & cos"
      ],
      "commonMistakes": [
        "Writing sin(A + B) = sin A + sin B (FALSE!).",
        "Assuming sin A = 3/5 means P = 3, H = 5 without multiplying by constant k."
      ],
      "extraSolvedExamples": [
        {
          "q": "If sin(A − B) = 1/2 and cos(A + B) = 1/2, with 0° < A + B ≤ 90° and A > B, find A and B.",
          "marksSplit": "1M + 1M = 2M",
          "steps": "sin(A − B) = 1/2 = sin 30° => A − B = 30°; cos(A + B) = 1/2 = cos 60° => A + B = 60° [1M].\nAdding: 2A = 90° => A = 45°, and B = 60° − 45° = 15° [1M]."
        },
        {
          "q": "Prove that (sin θ − 2sin³θ) / (2cos³θ − cos θ) = tan θ.",
          "marksSplit": "1M + 1M + 1M = 3M",
          "steps": "LHS = [sin θ(1 − 2sin²θ)] / [cos θ(2cos²θ − 1)] [1M].\nSubstitute cos²θ = 1 − sin²θ in denominator: 2(1 − sin²θ) − 1 = 1 − 2sin²θ [1M].\nCancel (1 − 2sin²θ): LHS = sin θ / cos θ = tan θ = RHS [1M]."
        }
      ]
    },
    "note_cbse_m_ch9": {
      "detailedSections": [
        {
          "heading": "1. Angle of Elevation vs Angle of Depression",
          "body": "Both angles are ALWAYS measured with respect to the HORIZONTAL line of sight (never the vertical!). By alternate interior angles between parallel horizontal lines, Angle of Depression from top = Angle of Elevation from bottom."
        },
        {
          "heading": "2. Two-Triangle Elimination Blueprint (5-Mark Standard)",
          "body": "Almost every 4M/5M board question involves TWO right triangles sharing a common height h or common horizontal base x:\n1. Draw a neat labeled diagram with all angles and distances (mandatory 1 mark in CBSE!).\n2. Write tan θ₁ = opp/adj in the first right triangle.\n3. Write tan θ₂ = opp/adj in the second right triangle.\n4. Eliminate the unwanted variable and rationalise any √3 denominator."
        },
        {
          "heading": "3. Speed & Moving-Object Problems",
          "body": "When a car/boat/aeroplane moves from angle α to β in time t, first find the horizontal distance d covered between the two positions using d = h(cot α − cot β), then Speed = d / t."
        }
      ],
      "compareTable": {
        "title": "Quick Height–Base Multipliers in Right Triangles",
        "headers": [
          "Elevation Angle θ",
          "tan θ",
          "Height h in terms of Base x",
          "Base x in terms of Height h"
        ],
        "rows": [
          [
            "30°",
            "1/√3",
            "h = x / √3",
            "x = h√3"
          ],
          [
            "45°",
            "1",
            "h = x",
            "x = h"
          ],
          [
            "60°",
            "√3",
            "h = x√3",
            "x = h / √3"
          ]
        ]
      },
      "keywords": [
        "Line of sight",
        "Horizontal level",
        "Angle of elevation",
        "Angle of depression",
        "Alternate interior angles"
      ],
      "commonMistakes": [
        "Drawing the angle of depression against the vertical building wall instead of the horizontal line.",
        "Forgetting to add the observer's height (e.g., 1.5 m boy) at the final step."
      ],
      "extraSolvedExamples": [
        {
          "q": "From the top of a 7 m high building, the angle of elevation of the top of a cable tower is 60° and the angle of depression of its foot is 45°. Determine the height of the tower.",
          "marksSplit": "1M + 2M + 1M = 4M",
          "steps": "Diagram with horizontal distance x between building (7 m) and tower [1M].\nIn lower right triangle: tan 45° = 7/x => x = 7 m [1M].\nIn upper right triangle: tan 60° = h/x => √3 = h/7 => h = 7√3 m [1M].\nTotal tower height = 7 + 7√3 = 7(√3 + 1) m [1M]."
        },
        {
          "q": "A 1.5 m tall boy stands at some distance from a 30 m tall building. The angle of elevation from his eyes to the top increases from 30° to 60° as he walks towards it. Find the distance he walked.",
          "marksSplit": "1M + 2M + 1M = 4M",
          "steps": "Effective height above eyes = 30 − 1.5 = 28.5 m [1M].\nInitial distance = 28.5√3 m; final distance = 28.5/√3 = 9.5√3 m [2M].\nDistance walked = 28.5√3 − 9.5√3 = 19√3 m [1M]."
        }
      ]
    },
    "note_cbse_m_ch10": {
      "detailedSections": [
        {
          "heading": "1. Theorem 10.1: Tangent ⊥ Radius at Point of Contact",
          "body": "The tangent at any point of a circle is perpendicular to the radius through the point of contact (OP ⊥ XY). Proof uses the shortest-distance property: any other point Q on the tangent lies outside the circle, so OQ > OP; hence OP is the shortest distance and therefore perpendicular."
        },
        {
          "heading": "2. Theorem 10.2: Equal Tangents from External Point (High-Frequency Proof)",
          "body": "The lengths of tangents drawn from an external point P to a circle are equal (PA = PB). Proof: Join OA, OB, OP. In right triangles △OAP and △OBP: ∠OAP = ∠OBP = 90°, OP = OP (common), OA = OB (radii) => △OAP ≅ △OBP by RHS congruence => PA = PB (CPCT)."
        },
        {
          "heading": "3. Board Riders & Circumscribed Quadrilateral Results",
          "body": "• ∠APB + ∠AOB = 180° (angle between tangents and central angle are supplementary).\n• For a quadrilateral ABCD circumscribing a circle: AB + CD = AD + BC.\n• A parallelogram circumscribing a circle is ALWAYS a rhombus."
        }
      ],
      "compareTable": {
        "title": "Secant vs Tangent & Key Angle Properties",
        "headers": [
          "Concept",
          "Intersection with Circle",
          "Key Board Property"
        ],
        "rows": [
          [
            "Secant",
            "2 distinct points",
            "Contains a chord of the circle"
          ],
          [
            "Tangent",
            "Exactly 1 point (point of contact)",
            "Perpendicular to radius (90°)"
          ],
          [
            "Two tangents from P",
            "Points A and B",
            "PA = PB and ∠APB + ∠AOB = 180°"
          ],
          [
            "Parallel tangents",
            "At ends of a diameter",
            "Distance between them = 2r"
          ]
        ]
      },
      "keywords": [
        "Point of contact",
        "Radius ⊥ Tangent",
        "RHS Congruence",
        "PA = PB",
        "AB + CD = AD + BC"
      ],
      "commonMistakes": [
        "Using SAS instead of RHS when proving Theorem 10.2 (the right angle is NOT between the two equal sides!).",
        "Forgetting to state 'Lengths of tangents drawn from an external point to a circle are equal' in circumscribed quadrilateral proofs."
      ],
      "extraSolvedExamples": [
        {
          "q": "Two concentric circles have radii 5 cm and 3 cm. Find the length of the chord of the larger circle which touches the smaller circle.",
          "marksSplit": "1M + 1M = 2M",
          "steps": "Let chord AB touch smaller circle at M. Then OM ⊥ AB (radius ⊥ tangent) and OM bisects AB [1M].\nIn right △OMA: AM = √(5² − 3²) = √16 = 4 cm => Chord AB = 2 × 4 = 8 cm [1M]."
        },
        {
          "q": "Prove that the angle between the two tangents drawn from an external point to a circle is supplementary to the angle subtended by the line segment joining the points of contact at the centre.",
          "marksSplit": "1M + 1M + 1M = 3M",
          "steps": "Let PA, PB be tangents from P. By Theorem 10.1, ∠OAP = 90° and ∠OBP = 90° [1M].\nIn quadrilateral OAPB: ∠OAP + ∠APB + ∠OBP + ∠AOB = 360° [1M].\n90° + ∠APB + 90° + ∠AOB = 360° => ∠APB + ∠AOB = 180° (supplementary) [1M]."
        }
      ]
    },
    "note_cbse_m_ch11": {
      "detailedSections": [
        {
          "heading": "1. Sector Area & Arc Length Formulas",
          "body": "For a circle of radius r and central angle θ (in degrees):\n• Length of arc l = (θ / 360°) × 2πr\n• Area of minor sector = (θ / 360°) × πr² = (1/2) × l × r\n• Area of major sector = πr² − Area of minor sector = ((360° − θ) / 360°) × πr²."
        },
        {
          "heading": "2. Area of Minor & Major Segments",
          "body": "Area of minor segment = Area of minor sector − Area of △OAB.\n• If θ = 90°: Area(△OAB) = (1/2)r².\n• If θ = 60°: △OAB is equilateral, so Area(△OAB) = (√3/4)r².\n• If θ = 120°: Area(△OAB) = (√3/4)r² (same area as 60° because sin 120° = sin 60° = √3/2!).\nArea of major segment = πr² − Area of minor segment."
        },
        {
          "heading": "3. Clock Hand & Wheel Revolution Problems",
          "body": "• Minute hand sweeps 360°/60 = 6° per minute (so 5 minutes = 30°, 15 minutes = 90°).\n• Hour hand sweeps 360°/12 = 30° per hour = 0.5° per minute.\n• Number of revolutions of a wheel = Total distance / Circumference (2πr)."
        }
      ],
      "compareTable": {
        "title": "Triangle Area Shortcuts inside a Sector of Radius r",
        "headers": [
          "Central Angle θ",
          "Triangle Type",
          "Area of △OAB",
          "Minor Segment Area"
        ],
        "rows": [
          [
            "60°",
            "Equilateral",
            "(√3/4)r²",
            "(π/6 − √3/4)r²"
          ],
          [
            "90°",
            "Right Isosceles",
            "(1/2)r²",
            "(π/4 − 1/2)r²"
          ],
          [
            "120°",
            "Obtuse Isosceles",
            "(√3/4)r²",
            "(π/3 − √3/4)r²"
          ]
        ]
      },
      "keywords": [
        "Minor sector",
        "Major segment",
        "Arc length (θ/360)2πr",
        "6° per minute",
        "Area = Sector − Triangle"
      ],
      "commonMistakes": [
        "Using π = 22/7 when the question explicitly specifies 'Use π = 3.14' (costs ½ mark for rounding mismatch).",
        "Forgetting to add 2r when asked for the PERIMETER of a sector (Perimeter = arc length + 2r)."
      ],
      "extraSolvedExamples": [
        {
          "q": "Find the area of the sector of a circle with radius 6 cm if angle of the sector is 60°. (Use π = 22/7)",
          "marksSplit": "1M + 1M = 2M",
          "steps": "Area = (θ/360°) × πr² = (60/360) × (22/7) × 6 × 6 [1M].\n= (1/6) × (22/7) × 36 = 132/7 cm² ≈ 18.86 cm² [1M]."
        },
        {
          "q": "A chord of a circle of radius 10 cm subtends a right angle at the centre. Find the area of the corresponding minor segment. (Use π = 3.14)",
          "marksSplit": "1M + 1M + 1M = 3M",
          "steps": "Area of minor sector = (90/360) × 3.14 × 10² = 78.5 cm² [1M].\nArea of right △OAB = (1/2) × 10 × 10 = 50 cm² [1M].\nArea of minor segment = 78.5 − 50 = 28.5 cm² [1M]."
        }
      ]
    },
    "note_cbse_m_ch12": {
      "detailedSections": [
        {
          "heading": "1. Surface Area of Combined Solids (Exposed Surfaces Only!)",
          "body": "When two solids are joined (e.g., cone on hemisphere, hemisphere scooped out of cylinder/cube), NEVER blindly add their Total Surface Areas! Add ONLY the visible/exposed surfaces:\n• Toy (cone on hemisphere): CSA(cone) + CSA(hemisphere) = πrl + 2πr².\n• Capsule (cylinder + 2 hemispheres): 2πrh + 4πr².\n• Hemispherical depression cut out from a cube of side a: 6a² − πr² + 2πr² = 6a² + πr² (the circular top disappears, while the curved cavity adds 2πr²!)."
        },
        {
          "heading": "2. Volume of Combined Solids",
          "body": "Unlike surface area, volumes simply ADD for joined solids and SUBTRACT for hollowed-out solids:\n• Volume of cone on hemisphere = (1/3)πr²h + (2/3)πr³ = (1/3)πr²(h + 2r).\n• Volume of remaining solid when conical cavity is hollowed from cylinder = πr²h − (1/3)πr²h = (2/3)πr²h."
        },
        {
          "heading": "3. Slant Height & Unit Conversion Discipline",
          "body": "Always compute slant height l = √(r² + h²) before finding curved surface area of a cone. Keep all units uniform (1 m³ = 1000 litres; 1000 cm³ = 1 litre) and factor out common πr terms BEFORE multiplying by 22/7 to avoid arithmetic errors."
        }
      ],
      "compareTable": {
        "title": "3D Solids — CSA, TSA & Volume Master Table",
        "headers": [
          "Solid",
          "CSA / LSA",
          "TSA",
          "Volume"
        ],
        "rows": [
          [
            "Cylinder (r, h)",
            "2πrh",
            "2πr(r + h)",
            "πr²h"
          ],
          [
            "Cone (r, h, l)",
            "πrl",
            "πr(r + l)",
            "(1/3)πr²h"
          ],
          [
            "Sphere (r)",
            "4πr²",
            "4πr²",
            "(4/3)πr³"
          ],
          [
            "Hemisphere (r)",
            "2πr²",
            "3πr²",
            "(2/3)πr³"
          ]
        ]
      },
      "keywords": [
        "Exposed surface area",
        "l = √(r² + h²)",
        "Factor out πr",
        "Hemispherical cavity",
        "1000 cm³ = 1 L"
      ],
      "commonMistakes": [
        "Subtracting 2πr² instead of adding it when a hemispherical cavity is scooped out (scooping INCREASES surface area!).",
        "Confusing diameter with radius when squaring r²."
      ],
      "extraSolvedExamples": [
        {
          "q": "A solid is in the shape of a cone standing on a hemisphere with both radii equal to 1 cm and height of the cone equal to its radius. Find the volume of the solid in terms of π.",
          "marksSplit": "1M + 1M = 2M",
          "steps": "Here r = 1 cm, h = 1 cm. Volume = V(cone) + V(hemisphere) = (1/3)πr²h + (2/3)πr³ [1M].\n= (1/3)π(1)(1) + (2/3)π(1) = π cm³ [1M]."
        },
        {
          "q": "Two cubes each of volume 64 cm³ are joined end to end. Find the surface area of the resulting cuboid.",
          "marksSplit": "1M + 1M + 1M = 3M",
          "steps": "Side of each cube a = ∛64 = 4 cm [1M].\nResulting cuboid dimensions: l = 8 cm, b = 4 cm, h = 4 cm [1M].\nTSA = 2(lb + bh + hl) = 2(32 + 16 + 32) = 160 cm² [1M]."
        }
      ]
    },
    "note_cbse_m_ch13": {
      "detailedSections": [
        {
          "heading": "1. Mean of Grouped Data (3 Methods)",
          "body": "Class mark x_i = (Upper limit + Lower limit) / 2.\n• Direct Method: x̄ = Σf_i x_i / Σf_i (best for small numbers).\n• Assumed Mean Method: x̄ = a + (Σf_i d_i / Σf_i), where d_i = x_i − a.\n• Step-Deviation Method: x̄ = a + h × (Σf_i u_i / Σf_i), where u_i = (x_i − a) / h (fastest for equal class width h)."
        },
        {
          "heading": "2. Mode & Median of Grouped Data",
          "body": "Mode = l + [(f₁ − f₀) / (2f₁ − f₀ − f₂)] × h, where modal class has the highest frequency f₁.\nMedian = l + [(n/2 − cf) / f] × h, where median class is the first class with cumulative frequency ≥ n/2, and cf is the cumulative frequency of the class PRECEDING the median class.\n\nImportant: If classes are inclusive (e.g., 10–19, 20–29), convert to continuous classes (9.5–19.5, 19.5–29.5) before applying Mode or Median formulas!"
        },
        {
          "heading": "3. Empirical Relationship (Guaranteed 1M–2M Question)",
          "body": "3 × Median = Mode + 2 × Mean.\nRearrangements: Mode = 3·Median − 2·Mean;  Mean = (3·Median − Mode)/2."
        }
      ],
      "compareTable": {
        "title": "Grouped Data Central Tendency Comparison",
        "headers": [
          "Measure",
          "Key Class Selection",
          "Formula",
          "Continuous Classes Needed?"
        ],
        "rows": [
          [
            "Mean (x̄)",
            "Choose assumed mean a near middle",
            "a + h(Σf_i u_i / Σf_i)",
            "No (uses class marks x_i)"
          ],
          [
            "Mode",
            "Class with maximum frequency f₁",
            "l + [(f₁−f₀)/(2f₁−f₀−f₂)]×h",
            "Yes (for lower limit l)"
          ],
          [
            "Median",
            "First class with cf ≥ n/2",
            "l + [(n/2 − cf)/f]×h",
            "Yes (for lower limit l)"
          ]
        ]
      },
      "keywords": [
        "Class mark x_i",
        "Modal class",
        "Preceding cf",
        "Continuous class intervals",
        "3 Median = Mode + 2 Mean"
      ],
      "commonMistakes": [
        "Using the cumulative frequency of the median class itself instead of the PRECEDING class for cf.",
        "Forgetting to check missing-frequency equations: always form TWO equations (sum of frequencies = n, and the median/mean formula)."
      ],
      "extraSolvedExamples": [
        {
          "q": "If the mean of a distribution is 24 and the median is 26, find its mode using the empirical relationship.",
          "marksSplit": "1M + 1M = 2M",
          "steps": "Empirical formula: 3·Median = Mode + 2·Mean => Mode = 3·Median − 2·Mean [1M].\nMode = 3(26) − 2(24) = 78 − 48 = 30 [1M]."
        },
        {
          "q": "Find the modal class and mode for: 0–20 (f=6), 20–40 (f=8), 40–60 (f=10), 60–80 (f=12), 80–100 (f=6).",
          "marksSplit": "1M + 1M + 1M = 3M",
          "steps": "Maximum frequency is 12 => Modal class = 60–80, so l = 60, h = 20, f₁ = 12, f₀ = 10, f₂ = 6 [1M].\nMode = 60 + [(12 − 10) / (24 − 10 − 6)] × 20 = 60 + (2/8) × 20 [1M].\n= 60 + 5 = 65 [1M]."
        }
      ]
    },
    "note_cbse_m_ch14": {
      "detailedSections": [
        {
          "heading": "1. Theoretical Probability & Fundamental Bounds",
          "body": "P(E) = (Number of outcomes favourable to E) / (Total number of equally likely outcomes).\n• 0 ≤ P(E) ≤ 1 ALWAYS (a probability can NEVER be negative or > 1).\n• Complementary Event: P(E) + P(not E) = 1.\n• Sure event: P = 1; Impossible event: P = 0; Sum of probabilities of all elementary events = 1."
        },
        {
          "heading": "2. Standard 52-Card Deck Breakdown (High-Yield)",
          "body": "52 cards = 26 Red (13 Hearts ♥, 13 Diamonds ♦) + 26 Black (13 Spades ♠, 13 Clubs ♣).\n• 12 Face Cards total (4 Jacks, 4 Queens, 4 Kings — 6 red, 6 black). Note: Aces are NOT face cards!\n• 4 Aces total (2 red, 2 black)."
        },
        {
          "heading": "3. Coins, Two Dice & Leap-Year Traps",
          "body": "• 2 coins: 4 outcomes; 3 coins: 8 outcomes (HHH, HHT, HTH, THH, HTT, THT, TTH, TTT).\n• 2 dice: 36 outcomes; 6 doublets ((1,1)...(6,6)).\n• Non-leap year (365 days = 52 weeks + 1 extra day): P(53 Sundays) = 1/7.\n• Leap year (366 days = 52 weeks + 2 extra days): P(53 Sundays) = 2/7."
        }
      ],
      "compareTable": {
        "title": "Probability Sample Spaces at a Glance",
        "headers": [
          "Experiment",
          "Total Outcomes n(S)",
          "Frequent Board Event",
          "Probability"
        ],
        "rows": [
          [
            "3 coins tossed",
            "8",
            "At least 2 heads",
            "4/8 = 1/2"
          ],
          [
            "2 dice rolled",
            "36",
            "Sum = 9 or doublet",
            "4/36 = 1/9 ; 6/36 = 1/6"
          ],
          [
            "52 playing cards",
            "52",
            "Red face card",
            "6/52 = 3/26"
          ],
          [
            "Leap year",
            "7 day pairs",
            "53 Sundays",
            "2/7"
          ]
        ]
      },
      "keywords": [
        "Equally likely outcomes",
        "Complementary event 1 − P(E)",
        "0 ≤ P(E) ≤ 1",
        "12 Face cards",
        "36 dice outcomes"
      ],
      "commonMistakes": [
        "Counting Aces as face cards (there are 12 face cards, NOT 16!).",
        "Misreading 'at least one head' (includes 1, 2, 3 heads = 1 − P(no head)) vs 'at most one head' (0 or 1 head)."
      ],
      "extraSolvedExamples": [
        {
          "q": "Two different dice are thrown together. Find the probability that the sum of the numbers appearing is (i) 8, (ii) a prime number greater than 7.",
          "marksSplit": "1M + 1M = 2M",
          "steps": "Total outcomes = 36.\n(i) Sum 8: (2,6),(3,5),(4,4),(5,3),(6,2) => 5 outcomes => P = 5/36 [1M].\n(ii) Prime > 7 up to 12 is only 11: (5,6),(6,5) => 2 outcomes => P = 2/36 = 1/18 [1M]."
        },
        {
          "q": "All kings, queens, and aces are removed from a pack of 52 cards. The remaining cards are shuffled and one is drawn. Find the probability of getting (i) a black face card, (ii) a red card.",
          "marksSplit": "1M + 1M + 1M = 3M",
          "steps": "Removed = 4 + 4 + 4 = 12 cards => Remaining n(S) = 52 − 12 = 40 [1M].\n(i) Remaining black face cards = 2 black Jacks => P = 2/40 = 1/20 [1M].\n(ii) Remaining red cards = 26 − 6 = 20 => P = 20/40 = 1/2 [1M]."
        }
      ]
    },
    "note_mh_m_alg1": {
      "detailedSections": [
        {
          "heading": "1. Cramer's Rule (Determinant Method — Guaranteed 3M Question)",
          "body": "Write both equations in standard form a₁x + b₁y = c₁ and a₂x + b₂y = c₂ (constants on RHS!).\nCompute D = |a₁ b₁; a₂ b₂| = a₁b₂ − a₂b₁, Dx = |c₁ b₁; c₂ b₂| = c₁b₂ − c₂b₁, Dy = |a₁ c₁; a₂ c₂| = a₁c₂ − a₂c₁.\nThen x = Dx / D and y = Dy / D (provided D ≠ 0)."
        },
        {
          "heading": "2. Equations Reducible to Linear Form (4M Board Favourite)",
          "body": "Equations like 2/x − 3/y = 15 and 8/x + 5/y = 77 are NOT linear in x, y. Substitute 1/x = m and 1/y = n (or 1/(x + y) = m, 1/(x − y) = n) to form linear equations in m and n, solve for m and n, and then resubstitute to get x and y."
        },
        {
          "heading": "3. Graphical Method & Add-Subtract Shortcut",
          "body": "For graphical solution, prepare a 4-point table (x, y) for each line, plot cleanly on graph paper with scale written at top-right, and write the coordinates of the intersection point as the final answer. For swapped coefficients (99x + 101y = 499; 101x + 99y = 501), add and subtract to get x + y and x − y instantly."
        }
      ],
      "compareTable": {
        "title": "MH SSC Linear Equations — Method Selection Guide",
        "headers": [
          "Equation Pattern",
          "Best Method",
          "Key Presentation Requirement"
        ],
        "rows": [
          [
            "Standard ax + by = c",
            "Cramer's Rule / Elimination",
            "Show D, Dx, Dy determinant boxes clearly"
          ],
          [
            "Swapped coefficients (99x + 101y)",
            "Add then Subtract",
            "Label equations (I), (II), (III), (IV)"
          ],
          [
            "Variables in denominator (1/x, 1/y)",
            "Substitution m = 1/x, n = 1/y",
            "Must resubstitute back to find x and y"
          ]
        ]
      },
      "keywords": [
        "Cramer's Rule",
        "Determinant D, Dx, Dy",
        "Resubstitution",
        "Scale on graph",
        "Simultaneous equations"
      ],
      "commonMistakes": [
        "Leaving constant c on the LHS before applying Cramer's rule (flips the signs of Dx and Dy!).",
        "Stopping after finding m and n in reducible equations without finding x and y."
      ],
      "extraSolvedExamples": [
        {
          "q": "Solve using Cramer's rule: 3x − 4y = 10; 4x + 3y = 5.",
          "marksSplit": "1M + 1M + 1M = 3M",
          "steps": "D = (3)(3) − (4)(−4) = 9 + 16 = 25 [1M].\nDx = (10)(3) − (5)(−4) = 30 + 20 = 50; Dy = (3)(5) − (4)(10) = 15 − 40 = −25 [1M].\nx = Dx/D = 50/25 = 2; y = Dy/D = −25/25 = −1. Solution: (x, y) = (2, −1) [1M]."
        },
        {
          "q": "Find the value of determinant |5  3; −7  −4|.",
          "marksSplit": "½M + ½M = 1M",
          "steps": "Value = (5 × (−4)) − (3 × (−7)) [½M] = −20 − (−21) = −20 + 21 = 1 [½M]."
        }
      ]
    },
    "note_mh_m_alg2": {
      "detailedSections": [
        {
          "heading": "1. Three Solving Methods in Balbharati Algebra",
          "body": "• Factorisation: Split middle term bx so product = ac.\n• Completing the Square: Make coefficient of x² equal to 1, add and subtract (½ × coefficient of x)².\n• Formula Method: Compare with ax² + bx + c = 0, compute Δ = b² − 4ac first, then x = (−b ± √Δ)/(2a)."
        },
        {
          "heading": "2. Nature of Roots & Relation Between Roots and Coefficients",
          "body": "Δ = b² − 4ac: Δ = 0 (real and equal), Δ > 0 (real and unequal), Δ < 0 (not real).\nIf α, β are roots of ax² + bx + c = 0: α + β = −b/a and αβ = c/a.\nQuadratic equation from given roots α, β: x² − (α + β)x + αβ = 0."
        },
        {
          "heading": "3. High-Yield SSC Word Problems",
          "body": "Consecutive even/odd integers: x and (x + 2). Boat in stream (still water speed x, current y): downstream = x + y, upstream = x − y. Always write a concluding statement with units after rejecting the inadmissible negative root."
        }
      ],
      "compareTable": {
        "title": "Discriminant Δ = b² − 4ac (Balbharati Standard)",
        "headers": [
          "Value of Δ",
          "Nature of Roots",
          "Example"
        ],
        "rows": [
          [
            "Δ = 0",
            "Real and equal",
            "x² − 4x + 4 = 0 (Δ = 0)"
          ],
          [
            "Δ > 0",
            "Real and unequal",
            "x² − 5x + 6 = 0 (Δ = 1)"
          ],
          [
            "Δ < 0",
            "Not real",
            "x² + x + 1 = 0 (Δ = −3)"
          ]
        ]
      },
      "keywords": [
        "Standard form ax² + bx + c = 0",
        "Discriminant Δ = b² − 4ac",
        "Formula method",
        "x² − (α+β)x + αβ = 0",
        "Real and equal"
      ],
      "commonMistakes": [
        "Forgetting '= 0' when writing 'Form the quadratic equation from given roots' (writing an expression instead of an equation costs ½ mark).",
        "Writing −b as +b when b is positive in the quadratic formula."
      ],
      "extraSolvedExamples": [
        {
          "q": "Form the quadratic equation whose roots are 3 and −10.",
          "marksSplit": "1M + 1M = 2M",
          "steps": "Let α = 3, β = −10. α + β = 3 + (−10) = −7; αβ = 3 × (−10) = −30 [1M].\nRequired equation: x² − (α + β)x + αβ = 0 => x² − (−7)x + (−30) = 0 => x² + 7x − 30 = 0 [1M]."
        },
        {
          "q": "If α and β are roots of y² − 2y − 7 = 0, find α² + β².",
          "marksSplit": "1M + 1M = 2M",
          "steps": "Here a = 1, b = −2, c = −7 => α + β = 2, αβ = −7 [1M].\nα² + β² = (α + β)² − 2αβ = 2² − 2(−7) = 4 + 14 = 18 [1M]."
        }
      ]
    },
    "note_mh_m_alg3": {
      "detailedSections": [
        {
          "heading": "1. Checking an AP & Finding t_n",
          "body": "In Maharashtra SSC notation, terms are t₁, t₂, t₃, ..., t_n (where a = t₁). To prove a sequence is an AP, show t₂ − t₁ = t₃ − t₂ = t₄ − t₃ = d (constant).\nGeneral term: t_n = a + (n − 1)d."
        },
        {
          "heading": "2. Sum of First n Terms (S_n) & Applications",
          "body": "S_n = (n/2)[2a + (n − 1)d] = (n/2)(t₁ + t_n).\nCommon SSC applications: Auditorium seating rows, Kargil/city daily temperatures, loan instalments (total repayment = principal + interest = S_n), and saving plans."
        },
        {
          "heading": "3. Consecutive Terms in AP",
          "body": "3 consecutive terms: a − d, a, a + d.\n4 consecutive terms: a − d, a, a + d, a + 2d (or symmetric a − 3d, a − d, a + d, a + 3d). Always verify final terms match both the sum and product/ratio conditions."
        }
      ],
      "compareTable": {
        "title": "MH SSC AP Notation & Key Identities",
        "headers": [
          "Symbol",
          "Meaning",
          "Formula"
        ],
        "rows": [
          [
            "a or t₁",
            "First term",
            "t₁ = S₁"
          ],
          [
            "d",
            "Common difference",
            "t_(n+1) − t_n"
          ],
          [
            "t_n",
            "nth term",
            "a + (n − 1)d"
          ],
          [
            "S_n",
            "Sum of first n terms",
            "(n/2)[2a + (n − 1)d] or (n/2)(t₁ + t_n)"
          ]
        ]
      },
      "keywords": [
        "Constant difference d",
        "t_n = a + (n − 1)d",
        "S_n = (n/2)[2a + (n−1)d]",
        "a − d, a, a + d",
        "Instalment AP"
      ],
      "commonMistakes": [
        "Using t_n formula when the question asks for total savings/repayment (which requires S_n!).",
        "Forgetting to include both endpoints when counting 'from 1 to 140' vs 'between 1 and 140'."
      ],
      "extraSolvedExamples": [
        {
          "q": "Find the sum of all even natural numbers from 1 to 350.",
          "marksSplit": "1M + 1M + 1M = 3M",
          "steps": "Even numbers: 2, 4, 6, ..., 350 => a = 2, d = 2, t_n = 350 [1M].\n350 = 2 + (n − 1)2 => n = 175 [1M].\nS_175 = (175/2)(2 + 350) = 175 × 176 = 30,800 [1M]."
        },
        {
          "q": "The 11th term and 21st term of an AP are 16 and 29 respectively. Find the 41st term.",
          "marksSplit": "1M + 1M + 1M = 3M",
          "steps": "a + 10d = 16 and a + 20d = 29 [1M].\nSubtracting: 10d = 13 => d = 1.3; a = 16 − 13 = 3 [1M].\nt_41 = 3 + 40(1.3) = 3 + 52 = 55 [1M]."
        }
      ]
    },
    "note_mh_m_alg4": {
      "detailedSections": [
        {
          "heading": "1. GST, CGST, SGST & Input Tax Credit (ITC)",
          "body": "Under intra-state trade (within Maharashtra): CGST = SGST = (1/2) × GST. GSTIN is a 15-character alphanumeric code containing the 10-character PAN.\nInput Tax = GST paid on purchase; Output Tax = GST collected on sale.\nGST Payable = Output Tax − ITC (Input Tax Credit)."
        },
        {
          "heading": "2. Shares: Face Value (FV), Market Value (MV) & Dividend",
          "body": "• At par: MV = FV. At premium: MV > FV (MV = FV + Premium). At discount: MV < FV (MV = FV − Discount).\n• Dividend is ALWAYS calculated on FACE VALUE (FV), never on Market Value!\n• Rate of Return (RoR) = (Total Dividend / Total Investment) × 100."
        },
        {
          "heading": "3. Brokerage & GST on Brokerage",
          "body": "When BUYING shares: Purchase price per share = MV + Brokerage + (18% GST on Brokerage).\nWhen SELLING shares: Selling price received per share = MV − Brokerage − (18% GST on Brokerage)."
        }
      ],
      "compareTable": {
        "title": "Financial Planning — Core Formulas Table",
        "headers": [
          "Topic",
          "Formula",
          "Critical Rule"
        ],
        "rows": [
          [
            "Intra-state GST",
            "CGST = SGST = GST / 2",
            "Taxable value excludes GST"
          ],
          [
            "GST Payable",
            "Output Tax − ITC",
            "ITC = tax paid on purchase"
          ],
          [
            "Dividend",
            "(Rate% × FV) × No. of shares",
            "ALWAYS on Face Value (FV)"
          ],
          [
            "Rate of Return",
            "(Dividend / Sum Invested) × 100",
            "Sum Invested = MV × No. of shares"
          ]
        ]
      },
      "keywords": [
        "CGST = SGST = ½ GST",
        "GSTIN (15-digit)",
        "Input Tax Credit (ITC)",
        "Dividend on FV",
        "Rate of Return"
      ],
      "commonMistakes": [
        "Calculating dividend on Market Value (MV) instead of Face Value (FV) — the #1 Financial Planning mistake!",
        "Applying 18% GST on the full share value instead of ONLY on the brokerage amount."
      ],
      "extraSolvedExamples": [
        {
          "q": "Amol purchased 50 shares of FV ₹100 when MV was ₹80. Company declared 20% dividend. Find his rate of return.",
          "marksSplit": "1M + 1M + 1M = 3M",
          "steps": "Sum invested = 50 × 80 = ₹4,000 [1M].\nDividend per share = 20% of FV ₹100 = ₹20 => Total dividend = 50 × 20 = ₹1,000 [1M].\nRate of Return = (1000 / 4000) × 100 = 25% [1M]."
        },
        {
          "q": "A trader paid ₹18,000 GST at purchase and collected ₹22,500 GST on sale. Find his ITC and GST payable.",
          "marksSplit": "1M + 1M = 2M",
          "steps": "ITC (Input Tax Credit) = ₹18,000 [1M].\nGST Payable = Output Tax − ITC = 22,500 − 18,000 = ₹4,500 [1M]."
        }
      ]
    },
    "note_mh_m_alg5": {
      "detailedSections": [
        {
          "heading": "1. Sample Space S, n(S), Event A, n(A)",
          "body": "In Maharashtra SSC board marking schemes, you MUST write the sample space S in curly braces, state n(S), write the event set A in curly braces, state n(A), and THEN apply P(A) = n(A) / n(S). Skipping S or n(S) deducts ½–1 mark."
        },
        {
          "heading": "2. Two-Digit Numbers Formed Without / With Repetition",
          "body": "Board favourite: Forming 2-digit numbers from digits like {0, 1, 2, 3, 4, 5}.\n• Remember: 0 CANNOT be in the tens place!\n• Without repetition from {2, 3, 5, 7, 9}: n(S) = 5 × 4 = 20.\n• With repetition from {2, 3, 5, 7, 9}: n(S) = 5 × 5 = 25."
        },
        {
          "heading": "3. Committee Selection & Standard Experiments",
          "body": "Forming a 2-member committee from 2 boys (B₁, B₂) and 2 girls (G₁, G₂): S = {B₁B₂, B₁G₁, B₁G₂, B₂G₁, B₂G₂, G₁G₂}, so n(S) = 6 (order does NOT matter in a committee!)."
        }
      ],
      "compareTable": {
        "title": "MH SSC High-Frequency Sample Spaces",
        "headers": [
          "Experiment",
          "n(S)",
          "Order Matters?"
        ],
        "rows": [
          [
            "2 coins tossed",
            "4",
            "Yes (HT ≠ TH)"
          ],
          [
            "2 dice rolled",
            "36",
            "Yes ((1,2) ≠ (2,1))"
          ],
          [
            "2-member committee from 2B, 2G",
            "6",
            "No (B₁G₁ = G₁B₁)"
          ],
          [
            "2-digit number from {1,2,3,4} without rep.",
            "12",
            "Yes (12 ≠ 21)"
          ]
        ]
      },
      "keywords": [
        "Sample space S",
        "n(S) and n(A)",
        "P(A) = n(A)/n(S)",
        "Without repetition",
        "Committee sample space"
      ],
      "commonMistakes": [
        "Including 02, 03 as two-digit numbers when 0 is in the given digit list.",
        "Listing both B₁G₁ and G₁B₁ in a committee problem (duplicates double the sample space!)."
      ],
      "extraSolvedExamples": [
        {
          "q": "A two-digit number is formed from digits 2, 3, 5, 7, 9 without repetition. Find the probability that the number is (i) an odd number, (ii) a multiple of 5.",
          "marksSplit": "1M + 1M + 1M = 3M",
          "steps": "S = {23,25,27,29, 32,35,37,39, 52,53,57,59, 72,73,75,79, 92,93,95,97} => n(S) = 20 [1M].\n(i) Odd numbers end in 3,5,7,9 => n(A) = 16 => P(A) = 16/20 = 4/5 [1M].\n(ii) Multiples of 5 end in 5 => B = {25,35,75,95}, n(B) = 4 => P(B) = 4/20 = 1/5 [1M]."
        },
        {
          "q": "If n(A) = 2 and P(A) = 1/5, find n(S).",
          "marksSplit": "½M + ½M = 1M",
          "steps": "P(A) = n(A) / n(S) => 1/5 = 2 / n(S) [½M] => n(S) = 10 [½M]."
        }
      ]
    },
    "note_mh_m_alg6": {
      "detailedSections": [
        {
          "heading": "1. Mean, Median & Mode of Grouped Data",
          "body": "• Mean: Direct (Σf_i x_i / Σf_i), Assumed Mean (A + Σf_i d_i / Σf_i), Step-Deviation (A + g × Σf_i u_i / Σf_i).\n• Median = L + [(N/2 − cf) / f] × h.\n• Mode = L + [(f₁ − f₀) / (2f₁ − f₀ − f₂)] × h.\nAlways make classes continuous before computing Median or Mode."
        },
        {
          "heading": "2. Pie Diagram (Central Angle Calculation — Guaranteed 3M/4M)",
          "body": "Central angle θ = (Component Value / Total Value) × 360°.\nCheck: The sum of all central angles MUST equal exactly 360° before you start drawing with a protractor! Label each sector cleanly with category name and angle/percentage."
        },
        {
          "heading": "3. Histogram & Frequency Polygon",
          "body": "Histogram: Continuous classes on x-axis (use a kink/crink mark if starting > 0), frequencies on y-axis, adjacent bars with zero gap.\nFrequency Polygon: Plot (Class mark, Frequency) points and ALWAYS close the polygon on the x-axis using two zero-frequency classes (one before the first class and one after the last class)."
        }
      ],
      "compareTable": {
        "title": "MH SSC Graphical Representations Checklist",
        "headers": [
          "Graph",
          "X-Axis",
          "Y-Axis",
          "Mandatory Detail"
        ],
        "rows": [
          [
            "Histogram",
            "Continuous class intervals",
            "Frequency",
            "Scale + Kink mark if not starting at 0"
          ],
          [
            "Frequency Polygon",
            "Class marks (x_i)",
            "Frequency",
            "Close at x-axis on both ends"
          ],
          [
            "Pie Diagram",
            "Circle (360°)",
            "Central angles θ",
            "Sum of angles = 360°"
          ]
        ]
      },
      "keywords": [
        "Central angle (Val/Total)×360°",
        "Step-deviation g",
        "Preceding cf",
        "Kink mark",
        "Frequency polygon"
      ],
      "commonMistakes": [
        "Forgetting to write the Scale on the top-right corner of Histogram/Frequency Polygon graphs (costs ½ mark).",
        "Leaving the frequency polygon floating above the x-axis instead of closing both ends."
      ],
      "extraSolvedExamples": [
        {
          "q": "In a pie diagram, the expenditure on food is ₹18,000 out of a total monthly income of ₹72,000. Find the central angle for food.",
          "marksSplit": "1M + 1M = 2M",
          "steps": "Central angle θ = (18,000 / 72,000) × 360° [1M] = (1/4) × 360° = 90° [1M]."
        },
        {
          "q": "If Σf_i u_i = −25, Σf_i = 50, A = 35, and class width g = 10, find the mean.",
          "marksSplit": "1M + 1M = 2M",
          "steps": "ū = Σf_i u_i / Σf_i = −25 / 50 = −0.5 [1M].\nMean = A + g·ū = 35 + 10(−0.5) = 35 − 5 = 30 [1M]."
        }
      ]
    },
    "note_mh_m_geo1": {
      "detailedSections": [
        {
          "heading": "1. Ratio of Areas of Two Triangles",
          "body": "• General: A(△1)/A(△2) = (b₁ × h₁) / (b₂ × h₂).\n• Equal heights => Ratio of bases (b₁/b₂).\n• Equal bases => Ratio of heights (h₁/h₂).\n• Equal bases & equal heights (e.g., between parallel lines) => 1 : 1."
        },
        {
          "heading": "2. BPT, Angle Bisector Theorem & Three Parallel Lines",
          "body": "• BPT: Line parallel to one side divides the other two sides proportionally.\n• Angle Bisector Property: In △ABC, if ray BD bisects ∠B, then AB/BC = AD/DC.\n• Three Parallel Lines: Ratio of intercepts made on one transversal equals ratio of corresponding intercepts on any other transversal."
        },
        {
          "heading": "3. Theorem of Areas of Similar Triangles (Guaranteed 3M/4M)",
          "body": "If △ABC ~ △PQR, then A(△ABC) / A(△PQR) = AB²/PQ² = BC²/QR² = AC²/PR².\nThis theorem is STILL IN THE MAHARASHTRA SSC SYLLABUS (unlike CBSE) and appears almost every year!"
        }
      ],
      "compareTable": {
        "title": "MH SSC Similarity Theorems Master Table",
        "headers": [
          "Theorem",
          "Condition",
          "Ratio Result"
        ],
        "rows": [
          [
            "BPT",
            "DE ∥ BC in △ABC",
            "AD/DB = AE/EC"
          ],
          [
            "Angle Bisector",
            "Ray BD bisects ∠ABC",
            "AB/BC = AD/DC"
          ],
          [
            "3 Parallel Lines",
            "l ∥ m ∥ n cut by 2 transversals",
            "AB/BC = PQ/QR"
          ],
          [
            "Areas of Similar △s",
            "△ABC ~ △PQR",
            "A(△ABC)/A(△PQR) = AB²/PQ²"
          ]
        ]
      },
      "keywords": [
        "Areas of similar triangles",
        "Angle bisector property",
        "Basic Proportionality Theorem",
        "AA / SAS / SSS tests",
        "Ratio of bases"
      ],
      "commonMistakes": [
        "Forgetting to SQUARE the side ratio when computing the ratio of areas of similar triangles.",
        "Writing AB/AD = BC/DC instead of AB/BC = AD/DC in Angle Bisector problems (both sides of the proportion are equivalent, just keep the order consistent!)."
      ],
      "extraSolvedExamples": [
        {
          "q": "△ABC ~ △PQR with A(△ABC) = 80 and A(△PQR) = 125. If AB = 4, find PQ.",
          "marksSplit": "1M + 1M = 2M",
          "steps": "By Theorem of Areas of Similar Triangles: A(△ABC)/A(△PQR) = AB²/PQ² => 80/125 = 16/PQ² [1M].\n16/25 = 16/PQ² => PQ² = 25 => PQ = 5 [1M]."
        },
        {
          "q": "In △PQR, ray PM bisects ∠QPR. If PQ = 7, PR = 3, QM = 3.5, find MR.",
          "marksSplit": "1M + 1M = 2M",
          "steps": "By Angle Bisector Theorem: PQ/PR = QM/MR => 7/3 = 3.5/MR [1M].\nMR = (3.5 × 3) / 7 = 1.5 [1M]."
        }
      ]
    },
    "note_mh_m_geo2": {
      "detailedSections": [
        {
          "heading": "1. Similarity & Right-Angled Triangles + Geometric Mean Theorem",
          "body": "In right △ABC (∠B = 90°), if altitude BD ⊥ AC, then △ADB ~ △BDC ~ △ABC.\nGeometric Mean Property: BD² = AD × DC (the altitude to the hypotenuse is the geometric mean of the two segments of the hypotenuse)."
        },
        {
          "heading": "2. Pythagoras Theorem, 30°-60°-90° & 45°-45°-90° Theorems",
          "body": "• 30°-60°-90° triangle: Side opposite 30° = (1/2) × Hypotenuse; Side opposite 60° = (√3/2) × Hypotenuse.\n• 45°-45°-90° triangle: Each leg = (1/√2) × Hypotenuse.\n• Diagonal of a square of side a = a√2; Altitude of equilateral triangle of side a = (√3/2)a."
        },
        {
          "heading": "3. Apollonius Theorem (Exclusive MH SSC High-Yield Theorem)",
          "body": "In any △ABC, if M is the midpoint of side BC (so AM is a median): AB² + AC² = 2AM² + 2BM².\nUsed directly to find median length when 3 sides are given, or to prove sum of squares of sides of a parallelogram equals sum of squares of its diagonals!"
        }
      ],
      "compareTable": {
        "title": "Pythagoras Chapter — Must-Know Theorems",
        "headers": [
          "Theorem",
          "Figure Condition",
          "Formula"
        ],
        "rows": [
          [
            "Geometric Mean",
            "BD ⊥ hyp AC in right △ABC",
            "BD² = AD × DC"
          ],
          [
            "30°-60°-90°",
            "Right triangle with 30°, 60°",
            "Opp 30° = H/2 ; Opp 60° = (√3/2)H"
          ],
          [
            "45°-45°-90°",
            "Right isosceles triangle",
            "Leg = H / √2"
          ],
          [
            "Apollonius",
            "Median AM to side BC",
            "AB² + AC² = 2AM² + 2BM²"
          ]
        ]
      },
      "keywords": [
        "Geometric mean BD² = AD·DC",
        "30°-60°-90° theorem",
        "Apollonius theorem",
        "Pythagorean triplet",
        "Converse of Pythagoras"
      ],
      "commonMistakes": [
        "Using the full side BC instead of half-side BM in Apollonius theorem (AB² + AC² = 2AM² + 2BM²).",
        "Forgetting to check a² + b² = c² with the LARGEST number as c when testing Pythagorean triplets."
      ],
      "extraSolvedExamples": [
        {
          "q": "In △PQR, PM is a median. If PQ = 40, PR = 42, and PM = 29, find QR.",
          "marksSplit": "1M + 1M + 1M = 3M",
          "steps": "By Apollonius Theorem: PQ² + PR² = 2PM² + 2QM² [1M].\n40² + 42² = 2(29²) + 2QM² => 1600 + 1764 = 1682 + 2QM² => 2QM² = 1682 => QM² = 841 => QM = 29 [1M].\nQR = 2 × QM = 58 [1M]."
        },
        {
          "q": "In right △PQR (∠Q = 90°), QS ⊥ PR. If PS = 9 and SR = 16, find QS.",
          "marksSplit": "1M + 1M = 2M",
          "steps": "By Geometric Mean Theorem: QS² = PS × SR = 9 × 16 = 144 [1M].\nQS = √144 = 12 [1M]."
        }
      ]
    },
    "note_mh_m_geo3": {
      "detailedSections": [
        {
          "heading": "1. Touching Circles & Tangent Segment Theorem",
          "body": "If two circles of radii r₁, r₂ (r₁ > r₂) touch:\n• Externally: Distance between centres = r₁ + r₂.\n• Internally: Distance between centres = r₁ − r₂.\nTangent segments drawn from an external point to a circle are congruent."
        },
        {
          "heading": "2. Inscribed Angle Theorem & Cyclic Quadrilateral Theorem",
          "body": "• Inscribed Angle Theorem: Measure of an inscribed angle = (1/2) × measure of its intercepted arc.\n• Angle inscribed in a semicircle is a right angle (90°).\n• Cyclic Quadrilateral Theorem (Guaranteed 3M Proof): Opposite angles of a cyclic quadrilateral are supplementary (∠A + ∠C = 180°). Exterior angle equals the interior opposite angle."
        },
        {
          "heading": "3. Intersecting Chords, Secants & Tangent-Secant Theorem",
          "body": "• Internal chords AB, CD meeting at E: AE × EB = CE × ED, and ∠AEC = (1/2)[m(arc AC) + m(arc BD)].\n• External secants meeting at E: EA × EB = EC × ED, and ∠AEC = (1/2)[m(arc BD) − m(arc AC)].\n• Tangent ET & Secant EAB: ET² = EA × EB."
        }
      ],
      "compareTable": {
        "title": "MH SSC Circle — Chord, Secant & Arc Formulas",
        "headers": [
          "Configuration",
          "Angle Relation",
          "Segment Product Relation"
        ],
        "rows": [
          [
            "Chords intersecting internally",
            "½ [m(arc AC) + m(arc BD)]",
            "AE × EB = CE × ED"
          ],
          [
            "Secants intersecting externally",
            "½ [m(arc BD) − m(arc AC)]",
            "EA × EB = EC × ED"
          ],
          [
            "Tangent ET & Secant EAB",
            "Tangent-Secant angle = ½ intercepted arc",
            "ET² = EA × EB"
          ],
          [
            "Cyclic Quadrilateral ABCD",
            "∠A + ∠C = 180°",
            "Exterior ∠ = Interior opposite ∠"
          ]
        ]
      },
      "keywords": [
        "Touching circles r₁ ± r₂",
        "Inscribed angle theorem",
        "Cyclic quadrilateral",
        "Tangent-secant theorem",
        "Alternate segment"
      ],
      "commonMistakes": [
        "Using EA × AB instead of EA × EB (FULL secant length!) in external secant and tangent-secant problems.",
        "Writing 'externally touching' distance as r₁ − r₂ instead of r₁ + r₂."
      ],
      "extraSolvedExamples": [
        {
          "q": "Two circles of radii 5.5 cm and 4.2 cm touch each other (i) externally, (ii) internally. Find the distance between their centres.",
          "marksSplit": "1M + 1M = 2M",
          "steps": "(i) Externally touching: d = r₁ + r₂ = 5.5 + 4.2 = 9.7 cm [1M].\n(ii) Internally touching: d = r₁ − r₂ = 5.5 − 4.2 = 1.3 cm [1M]."
        },
        {
          "q": "In a circle, chords AB and CD intersect internally at E. If AE = 4, EB = 10, CE = 8, find ED.",
          "marksSplit": "1M + 1M = 2M",
          "steps": "By theorem of internal division of chords: AE × EB = CE × ED [1M].\n4 × 10 = 8 × ED => ED = 40 / 8 = 5 [1M]."
        }
      ]
    },
    "note_mh_m_geo4": {
      "detailedSections": [
        {
          "heading": "1. Constructing a Similar Triangle (Shared Vertex vs Separate)",
          "body": "• Separate vertices (e.g., △ABC ~ △LMN with AB/LM = 5/4): Compute all 3 side lengths of △LMN by proportion FIRST, then construct both triangles separately.\n• Shared vertex (e.g., △AMT ~ △AHE with AM/AH = 7/5): Draw △AMT, draw an acute ray from A, mark MAX(7, 5) = 7 equal arcs, join A₇ to M, and draw a parallel from A₅ to locate H, then draw HE ∥ MT."
        },
        {
          "heading": "2. Constructing Tangents to a Circle (3 Types)",
          "body": "• At a point P on the circle USING centre O: Draw ray OP and construct a perpendicular to OP at P.\n• At a point P on the circle WITHOUT using centre: Draw chord PQ, pick any point R on major arc, construct ∠QPT = ∠PRQ (alternate segment theorem!).\n• From an external point P at distance d > r: Join OP, draw perpendicular bisector of OP to get midpoint M, draw circle with centre M and radius MO to intersect the given circle at A, B; join PA and PB."
        },
        {
          "heading": "3. Full-Marks Presentation Checklist",
          "body": "Always draw a neat Rough Figure (½M), show all compass arcs clearly (never erase construction arcs!), mark 90° symbols and equal-angle arcs, and label every vertex cleanly."
        }
      ],
      "compareTable": {
        "title": "MH SSC Constructions — All 4 Board Types",
        "headers": [
          "Construction Type",
          "Key Geometry Principle",
          "Arcs / Marks Tip"
        ],
        "rows": [
          [
            "Similar △ (Separate)",
            "Proportional corresponding sides",
            "Show side calculation before drawing"
          ],
          [
            "Similar △ (Shared vertex)",
            "BPT (Parallel lines via equal angles)",
            "Mark max(m, n) equal arcs on ray"
          ],
          [
            "Tangent at P (No centre)",
            "Tangent-Secant / Alternate Segment",
            "Copy ∠PRQ at P"
          ],
          [
            "Tangents from external P",
            "Angle in semicircle = 90°",
            "Bisect OP to get centre M"
          ]
        ]
      },
      "keywords": [
        "Rough figure",
        "Compass arcs visible",
        "Perpendicular bisector of OP",
        "Alternate segment copy",
        "Max(m, n) equal divisions"
      ],
      "commonMistakes": [
        "Using a protractor to draw 90° instead of compass arcs (loses construction marks!).",
        "Drawing tangents from external point P without bisecting segment OP."
      ],
      "extraSolvedExamples": [
        {
          "q": "△ABC ~ △PQR. In △ABC, AB = 5.4 cm, BC = 4.2 cm, AC = 6.0 cm and AB : PQ = 3 : 2. Find the sides of △PQR before construction.",
          "marksSplit": "1M + 1M = 2M",
          "steps": "Since △ABC ~ △PQR: AB/PQ = BC/QR = AC/PR = 3/2 [1M].\nPQ = (2/3)×5.4 = 3.6 cm; QR = (2/3)×4.2 = 2.8 cm; PR = (2/3)×6.0 = 4.0 cm [1M]."
        },
        {
          "q": "A circle of radius 3.4 cm has an external point P at distance 5.5 cm from centre O. What is the length of each tangent PA and PB?",
          "marksSplit": "1M + 1M = 2M",
          "steps": "Since ∠OAP = 90°, by Pythagoras: PA = √(OP² − OA²) = √(5.5² − 3.4²) [1M].\n= √(30.25 − 11.56) = √18.69 ≈ 4.32 cm (verifies your drawn tangent length!) [1M]."
        }
      ]
    },
    "note_mh_m_geo5": {
      "detailedSections": [
        {
          "heading": "1. Distance, Section, Midpoint & Centroid Formulas",
          "body": "• Distance: √[(x₂ − x₁)² + (y₂ − y₁)²]\n• Section (m : n): ((mx₂ + nx₁)/(m + n), (my₂ + ny₁)/(m + n))\n• Midpoint: ((x₁ + x₂)/2, (y₁ + y₂)/2)\n• Centroid G of △ABC: ((x₁ + x₂ + x₃)/3, (y₁ + y₂ + y₃)/3)."
        },
        {
          "heading": "2. Slope of a Line (Exclusive to MH SSC Geometry!)",
          "body": "Slope m = tan θ = (y₂ − y₁) / (x₂ − x₁).\n• Parallel lines have EQUAL slopes (m₁ = m₂).\n• Collinearity test by Slope (faster than Distance Formula!): Points A, B, C are collinear if Slope(AB) = Slope(BC) (since B is common)."
        },
        {
          "heading": "3. Proving Quadrilaterals Using Slopes & Distances",
          "body": "To prove ABCD is a parallelogram using slopes: show Slope(AB) = Slope(CD) AND Slope(BC) = Slope(AD). No square roots needed!"
        }
      ],
      "compareTable": {
        "title": "MH SSC Coordinate Geometry Formulas",
        "headers": [
          "Concept",
          "Formula",
          "Best Used For"
        ],
        "rows": [
          [
            "Distance",
            "√[(x₂−x₁)² + (y₂−y₁)²]",
            "Side lengths, rhombus/square/equidistant"
          ],
          [
            "Centroid G",
            "((x₁+x₂+x₃)/3, (y₁+y₂+y₃)/3)",
            "Finding centroid or missing 3rd vertex"
          ],
          [
            "Slope m",
            "(y₂ − y₁) / (x₂ − x₁) = tan θ",
            "Collinearity & parallel lines"
          ]
        ]
      },
      "keywords": [
        "Slope m = (y₂−y₁)/(x₂−x₁)",
        "Centroid formula",
        "Collinear via equal slope",
        "Section formula",
        "Midpoint"
      ],
      "commonMistakes": [
        "Writing Slope as (x₂ − x₁)/(y₂ − y₁) (ALWAYS Δy over Δx!).",
        "Dividing by 2 instead of 3 in the Centroid formula."
      ],
      "extraSolvedExamples": [
        {
          "q": "Find the slope of a line making an angle of 60° with the positive direction of the x-axis, and the slope of line joining (2, 3) and (4, 7).",
          "marksSplit": "1M + 1M = 2M",
          "steps": "m₁ = tan 60° = √3 [1M].\nm₂ = (7 − 3) / (4 − 2) = 4 / 2 = 2 [1M]."
        },
        {
          "q": "Find the centroid of △ABC whose vertices are A(−7, 6), B(2, −2), and C(8, 5).",
          "marksSplit": "1M + 1M = 2M",
          "steps": "x = (−7 + 2 + 8)/3 = 3/3 = 1 [1M].\ny = (6 − 2 + 5)/3 = 9/3 = 3 => Centroid G = (1, 3) [1M]."
        }
      ]
    },
    "note_mh_m_geo6": {
      "detailedSections": [
        {
          "heading": "1. Fundamental Trigonometric Identities",
          "body": "• sin²θ + cos²θ = 1\n• 1 + tan²θ = sec²θ\n• 1 + cot²θ = cosec²θ\n• Reciprocals: sin θ·cosec θ = 1, cos θ·sec θ = 1, tan θ·cot θ = 1.\nAlways use the identity directly when finding one ratio from another (e.g., given sin θ = 7/25, find cos θ via cos²θ = 1 − sin²θ)."
        },
        {
          "heading": "2. Proving Identities (3M–4M Guaranteed Question)",
          "body": "Standard board tricks: (i) Convert sec, cosec, tan, cot to sin & cos. (ii) For √[(1 − sin θ)/(1 + sin θ)], multiply numerator and denominator inside the root by (1 − sin θ). (iii) Use sec²θ − tan²θ = 1 when sec + tan is given."
        },
        {
          "heading": "3. Heights & Distances (Word Problems)",
          "body": "Draw a neat right-triangle diagram, mark the horizontal line for angle of depression, state alternate interior angles, and apply tan 30° = 1/√3, tan 45° = 1, or tan 60° = √3. Use √3 = 1.73 only when explicitly given."
        }
      ],
      "compareTable": {
        "title": "Trigonometric Identity Rearrangements",
        "headers": [
          "Core Identity",
          "Form 1",
          "Form 2"
        ],
        "rows": [
          [
            "sin²θ + cos²θ = 1",
            "sin²θ = 1 − cos²θ",
            "cos²θ = 1 − sin²θ"
          ],
          [
            "1 + tan²θ = sec²θ",
            "sec²θ − tan²θ = 1",
            "tan²θ = sec²θ − 1"
          ],
          [
            "1 + cot²θ = cosec²θ",
            "cosec²θ − cot²θ = 1",
            "cot²θ = cosec²θ − 1"
          ]
        ]
      },
      "keywords": [
        "sin²θ + cos²θ = 1",
        "1 + tan²θ = sec²θ",
        "Rationalise inside root",
        "Angle of elevation/depression",
        "LHS = RHS"
      ],
      "commonMistakes": [
        "Writing √(1 − sin²θ) as (1 − sin θ) — it equals cos θ!",
        "Substituting √3 = 1.73 when the question expects the exact surd answer."
      ],
      "extraSolvedExamples": [
        {
          "q": "If sec θ = 25/7, find the value of tan θ.",
          "marksSplit": "1M + 1M = 2M",
          "steps": "1 + tan²θ = sec²θ => tan²θ = (25/7)² − 1 = 625/49 − 1 = 576/49 [1M].\ntan θ = √(576/49) = 24/7 [1M]."
        },
        {
          "q": "Prove that sec θ(1 − sin θ)(sec θ + tan θ) = 1.",
          "marksSplit": "1M + 1M + 1M = 3M",
          "steps": "LHS = (1/cos θ)(1 − sin θ)(1/cos θ + sin θ/cos θ) [1M].\n= [(1 − sin θ)(1 + sin θ)] / cos²θ = (1 − sin²θ) / cos²θ [1M].\n= cos²θ / cos²θ = 1 = RHS [1M]."
        }
      ]
    },
    "note_mh_m_geo7": {
      "detailedSections": [
        {
          "heading": "1. Frustum of a Cone (Exclusive to MH SSC — Guaranteed 3M/4M!)",
          "body": "A bucket/tumbler shape with circular top radius r₁, bottom radius r₂ (r₁ > r₂), and vertical height h:\n• Slant height l = √[h² + (r₁ − r₂)²]\n• Curved Surface Area = πl(r₁ + r₂)\n• Total Surface Area = πl(r₁ + r₂) + πr₁² + πr₂²\n• Volume = (1/3)πh(r₁² + r₂² + r₁r₂)."
        },
        {
          "heading": "2. Melting & Recasting Conservation Principle",
          "body": "When a metallic solid is melted and recast into smaller spheres/cones/wires, TOTAL VOLUME REMAINS CONSTANT:\nNumber of new objects n = Volume of original solid / Volume of 1 new object. Cancel π immediately before substituting 22/7!"
        },
        {
          "heading": "3. Sector, Arc Length & Segment of a Circle",
          "body": "• Arc length l = (θ/360) × 2πr.\n• Area of sector A = (θ/360) × πr² = (l × r) / 2 (super-fast formula when arc length l and radius r are given!).\n• Area of segment = r²[(πθ/360) − (sin θ)/2]."
        }
      ],
      "compareTable": {
        "title": "Frustum & Sector Quick Formula Sheet",
        "headers": [
          "Quantity",
          "Formula",
          "Common Trap"
        ],
        "rows": [
          [
            "Frustum slant height l",
            "√[h² + (r₁ − r₂)²]",
            "Use (r₁ − r₂), NOT (r₁ + r₂)"
          ],
          [
            "Frustum CSA",
            "πl(r₁ + r₂)",
            "Add πr₂² only if bucket has closed bottom"
          ],
          [
            "Frustum Volume",
            "(1/3)πh(r₁² + r₂² + r₁r₂)",
            "Don't miss the r₁r₂ middle term"
          ],
          [
            "Sector Area (from l, r)",
            "(1/2) × l × r",
            "No need to find θ separately!"
          ]
        ]
      },
      "keywords": [
        "Frustum of cone",
        "l = √[h² + (r₁−r₂)²]",
        "Volume conservation",
        "A(sector) = (l × r)/2",
        "1000 cm³ = 1 litre"
      ],
      "commonMistakes": [
        "Using (r₁ + r₂)² instead of (r₁ − r₂)² inside the frustum slant height formula.",
        "Adding BOTH circular ends πr₁² + πr₂² for an OPEN bucket (an open bucket has only ONE closed bottom!)."
      ],
      "extraSolvedExamples": [
        {
          "q": "The radii of the ends of a frustum of a cone are 14 cm and 6 cm and its height is 6 cm. Find its slant height and curved surface area. (Use π = 3.14)",
          "marksSplit": "1M + 1M + 1M = 3M",
          "steps": "r₁ = 14, r₂ = 6, h = 6 => l = √[6² + (14 − 6)²] = √(36 + 64) = √100 = 10 cm [1M].\nCSA = πl(r₁ + r₂) = 3.14 × 10 × (14 + 6) [1M] = 31.4 × 20 = 628 cm² [1M]."
        },
        {
          "q": "The radius of a circle is 10 cm and the length of an arc is 15 cm. Find the area of the sector.",
          "marksSplit": "1M + 1M = 2M",
          "steps": "Area of sector = (l × r) / 2 [1M] = (15 × 10) / 2 = 75 cm² [1M]."
        }
      ]
    }
  },
  "extraPyqs": {
    "cbse": [
      [
        2025,
        "Real Numbers",
        1,
        "If HCF(65, 117) = 65m − 117, find the value of m.",
        "65 = 5 × 13; 117 = 3² × 13 => HCF = 13.\n65m − 117 = 13 => 65m = 130 => m = 2.",
        "Compute HCF by prime factorisation first, then solve the linear equation.",
        "CBSE Maths · 2025 Verified",
        "2019, 2023, 2025"
      ],
      [
        2024,
        "Real Numbers",
        2,
        "Check whether 12^n can end with the digit 0 for any natural number n.",
        "12^n = (2² × 3)^n = 2^(2n) × 3^n.\nFor a number to end in 0, it must be divisible by 10 = 2 × 5, so 5 must be a prime factor.\nBy uniqueness of the Fundamental Theorem of Arithmetic, 12^n has no prime factor 5, so it can never end with 0.",
        "Always cite the uniqueness of the Fundamental Theorem of Arithmetic.",
        "CBSE Maths · 2024 Verified",
        "2020, 2022, 2024"
      ],
      [
        2023,
        "Real Numbers",
        3,
        "Prove that √3 is an irrational number.",
        "Assume √3 = a/b (a, b coprime integers, b ≠ 0).\nSquaring: 3b² = a² => 3 divides a² => 3 divides a.\nLet a = 3c => 3b² = 9c² => b² = 3c² => 3 divides b.\nThus 3 is a common factor of a and b, contradicting that they are coprime. Hence √3 is irrational.",
        "Never skip the word 'coprime' in your assumption.",
        "CBSE Maths · 2023 Verified",
        "2018, 2020, 2023, 2025"
      ],
      [
        2022,
        "Real Numbers",
        3,
        "Find the largest number which divides 70 and 125 leaving remainders 5 and 8 respectively.",
        "Required number = HCF(70 − 5, 125 − 8) = HCF(65, 117).\n65 = 5 × 13; 117 = 3² × 13 => HCF = 13.",
        "Subtract the respective remainders first, then find HCF.",
        "CBSE Maths · 2022 Verified",
        "2019, 2022"
      ],
      [
        2025,
        "Polynomials",
        1,
        "If one zero of the quadratic polynomial (k − 1)x² + kx + 1 is −3, find the value of k.",
        "Put x = −3: (k − 1)(9) + k(−3) + 1 = 0 => 9k − 9 − 3k + 1 = 0 => 6k = 8 => k = 4/3.",
        "A zero makes p(x) = 0; substitute carefully with brackets.",
        "CBSE Maths · 2025 Verified",
        "2021, 2025"
      ],
      [
        2024,
        "Polynomials",
        2,
        "Find the zeroes of 6x² − 3 − 7x and verify the relationship between the zeroes and the coefficients.",
        "Rewrite in standard order: 6x² − 7x − 3 = (3x + 1)(2x − 3) = 0 => zeroes are −1/3 and 3/2.\nSum = −1/3 + 3/2 = 7/6 = −(−7)/6 = −b/a.\nProduct = (−1/3)(3/2) = −1/2 = −3/6 = c/a. Verified.",
        "Always reorder into ax² + bx + c before splitting the middle term.",
        "CBSE Maths · 2024 Verified",
        "2019, 2022, 2024"
      ],
      [
        2023,
        "Polynomials",
        3,
        "If α and β are zeroes of x² − 5x + 6, find the value of α² + β² and 1/α + 1/β.",
        "α + β = 5, αβ = 6.\nα² + β² = (α + β)² − 2αβ = 25 − 12 = 13.\n1/α + 1/β = (α + β)/(αβ) = 5/6.",
        "Use symmetric identities rather than computing α, β separately when asked generally.",
        "CBSE Maths · 2023 Verified",
        "2020, 2023"
      ],
      [
        2022,
        "Polynomials",
        2,
        "Find a quadratic polynomial whose zeroes are 3 + √2 and 3 − √2.",
        "Sum S = (3 + √2) + (3 − √2) = 6.\nProduct P = (3 + √2)(3 − √2) = 9 − 2 = 7.\nPolynomial: x² − Sx + P = x² − 6x + 7.",
        "Use (a + b)(a − b) = a² − b² for conjugate radical zeroes.",
        "CBSE Maths · 2022 Verified",
        "2018, 2022"
      ],
      [
        2025,
        "Pair of Linear Equations in Two Variables",
        1,
        "For what value of k will the pair of equations 3x + y = 1 and (2k − 1)x + (k − 1)y = 2k + 1 have no solution?",
        "For no solution: 3/(2k − 1) = 1/(k − 1) ≠ 1/(2k + 1).\n3(k − 1) = 2k − 1 => 3k − 3 = 2k − 1 => k = 2.\nCheck: 1/(2 − 1) = 1 ≠ 1/5. Hence k = 2.",
        "Always verify the ≠ condition for the final value of k.",
        "CBSE Maths · 2025 Verified",
        "2019, 2023, 2025"
      ],
      [
        2024,
        "Pair of Linear Equations in Two Variables",
        3,
        "Solve: 152x − 378y = −74 and −378x + 152y = −604.",
        "Add both: −226x − 226y = −678 => x + y = 3.\nSubtract (1) − (2): 530x − 530y = 530 => x − y = 1.\nSolving: 2x = 4 => x = 2, y = 1.",
        "Recognise swapped coefficients immediately — add & subtract saves 5 minutes!",
        "CBSE Maths · 2024 Verified",
        "2020, 2024"
      ],
      [
        2023,
        "Pair of Linear Equations in Two Variables",
        3,
        "A fraction becomes 1/3 when 1 is subtracted from the numerator and becomes 1/4 when 8 is added to its denominator. Find the fraction.",
        "Let fraction = x/y.\n(x − 1)/y = 1/3 => 3x − y = 3.\nx/(y + 8) = 1/4 => 4x − y = 8.\nSubtracting: x = 5 => y = 12. Fraction = 5/12.",
        "Verify your final fraction against both statements.",
        "CBSE Maths · 2023 Verified",
        "2019, 2023"
      ],
      [
        2022,
        "Pair of Linear Equations in Two Variables",
        4,
        "Five years hence, the age of Jacob will be three times that of his son. Five years ago, Jacob's age was seven times that of his son. Find their present ages.",
        "Let present ages be x and y.\nx + 5 = 3(y + 5) => x − 3y = 10.\nx − 5 = 7(y − 5) => x − 7y = −30.\nSubtracting: 4y = 40 => y = 10; x = 40. Present ages: 40 years and 10 years.",
        "Always define x and y as PRESENT ages.",
        "CBSE Maths · 2022 Verified",
        "2018, 2022"
      ],
      [
        2025,
        "Quadratic Equations",
        2,
        "Find the nature of roots of 3x² − 4√3 x + 4 = 0. If real roots exist, find them.",
        "a = 3, b = −4√3, c = 4.\nD = (−4√3)² − 4(3)(4) = 48 − 48 = 0.\nSince D = 0, two equal real roots: x = −b/(2a) = 4√3/6 = 2/√3, 2/√3.",
        "Compute D separately before stating nature of roots.",
        "CBSE Maths · 2025 Verified",
        "2019, 2023, 2025"
      ],
      [
        2024,
        "Quadratic Equations",
        3,
        "Solve for x: 1/(x + 4) − 1/(x − 7) = 11/30 (x ≠ −4, 7).",
        "[(x − 7) − (x + 4)] / [(x + 4)(x − 7)] = 11/30 => −11 / (x² − 3x − 28) = 11/30.\nx² − 3x − 28 = −30 => x² − 3x + 2 = 0 => (x − 1)(x − 2) = 0 => x = 1, 2.",
        "Cancel the common factor 11 on both sides early to keep numbers tiny.",
        "CBSE Maths · 2024 Verified",
        "2020, 2022, 2024"
      ],
      [
        2023,
        "Quadratic Equations",
        4,
        "Two water taps together can fill a tank in 9⅜ hours. The tap of larger diameter takes 10 hours less than the smaller one to fill the tank separately. Find the time in which each tap can separately fill the tank.",
        "9⅜ = 75/8 h. Let smaller tap take x h, larger take (x − 10) h.\n1/x + 1/(x − 10) = 8/75 => 75(2x − 10) = 8x(x − 10) => 4x² − 115x + 375 = 0.\n(4x − 15)(x − 25) = 0 => x = 25 (reject 15/4 since x − 10 < 0).\nTimes: 25 hours and 15 hours.",
        "Reject x = 15/4 explicitly because x − 10 becomes negative.",
        "CBSE Maths · 2023 Verified",
        "2019, 2023, 2025"
      ],
      [
        2022,
        "Quadratic Equations",
        3,
        "The altitude of a right triangle is 7 cm less than its base. If the hypotenuse is 13 cm, find the other two sides.",
        "Let base = x cm, altitude = (x − 7) cm.\nx² + (x − 7)² = 13² => 2x² − 14x − 120 = 0 => x² − 7x − 60 = 0.\n(x − 12)(x + 5) = 0 => x = 12 cm, altitude = 5 cm.",
        "Recognise the 5-12-13 Pythagorean triplet to double-check instantly.",
        "CBSE Maths · 2022 Verified",
        "2018, 2022"
      ],
      [
        2025,
        "Arithmetic Progressions (AP)",
        2,
        "Which term of the AP 3, 15, 27, 39, ... will be 132 more than its 54th term?",
        "a = 3, d = 12. Required: a_n = a_54 + 132 => (n − 54)d = 132.\n(n − 54)(12) = 132 => n − 54 = 11 => n = 65th term.",
        "Use a_n − a_54 = (n − 54)d directly — no need to compute a_54!",
        "CBSE Maths · 2025 Verified",
        "2019, 2023, 2025"
      ],
      [
        2024,
        "Arithmetic Progressions (AP)",
        3,
        "Find the 20th term from the last term of the AP: 3, 8, 13, ..., 253.",
        "Here l = 253, d = 5.\n20th term from end = l − (20 − 1)d = 253 − 19(5) = 253 − 95 = 158.",
        "Use l − (n − 1)d directly instead of reversing and counting total terms.",
        "CBSE Maths · 2024 Verified",
        "2018, 2022, 2024"
      ],
      [
        2023,
        "Arithmetic Progressions (AP)",
        3,
        "Find the sum of the first 40 positive integers divisible by 6.",
        "AP: 6, 12, 18, ..., n = 40, a = 6, d = 6.\nS_40 = (40/2)[2(6) + 39(6)] = 20 × [12 + 234] = 20 × 246 = 4920.",
        "Factor out 6: 6(1 + 2 + ... + 40) = 6 × (40 × 41)/2 = 4920 to verify!",
        "CBSE Maths · 2023 Verified",
        "2020, 2023"
      ],
      [
        2022,
        "Arithmetic Progressions (AP)",
        4,
        "The sum of the 4th and 8th terms of an AP is 24 and the sum of the 6th and 10th terms is 44. Find the first three terms of the AP.",
        "(a + 3d) + (a + 7d) = 24 => 2a + 10d = 24 => a + 5d = 12.\n(a + 5d) + (a + 9d) = 44 => 2a + 14d = 44 => a + 7d = 22.\nSubtracting: 2d = 10 => d = 5; a = 12 − 25 = −13. First 3 terms: −13, −8, −3.",
        "Divide each summed equation by 2 immediately to simplify.",
        "CBSE Maths · 2022 Verified",
        "2019, 2022"
      ],
      [
        2025,
        "Triangles",
        5,
        "State and prove the Basic Proportionality Theorem (Thales Theorem).",
        "Statement: If a line is drawn parallel to one side of a triangle intersecting the other two sides in distinct points, it divides them in the same ratio.\nProof: In △ABC, DE ∥ BC. Draw EN ⊥ AB, DM ⊥ AC; join BE, CD.\nar(△ADE)/ar(△BDE) = (½·AD·EN)/(½·DB·EN) = AD/DB.\nar(△ADE)/ar(△DEC) = (½·AE·DM)/(½·EC·DM) = AE/EC.\nSince △BDE and △DEC are on the same base DE between parallels DE ∥ BC, ar(△BDE) = ar(△DEC). Hence AD/DB = AE/EC.",
        "Include Given, To Prove, Construction, Neat Diagram, and Proof for full 5 marks.",
        "CBSE Maths · 2025 Verified",
        "2019, 2020, 2023, 2025"
      ],
      [
        2024,
        "Triangles",
        3,
        "Diagonals of a trapezium ABCD with AB ∥ DC intersect each other at O. Show that AO/BO = CO/DO.",
        "In △AOB and △COD: ∠OAB = ∠OCD (alternate interior angles, AB ∥ DC) and ∠AOB = ∠COD (vertically opposite).\nThus △AOB ~ △COD (AA similarity) => AO/CO = BO/DO => AO/BO = CO/DO.",
        "Using AA similarity is much faster than drawing a construction parallel line.",
        "CBSE Maths · 2024 Verified",
        "2018, 2022, 2024"
      ],
      [
        2023,
        "Triangles",
        3,
        "A girl of height 90 cm is walking away from the base of a lamp-post at a speed of 1.2 m/s. If the lamp is 3.6 m above the ground, find the length of her shadow after 4 seconds.",
        "Distance walked in 4 s = 1.2 × 4 = 4.8 m; girl's height = 0.9 m.\nBy AA similarity: 3.6 / 0.9 = (4.8 + x) / x => 4x = 4.8 + x => 3x = 4.8 => x = 1.6 m.",
        "Convert 90 cm to 0.9 m before setting up the ratio!",
        "CBSE Maths · 2023 Verified",
        "2019, 2023"
      ],
      [
        2022,
        "Triangles",
        2,
        "In △ABC, DE ∥ BC. If AD = 1.5 cm, DB = 3 cm, and AE = 1 cm, find EC.",
        "By BPT: AD/DB = AE/EC => 1.5/3 = 1/EC => 1/2 = 1/EC => EC = 2 cm.",
        "Always check whether the question asks for EC or full side AC.",
        "CBSE Maths · 2022 Verified",
        "2020, 2022"
      ],
      [
        2025,
        "Coordinate Geometry",
        2,
        "Find a point on the x-axis which is equidistant from (2, −5) and (−2, 9).",
        "Let point be P(x, 0). PA² = PB² => (x − 2)² + (0 + 5)² = (x + 2)² + (0 − 9)².\nx² − 4x + 4 + 25 = x² + 4x + 4 + 81 => −8x = 56 => x = −7.\nRequired point: (−7, 0).",
        "Square both sides (PA² = PB²) to eliminate square roots cleanly.",
        "CBSE Maths · 2025 Verified",
        "2019, 2023, 2025"
      ],
      [
        2024,
        "Coordinate Geometry",
        3,
        "Find the coordinates of the points of trisection of the line segment joining (4, −1) and (−2, −3).",
        "Point P divides AB in 1 : 2: P = ((1(−2)+2(4))/3, (1(−3)+2(−1))/3) = (2, −5/3).\nPoint Q divides AB in 2 : 1: Q = ((2(−2)+1(4))/3, (2(−3)+1(−1))/3) = (0, −7/3).",
        "Trisection ALWAYS means two points: ratios 1 : 2 and 2 : 1.",
        "CBSE Maths · 2024 Verified",
        "2018, 2022, 2024"
      ],
      [
        2023,
        "Coordinate Geometry",
        2,
        "Find the coordinates of point A, where AB is the diameter of a circle whose centre is (2, −3) and B is (1, 4).",
        "Centre is midpoint of AB: (x + 1)/2 = 2 => x = 3; (y + 4)/2 = −3 => y = −10.\nPoint A = (3, −10).",
        "Midpoint formula gives A in two lines.",
        "CBSE Maths · 2023 Verified",
        "2019, 2023"
      ],
      [
        2022,
        "Coordinate Geometry",
        3,
        "Find the area of a rhombus whose vertices are (3, 0), (4, 5), (−1, 4), and (−2, −1) taken in order.",
        "Diagonal d₁ = √[(−1 − 3)² + (4 − 0)²] = √32 = 4√2.\nDiagonal d₂ = √[(−2 − 4)² + (−1 − 5)²] = √72 = 6√2.\nArea = (1/2) × d₁ × d₂ = (1/2) × 4√2 × 6√2 = 24 sq. units.",
        "Keep diagonals in surd form (4√2, 6√2) so √2 × √2 = 2 cleanly!",
        "CBSE Maths · 2022 Verified",
        "2020, 2022"
      ],
      [
        2025,
        "Introduction to Trigonometry",
        2,
        "Evaluate: (5cos²60° + 4sec²30° − tan²45°) / (sin²30° + cos²30°).",
        "Denominator = sin²30° + cos²30° = 1.\nNumerator = 5(1/4) + 4(4/3) − 1 = 5/4 + 16/3 − 1 = (15 + 64 − 12)/12 = 67/12.",
        "Notice sin²30° + cos²30° = 1 immediately by identity!",
        "CBSE Maths · 2025 Verified",
        "2019, 2023, 2025"
      ],
      [
        2024,
        "Introduction to Trigonometry",
        3,
        "Prove that: √[(1 + sin A) / (1 − sin A)] = sec A + tan A.",
        "Multiply numerator & denominator inside root by (1 + sin A):\nLHS = √[(1 + sin A)² / (1 − sin²A)] = (1 + sin A) / cos A = 1/cos A + sin A/cos A = sec A + tan A = RHS.",
        "Rationalising inside the square root is a classic 3-mark board pattern.",
        "CBSE Maths · 2024 Verified",
        "2018, 2020, 2024"
      ],
      [
        2023,
        "Introduction to Trigonometry",
        3,
        "Prove that: (cosec θ − cot θ)² = (1 − cos θ) / (1 + cos θ).",
        "LHS = (1/sin θ − cos θ/sin θ)² = (1 − cos θ)² / sin²θ = (1 − cos θ)² / (1 − cos²θ).\nFactor denominator as (1 − cos θ)(1 + cos θ) and cancel: (1 − cos θ)/(1 + cos θ) = RHS.",
        "Never expand (1 − cos θ)² — cancel one factor with (1 − cos²θ)!",
        "CBSE Maths · 2023 Verified",
        "2019, 2023"
      ],
      [
        2022,
        "Introduction to Trigonometry",
        4,
        "Prove that: (sin A + cosec A)² + (cos A + sec A)² = 7 + tan²A + cot²A.",
        "Expand both squares: sin²A + cosec²A + 2 + cos²A + sec²A + 2.\nGroup: (sin²A + cos²A) + 4 + (1 + cot²A) + (1 + tan²A) = 1 + 4 + 1 + 1 + tan²A + cot²A = 7 + tan²A + cot²A = RHS.",
        "Use sin A·cosec A = 1 and cos A·sec A = 1 in the 2ab terms.",
        "CBSE Maths · 2022 Verified",
        "2019, 2022, 2025"
      ],
      [
        2025,
        "Applications of Trigonometry (Heights & Distances)",
        4,
        "The angles of depression of the top and bottom of an 8 m tall building from the top of a multi-storeyed building are 30° and 45° respectively. Find the height of the multi-storeyed building and the distance between the two buildings.",
        "Let height above 8 m be h, distance = x. Total height H = h + 8.\nFrom 45° triangle: tan 45° = (h + 8)/x => x = h + 8.\nFrom 30° triangle: tan 30° = h/x => 1/√3 = h/(h + 8) => h(√3 − 1) = 8 => h = 4(√3 + 1).\nTotal height = Distance = 8 + 4(√3 + 1) = 4(3 + √3) m.",
        "Notice tan 45° = 1 makes total height equal to horizontal distance.",
        "CBSE Maths · 2025 Verified",
        "2019, 2023, 2025"
      ],
      [
        2024,
        "Applications of Trigonometry (Heights & Distances)",
        4,
        "Two poles of equal heights are standing opposite each other on either side of an 80 m wide road. From a point between them on the road, the angles of elevation of the tops are 60° and 30°. Find the height of the poles and distances of the point from the poles.",
        "Let distances be x and (80 − x), height = h.\nh = x√3 and h = (80 − x)/√3 => 3x = 80 − x => 4x = 80 => x = 20 m.\nDistances: 20 m and 60 m; Height = 20√3 m.",
        "Equate h from both triangles to solve for x in one step.",
        "CBSE Maths · 2024 Verified",
        "2018, 2022, 2024"
      ],
      [
        2023,
        "Applications of Trigonometry (Heights & Distances)",
        3,
        "A tree breaks due to storm and the broken part bends so that the top touches the ground making an angle of 30° with it. The distance between the foot of the tree and the point where the top touches the ground is 8 m. Find the height of the tree.",
        "Standing part h = 8 tan 30° = 8/√3 m; broken part (hypotenuse) l = 8 / cos 30° = 16/√3 m.\nTotal height = 8/√3 + 16/√3 = 24/√3 = 8√3 m.",
        "Total height of the tree = standing vertical part + bent hypotenuse!",
        "CBSE Maths · 2023 Verified",
        "2019, 2023"
      ],
      [
        2022,
        "Applications of Trigonometry (Heights & Distances)",
        5,
        "The angle of elevation of the top of a tower from two points at a distance of 4 m and 9 m from the base of the tower and in the same straight line with it are complementary. Prove that the height of the tower is 6 m.",
        "Let angles be θ and (90° − θ).\ntan θ = h/4 and tan(90° − θ) = cot θ = h/9.\nMultiply: tan θ · cot θ = (h/4)(h/9) => 1 = h²/36 => h = 6 m.",
        "Multiply tan θ and cot θ = 1 to eliminate θ instantly!",
        "CBSE Maths · 2022 Verified",
        "2018, 2020, 2022"
      ],
      [
        2025,
        "Circles",
        3,
        "Prove that the lengths of tangents drawn from an external point to a circle are equal.",
        "Given: Circle with centre O, tangents PA and PB from external point P.\nIn right △OAP and △OBP: ∠OAP = ∠OBP = 90° (radius ⊥ tangent), OP = OP (common), OA = OB (radii).\nHence △OAP ≅ △OBP (RHS congruence) => PA = PB (CPCT).",
        "Always cite RHS congruence — never SAS!",
        "CBSE Maths · 2025 Verified",
        "2019, 2020, 2023, 2025"
      ],
      [
        2024,
        "Circles",
        3,
        "A quadrilateral ABCD is drawn to circumscribe a circle. Prove that AB + CD = AD + BC.",
        "Let circle touch AB, BC, CD, DA at P, Q, R, S.\nBy equal tangents from external points: AP = AS, BP = BQ, CR = CQ, DR = DS.\nAdding LHS & RHS: (AP + BP) + (CR + DR) = (AS + DS) + (BQ + CQ) => AB + CD = AD + BC.",
        "Group adjacent tangent segments on LHS so they form AB and CD.",
        "CBSE Maths · 2024 Verified",
        "2018, 2022, 2024"
      ],
      [
        2023,
        "Circles",
        2,
        "If tangents PA and PB from a point P to a circle with centre O are inclined to each other at angle of 80°, find ∠POA.",
        "∠APB = 80° => ∠AOB = 180° − 80° = 100°.\nSince △OAP ≅ △OBP, OP bisects ∠AOB => ∠POA = 100°/2 = 50°.",
        "Check carefully whether the question asks for ∠AOB (100°) or ∠POA (50°).",
        "CBSE Maths · 2023 Verified",
        "2019, 2023"
      ],
      [
        2022,
        "Circles",
        4,
        "Prove that opposite sides of a quadrilateral circumscribing a circle subtend supplementary angles at the centre of the circle.",
        "Join centre O to vertices A, B, C, D and contact points P, Q, R, S.\nBy SSS/RHS, pairs of central angles at each vertex are equal: ∠1 = ∠2, ∠3 = ∠4, ∠5 = ∠6, ∠7 = ∠8.\nSum around O = 360° => 2(∠1 + ∠8 + ∠4 + ∠5) = 360° => ∠AOB + ∠COD = 180°.",
        "Number the 8 central angles 1 to 8 in the diagram for a crystal-clear proof.",
        "CBSE Maths · 2022 Verified",
        "2019, 2022"
      ],
      [
        2025,
        "Areas Related to Circles",
        2,
        "The length of the minute hand of a clock is 14 cm. Find the area swept by the minute hand in 5 minutes.",
        "Angle swept in 5 minutes = (360°/60) × 5 = 30°.\nArea = (30/360) × (22/7) × 14 × 14 = (1/12) × 616 = 154/3 cm² ≈ 51.33 cm².",
        "Remember: minute hand moves 6° per minute.",
        "CBSE Maths · 2025 Verified",
        "2019, 2023, 2025"
      ],
      [
        2024,
        "Areas Related to Circles",
        3,
        "In a circle of radius 21 cm, an arc subtends an angle of 60° at the centre. Find (i) the length of the arc, (ii) area of the sector formed by the arc.",
        "(i) Arc length = (60/360) × 2 × (22/7) × 21 = 22 cm.\n(ii) Sector area = (60/360) × (22/7) × 21 × 21 = 231 cm².",
        "Verify sector area using (1/2) × l × r = (1/2) × 22 × 21 = 231 cm²!",
        "CBSE Maths · 2024 Verified",
        "2020, 2024"
      ],
      [
        2023,
        "Areas Related to Circles",
        3,
        "A car has two wipers which do not overlap. Each wiper has a blade of length 25 cm sweeping through an angle of 115°. Find the total area cleaned at each sweep of the blades.",
        "Total area = 2 × (115/360) × (22/7) × 25 × 25 = (115/180) × (22/7) × 625 = 158125/126 cm² ≈ 1254.96 cm².",
        "Don't forget to multiply by 2 for TWO wiper blades!",
        "CBSE Maths · 2023 Verified",
        "2019, 2023"
      ],
      [
        2022,
        "Areas Related to Circles",
        3,
        "A horse is tied to a peg at one corner of a square-shaped grass field of side 15 m by means of a 5 m long rope. Find the area of the part of the field in which the horse can graze. (Use π = 3.14)",
        "Corner of a square = 90° => Quadrant of radius 5 m.\nArea = (90/360) × 3.14 × 5² = 0.25 × 78.5 = 19.625 m².",
        "Check whether rope length exceeds square side (here 5 m < 15 m, so simple quadrant).",
        "CBSE Maths · 2022 Verified",
        "2018, 2022"
      ],
      [
        2025,
        "Surface Areas and Volumes",
        3,
        "A vessel is in the form of a hollow hemisphere mounted by a hollow cylinder. The diameter of the hemisphere is 14 cm and total height of the vessel is 13 cm. Find the inner surface area of the vessel.",
        "r = 7 cm; cylinder height h = 13 − 7 = 6 cm.\nInner SA = CSA(hemisphere) + CSA(cylinder) = 2πr² + 2πrh = 2πr(r + h) = 2 × (22/7) × 7 × (7 + 6) = 44 × 13 = 572 cm².",
        "Factor 2πr(r + h) before multiplying!",
        "CBSE Maths · 2025 Verified",
        "2019, 2023, 2025"
      ],
      [
        2024,
        "Surface Areas and Volumes",
        3,
        "A cubical block of side 7 cm is surmounted by a hemisphere. What is the greatest diameter the hemisphere can have? Find the surface area of the solid.",
        "Greatest diameter = side of cube = 7 cm => r = 3.5 cm.\nSA = 6a² − πr² + 2πr² = 6(7²) + (22/7)(3.5)(3.5) = 294 + 38.5 = 332.5 cm².",
        "Always add +πr² (which is 2πr² − πr²) to 6a².",
        "CBSE Maths · 2024 Verified",
        "2018, 2022, 2024"
      ],
      [
        2023,
        "Surface Areas and Volumes",
        4,
        "A medicine capsule is in the shape of a cylinder with two hemispheres stuck to each of its ends. The length of the entire capsule is 14 mm and the diameter is 5 mm. Find its surface area.",
        "r = 2.5 mm; cylinder length h = 14 − 2(2.5) = 9 mm.\nSA = 2πrh + 2(2πr²) = 2πr(h + 2r) = 2 × (22/7) × 2.5 × 14 = 220 mm².",
        "Notice h + 2r equals the total length 14 mm — cancels cleanly with 7!",
        "CBSE Maths · 2023 Verified",
        "2019, 2023"
      ],
      [
        2022,
        "Surface Areas and Volumes",
        4,
        "A gulab jamun contains sugar syrup up to about 30% of its volume. Find approximately how much syrup would be found in 45 gulab jamuns, each shaped like a cylinder with two hemispherical ends with length 5 cm and diameter 2.8 cm.",
        "r = 1.4 cm; cylinder h = 5 − 2.8 = 2.2 cm.\nVol of 1 = πr²h + (4/3)πr³ = (22/7)(1.4²)(2.2 + 5.6/3) = 6.16 × (12.2/3) = 25.05 cm³.\nSyrup in 45 = 0.30 × 45 × 25.05 ≈ 338 cm³.",
        "Keep fractions exact until the very last multiplication.",
        "CBSE Maths · 2022 Verified",
        "2020, 2022"
      ],
      [
        2025,
        "Statistics",
        3,
        "Find the mean of the following distribution: 0–10 (f=5), 10–20 (f=8), 20–30 (f=15), 30–40 (f=16), 40–50 (f=6).",
        "Class marks x_i: 5, 15, 25, 35, 45.\nΣf_i = 50; Σf_i x_i = 25 + 120 + 375 + 560 + 270 = 1350.\nMean = 1350 / 50 = 27.",
        "Always show the frequency-midpoint table cleanly.",
        "CBSE Maths · 2025 Verified",
        "2021, 2025"
      ],
      [
        2024,
        "Statistics",
        4,
        "The median of the following data is 525. Find x and y if total frequency is 100: 0–100(2), 100–200(5), 200–300(x), 300–400(12), 400–500(17), 500–600(20), 600–700(y), 700–800(9), 800–900(7), 900–1000(4).",
        "Sum of frequencies: 76 + x + y = 100 => x + y = 24.\nMedian 525 lies in 500–600: l = 500, f = 20, h = 100, cf = 36 + x, n/2 = 50.\n525 = 500 + [(50 − 36 − x)/20]×100 => 25 = 5(14 − x) => 14 − x = 5 => x = 9.\nThus y = 24 − 9 = 15.",
        "Median value 525 directly tells you the median class is 500–600!",
        "CBSE Maths · 2024 Verified",
        "2019, 2022, 2024"
      ],
      [
        2023,
        "Statistics",
        1,
        "Write the empirical relationship between the three measures of central tendency. If Mean = 18 and Mode = 24, find Median.",
        "3·Median = Mode + 2·Mean = 24 + 2(18) = 60 => Median = 20.",
        "Memorise: 3 Median = Mode + 2 Mean.",
        "CBSE Maths · 2023 Verified",
        "2020, 2023"
      ],
      [
        2022,
        "Statistics",
        3,
        "Find the mode of the data: 1–3 (f=7), 3–5 (f=8), 5–7 (f=2), 7–9 (f=2), 9–11 (f=1).",
        "Modal class = 3–5 (highest f₁ = 8), l = 3, h = 2, f₀ = 7, f₂ = 2.\nMode = 3 + [(8 − 7)/(16 − 7 − 2)] × 2 = 3 + 2/7 ≈ 3.29.",
        "Always double-check 2f₁ − f₀ − f₂ in the denominator.",
        "CBSE Maths · 2022 Verified",
        "2019, 2022"
      ],
      [
        2025,
        "Probability",
        2,
        "A bag contains 3 red balls and 5 black balls. A ball is drawn at random. Find the probability that the ball drawn is (i) red, (ii) not red.",
        "Total balls = 8.\n(i) P(red) = 3/8.\n(ii) P(not red) = 1 − 3/8 = 5/8.",
        "Show the complementary rule P(not E) = 1 − P(E) explicitly.",
        "CBSE Maths · 2025 Verified",
        "2019, 2023, 2025"
      ],
      [
        2024,
        "Probability",
        3,
        "One card is drawn from a well-shuffled deck of 52 cards. Find the probability of getting (i) a king of red colour, (ii) a face card, (iii) a spade.",
        "(i) Red kings = 2 => P = 2/52 = 1/26.\n(ii) Face cards = 12 => P = 12/52 = 3/13.\n(iii) Spades = 13 => P = 13/52 = 1/4.",
        "Always reduce fractions to lowest terms.",
        "CBSE Maths · 2024 Verified",
        "2018, 2022, 2024"
      ],
      [
        2023,
        "Probability",
        2,
        "What is the probability that a leap year selected at random will contain 53 Sundays?",
        "A leap year has 366 days = 52 full weeks + 2 extra days.\nPossible pairs for 2 extra days (7): (Sun,Mon), (Mon,Tue), (Tue,Wed), (Wed,Thu), (Thu,Fri), (Fri,Sat), (Sat,Sun).\n2 pairs include Sunday => P = 2/7.",
        "List all 7 consecutive-day pairs for full 2 marks.",
        "CBSE Maths · 2023 Verified",
        "2019, 2023"
      ],
      [
        2022,
        "Probability",
        3,
        "A box contains 90 discs numbered from 1 to 90. One disc is drawn at random. Find the probability that it bears (i) a two-digit number, (ii) a perfect square number, (iii) a number divisible by 5.",
        "(i) Two-digit numbers (10 to 90) = 81 => P = 81/90 = 9/10.\n(ii) Perfect squares (1², 2², ..., 9²) = 9 => P = 9/90 = 1/10.\n(iii) Multiples of 5 = 90/5 = 18 => P = 18/90 = 1/5.",
        "Count 10 to 90 carefully: 90 − 9 = 81 (not 80!).",
        "CBSE Maths · 2022 Verified",
        "2018, 2020, 2022"
      ]
    ],
    "mh": [
      [
        2025,
        "Linear Equations in Two Variables",
        3,
        "Solve simultaneously: 99x + 101y = 499; 101x + 99y = 501.",
        "Add (1) + (2): 200x + 200y = 1000 => x + y = 5.\nSubtract (2) − (1): 2x − 2y = 2 => x − y = 1.\nAdding: 2x = 6 => x = 3, y = 2. Solution: (3, 2).",
        "Classic Balbharati swapped-coefficient pattern — always add then subtract.",
        "MH SSC Maths · 2025 Verified",
        "2019, 2023, 2025"
      ],
      [
        2024,
        "Linear Equations in Two Variables",
        4,
        "Solve: 10/(x + y) + 2/(x − y) = 4; 15/(x + y) − 5/(x − y) = −2.",
        "Put 1/(x + y) = m and 1/(x − y) = n: 10m + 2n = 4 (=> 5m + n = 2) and 15m − 5n = −2.\nSolving: m = 1/5, n = 1 => x + y = 5 and x − y = 1.\nThus x = 3, y = 2.",
        "Do not forget to resubstitute m and n back to find x and y.",
        "MH SSC Maths · 2024 Verified",
        "2020, 2024"
      ],
      [
        2023,
        "Linear Equations in Two Variables",
        2,
        "If Dx = 49, Dy = −63, and D = 7, find x and y.",
        "By Cramer's rule: x = Dx / D = 49 / 7 = 7; y = Dy / D = −63 / 7 = −9.",
        "Write the Cramer's rule formula before substituting.",
        "MH SSC Maths · 2023 Verified",
        "2021, 2023"
      ],
      [
        2022,
        "Linear Equations in Two Variables",
        3,
        "The perimeter of a rectangle is 40 cm. The length is more than double its breadth by 2. Find the length and breadth.",
        "Let length = x, breadth = y. 2(x + y) = 40 => x + y = 20.\nx = 2y + 2 => x − 2y = 2.\nSubtracting: 3y = 18 => y = 6 cm, x = 14 cm.",
        "Write final answer with units (cm).",
        "MH SSC Maths · 2022 Verified",
        "2019, 2022"
      ],
      [
        2025,
        "Quadratic Equations",
        3,
        "Solve by formula method: x² + 6x + 5 = 0.",
        "a = 1, b = 6, c = 5. Δ = 6² − 4(1)(5) = 36 − 20 = 16.\nx = (−6 ± √16)/2 = (−6 ± 4)/2 => x = −1 or x = −5.",
        "Compute Δ separately before putting it in the formula.",
        "MH SSC Maths · 2025 Verified",
        "2020, 2025"
      ],
      [
        2024,
        "Quadratic Equations",
        2,
        "Determine the nature of roots of 2y² − 7y + 2 = 0.",
        "a = 2, b = −7, c = 2. Δ = (−7)² − 4(2)(2) = 49 − 16 = 33 > 0.\nSince Δ > 0, the roots are real and unequal.",
        "State the exact Balbharati phrase: 'real and unequal'.",
        "MH SSC Maths · 2024 Verified",
        "2019, 2024"
      ],
      [
        2023,
        "Quadratic Equations",
        3,
        "The sum of the squares of two consecutive even natural numbers is 244. Find the numbers.",
        "Let numbers be x and (x + 2). x² + (x + 2)² = 244 => 2x² + 4x − 240 = 0 => x² + 2x − 120 = 0.\n(x + 12)(x − 10) = 0 => x = 10 (natural number > 0). Numbers: 10 and 12.",
        "Consecutive even numbers differ by 2, not 1.",
        "MH SSC Maths · 2023 Verified",
        "2018, 2023"
      ],
      [
        2022,
        "Quadratic Equations",
        2,
        "If x = 3 is one root of kx² − 10x + 3 = 0, find k.",
        "Put x = 3: k(9) − 10(3) + 3 = 0 => 9k − 27 = 0 => k = 3.",
        "Guaranteed 2-mark activity/short question in Algebra paper.",
        "MH SSC Maths · 2022 Verified",
        "2019, 2022, 2025"
      ],
      [
        2025,
        "Arithmetic Progression",
        2,
        "Find the 19th term of the AP: 7, 13, 19, 25, ...",
        "a = 7, d = 6. t_19 = a + 18d = 7 + 18(6) = 7 + 108 = 115.",
        "Write the formula t_n = a + (n − 1)d for ½ mark.",
        "MH SSC Maths · 2025 Verified",
        "2019, 2023, 2025"
      ],
      [
        2024,
        "Arithmetic Progression",
        3,
        "Find the sum of first 123 even natural numbers.",
        "AP: 2, 4, 6, ... => a = 2, d = 2, n = 123.\nS_123 = (123/2)[2(2) + 122(2)] = (123/2)(248) = 123 × 124 = 15,252.",
        "Shortcut verification: sum of first n even numbers = n(n + 1) = 123 × 124 = 15,252.",
        "MH SSC Maths · 2024 Verified",
        "2020, 2024"
      ],
      [
        2023,
        "Arithmetic Progression",
        4,
        "Sachin invested ₹5000 in the first year, ₹7000 in the second year, ₹9000 in the third year in a National Savings Certificate scheme. Find the total amount he invested in 12 years.",
        "AP: 5000, 7000, 9000, ... => a = 5000, d = 2000, n = 12.\nS_12 = (12/2)[2(5000) + 11(2000)] = 6 × [10000 + 22000] = 6 × 32000 = ₹1,92,000.",
        "Total amount over 12 years means S_12, not t_12.",
        "MH SSC Maths · 2023 Verified",
        "2019, 2023"
      ],
      [
        2022,
        "Arithmetic Progression",
        3,
        "Find three consecutive terms in an AP whose sum is 27 and their product is 504.",
        "Let terms be a − d, a, a + d. Sum = 3a = 27 => a = 9.\nProduct: 9(81 − d²) = 504 => 81 − d² = 56 => d² = 25 => d = ±5.\nTerms: 4, 9, 14 (or 14, 9, 4).",
        "Mention both ascending and descending orders for d = ±5.",
        "MH SSC Maths · 2022 Verified",
        "2018, 2022"
      ],
      [
        2025,
        "Financial Planning",
        2,
        "Pawan Medicals supplies medicines. On some medicines the rate of GST is 12%. What is the rate of CGST and SGST?",
        "Rate of GST = 12%.\nCGST = SGST = GST / 2 = 12% / 2 = 6% each.",
        "Easy 1M–2M sure-shot board question.",
        "MH SSC Maths · 2025 Verified",
        "2019, 2022, 2025"
      ],
      [
        2024,
        "Financial Planning",
        3,
        "Smt. Deshpande purchased shares of FV ₹5 at a premium of ₹20. How many shares will she get for ₹20,000?",
        "MV = FV + Premium = 5 + 20 = ₹25.\nNumber of shares = Total Investment / MV = 20,000 / 25 = 800 shares.",
        "Always add Premium to FV to get Market Value (MV).",
        "MH SSC Maths · 2024 Verified",
        "2020, 2024"
      ],
      [
        2023,
        "Financial Planning",
        3,
        "The total value (with GST) of a remote-controlled toy car is ₹1770. Rate of GST is 18%. Find the taxable value, CGST, and SGST.",
        "Let taxable value = x. x + 0.18x = 1770 => 1.18x = 1770 => x = ₹1500.\nGST = 1770 − 1500 = ₹270 => CGST = SGST = ₹135 each.",
        "Never take 18% of ₹1770 — ₹1770 already INCLUDES GST!",
        "MH SSC Maths · 2023 Verified",
        "2019, 2023"
      ],
      [
        2022,
        "Financial Planning",
        3,
        "Shri Shantilal purchased 150 shares of FV ₹100 for MV ₹120. Company paid dividend at 7%. Find the rate of return on his investment.",
        "Investment = 150 × 120 = ₹18,000.\nDividend = 150 × (7% of 100) = 150 × 7 = ₹1,050.\nRate of Return = (1050 / 18000) × 100 = 5.83%.",
        "Dividend is ALWAYS on FV ₹100, never on MV ₹120.",
        "MH SSC Maths · 2022 Verified",
        "2018, 2022"
      ],
      [
        2025,
        "Probability",
        2,
        "If two coins are tossed simultaneously, find the probability of getting (i) at least one head, (ii) no head.",
        "S = {HH, HT, TH, TT}, n(S) = 4.\n(i) A = {HH, HT, TH}, n(A) = 3 => P(A) = 3/4.\n(ii) B = {TT}, n(B) = 1 => P(B) = 1/4.",
        "Always write S and n(S) explicitly.",
        "MH SSC Maths · 2025 Verified",
        "2019, 2023, 2025"
      ],
      [
        2024,
        "Probability",
        3,
        "Two dice are rolled simultaneously. Find the probability that (i) the sum of digits on upper faces is at least 10, (ii) the digits on both upper faces are the same.",
        "n(S) = 36.\n(i) Sum ≥ 10: {(4,6),(5,5),(5,6),(6,4),(6,5),(6,6)}, n(A) = 6 => P(A) = 6/36 = 1/6.\n(ii) Same digits: {(1,1),(2,2),(3,3),(4,4),(5,5),(6,6)}, n(B) = 6 => P(B) = 6/36 = 1/6.",
        "'At least 10' includes sums 10, 11, and 12.",
        "MH SSC Maths · 2024 Verified",
        "2020, 2024"
      ],
      [
        2023,
        "Probability",
        3,
        "A box contains 5 strawberry, 6 coffee, and 2 peppermint chocolates. One chocolate is picked at random. Find the probability that it is (i) a coffee chocolate, (ii) a peppermint chocolate.",
        "Total chocolates n(S) = 5 + 6 + 2 = 13.\n(i) P(coffee) = 6/13.\n(ii) P(peppermint) = 2/13.",
        "Direct Balbharati textbook problem — write clear event labels.",
        "MH SSC Maths · 2023 Verified",
        "2019, 2023"
      ],
      [
        2022,
        "Probability",
        3,
        "A card is drawn at random from a pack of 52 cards. Find the probability that the card drawn is (i) an ace, (ii) a spade.",
        "n(S) = 52.\n(i) Aces = 4 => P(A) = 4/52 = 1/13.\n(ii) Spades = 13 => P(B) = 13/52 = 1/4.",
        "Reduce fractions to simplest form.",
        "MH SSC Maths · 2022 Verified",
        "2018, 2022"
      ],
      [
        2025,
        "Statistics",
        3,
        "The following table shows the number of students and the time they utilized daily for their studies. Find the mean time spent by direct method: 0–2 (f=7), 2–4 (f=18), 4–6 (f=12), 6–8 (f=10), 8–10 (f=3).",
        "Class marks x_i: 1, 3, 5, 7, 9.\nΣf_i = 50; Σf_i x_i = 7 + 54 + 60 + 70 + 27 = 218.\nMean = 218 / 50 = 4.36 hours.",
        "Check Σf_i carefully before dividing.",
        "MH SSC Maths · 2025 Verified",
        "2019, 2023, 2025"
      ],
      [
        2024,
        "Statistics",
        3,
        "In a pie diagram representing a family's monthly budget of ₹36,000, find the central angles for Food (₹12,000), Rent (₹9,000), Education (₹6,000), and Savings (₹9,000).",
        "Food: (12000/36000)×360° = 120°; Rent: 90°; Education: 60°; Savings: 90°.\nCheck: 120° + 90° + 60° + 90° = 360°.",
        "Always show the 360° sum check in the table.",
        "MH SSC Maths · 2024 Verified",
        "2020, 2024"
      ],
      [
        2023,
        "Statistics",
        3,
        "Find the mode for the distribution of milk sold (litres): 1–3 (f=5), 3–5 (f=12), 5–7 (f=18), 7–9 (f=10), 9–11 (f=5).",
        "Modal class = 5–7 (f₁ = 18, f₀ = 12, f₂ = 10, L = 5, h = 2).\nMode = 5 + [(18 − 12)/(36 − 12 − 10)] × 2 = 5 + (6/14) × 2 = 5 + 0.86 = 5.86 litres.",
        "Write the modal class explicitly for ½ mark.",
        "MH SSC Maths · 2023 Verified",
        "2019, 2023"
      ],
      [
        2022,
        "Statistics",
        2,
        "If the central angle for a sector in a pie diagram is 72° and total expenditure is ₹50,000, find the expenditure for that sector.",
        "Expenditure = (72° / 360°) × 50,000 = (1/5) × 50,000 = ₹10,000.",
        "Reverse pie-chart formula: Value = (θ/360°) × Total.",
        "MH SSC Maths · 2022 Verified",
        "2018, 2022"
      ],
      [
        2025,
        "Similarity",
        2,
        "Ratio of areas of two triangles with equal heights is 2 : 3. If the base of the smaller triangle is 6 cm, find the corresponding base of the bigger triangle.",
        "For equal heights, A₁/A₂ = b₁/b₂ => 2/3 = 6/b₂ => b₂ = (6 × 3)/2 = 9 cm.",
        "State the reason: 'Triangles with equal heights have areas proportional to their bases'.",
        "MH SSC Maths · 2025 Verified",
        "2019, 2023, 2025"
      ],
      [
        2024,
        "Similarity",
        3,
        "Prove the Theorem of Areas of Similar Triangles: If two triangles are similar, the ratio of their areas equals the ratio of the squares of their corresponding sides.",
        "Given △ABC ~ △PQR. Draw AD ⊥ BC, PS ⊥ QR.\nA(△ABC)/A(△PQR) = (BC × AD)/(QR × PS).\nIn △ADB and △PSQ: ∠B = ∠Q, ∠ADB = ∠PSQ = 90° => △ADB ~ △PSQ (AA) => AD/PS = AB/PQ = BC/QR.\nHence A(△ABC)/A(△PQR) = (BC/QR)(BC/QR) = BC²/QR² = AB²/PQ² = AC²/PR².",
        "Guaranteed 3M/4M Geometry theorem in Maharashtra SSC!",
        "MH SSC Maths · 2024 Verified",
        "2018, 2020, 2024"
      ],
      [
        2023,
        "Similarity",
        2,
        "In △ABC, ray BD bisects ∠ABC. If AB = x, BC = x + 5, AD = x − 2, DC = x + 2, find x.",
        "By Angle Bisector Theorem: AB/BC = AD/DC => x/(x + 5) = (x − 2)/(x + 2).\nx² + 2x = x² + 3x − 10 => x = 10.",
        "Cross-multiply carefully and cancel x².",
        "MH SSC Maths · 2023 Verified",
        "2019, 2023"
      ],
      [
        2022,
        "Similarity",
        3,
        "In trapezium PQRS, side PQ ∥ side SR, AR = 5·AP, AS = 5·AQ. Prove that SR = 5·PQ.",
        "In △PAQ and △RAS: ∠APQ = ∠ARS (alternate interior, PQ ∥ SR), ∠PAQ = ∠RAS (vertically opposite).\n△PAQ ~ △RAS (AA test) => PQ/SR = AP/AR = AP/(5·AP) = 1/5 => SR = 5·PQ.",
        "Use AA similarity directly from parallel sides.",
        "MH SSC Maths · 2022 Verified",
        "2020, 2022"
      ],
      [
        2025,
        "Pythagoras Theorem",
        2,
        "Find the diagonal of a rectangle whose length is 35 cm and breadth is 12 cm.",
        "By Pythagoras theorem: d = √(35² + 12²) = √(1225 + 144) = √1369 = 37 cm.",
        "12-35-37 is a favourite SSC Pythagorean triplet!",
        "MH SSC Maths · 2025 Verified",
        "2019, 2023, 2025"
      ],
      [
        2024,
        "Pythagoras Theorem",
        3,
        "Find the length of the side and perimeter of an equilateral triangle whose height is √3 cm.",
        "Height of equilateral triangle = (√3/2) × side => √3 = (√3/2) × side => side = 2 cm.\nPerimeter = 3 × 2 = 6 cm.",
        "Use the 30°-60°-90° theorem to derive height = (√3/2)a.",
        "MH SSC Maths · 2024 Verified",
        "2020, 2024"
      ],
      [
        2023,
        "Pythagoras Theorem",
        3,
        "In △ABC, point M is the midpoint of side BC. If AB² + AC² = 290 cm² and AM = 8 cm, find BC.",
        "By Apollonius Theorem: AB² + AC² = 2AM² + 2BM².\n290 = 2(64) + 2BM² => 2BM² = 162 => BM² = 81 => BM = 9 cm.\nHence BC = 2 × 9 = 18 cm.",
        "Don't stop at BM = 9 cm — multiply by 2 to get BC!",
        "MH SSC Maths · 2023 Verified",
        "2019, 2023, 2025"
      ],
      [
        2022,
        "Pythagoras Theorem",
        2,
        "Identify with reason whether (11, 60, 61) is a Pythagorean triplet.",
        "61² = 3721; 11² + 60² = 121 + 3600 = 3721.\nSince 11² + 60² = 61², (11, 60, 61) is a Pythagorean triplet.",
        "Always square the largest number separately first.",
        "MH SSC Maths · 2022 Verified",
        "2018, 2022"
      ],
      [
        2025,
        "Circle",
        3,
        "Prove that opposite angles of a cyclic quadrilateral are supplementary.",
        "In cyclic quadrilateral ABCD, ∠B intercepts arc ADC and ∠D intercepts arc ABC.\nBy Inscribed Angle Theorem: ∠B = ½ m(arc ADC) and ∠D = ½ m(arc ABC).\nAdding: ∠B + ∠D = ½[m(arc ADC) + m(arc ABC)] = ½(360°) = 180°. Similarly ∠A + ∠C = 180°.",
        "Most repeated 3-mark theorem in Maharashtra SSC Geometry!",
        "MH SSC Maths · 2025 Verified",
        "2018, 2020, 2023, 2025"
      ],
      [
        2024,
        "Circle",
        2,
        "Quadrilateral MRPN is cyclic. ∠R = (5x − 13)° and ∠N = (4x + 4)°. Find measures of ∠R and ∠N.",
        "Opposite angles of cyclic quad are supplementary: (5x − 13) + (4x + 4) = 180 => 9x − 9 = 180 => x = 21.\n∠R = 5(21) − 13 = 92°; ∠N = 4(21) + 4 = 88°.",
        "Verify: 92° + 88° = 180°.",
        "MH SSC Maths · 2024 Verified",
        "2019, 2024"
      ],
      [
        2023,
        "Circle",
        3,
        "A tangent segment PQ and a secant PRS are drawn from external point P to a circle. If PR = 4 and RS = 5, find PQ.",
        "PS = PR + RS = 4 + 5 = 9.\nBy Tangent-Secant Segments Theorem: PQ² = PR × PS = 4 × 9 = 36 => PQ = 6.",
        "Always use FULL secant PS = PR + RS, never RS alone!",
        "MH SSC Maths · 2023 Verified",
        "2020, 2023"
      ],
      [
        2022,
        "Circle",
        2,
        "Chords AB and CD of a circle intersect internally at E. If m(arc AC) = 95° and m(arc BD) = 125°, find ∠AEC.",
        "∠AEC = ½[m(arc AC) + m(arc BD)] = ½(95° + 125°) = ½(220°) = 110°.",
        "Internal intersection = PLUS; External intersection = MINUS.",
        "MH SSC Maths · 2022 Verified",
        "2019, 2022"
      ],
      [
        2025,
        "Geometric Constructions",
        3,
        "Construct a tangent to a circle of radius 3.2 cm at any point M on it without using the centre.",
        "1. Draw circle of radius 3.2 cm and take point M on it.\n2. Draw chord MN and mark point K on major arc.\n3. Join KM and KN.\n4. Copy ∠MKN at M on the outside of chord MN to draw line l — l is the required tangent.",
        "Clearly show the equal-angle compass arcs at K and M.",
        "MH SSC Maths · 2025 Verified",
        "2019, 2023, 2025"
      ],
      [
        2024,
        "Geometric Constructions",
        3,
        "Draw a circle of radius 3.3 cm. Draw a chord PQ of length 6.6 cm. Draw tangents to the circle at points P and Q. Write your observation about the tangents.",
        "Since PQ = 6.6 cm = 2 × 3.3 cm, chord PQ is a DIAMETER passing through centre O.\nConstruct perpendiculars to PQ at P and Q.\nObservation: The two tangents at the ends of a diameter are PARALLEL to each other.",
        "Always write the observation sentence — it carries 1 full mark!",
        "MH SSC Maths · 2024 Verified",
        "2018, 2022, 2024"
      ],
      [
        2023,
        "Geometric Constructions",
        4,
        "△AMT ~ △AHE. In △AMT, AM = 6.3 cm, ∠TAM = 50°, AT = 5.6 cm and AM/AH = 7/5. Construct △AHE.",
        "1. Draw △AMT with given dimensions.\n2. Draw acute ray AX below AM and mark 7 equal arcs A₁...A₇.\n3. Join A₇M and draw A₅H ∥ A₇M meeting AM at H.\n4. Draw HE ∥ MT meeting AT at E. △AHE is the required smaller similar triangle.",
        "Since AH < AM (5 < 7), △AHE lies INSIDE △AMT.",
        "MH SSC Maths · 2023 Verified",
        "2019, 2023"
      ],
      [
        2022,
        "Geometric Constructions",
        3,
        "Draw a circle with centre P and radius 3.4 cm. Take point Q at a distance 5.5 cm from the centre. Construct tangents to the circle from point Q.",
        "1. Draw circle (centre P, r = 3.4 cm) and mark Q with PQ = 5.5 cm.\n2. Draw perpendicular bisector of PQ to locate midpoint M.\n3. With centre M and radius MP, draw arcs cutting the circle at A and B.\n4. Join QA and QB.",
        "Include a rough figure and keep perpendicular bisector arcs visible.",
        "MH SSC Maths · 2022 Verified",
        "2020, 2022"
      ],
      [
        2025,
        "Coordinate Geometry",
        2,
        "Find the distance between points A(2, 3) and B(4, 1).",
        "AB = √[(4 − 2)² + (1 − 3)²] = √(4 + 4) = √8 = 2√2.",
        "Always simplify √8 to 2√2.",
        "MH SSC Maths · 2025 Verified",
        "2019, 2023, 2025"
      ],
      [
        2024,
        "Coordinate Geometry",
        3,
        "Determine whether points A(1, −3), B(2, −5), and C(−4, 7) are collinear using the slope method.",
        "Slope(AB) = (−5 − (−3))/(2 − 1) = −2/1 = −2.\nSlope(BC) = (7 − (−5))/(−4 − 2) = 12/(−6) = −2.\nSince Slope(AB) = Slope(BC) and B is common, A, B, C are collinear.",
        "Slope method is twice as fast as distance formula for collinearity.",
        "MH SSC Maths · 2024 Verified",
        "2020, 2024"
      ],
      [
        2023,
        "Coordinate Geometry",
        2,
        "Find k if the line passing through P(−12, −3) and Q(4, k) has slope 1/2.",
        "Slope = (k − (−3)) / (4 − (−12)) = (k + 3)/16 = 1/2 => k + 3 = 8 => k = 5.",
        "Watch double negatives carefully: 4 − (−12) = 16.",
        "MH SSC Maths · 2023 Verified",
        "2019, 2023"
      ],
      [
        2022,
        "Coordinate Geometry",
        3,
        "Find the coordinates of the point P which divides segment AB in the ratio 2 : 3, where A(−1, 7) and B(4, −3).",
        "x = [2(4) + 3(−1)]/(2 + 3) = 5/5 = 1.\ny = [2(−3) + 3(7)]/(2 + 3) = 15/5 = 3.\nPoint P = (1, 3).",
        "Write the section formula first for ½ mark.",
        "MH SSC Maths · 2022 Verified",
        "2018, 2022"
      ],
      [
        2025,
        "Trigonometry",
        2,
        "If sin θ = 7/25, find the values of cos θ and tan θ.",
        "cos²θ = 1 − (7/25)² = 1 − 49/625 = 576/625 => cos θ = 24/25.\ntan θ = sin θ / cos θ = (7/25)/(24/25) = 7/24.",
        "7-24-25 is a classic Pythagorean triplet.",
        "MH SSC Maths · 2025 Verified",
        "2019, 2023, 2025"
      ],
      [
        2024,
        "Trigonometry",
        3,
        "Prove that: sin²θ / cos θ + cos θ = sec θ.",
        "LHS = (sin²θ + cos²θ) / cos θ = 1 / cos θ = sec θ = RHS.",
        "Take LCM cos θ in the very first step.",
        "MH SSC Maths · 2024 Verified",
        "2020, 2024"
      ],
      [
        2023,
        "Trigonometry",
        3,
        "Prove that: cot θ + tan θ = cosec θ · sec θ.",
        "LHS = cos θ/sin θ + sin θ/cos θ = (cos²θ + sin²θ)/(sin θ·cos θ) = 1/(sin θ·cos θ) = cosec θ·sec θ = RHS.",
        "Convert to sin & cos and use sin²θ + cos²θ = 1.",
        "MH SSC Maths · 2023 Verified",
        "2018, 2023"
      ],
      [
        2022,
        "Trigonometry",
        4,
        "From the top of a lighthouse, an observer looking at a ship makes an angle of depression of 60°. If the height of the lighthouse is 90 m, find how far the ship is from the lighthouse. (√3 = 1.73)",
        "Angle of elevation from ship = 60° (alternate interior angles).\ntan 60° = 90/x => √3 = 90/x => x = 90/√3 = 30√3 = 30 × 1.73 = 51.9 m.",
        "Rationalise 90/√3 = 30√3 BEFORE multiplying by 1.73!",
        "MH SSC Maths · 2022 Verified",
        "2019, 2022"
      ],
      [
        2025,
        "Mensuration",
        3,
        "Find the volume of a cone if the radius of its base is 1.5 cm and its perpendicular height is 5 cm. (Use π = 3.14)",
        "V = (1/3)πr²h = (1/3) × 3.14 × 1.5 × 1.5 × 5 = 3.14 × 0.5 × 7.5 = 11.775 cm³.",
        "Cancel 1.5/3 = 0.5 early to keep decimal multiplication clean.",
        "MH SSC Maths · 2025 Verified",
        "2020, 2025"
      ],
      [
        2024,
        "Mensuration",
        4,
        "The radii of the circular ends of a frustum-shaped bucket are 14 cm and 7 cm and its height is 30 cm. How many litres of water can it hold? (1 litre = 1000 cm³)",
        "V = (1/3) × (22/7) × 30 × (14² + 7² + 14×7) = (220/7) × (196 + 49 + 98) = (220/7) × 343 = 220 × 49 = 10,780 cm³.\nIn litres: 10,780 / 1000 = 10.78 litres.",
        "343 / 7 = 49 cancels cleanly!",
        "MH SSC Maths · 2024 Verified",
        "2019, 2023, 2024"
      ],
      [
        2023,
        "Mensuration",
        2,
        "Radius of a sector of a circle is 3.5 cm and length of its arc is 2.2 cm. Find the area of the sector.",
        "Area of sector = (l × r)/2 = (2.2 × 3.5)/2 = 1.1 × 3.5 = 3.85 cm².",
        "Use (l × r)/2 directly — no angle θ needed!",
        "MH SSC Maths · 2023 Verified",
        "2018, 2023"
      ],
      [
        2022,
        "Mensuration",
        3,
        "A metallic cuboid of dimensions 44 cm × 21 cm × 12 cm is melted and recast into a cone of height 24 cm. Find the radius of the base of the cone.",
        "Vol(cone) = Vol(cuboid) => (1/3) × (22/7) × r² × 24 = 44 × 21 × 12.\n(176/7)r² = 11088 => r² = (11088 × 7)/176 = 441 => r = 21 cm.",
        "Cancel 44/22 = 2 and 24/3 = 8 before multiplying!",
        "MH SSC Maths · 2022 Verified",
        "2019, 2022"
      ]
    ]
  }
};
