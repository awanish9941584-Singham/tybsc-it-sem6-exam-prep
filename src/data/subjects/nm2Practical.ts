import type { PracticalSubject } from '../../types/syllabus';

export const nm2Practical: PracticalSubject = {
  id: 'nm2-prac',
  order: 10,
  code: '6PM1',
  shortName: '6PM1 (NM-II Lab)',
  name: 'Practical Based on Numerical Methods – II (6PM1)',
  kind: 'practical',
  vertical: 'Minor Practical (Maths)',
  credits: 2,
  hours: 60,
  totalMarks: 50,
  internalMarks: 20,
  externalMarks: 30,
  examDuration: '2 Hours',
  paperPattern: 'Q1: Any 5 of 8 MCQs (15M: 4 Mod 1 + 4 Mod 2 × 3M) • Q2: Any 2 of 4 Problems (10M: 2 Mod 1 + 2 Mod 2 × 5M) • Journal (5M)',
  accentColor: '#0e7490',
  badgeColor: '#cffafe',
  summary: '15 complete Numerical Methods practicals (8 Interpolation + 7 ODE IVP), each with Formula Box, Scientific Calculator Step-by-Step Solved Example, copyable Python implementation, and Viva Q&A — plus a dedicated 24-MCQ Practice Bank (12 Mod 1 + 12 Mod 2).',
  textbooks: [
    'Numerical Methods for Scientific and Engineering Computation — M. K. Jain, S. R. K. Iyengar & R. K. Jain (6th Ed.)',
    'Numerical Analysis for Scientists and Engineers — Madhumangal Pal (Narosa, 2nd Ed.)',
    'Ordinary and Partial Differential Equations — M. D. Raisinghania (S. Chand)',
  ],
  modules: [
    {
      moduleNumber: 1,
      title: 'Practicals on Interpolation (8 Experiments)',
      subtitle: 'Non-programmable Scientific Calculator + Python Implementations',
      items: [
        {
          id: 'p6-lab-1',
          number: 1,
          title: 'Lagrange’s Interpolation',
          tool: 'Calculator + Python',
          aim: 'Implement Lagrange’s Interpolation to estimate $f(x)$ for unequally spaced nodes using calculator and Python.',
          theoryBrief: 'Lagrange sums weighted cardinal polynomials $L_i(x)$ satisfying $\\sum L_i(x) = 1$, working cleanly for both uniform and non-uniform abscissas.',
          formulas: [{ label: 'Lagrange Formula', latex: 'P_n(x) = \\sum_{i=0}^n y_i \\prod_{j\\neq i} \\frac{x - x_j}{x_i - x_j}' }],
          steps: ['Store nodes $(x_i, y_i)$.', 'For each $i$, multiply $(x - x_j)/(x_i - x_j)$ for all $j \\neq i$ to compute $L_i(x)$.', 'Check $\\sum L_i(x) = 1$, then sum $L_i(x) y_i$.'],
          workedExample: {
            problem: 'Find $f(2)$ from $(0, 1), (1, 3), (3, 55)$.',
            given: ['$x=[0,1,3]$', '$y=[1,3,55]$', '$x^*=2$'],
            steps: [
              { title: 'Compute L₀, L₁, L₂', detail: 'Evaluate cardinal weights at $x=2$.', latex: 'L_0 = \\frac{(2-1)(2-3)}{(-1)(-3)} = -\\tfrac{1}{3}, \\quad L_1 = \\frac{(2)( -1)}{(1)(-2)} = 1, \\quad L_2 = \\frac{(2)(1)}{(3)(2)} = \\tfrac{1}{3}' },
              { title: 'Weighted Sum', detail: 'Verify $-1/3 + 1 + 1/3 = 1$, then multiply by $y_i$.', latex: 'P_2(2) = -\\tfrac{1}{3}(1) + 1(3) + \\tfrac{1}{3}(55) = \\frac{63}{3} = 21' },
            ],
            finalAnswer: 'f(2) = 21.',
          },
          codeBlocks: [{
            title: 'lagrange_interpolation.py',
            language: 'python',
            code: `def lagrange(xs, ys, x_target):
    n = len(xs)
    total = 0.0
    for i in range(n):
        L = 1.0
        for j in range(n):
            if i != j:
                L *= (x_target - xs[j]) / (xs[i] - xs[j])
        total += L * ys[i]
    return total

print("f(2) =", lagrange([0, 1, 3], [1, 3, 55], 2))  # 21.0`,
          }],
          expectedOutput: 'f(2) = 21.0',
          vivaQuestions: [{ q: 'Does Lagrange require equal spacing?', a: 'No, it works for arbitrary distinct nodes.' }],
        },
        {
          id: 'p6-lab-2',
          number: 2,
          title: 'Newton’s Divided Difference Interpolation',
          tool: 'Calculator + Python',
          aim: 'Construct the divided-difference table and evaluate $P(x)$ leveraging the Permanence Property.',
          theoryBrief: 'Each column divides the difference of adjacent values by outer node span $x_{i+k} - x_i$. Adding a point only appends one extra term.',
          formulas: [{ label: 'Newton DD Formula', latex: 'P_n(x) = f[x_0] + \\sum_{k=1}^{n} f[x_0,\\dots,x_k] \\prod_{j=0}^{k-1}(x - x_j)' }],
          steps: ['Build $n \\times n$ divided difference matrix.', 'Read top row coefficients $f[x_0, \\dots, x_k]$.', 'Accumulate nested product terms at target $x$.'],
          workedExample: {
            problem: 'Given $(0,1),(1,2),(2,5),(4,17)$, compute $P(3)$.',
            given: ['$x=[0,1,2,4]$', '$y=[1,2,5,17]$'],
            steps: [
              { title: 'Table', detail: '1st DD: `[1, 3, 6]`; 2nd DD: `[1, 1]`; 3rd DD: `[0]`.', latex: 'P(x) = 1 + 1(x) + 1(x)(x-1) + 0 = x^2 + 1' },
              { title: 'Evaluate x=3', detail: 'Plug $x=3$.', latex: 'P(3) = 9 + 1 = 10' },
            ],
            finalAnswer: 'P(3) = 10.',
          },
          codeBlocks: [{
            title: 'newton_divided_diff.py',
            language: 'python',
            code: `def newton_dd(xs, ys, x_target):
    n = len(xs)
    table = [ys[:]]
    for k in range(1, n):
        col = [(table[k-1][i+1] - table[k-1][i]) / (xs[i+k] - xs[i]) for i in range(n - k)]
        table.append(col)
    res = table[0][0]
    prod = 1.0
    for k in range(1, n):
        prod *= (x_target - xs[k-1])
        res += table[k][0] * prod
    return res

print("P(3) =", newton_dd([0, 1, 2, 4], [1, 2, 5, 17], 3))  # 10.0`,
          }],
          expectedOutput: 'P(3) = 10.0',
          vivaQuestions: [{ q: 'What is the Permanence Property?', a: 'Adding a new point adds one term without invalidating prior polynomial terms.' }],
        },
        {
          id: 'p6-lab-3',
          number: 3,
          title: 'Piecewise Interpolation (Linear & Quadratic)',
          tool: 'Calculator + Python',
          aim: 'Perform local Piecewise Linear and Piecewise Quadratic interpolation avoiding high-degree oscillation.',
          theoryBrief: 'Splits domain into subintervals $[x_i, x_{i+1}]$ and fits local low-degree polynomials.',
          formulas: [{ label: 'Piecewise Linear', latex: 'L_i(x) = y_i + \\frac{y_{i+1}-y_i}{x_{i+1}-x_i}(x - x_i)' }],
          steps: ['Locate bracketing interval $[x_i, x_{i+1}]$ containing target $x$.', 'Apply linear formula on 2 points.', 'Apply 3-point quadratic interpolation across local stencil.'],
          workedExample: {
            problem: 'Estimate $f(2.4)$ from $(1,2),(2,5),(3,14),(4,31)$ using Linear $[2,3]$ & Quadratic $[1,3]$.',
            given: ['$x=2.4$'],
            steps: [
              { title: 'Linear', detail: 'Endpoints $(2,5),(3,14)$.', latex: 'L(2.4) = 5 + 9(0.4) = 8.6' },
              { title: 'Quadratic', detail: '$Q(x) = 2 + 3(x-1) + 3(x-1)(x-2)$.', latex: 'Q(2.4) = 2 + 4.2 + 1.68 = 7.88' },
            ],
            finalAnswer: 'Linear = 8.60 | Quadratic = 7.88.',
          },
          codeBlocks: [{
            title: 'piecewise_interp.py',
            language: 'python',
            code: `def piecewise_linear(xs, ys, x):
    for i in range(len(xs) - 1):
        if xs[i] <= x <= xs[i+1]:
            return ys[i] + (ys[i+1] - ys[i]) / (xs[i+1] - xs[i]) * (x - xs[i])
    raise ValueError("x out of range")

print("Linear f(2.4) =", piecewise_linear([1, 2, 3, 4], [2, 5, 14, 31], 2.4))`,
          }],
          expectedOutput: 'Linear f(2.4) = 8.6',
          vivaQuestions: [{ q: 'What problem does piecewise interpolation solve?', a: 'Runge’s phenomenon — wild boundary oscillation in high-degree global polynomials.' }],
        },
        {
          id: 'p6-lab-4',
          number: 4,
          title: 'Gregory-Newton Forward & Backward Difference Interpolation',
          tool: 'Calculator + Python',
          aim: 'Evaluate equally spaced tabular points near the start (Forward) and near the end (Backward).',
          theoryBrief: 'Forward reads leading top diagonal with $u=(x-x_0)/h$; Backward reads trailing bottom diagonal with $v=(x-x_n)/h$.',
          formulas: [
            { label: 'G-N Forward & Backward', latex: 'y(x) = y_0 + u\\Delta y_0 + \\tfrac{u(u-1)}{2!}\\Delta^2 y_0 + \\cdots, \\qquad y(x) = y_n + v\\nabla y_n + \\tfrac{v(v+1)}{2!}\\nabla^2 y_n + \\cdots' },
          ],
          steps: ['Verify uniform spacing $h$.', 'Build difference table.', 'Use Forward if $x$ near $x_0$, Backward if $x$ near $x_n$.'],
          workedExample: {
            problem: 'From $x=[0,1,2,3], y=[1,2,9,28]$, compute $y(0.5)$ (Forward) and $y(2.5)$ (Backward).',
            given: ['$h=1$', '$u=0.5$', '$v=-0.5$'],
            steps: [
              { title: 'Forward at 0.5', detail: '$y_0=1,\\Delta=1,\\Delta^2=6,\\Delta^3=6$.', latex: '1 + 0.5(1) - 0.75 + 0.375 = 1.125' },
              { title: 'Backward at 2.5', detail: '$y_3=28,\\nabla=19,\\nabla^2=12,\\nabla^3=6$.', latex: '28 - 9.5 - 1.5 - 0.375 = 16.625' },
            ],
            finalAnswer: 'y(0.5) = 1.125 | y(2.5) = 16.625.',
          },
          codeBlocks: [{
            title: 'gregory_newton.py',
            language: 'python',
            code: `import math

def gn_forward(xs, ys, x_target):
    h = xs[1] - xs[0]; u = (x_target - xs[0]) / h
    n = len(ys); d = [ys[:]]
    for k in range(1, n): d.append([d[k-1][i+1] - d[k-1][i] for i in range(n - k)])
    res, prod = d[0][0], 1.0
    for k in range(1, n):
        prod *= (u - k + 1)
        res += (prod / math.factorial(k)) * d[k][0]
    return res

def gn_backward(xs, ys, x_target):
    h = xs[1] - xs[0]; v = (x_target - xs[-1]) / h
    n = len(ys); d = [ys[:]]
    for k in range(1, n): d.append([d[k-1][i+1] - d[k-1][i] for i in range(n - k)])
    res, prod = d[0][-1], 1.0
    for k in range(1, n):
        prod *= (v + k - 1)
        res += (prod / math.factorial(k)) * d[k][-1]
    return res

xs, ys = [0, 1, 2, 3], [1, 2, 9, 28]
print("Forward  y(0.5) =", gn_forward(xs, ys, 0.5))
print("Backward y(2.5) =", gn_backward(xs, ys, 2.5))`,
          }],
          expectedOutput: 'Forward  y(0.5) = 1.125\nBackward y(2.5) = 16.625',
          vivaQuestions: [{ q: 'What sign is $v$ for interior points near $x_n$?', a: 'Negative ($-1 < v < 0$).' }],
        },
        {
          id: 'p6-lab-5',
          number: 5,
          title: 'Fundamental Theorem of Difference Calculus & Factorial Notation',
          tool: 'Calculator + Python',
          aim: 'Convert polynomials into factorial notation $x^{(n)}$ and verify $\\Delta^n P_n(x) = a_n n! h^n$ and $\\Delta^{n+1} P_n(x) = 0$.',
          theoryBrief: 'Under step $h=1$, $\\Delta x^{(n)} = n x^{(n-1)}$, simplifying discrete differences and telescoping sums.',
          formulas: [{ label: 'Fundamental Theorem', latex: '\\Delta^n(a_n x^n + \\cdots + a_0) = a_n n! h^n, \\quad \\Delta^{n+1} P_n(x) = 0' }],
          steps: ['Subtract leading factorial terms down to constant.', 'Verify polynomial identity at $x=3$.', 'Build finite difference table verifying constant column.'],
          workedExample: {
            problem: 'Convert $f(x) = x^3 - 2x^2 + 3x + 5$ ($h=1$) and find $\\Delta^3 f, \\Delta^4 f$.',
            given: ['$h=1$'],
            steps: [
              { title: 'Factorial Form', detail: '$x^{(3)}=x^3-3x^2+2x$, $x^{(2)}=x^2-x$.', latex: 'f(x) = x^{(3)} + x^{(2)} + 2x^{(1)} + 5' },
              { title: 'Higher Differences', detail: 'Apply theorem directly.', latex: '\\Delta^3 f = 3! = 6, \\qquad \\Delta^4 f = 0' },
            ],
            finalAnswer: 'f(x) = x⁽³⁾ + x⁽²⁾ + 2x⁽¹⁾ + 5 | Δ³f = 6, Δ⁴f = 0.',
          },
          codeBlocks: [{
            title: 'finite_diff_theorem.py',
            language: 'python',
            code: `f = lambda x: x**3 - 2*x**2 + 3*x + 5
ys = [f(x) for x in range(6)]
d = ys[:]
for order in range(1, 5):
    d = [d[i+1] - d[i] for i in range(len(d) - 1)]
    print(f"Delta^{order}:", d)
# Check factorial equality at x=3
fact_f = lambda x: x*(x-1)*(x-2) + x*(x-1) + 2*x + 5
print("Verify f(3):", f(3), "==", fact_f(3))`,
          }],
          expectedOutput: 'Delta^3: [6, 6, 6] | Delta^4: [0, 0] | Verify f(3): 23 == 23',
          vivaQuestions: [{ q: 'How do difference tables detect typos in tabulated data?', a: 'A single error amplifies across alternating binomial weights (1, −3, 3, −1) breaking constant columns.' }],
        },
        {
          id: 'p6-lab-6',
          number: 6,
          title: 'Bivariate (Bilinear) Interpolation',
          tool: 'Calculator + Python',
          aim: 'Interpolate a two-variable table $z = f(x, y)$ across a rectangular cell using two-pass bilinear interpolation.',
          theoryBrief: 'Computes normalized coordinates $(u, v) \\in [0, 1]^2$, linearly interpolating along $x$ then along $y$.',
          formulas: [{ label: 'Bilinear Formula', latex: 'f(x,y) = (1-u)(1-v)f_{00} + u(1-v)f_{10} + (1-u)vf_{01} + uv f_{11}' }],
          steps: ['Calculate $u=(x-x_0)/(x_1-x_0)$ and $v=(y-y_0)/(y_1-y_0)$.', 'Substitute into weighted 4-corner sum.'],
          workedExample: {
            problem: 'Given $f(0,0)=1, f(1,0)=3, f(0,1)=5, f(1,1)=9$, find $f(0.5, 0.25)$.',
            given: ['$u=0.5, v=0.25$'],
            steps: [
              { title: 'Pass 1 (x) & Pass 2 (y)', detail: 'Interpolate $y=0,1$ then blend at $v=0.25$.', latex: 'f(0.5,0)=2,\\; f(0.5,1)=7 \\implies f(0.5,0.25)=2 + 0.25(5) = 3.25' },
            ],
            finalAnswer: 'f(0.5, 0.25) = 3.25.',
          },
          codeBlocks: [{
            title: 'bilinear_interp.py',
            language: 'python',
            code: `def bilinear(x, y, x0, x1, y0, y1, f00, f10, f01, f11):
    u = (x - x0) / (x1 - x0)
    v = (y - y0) / (y1 - y0)
    return (1-u)*(1-v)*f00 + u*(1-v)*f10 + (1-u)*v*f01 + u*v*f11

print("f(0.5, 0.25) =", bilinear(0.5, 0.25, 0, 1, 0, 1, 1, 3, 5, 9))  # 3.25`,
          }],
          expectedOutput: 'f(0.5, 0.25) = 3.25',
          vivaQuestions: [{ q: 'Where is bilinear interpolation heavily used in IT/GIS?', a: 'Image resizing, texture mapping in graphics, and DEM elevation sampling.' }],
        },
        {
          id: 'p6-lab-7',
          number: 7,
          title: 'Hermite Interpolation',
          tool: 'Calculator + Python',
          aim: 'Construct the unique cubic Hermite polynomial matching both function values $y_i$ and derivatives $y\'_i$ at two nodes.',
          theoryBrief: 'Matches $2n+2$ conditions ($y_i, y\'_i$) yielding degree $\\le 2n+1$ with exact tangent continuity.',
          formulas: [{ label: 'Hermite Cubic Basis', latex: 'H_3(x) = h_{00}(t)y_0 + h_{10}(t)h y_0\' + h_{01}(t)y_1 + h_{11}(t)h y_1\'' }],
          steps: ['Compute $h = x_1 - x_0$ and $t = (x - x_0)/h$.', 'Evaluate Hermite basis polynomials $h_{00}=2t^3-3t^2+1$, $h_{10}=t^3-2t^2+t$, $h_{01}=-2t^3+3t^2$, $h_{11}=t^3-t^2$.', 'Combine with $y_0, y_0\', y_1, y_1\'$.'],
          workedExample: {
            problem: 'Given $y(0)=0, y\'(0)=1, y(1)=1, y\'(1)=2$, find $H_3(0.5)$.',
            given: ['$h=1, t=0.5$'],
            steps: [
              { title: 'Evaluate Cubic Basis at t=0.5', detail: '$h_{00}=0.5, h_{10}=0.125, h_{01}=0.5, h_{11}=-0.125$.', latex: 'H_3(0.5) = 0.5(0) + 0.125(1) + 0.5(1) - 0.125(2) = 0.375' },
            ],
            finalAnswer: 'H₃(0.5) = 0.375 (Polynomial: x³ − x² + x).',
          },
          codeBlocks: [{
            title: 'hermite_cubic.py',
            language: 'python',
            code: `def hermite_cubic(x, x0, x1, y0, y1, dy0, dy1):
    h = x1 - x0; t = (x - x0) / h
    h00 = 2*t**3 - 3*t**2 + 1
    h10 = t**3 - 2*t**2 + t
    h01 = -2*t**3 + 3*t**2
    h11 = t**3 - t**2
    return h00*y0 + h10*h*dy0 + h01*y1 + h11*h*dy1

print("H3(0.5) =", hermite_cubic(0.5, 0, 1, 0, 1, 1, 2))  # 0.375`,
          }],
          expectedOutput: 'H3(0.5) = 0.375',
          vivaQuestions: [{ q: 'What is the maximum degree of a Hermite polynomial through 3 nodes?', a: '2(2) + 1 = 5 (6 total conditions: 3 values + 3 derivatives).' }],
        },
        {
          id: 'p6-lab-8',
          number: 8,
          title: 'Least Square Approximation (Linear & Quadratic Fit)',
          tool: 'Calculator + Python',
          aim: 'Fit the best-fit straight line $y = a + bx$ minimizing sum of squared residuals via Normal Equations.',
          theoryBrief: 'Smooths noisy experimental observations instead of oscillating through every raw dot.',
          formulas: [{ label: 'Normal Equations', latex: 'na + b\\sum x = \\sum y, \\qquad a\\sum x + b\\sum x^2 = \\sum xy' }],
          steps: ['Sum $x, y, x^2, xy$.', 'Solve the 2×2 system for $a$ and $b$.', 'Verify predicted line passes through $(\\bar{x}, \\bar{y})$.'],
          workedExample: {
            problem: 'Fit $y = a + bx$ to $(0,1),(1,1.8),(2,3.3),(3,4.5),(4,6.3)$.',
            given: ['$n=5, \\sum x=10, \\sum y=16.9, \\sum x^2=30, \\sum xy=47.1$'],
            steps: [
              { title: 'Solve 2×2 System', detail: 'Eliminate $a$ via $(2) - 2(1)$.', latex: '10b = 13.3 \\implies b=1.33, \\quad a = (16.9 - 13.3)/5 = 0.72' },
            ],
            finalAnswer: 'y = 0.72 + 1.33x.',
          },
          codeBlocks: [{
            title: 'least_squares_fit.py',
            language: 'python',
            code: `xs = [0, 1, 2, 3, 4]
ys = [1.0, 1.8, 3.3, 4.5, 6.3]
n = len(xs)
sx, sy = sum(xs), sum(ys)
sxx = sum(x*x for x in xs)
sxy = sum(x*y for x, y in zip(xs, ys))
b = (n*sxy - sx*sy) / (n*sxx - sx*sx)
a = (sy - b*sx) / n
print(f"Best fit line: y = {a:.4f} + {b:.4f}x")  # y = 0.7200 + 1.3300x`,
          }],
          expectedOutput: 'Best fit line: y = 0.7200 + 1.3300x',
          vivaQuestions: [{ q: 'Which point does every OLS straight line pass through?', a: 'The sample centroid $(\\bar{x}, \\bar{y})$.' }],
        },
      ],
    },
    {
      moduleNumber: 2,
      title: 'Practicals on ODE Initial Value Problems (7 Experiments)',
      subtitle: 'Single-Step & Multi-Step Solvers with Python Code',
      items: [
        {
          id: 'p6-lab-9',
          number: 9,
          title: 'Taylor’s Series Method',
          tool: 'Calculator + Python',
          aim: 'Compute $y(0.1)$ and $y(0.2)$ for $y\' = x + y, y(0)=1$ using 4th-order Taylor expansion.',
          theoryBrief: 'Expands $y(x_0+h)$ using successive implicit derivatives evaluated at $(x_0, y_0)$.',
          formulas: [{ label: 'Taylor Expansion', latex: 'y(x_0+h) = y_0 + hy_0\' + \\frac{h^2}{2!}y_0\'\' + \\frac{h^3}{3!}y_0\'\'\' + \\frac{h^4}{4!}y_0^{(4)}' }],
          steps: ['Compute $y\', y\'\', y\'\'\', y^{(4)}$ at $(0, 1)$ → `1, 2, 2, 2`.', 'Substitute $h = 0.1$ and $h = 0.2$.'],
          workedExample: {
            problem: 'Find $y(0.1)$ and $y(0.2)$ for $y\'=x+y, y(0)=1$.',
            given: ['$y_0=1, y_0\'=1, y_0\'\'=y_0\'\'\'=y_0^{(4)}=2$'],
            steps: [
              { title: 'Evaluate', detail: '$y(x) = 1 + x + x^2 + x^3/3 + x^4/12$.', latex: 'y(0.1) = 1.11034, \\qquad y(0.2) = 1.24280' },
            ],
            finalAnswer: 'y(0.1) ≈ 1.1103 | y(0.2) ≈ 1.2428.',
          },
          codeBlocks: [{
            title: 'taylor_series_ivp.py',
            language: 'python',
            code: `import math
def taylor_xy(h):
    derivs = [1, 1, 2, 2, 2]  # y, y', y'', y''', y'''' at (0,1)
    return sum(derivs[k] * (h**k) / math.factorial(k) for k in range(len(derivs)))

print("y(0.1) =", round(taylor_xy(0.1), 6))  # 1.110342
print("y(0.2) =", round(taylor_xy(0.2), 6))  # 1.242800`,
          }],
          expectedOutput: 'y(0.1) = 1.110342\ny(0.2) = 1.2428',
          vivaQuestions: [{ q: 'Main limitation of Taylor’s method?', a: 'Computing analytical higher partial derivatives is tedious for complex ODEs.' }],
        },
        {
          id: 'p6-lab-10',
          number: 10,
          title: 'Lipschitz Condition & Uniqueness Verification',
          tool: 'Calculator + Python',
          aim: 'Numerically estimate the Lipschitz constant $L$ for $f(x, y) = x^2 + y^2$ on $[-1, 1]^2$ and contrast with non-Lipschitz $y^{1/3}$.',
          theoryBrief: 'If $|f(x,y_1)-f(x,y_2)| \\le L|y_1-y_2|$, Picard-Lindelöf guarantees a unique solution.',
          formulas: [{ label: 'Lipschitz Bound', latex: 'L = \\sup_{(x,y) \\in D} \\left|\\frac{\\partial f}{\\partial y}\\right|' }],
          steps: ['Sample grid points across $|x|\\le 1, |y|\\le 1$.', 'Measure maximum difference quotient $|f(x,y_1)-f(x,y_2)|/|y_1-y_2|$.', 'Confirm finite bound $L=2$ for $x^2+y^2$ vs unbounded blow-up for $y^{1/3}$.'],
          workedExample: {
            problem: 'Check Lipschitz constant $L$ for $f(x,y)=x^2+y^2$ on $|x|\\le 1, |y|\\le 1$.',
            given: ['$D: |x|\\le 1, |y|\\le 1$'],
            steps: [
              { title: 'Exact Bound', detail: '$|y_1^2 - y_2^2| = |y_1+y_2||y_1-y_2| \\le 2|y_1-y_2|$.', latex: 'L = 2, \\quad M = 2 \\implies h = \\min(1, 1/2) = 0.5' },
            ],
            finalAnswer: 'Lipschitz satisfied with L = 2; unique solution on |x| ≤ 0.5.',
          },
          codeBlocks: [{
            title: 'lipschitz_check.py',
            language: 'python',
            code: `def estimate_L(f, ys):
    max_q = 0.0
    for i in range(len(ys)):
        for j in range(i + 1, len(ys)):
            q = abs(f(0.5, ys[i]) - f(0.5, ys[j])) / abs(ys[i] - ys[j])
            max_q = max(max_q, q)
    return max_q

ys = [-1.0 + 0.05*k for k in range(41)]
print("L for x^2+y^2:", round(estimate_L(lambda x, y: x**2 + y**2, ys), 3))
small = [10**(-k) for k in range(1, 9)]
print("Ratio for y^(1/3) near 0:", round(max(abs(y**(1/3))/y for y in small), 1))`,
          }],
          expectedOutput: 'L for x^2+y^2: 1.95 (approaching 2.0) | Ratio for y^(1/3) explodes toward infinity!',
          vivaQuestions: [{ q: 'Does continuity alone guarantee uniqueness of an IVP?', a: 'No — continuity guarantees existence; Lipschitz guarantees uniqueness.' }],
        },
        {
          id: 'p6-lab-11',
          number: 11,
          title: 'Picard’s Method of Successive Approximations',
          tool: 'Calculator + Python',
          aim: 'Compute the first three Picard approximations for $y\' = x + y^2, y(0)=0$ and evaluate $y(0.2)$.',
          theoryBrief: 'Integrates $f(t, y^{(n)}(t))$ iteratively from $x_0$ to $x$, producing analytic series.',
          formulas: [{ label: 'Picard Formula', latex: 'y^{(n+1)}(x) = y_0 + \\int_{x_0}^x f(t, y^{(n)}(t))\\,dt' }],
          steps: ['Compute $y^{(1)}=x^2/2$, $y^{(2)}=x^2/2 + x^5/20$, $y^{(3)}$.', 'Evaluate at $x=0.2$ numerically (and confirm via Simpson quadrature).'],
          workedExample: {
            problem: 'Find $y(0.2)$ for $y\'=x+y^2, y(0)=0$.',
            given: ['$x_0=0, y_0=0$'],
            steps: [
              { title: 'Evaluate y⁽³⁾(0.2)', detail: '$0.2^2/2 + 0.2^5/20 + 0.2^8/160$.', latex: 'y(0.2) \\approx 0.02 + 0.000016 = 0.020016' },
            ],
            finalAnswer: 'y(0.2) ≈ 0.020016.',
          },
          codeBlocks: [{
            title: 'picard_method.py',
            language: 'python',
            code: `def y1(x): return x**2 / 2
def y2(x): return x**2 / 2 + x**5 / 20
def y3(x): return x**2 / 2 + x**5 / 20 + x**8 / 160 + x**11 / 4400

for name, fn in [("y1", y1), ("y2", y2), ("y3", y3)]:
    print(f"{name}(0.2) = {fn(0.2):.8f}")`,
          }],
          expectedOutput: 'y1(0.2) = 0.02000000\ny2(0.2) = 0.02001600\ny3(0.2) = 0.02001602',
          vivaQuestions: [{ q: 'What theorem is proved using Picard’s iterations?', a: 'The Picard–Lindelöf Existence and Uniqueness Theorem.' }],
        },
        {
          id: 'p6-lab-12',
          number: 12,
          title: 'Euler’s Method & Modified Euler’s (Heun’s) Method',
          tool: 'Calculator + Python',
          aim: 'Solve $y\' = x + y, y(0) = 1, h = 0.1$ using both Standard Euler and iterative Modified Euler (Heun).',
          theoryBrief: 'Heun’s method improves $O(h)$ Euler to $O(h^2)$ by averaging start and end slopes.',
          formulas: [{ label: 'Heun Corrector', latex: 'y_{n+1}^{(k+1)} = y_n + \\frac{h}{2}[f(x_n,y_n) + f(x_{n+1}, y_{n+1}^{(k)})]' }],
          steps: ['Run Euler steps $x=0 \\to 0.1 \\to 0.2$.', 'Run Heun predictor-corrector iterating until $|\\Delta y| < 10^{-6}$.'],
          workedExample: {
            problem: 'Compare Euler vs Heun at $x = 0.1$ ($h = 0.1$).',
            given: ['$f(x,y)=x+y, y(0)=1$'],
            steps: [
              { title: 'Compare', detail: 'Euler: `1.1000`. Heun iterates `1.1000 → 1.1100 → 1.1105 → 1.110525`.', latex: 'y_{\\text{exact}}(0.1) = 2e^{0.1} - 1.1 = 1.110342' },
            ],
            finalAnswer: 'Euler = 1.1000 | Heun = 1.1105 (Exact: 1.1103).',
          },
          codeBlocks: [{
            title: 'euler_and_heun.py',
            language: 'python',
            code: `f = lambda x, y: x + y

def euler(x0, y0, h, steps):
    x, y = x0, y0
    for _ in range(steps):
        y += h * f(x, y); x += h
    return y

def heun(x0, y0, h, steps, tol=1e-6):
    x, y = x0, y0
    for _ in range(steps):
        f0 = f(x, y)
        y_next = y + h * f0
        for _ in range(10):
            y_corr = y + 0.5 * h * (f0 + f(x + h, y_next))
            if abs(y_corr - y_next) < tol:
                y_next = y_corr; break
            y_next = y_corr
        y = y_next; x += h
    return y

print("Euler y(0.2) =", round(euler(0, 1, 0.1, 2), 6))
print("Heun  y(0.1) =", round(heun(0, 1, 0.1, 1), 6))`,
          }],
          expectedOutput: 'Euler y(0.2) = 1.22\nHeun  y(0.1) = 1.110526',
          vivaQuestions: [{ q: 'Which method cuts error 4× when $h$ is halved?', a: 'Modified Euler (Heun), because its global error is $O(h^2)$.' }],
        },
        {
          id: 'p6-lab-13',
          number: 13,
          title: 'Runge-Kutta 2nd Order (RK2) & 4th Order (RK4)',
          tool: 'Calculator + Python',
          aim: 'Implement RK2 and classical RK4 to compute $y(0.1), y(0.2), y(0.3)$ for $y\' = x + y, y(0) = 1, h = 0.1$.',
          theoryBrief: 'RK4 combines 4 weighted slope estimates ($1:2:2:1$) delivering 4th-order accuracy without symbolic derivatives.',
          formulas: [{ label: 'RK4 Update', latex: 'y_{n+1} = y_n + \\frac{1}{6}(k_1 + 2k_2 + 2k_3 + k_4)' }],
          steps: ['Compute $k_1, k_2, k_3, k_4$ keeping 6 decimals.', 'Form weighted sum divided by 6.', 'Compare against exact $2e^x - x - 1$.'],
          workedExample: {
            problem: 'Find $y(0.1)$ by RK4 for $y\'=x+y, y(0)=1, h=0.1$.',
            given: ['$h=0.1$'],
            steps: [
              { title: 'k₁..k₄', detail: '$k_1=0.1, k_2=0.11, k_3=0.1105, k_4=0.12105$.', latex: 'y(0.1) = 1 + \\frac{0.66205}{6} = 1.110342' },
            ],
            finalAnswer: 'RK4 y(0.1) = 1.110342 (matches exact to 6 decimals!).',
          },
          codeBlocks: [{
            title: 'runge_kutta_2_4.py',
            language: 'python',
            code: `import math
f = lambda x, y: x + y

def rk4_step(x, y, h):
    k1 = h * f(x, y)
    k2 = h * f(x + h/2, y + k1/2)
    k3 = h * f(x + h/2, y + k2/2)
    k4 = h * f(x + h,   y + k3)
    return y + (k1 + 2*k2 + 2*k3 + k4) / 6

x, y, h = 0.0, 1.0, 0.1
for i in range(1, 4):
    y = rk4_step(x, y, h); x += h
    exact = 2 * math.exp(x) - x - 1
    print(f"x={x:.1f} | RK4={y:.6f} | Exact={exact:.6f}")`,
          }],
          expectedOutput: 'x=0.1 | RK4=1.110342 | Exact=1.110342\nx=0.2 | RK4=1.242805 | Exact=1.242806\nx=0.3 | RK4=1.399717 | Exact=1.399718',
          vivaQuestions: [{ q: 'How does RK4 error change when step $h$ is halved?', a: 'Drops by factor $2^4 = 16\\times$.' }],
        },
        {
          id: 'p6-lab-14',
          number: 14,
          title: 'Milne’s Predictor-Corrector Method',
          tool: 'Calculator + Python',
          aim: 'Bootstrap 4 starting values using RK4 and predict/correct $y(0.4)$ using Milne’s 4th-order multi-step formulas.',
          theoryBrief: 'Uses open Newton-Cotes Predictor and Simpson’s 1/3 Corrector.',
          formulas: [{ label: 'Milne P & C', latex: 'y_4^p = y_0 + \\tfrac{4h}{3}(2f_1 - f_2 + 2f_3), \\quad y_4^c = y_2 + \\tfrac{h}{3}(f_2 + 4f_3 + f_4^p)' }],
          steps: ['Compute $y_0, y_1, y_2, y_3$ via RK4.', 'Evaluate $f_0..f_3$, run Predictor $y_4^p$, compute $f_4^p$, run Corrector $y_4^c$.'],
          workedExample: {
            problem: 'Find $y(0.4)$ for $y\'=x+y, h=0.1$.',
            given: ['$y_0=1.0000, y_1=1.1103, y_2=1.2428, y_3=1.3997$'],
            steps: [
              { title: 'Predictor & Corrector', detail: '$y_4^p = 1.5836 \\Rightarrow f_4^p = 1.9836$.', latex: 'y_4^c = 1.2428 + \\frac{0.1}{3}(1.4428 + 6.7988 + 1.9836) = 1.58364' },
            ],
            finalAnswer: 'y(0.4) ≈ 1.5836.',
          },
          codeBlocks: [{
            title: 'milne_pc.py',
            language: 'python',
            code: `f = lambda x, y: x + y
h = 0.1
xs = [0.0, 0.1, 0.2, 0.3]
ys = [1.0000, 1.1103, 1.2428, 1.3997]
fs = [f(x, y) for x, y in zip(xs, ys)]

yp = ys[0] + (4*h/3) * (2*fs[1] - fs[2] + 2*fs[3])
fp = f(0.4, yp)
yc = ys[2] + (h/3) * (fs[2] + 4*fs[3] + fp)
print(f"Predicted y(0.4) = {yp:.5f} | Corrected y(0.4) = {yc:.5f}")`,
          }],
          expectedOutput: 'Predicted y(0.4) = 1.58363 | Corrected y(0.4) = 1.58364',
          vivaQuestions: [{ q: 'What is the truncation error estimate in Milne’s method?', a: '$\\approx \\frac{1}{29}|y^{(c)} - y^{(p)}|$.' }],
        },
        {
          id: 'p6-lab-15',
          number: 15,
          title: 'Adams-Bashforth-Moulton (ABM) Predictor-Corrector Method',
          tool: 'Calculator + Python',
          aim: 'Implement the stable 4th-order ABM predictor-corrector using 4 starting values to compute $y(0.4)$.',
          theoryBrief: 'Integrates cubic backward differences across $[x_3, x_4]$; superior stability over Milne’s method.',
          formulas: [{ label: 'ABM P & C', latex: 'y_4^p = y_3 + \\tfrac{h}{24}(55f_3-59f_2+37f_1-9f_0), \\quad y_4^c = y_3 + \\tfrac{h}{24}(9f_4^p+19f_3-5f_2+f_1)' }],
          steps: ['Load 4 starting points.', 'Predict $y_4^p$, compute $f_4^p$, refine using Corrector $y_4^c$.'],
          workedExample: {
            problem: 'Find $y(0.4)$ for $y\'=x+y, h=0.1$.',
            given: ['$f_0=1.0000, f_1=1.2103, f_2=1.4428, f_3=1.6997$'],
            steps: [
              { title: 'Predictor & Corrector', detail: 'Verify weights sum to 24 in both P and C.', latex: 'y_4^p = 1.583614, \\qquad y_4^c = 1.583630' },
            ],
            finalAnswer: 'y(0.4) = 1.583630 ≈ 1.5836.',
          },
          codeBlocks: [{
            title: 'adams_bm_pc.py',
            language: 'python',
            code: `f = lambda x, y: x + y
h = 0.1
xs = [0.0, 0.1, 0.2, 0.3]
ys = [1.0000, 1.1103, 1.2428, 1.3997]
fs = [f(x, y) for x, y in zip(xs, ys)]

yp = ys[3] + (h/24) * (55*fs[3] - 59*fs[2] + 37*fs[1] - 9*fs[0])
fp = f(0.4, yp)
yc = ys[3] + (h/24) * (9*fp + 19*fs[3] - 5*fs[2] + fs[1])
print(f"ABM Predictor = {yp:.6f} | ABM Corrector = {yc:.6f}")`,
          }],
          expectedOutput: 'ABM Predictor = 1.583614 | ABM Corrector = 1.583630',
          vivaQuestions: [{ q: 'Why verify predictor/corrector coefficient sums?', a: 'Both must sum to 24 ($55-59+37-9=24$ and $9+19-5+1=24$) so constant functions integrate exactly.' }],
        },
      ],
    },
  ],
  cheatSheet: [
    { term: '6PM1 Exam Pattern', category: 'Exam', definition: 'Q1: 5 of 8 MCQs (15M: 4 Mod 1 + 4 Mod 2 × 3M) | Q2: 2 of 4 Problems (10M) | Journal (5M).' },
    { term: 'Lagrange Check', category: 'Mod 1', definition: 'Sum of all basis terms Lᵢ(x) must equal 1.' },
    { term: 'Newton DD Permanence', category: 'Mod 1', definition: 'Append extra point without recomputing previous polynomial terms.' },
    { term: 'G-N Forward vs Backward', category: 'Mod 1', definition: 'Forward: u=(x−x₀)/h near start | Backward: v=(x−xₙ)/h near end.' },
    { term: 'Fundamental Theorem', category: 'Mod 1', definition: 'Δⁿ(aₙxⁿ+...) = aₙ·n!·hⁿ; Δⁿ⁺¹ = 0.' },
    { term: 'Least Squares Normal Eqs', category: 'Mod 1', definition: 'na+bΣx=Σy and aΣx+bΣx²=Σxy.' },
    { term: 'Lipschitz Condition', category: 'Mod 2', definition: '|f(x,y₁)−f(x,y₂)| ≤ L|y₁−y₂| ⇒ unique solution.' },
    { term: 'RK4 Weights', category: 'Mod 2', definition: '(k₁ + 2k₂ + 2k₃ + k₄) / 6 — O(h⁴) global accuracy!' },
    { term: 'Milne vs ABM Error', category: 'Mod 2', definition: 'Milne: |yᶜ−yᵖ|/29 | ABM: 19|yᶜ−yᵖ|/270 (ABM more stable).' },
  ],
  quiz: [
    /* --- 12 Module 1 MCQs --- */
    { id: 'p6-q1', module: 1, question: 'Lagrange’s interpolation formula is applicable for:', options: ['Only equally spaced points', 'Only integer points', 'Both equally and unequally spaced distinct points', 'Only linear data'], correctIndex: 2, explanation: 'Lagrange works on any distinct xᵢ spacing.' },
    { id: 'p6-q2', module: 1, question: 'For $(0, 1), (1, 3), (3, 55)$, the Lagrange weight $L_1(2)$ equals:', options: ['−1/3', '1/3', '1', '2'], correctIndex: 2, explanation: 'L₁(2) = (2−0)(2−3)/((1−0)(1−3)) = −2/−2 = 1.' },
    { id: 'p6-q3', module: 1, question: 'What is the key advantage of Newton’s Divided Difference over Lagrange?', options: ['Zero division', 'Permanence property when adding new points', 'Uses only 2 points', 'No table needed'], correctIndex: 1, explanation: 'Permanence lets you append a new term without recomputing earlier terms.' },
    { id: 'p6-q4', module: 1, question: 'Given $(0,1),(1,2),(2,5),(4,17)$, the 3rd divided difference $f[0,1,2,4]$ is:', options: ['0', '1', '2', '6'], correctIndex: 0, explanation: 'Data lies on quadratic x² + 1, so all 3rd divided differences vanish.' },
    { id: 'p6-q5', module: 1, question: 'Which operator is defined as $\\nabla f(x) = f(x) - f(x - h)$?', options: ['Forward Δ', 'Backward ∇', 'Shift E', 'Average μ'], correctIndex: 1, explanation: '∇ computes the backward difference.' },
    { id: 'p6-q6', module: 1, question: 'Expressing $\\Delta^3 (2x^3 - 5x + 1)$ for $h = 1$ gives:', options: ['2', '6', '12', '0'], correctIndex: 2, explanation: 'aₙ·n!·hⁿ = 2 × 3! × 1³ = 12.' },
    { id: 'p6-q7', module: 1, question: 'In Gregory-Newton Forward Interpolation, $u = (x - x_0)/h$ equals what value when $x = 0.5, x_0 = 0, h = 0.25$?', options: ['0.5', '1.0', '2.0', '0.25'], correctIndex: 2, explanation: 'u = (0.5 − 0) / 0.25 = 2.0.' },
    { id: 'p6-q8', module: 1, question: 'Which formula should be used to interpolate $y(9.5)$ from evenly spaced $x = 2, 4, 6, 8, 10$?', options: ['G-N Forward', 'G-N Backward', 'Picard', 'Euler'], correctIndex: 1, explanation: '9.5 is near the end xₙ = 10, so G-N Backward gives v = −0.25.' },
    { id: 'p6-q9', module: 1, question: 'High-degree global polynomial interpolation can suffer wild edge oscillation known as:', options: ['Lipschitz failure', 'Runge’s phenomenon', 'Parkinson’s law', 'Over-smoothing'], correctIndex: 1, explanation: 'Piecewise splines eliminate Runge’s oscillation.' },
    { id: 'p6-q10', module: 1, question: 'Bilinear interpolation on $[0,1]^2$ with corners $(1,3,5,9)$ at $(u=0.5, v=0.5)$ gives:', options: ['3.5', '4.0', '4.5', '5.0'], correctIndex: 2, explanation: 'Average of 4 corners: (1+3+5+9)/4 = 18/4 = 4.5.' },
    { id: 'p6-q11', module: 1, question: 'A cubic Hermite polynomial on 2 nodes matches:', options: ['Values only', 'Slopes only', 'Both values and 1st derivatives at both nodes', '4th derivatives'], correctIndex: 2, explanation: '4 conditions (y₀, y₀′, y₁, y₁′) uniquely determine H₃(x).' },
    { id: 'p6-q12', module: 1, question: 'In Least Squares linear fitting $y = a + bx$, the fitted line ALWAYS passes through:', options: ['(0, 0)', '(x̄, ȳ)', '(x₀, y₀)', '(1, 1)'], correctIndex: 1, explanation: 'The first normal equation Σy = na + bΣx implies ȳ = a + bx̄.' },
    /* --- 12 Module 2 MCQs --- */
    { id: 'p6-q13', module: 2, question: 'Which single-step method requires computing explicit higher derivatives $y\'\', y\'\'\'$ analytically?', options: ['Euler', 'RK4', 'Taylor’s Series', 'Milne'], correctIndex: 2, explanation: 'Taylor’s method expands using symbolic derivatives of f(x,y).' },
    { id: 'p6-q14', module: 2, question: 'What is the Lipschitz constant $L$ for $f(x, y) = x^2 - 4y$?', options: ['1', '2', '4', '8'], correctIndex: 2, explanation: '|∂f/∂y| = |−4| = 4.' },
    { id: 'p6-q15', module: 2, question: 'For $y\' = x + y^2, y(0) = 0$, the 1st Picard approximation $y^{(1)}(x)$ is:', options: ['x', 'x²/2', 'x³/3', 'eˣ'], correctIndex: 1, explanation: '∫₀ˣ (t + 0) dt = x²/2.' },
    { id: 'p6-q16', module: 2, question: 'If $y\' = y, y(0) = 1, h = 0.2$, Standard Euler gives $y(0.2) =$:', options: ['1.02', '1.20', '1.2214', '2.00'], correctIndex: 1, explanation: 'y₁ = 1 + 0.2(1) = 1.20.' },
    { id: 'p6-q17', module: 2, question: 'Modified Euler (Heun’s) method averages which two slopes?', options: ['Two midpoints', 'Start slope and predicted end slope', 'Start and double end', 'None'], correctIndex: 1, explanation: 'Trapezoidal average of f(xₙ,yₙ) and f(xₙ₊₁, y*ₙ₊₁).' },
    { id: 'p6-q18', module: 2, question: 'How many evaluations of $f(x, y)$ are performed per step in classical RK4?', options: ['1', '2', '3', '4'], correctIndex: 3, explanation: 'RK4 evaluates k₁, k₂, k₃, and k₄ each step.' },
    { id: 'p6-q19', module: 2, question: 'RK4 reduces to which classical numerical integration rule when $f(x,y)$ depends only on $x$?', options: ['Trapezoidal', 'Simpson’s 1/3 Rule', 'Midpoint', 'Weddle'], correctIndex: 1, explanation: 'With k₂=k₃, (h/6)[f(x₀)+4f(x₀+h/2)+f(x₀+h)] is Simpson’s 1/3.' },
    { id: 'p6-q20', module: 2, question: 'What is the denominator constant in Milne’s Predictor formula $y_4^p = y_0 + (4h/?)(2f_1 - f_2 + 2f_3)$?', options: ['2', '3', '6', '24'], correctIndex: 1, explanation: 'Milne’s Predictor uses coefficient 4h/3.' },
    { id: 'p6-q21', module: 2, question: 'What is the denominator constant in the Adams-Bashforth-Moulton Predictor & Corrector?', options: ['3', '6', '12', '24'], correctIndex: 3, explanation: 'Both ABM formulas multiply by h/24.' },
    { id: 'p6-q22', module: 2, question: 'In ABM Predictor $y_4^p = y_3 + \\frac{h}{24}(55f_3 - 59f_2 + 37f_1 - 9f_0)$, the coefficient multiplying $f_2$ is:', options: ['+37', '−59', '+55', '−9'], correctIndex: 1, explanation: 'Coefficients in order (f₃, f₂, f₁, f₀) are (55, −59, 37, −9).' },
    { id: 'p6-q23', module: 2, question: 'Which factor approximates the truncation error of Milne’s Corrector?', options: ['|yᶜ − yᵖ| / 2', '|yᶜ − yᵖ| / 29', '|yᶜ − yᵖ| × 6', 'Zero'], correctIndex: 1, explanation: 'Milne error ≈ |yᶜ − yᵖ| / 29.' },
    { id: 'p6-q24', module: 2, question: 'Which Python statement avoids manual looping error when computing step $y_{n+1}$ in RK4?', options: ['k1 + k2 + k3 + k4', '(k1 + 2*k2 + 2*k3 + k4) / 6', '(k1 + 4*k2 + k4) / 3', 'k4 / 6'], correctIndex: 1, explanation: 'Matches the exact 1:2:2:1 weighted average formula.' },
  ],
};
