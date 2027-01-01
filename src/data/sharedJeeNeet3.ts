import { build } from './sharedJeeNeet1';

const phy = { neet: 'physics', 'jee-main': 'physics', 'jee-adv': 'physics' };
const chem = { neet: 'chemistry', 'jee-main': 'chemistry', 'jee-adv': 'chemistry' };

export const physicsPack3 = build('jnp3', 'science', phy, [
  ['phy.magnetism', 'Magnetic Effects of Current', [
    'Force|A moving charge feels F = qvB sin θ; a wire feels F = BIL sin θ. Magnetic force does no work.',
    'Fields|Long straight wire: μ₀I/2πr. Centre of a circular loop: μ₀I/2R. Inside a long solenoid: μ₀nI.',
    'Instruments|A galvanometer becomes an ammeter with a low shunt in parallel, and a voltmeter with a high resistance in series.',
  ], ['The work done by a magnetic force on a moving charge is:|zero|qvB|positive|negative', 'A galvanometer is converted into an ammeter by adding:|a low resistance in parallel|a high resistance in series|a capacitor in series|a high resistance in parallel', 'The field inside a long solenoid is:|μ₀nI|μ₀I/2πr|μ₀I/2R|zero']],
  ['phy.induction', 'Electromagnetic Induction and AC', [
    'Laws|Faraday: emf = −dΦ/dt. Lenz: the induced current opposes the change that causes it.',
    'AC|RMS value = peak/√2. Resonance when XL = XC, at f = 1/2π√(LC).',
    'Transformer|Vs/Vp = Ns/Np. It works only with changing current.',
  ], ['Lenz’s law follows from conservation of:|energy|charge|momentum|mass', 'The RMS value of a sine current with peak I₀ is:|I₀/√2|I₀/2|√2 I₀|I₀', 'At series LCR resonance, impedance equals:|R|zero|XL|infinity']],
  ['phy.oscillations', 'Oscillations and Waves', [
    'SHM|Acceleration is −ω²x. Spring period 2π√(m/k); simple pendulum 2π√(l/g).',
    'Waves|v = fλ. Sound is longitudinal in air and needs a medium.',
    'Effects|Superposition gives interference, beats and standing waves; the Doppler effect changes observed frequency.',
  ], ['The period of a simple pendulum depends on:|length and g|mass of the bob|material of the bob|colour of the string', 'Two tuning forks of 256 Hz and 260 Hz give beats per second:|4|2|258|516', 'Sound waves in air are:|longitudinal|transverse|electromagnetic|stationary only']],
  ['phy.modern', 'Dual Nature, Atoms and Nuclei', [
    'Photoelectric effect|hf = φ + K max. Maximum kinetic energy depends on frequency, not intensity.',
    'Atoms|Hydrogen levels: Eₙ = −13.6/n² eV.',
    'Nuclei|Radius R = R₀A^(1/3). Half-life T = 0.693/λ. Binding energy per nucleon peaks near iron.',
  ], ['The ground state energy of hydrogen is:|−13.6 eV|−3.4 eV|13.6 eV|−1.5 eV', 'Increasing light intensity above threshold increases:|the number of photoelectrons|their maximum kinetic energy|the threshold frequency|the work function', 'After two half-lives, the fraction of nuclei left is:|1/4|1/2|1/8|zero']],
  ['phy.semiconductors', 'Electronic Devices', [
    'Semiconductors|n-type has pentavalent doping and electrons as majority carriers; p-type has trivalent doping and holes.',
    'Diode|Conducts well in forward bias; used as a rectifier. A Zener diode regulates voltage.',
    'Gates|NAND and NOR are universal gates.',
  ], ['An n-type semiconductor is made by doping silicon with:|phosphorus|boron|aluminium|indium', 'A Zener diode is mainly used for:|voltage regulation|amplification|light emission|energy storage', 'Which is a universal gate?|NAND|AND|OR|NOT']],
]);

export const chemistryPack3 = build('jnc3', 'science', chem, [
  ['chem.redox-electro', 'Redox and Electrochemistry', [
    'Redox|Oxidation is loss of electrons; reduction is gain.',
    'Cells|Oxidation at the anode, reduction at the cathode. E cell = E cathode − E anode.',
    'Laws|Nernst equation gives potential away from standard conditions. Faraday: mass deposited is proportional to charge.',
  ], ['Oxidation takes place at the:|anode|cathode|salt bridge|voltmeter', 'The oxidation number of sulfur in H₂SO₄ is:|+6|+4|−2|+2', 'One faraday is about:|96500 C|9650 C|6.022 C|1.6 C']],
  ['chem.solutions', 'Solutions', [
    'Laws|Raoult’s law relates partial pressure to mole fraction; Henry’s law relates gas solubility to pressure.',
    'Colligative properties|Lowering of vapour pressure, boiling point elevation, freezing point depression and osmotic pressure depend on number of particles.',
  ], ['A colligative property depends on the:|number of solute particles|nature of the solute only|colour of the solution|shape of the container', 'Adding salt to water makes its freezing point:|fall|rise|stay the same|become 100 °C', 'The van’t Hoff factor of fully dissociated NaCl is about:|2|1|3|0.5']],
  ['chem.kinetics', 'Chemical Kinetics', [
    'Rate law|Order is found by experiment and may differ from stoichiometry.',
    'First order|k = (2.303/t) log([A]₀/[A]); half-life 0.693/k, independent of concentration.',
    'Temperature|Arrhenius: k = Ae^(−Ea/RT). A catalyst lowers activation energy.',
  ], ['The half-life of a first order reaction:|does not depend on initial concentration|doubles with concentration|halves with concentration|is zero', 'A catalyst works by:|lowering activation energy|raising ΔH|changing equilibrium constant|adding reactant', 'The unit of a first order rate constant is:|s⁻¹|mol L⁻¹ s⁻¹|L mol⁻¹ s⁻¹|mol s']],
  ['chem.biomolecules', 'Biomolecules', [
    'Carbohydrates|Glucose is an aldohexose; sucrose gives glucose and fructose.',
    'Proteins|Amino acids joined by peptide bonds; denaturation destroys higher structure but keeps the sequence.',
    'Nucleic acids|DNA has deoxyribose and thymine; RNA has ribose and uracil.',
  ], ['Amino acids in proteins are joined by:|peptide bonds|glycosidic bonds|ester bonds|ionic bonds only', 'Hydrolysis of sucrose gives:|glucose and fructose|two glucose|glucose and galactose|two fructose', 'Which base is found in RNA but not usually in DNA?|uracil|thymine|adenine|cytosine']],
]);

export const zoologyPack3 = build('jnz3', 'science', { neet: 'zoology' }, [
  ['bio.reproduction', 'Human Reproduction', [
    'Gametes|Spermatogenesis in seminiferous tubules; one primary oocyte gives one ovum.',
    'Cycle|The LH surge causes ovulation, around day 14 of a 28 day cycle; the corpus luteum secretes progesterone.',
    'Early development|Fertilisation usually in the ampulla; the blastocyst implants in the uterus.',
  ], ['Fertilisation in humans usually occurs in the:|ampulla of the fallopian tube|uterus|cervix|ovary', 'Ovulation is triggered by a surge of:|LH|insulin|progesterone only|oxytocin', 'The corpus luteum mainly secretes:|progesterone|testosterone|adrenaline|thyroxine']],
  ['bio.evolution', 'Evolution', [
    'Evidence|Homologous organs show divergent evolution; analogous organs show convergent evolution.',
    'Theories|Darwin: natural selection. De Vries: mutation.',
    'Hardy-Weinberg|p² + 2pq + q² = 1 in a population with no evolutionary forces.',
  ], ['Forelimbs of humans and whales are:|homologous organs|analogous organs|vestigial organs|unrelated', 'Natural selection was proposed by:|Darwin|Lamarck|Mendel|Pasteur', 'In Hardy-Weinberg equilibrium, the heterozygote frequency is:|2pq|p²|q²|p + q']],
]);

export const mathsJeePack3 = build('jnm3', 'maths', { 'jee-main': 'maths', 'jee-adv': 'maths' }, [
  ['math.calculus', 'Limits and Calculus', [
    'Limits|lim (sin x)/x = 1 and lim (eˣ − 1)/x = 1 as x → 0.',
    'Derivatives|xⁿ → nxⁿ⁻¹; sin x → cos x; ln x → 1/x.',
    'Integrals|∫xⁿ dx = xⁿ⁺¹/(n+1) + C for n ≠ −1; ∫dx/x = ln|x| + C.',
  ], ['The limit of (sin x)/x as x approaches 0 is:|1|0|infinity|2', 'The derivative of ln x is:|1/x|x|eˣ|ln x', 'The integral of 2x from 0 to 3 is:|9|6|3|18']],
  ['math.matrices', 'Matrices and Determinants', [
    'Rules|Matrix multiplication is not commutative in general.',
    'Determinants|For rows (a, b) and (c, d): ad − bc. A matrix has an inverse only if its determinant is not zero.',
  ], ['The determinant of the matrix with rows (1, 2) and (3, 4) is:|−2|2|10|−10', 'A square matrix has an inverse if its determinant is:|not zero|zero|negative only|one only', 'If A is 2×3 and B is 3×4, then AB is:|2×4|3×3|4×2|not defined']],
]);
