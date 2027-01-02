// In each group, ';;' separates one formula or rule from the next.
export type Sheet = { title: string; groups: [heading: string, lines: string][] };

export const sheets: Record<string, Sheet> = {
  maths: {
    title: 'Maths formulas',
    groups: [
      ['Algebra', '(a ± b)² = a² ± 2ab + b²;;a² − b² = (a − b)(a + b);;a³ ± b³ = (a ± b)(a² ∓ ab + b²);;(a + b + c)² = a² + b² + c² + 2(ab + bc + ca);;Quadratic roots: x = (−b ± √(b² − 4ac)) / 2a'],
      ['Indices and logarithms', 'aᵐ × aⁿ = aᵐ⁺ⁿ;;(aᵐ)ⁿ = aᵐⁿ;;log(mn) = log m + log n;;log(m/n) = log m − log n;;log mⁿ = n log m'],
      ['Series and counting', 'AP: aₙ = a + (n−1)d, Sₙ = n/2 [2a + (n−1)d];;GP: aₙ = arⁿ⁻¹, Sₙ = a(rⁿ−1)/(r−1);;Σn² = n(n+1)(2n+1)/6;;Σn³ = [n(n+1)/2]²;;nPr = n!/(n−r)!;;nCr = n!/(r!(n−r)!)'],
      ['Trigonometry', 'sin²θ + cos²θ = 1;;1 + tan²θ = sec²θ;;1 + cot²θ = cosec²θ;;sin(A ± B) = sin A cos B ± cos A sin B;;cos(A ± B) = cos A cos B ∓ sin A sin B;;sin 2θ = 2 sin θ cos θ;;cos 2θ = 1 − 2 sin²θ;;a/sin A = b/sin B = c/sin C;;c² = a² + b² − 2ab cos C'],
      ['Coordinate geometry', 'Distance: √((x₂−x₁)² + (y₂−y₁)²);;Slope: (y₂−y₁)/(x₂−x₁);;Line: y = mx + c;;Circle: (x−h)² + (y−k)² = r²;;Parabola y² = 4ax: focus (a, 0);;Ellipse: x²/a² + y²/b² = 1'],
      ['Calculus', 'd(xⁿ)/dx = nxⁿ⁻¹;;d(sin x)/dx = cos x;;d(cos x)/dx = −sin x;;d(eˣ)/dx = eˣ;;d(ln x)/dx = 1/x;;(uv)′ = u′v + uv′;;(u/v)′ = (u′v − uv′)/v²;;∫xⁿ dx = xⁿ⁺¹/(n+1) + C (n ≠ −1);;∫eˣ dx = eˣ + C'],
      ['Mensuration', 'Circle: area πr², circumference 2πr;;Triangle (Heron): √(s(s−a)(s−b)(s−c));;Cylinder: volume πr²h, curved area 2πrh;;Cone: volume ⅓πr²h, curved area πrl;;Sphere: volume 4⁄3 πr³, area 4πr²;;Cuboid: volume lbh, area 2(lb + bh + hl)'],
    ],
  },
  physics: {
    title: 'Physics formulas',
    groups: [
      ['Mechanics', 'v = u + at;;s = ut + ½at²;;v² = u² + 2as;;F = ma;;KE = ½mv², PE = mgh;;p = mv;;Centripetal force mv²/r;;F = Gm₁m₂/r²'],
      ['Heat and waves', 'ΔU = Q − W;;PV = nRT;;Carnot η = 1 − Tc/Th;;v = fλ;;Pendulum T = 2π√(l/g)'],
      ['Electricity and magnetism', 'V = IR;;P = VI = I²R;;F = kq₁q₂/r²;;C = Q/V, energy ½CV²;;F = qvB sin θ;;emf = −dΦ/dt'],
      ['Optics and modern', '1/f = 1/v + 1/u (mirror);;1/f = 1/v − 1/u (thin lens);;n₁ sin i = n₂ sin r;;E = hf;;E = mc²;;λ = h/mv'],
    ],
  },
  chemistry: {
    title: 'Chemistry formulas',
    groups: [
      ['Mole concept', 'Moles = mass / molar mass;;1 mol = 6.022 × 10²³ particles;;Molarity = moles / litres of solution;;Molality = moles / kg of solvent'],
      ['Gases and heat', 'PV = nRT;;ΔG = ΔH − TΔS;;ΔH = ΔU + ΔnRT'],
      ['Equilibrium and rate', 'pH = −log[H⁺];;pH + pOH = 14 at 25 °C;;First order t½ = 0.693/k;;k = Ae^(−Ea/RT)'],
      ['Electrochemistry', 'E cell = E cathode − E anode;;ΔG° = −nFE°;;E = E° − (0.0591/n) log Q at 25 °C'],
    ],
  },
  aptitude: {
    title: 'Aptitude and reasoning shortcuts',
    groups: [
      ['Percentage and money', 'Percentage change = change / original × 100;;Profit % = profit / cost price × 100;;Discount % = discount / marked price × 100;;SI = PRT/100;;CI amount = P(1 + r/100)ⁿ;;Successive changes a% and b%: a + b + ab/100'],
      ['Time, work and speed', 'Speed = distance / time;;km/h to m/s: × 5/18;;Equal distances at x and y: average speed 2xy/(x+y);;A takes a days, B takes b days: together ab/(a+b);;Train past a pole: time = length / speed'],
      ['Ratio and average', 'Average = sum / count;;Alligation: cheaper : dearer = (d − m) : (m − c);;HCF × LCM = product of two numbers'],
      ['Reasoning', 'A = 1, B = 2 … Z = 26; opposite letters add to 27;;Row total = left position + right position − 1;;Right of north is east; right of east is south;;Same day repeats every 7 days; odd days = total days mod 7;;Clock angle = |30H − 5.5M| degrees'],
    ],
  },
};
