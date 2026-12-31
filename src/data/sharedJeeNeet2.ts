import { build } from './sharedJeeNeet1';

const all = { neet: 'physics', 'jee-main': 'physics', 'jee-adv': 'physics' };
const chem = { neet: 'chemistry', 'jee-main': 'chemistry', 'jee-adv': 'chemistry' };

export const physicsPack2 = build('jnp2', 'science', all, [
  ['phy.units', 'Units and Measurements', [
    'SI base units|metre, kilogram, second, ampere, kelvin, mole, candela.',
    'Dimensions|Force [MLT⁻²], energy [ML²T⁻²]. Both sides of an equation must match.',
    'Errors|In products and quotients, relative errors add.',
  ], ['The dimensions of force are:|[MLT⁻²]|[ML²T⁻²]|[MLT⁻¹]|[ML⁻¹T⁻²]', 'The number of significant figures in 0.00250 is:|3|2|5|6', 'A light year is a unit of:|distance|time|speed|intensity']],
  ['phy.rotation', 'Rotational Motion', [
    'Core ideas|Torque τ = Iα. Angular momentum L = Iω, conserved when net external torque is zero.',
    'Moment of inertia|About the central axis: ring MR², disc ½MR².',
  ], ['The moment of inertia of a ring about its central axis is:|MR²|½MR²|⅖MR²|⅔MR²', 'Angular momentum is conserved when net external:|torque is zero|force is zero|work is zero|power is zero', 'The rotational analogue of mass is:|moment of inertia|torque|angular velocity|angular momentum']],
  ['phy.gravitation', 'Gravitation', [
    'Law and field|F = Gm₁m₂/r². At the surface g = GM/R².',
    'Orbits|Kepler: elliptical orbits, equal areas in equal times, T² ∝ a³. Escape speed from Earth is about 11.2 km/s.',
  ], ['Escape speed from Earth is about:|11.2 km/s|7.9 km/s|3 km/s|30 km/s', 'Kepler’s second law follows from conservation of:|angular momentum|energy|mass|charge', 'If the distance between two masses doubles, the force becomes:|one fourth|half|double|four times']],
  ['phy.thermodynamics', 'Thermodynamics', [
    'First law|ΔU = Q − W, with W the work done by the system.',
    'Processes|Isothermal: constant T. Adiabatic: Q = 0. Isochoric: W = 0.',
    'Engines|Carnot efficiency = 1 − Tc/Th, in kelvin.',
  ], ['In an adiabatic process:|no heat is exchanged|temperature is constant|volume is constant|no work is done', 'A Carnot engine between 600 K and 300 K has efficiency:|50%|25%|100%|75%', 'In an isothermal change of an ideal gas, internal energy:|stays the same|rises|falls|becomes zero']],
  ['phy.electrostatics', 'Electrostatics', [
    'Law and field|Coulomb force is kq₁q₂/r². Field inside a conductor in equilibrium is zero.',
    'Capacitance|C = Q/V; parallel plates ε₀A/d. Parallel capacitances add.',
  ], ['The SI unit of capacitance is:|farad|henry|coulomb|tesla', 'The electric field inside a charged conductor in equilibrium is:|zero|maximum|uniform and non-zero|infinite', 'Two 4 µF capacitors in parallel give:|8 µF|2 µF|4 µF|16 µF']],
]);

export const chemistryPack2 = build('jnc2', 'science', chem, [
  ['chem.periodic-table', 'Periodicity', [
    'Modern law|Properties are periodic functions of atomic number.',
    'Trends|Across a period radius falls and ionisation enthalpy generally rises. Down a group radius rises.',
  ], ['The most electronegative element is:|fluorine|oxygen|chlorine|nitrogen', 'Across a period, atomic radius generally:|decreases|increases|stays the same|doubles', 'The modern periodic law is based on:|atomic number|atomic mass|neutron number|density']],
  ['chem.equilibrium', 'Equilibrium', [
    'Constant|K depends on temperature. A catalyst speeds both directions and leaves K unchanged.',
    'Le Chatelier|A system shifts to oppose a change in concentration, pressure or temperature.',
    'Ionic|pH = −log[H⁺]; at 25 °C, pH + pOH = 14.',
  ], ['The pH of 0.001 M HCl is:|3|1|11|7', 'A catalyst changes:|the rate of reaching equilibrium|the equilibrium constant|the enthalpy change|the yield at equilibrium', 'Heating an exothermic reaction at equilibrium shifts it:|backward|forward|neither way|to completion']],
  ['chem.organic-basics', 'Basic Organic Chemistry', [
    'Series|A homologous series differs by CH₂. Alkanes are CₙH₂ₙ₊₂.',
    'Effects|Inductive, resonance and hyperconjugation explain stability.',
  ], ['The general formula of alkanes is:|CₙH₂ₙ₊₂|CₙH₂ₙ|CₙH₂ₙ₋₂|CₙHₙ', 'The IUPAC name of CH₃CH₂OH is:|ethanol|methanol|ethanal|ethanoic acid', 'Which is the most stable carbocation?|tertiary|secondary|primary|methyl']],
]);

export const botanyPack2 = build('jnb2', 'science', { neet: 'botany' }, [
  ['bio.cell-division', 'Cell Cycle and Division', [
    'Cycle|G1, S (DNA replication), G2, then M.',
    'Division|Mitosis gives two identical cells. Meiosis gives four haploid cells; crossing over occurs in pachytene.',
  ], ['DNA replicates in the:|S phase|G1 phase|G2 phase|M phase', 'Crossing over occurs during:|pachytene|leptotene|diakinesis|anaphase I', 'Meiosis of one diploid cell produces:|four haploid cells|two diploid cells|four diploid cells|two haploid cells']],
  ['bio.molecular-inheritance', 'Molecular Basis of Inheritance', [
    'DNA|Double helix; A pairs with T, G with C. Replication is semi-conservative.',
    'Expression|Transcription makes RNA; translation makes protein. AUG is the start codon. Lac operon: Jacob and Monod.',
  ], ['In DNA, adenine pairs with:|thymine|cytosine|guanine|uracil', 'The usual start codon is:|AUG|UAA|UAG|UGA', 'Making RNA from a DNA template is called:|transcription|translation|replication|transduction']],
]);

export const zoologyPack2 = build('jnz2', 'science', { neet: 'zoology' }, [
  ['bio.digestion', 'Digestion and Absorption', [
    'Enzymes|Salivary amylase, pepsin in the stomach, pancreatic enzymes in the small intestine.',
    'Absorption|Bile emulsifies fats. Villi increase the surface area.',
  ], ['Bile is produced by the:|liver|gall bladder|pancreas|stomach', 'Pepsin digests:|proteins|starch|fats|cellulose', 'Most absorption of nutrients occurs in the:|small intestine|stomach|large intestine|oesophagus']],
  ['bio.breathing', 'Breathing and Gas Exchange', [
    'Exchange|Gases diffuse across alveoli along partial pressure gradients.',
    'Transport|Most oxygen travels on haemoglobin; most CO₂ as bicarbonate.',
  ], ['Gas exchange in the lungs occurs in the:|alveoli|bronchi|trachea|larynx', 'Most carbon dioxide in blood is carried as:|bicarbonate|dissolved gas|carbaminohaemoglobin|carbon monoxide', 'The main muscle of breathing is the:|diaphragm|biceps|heart muscle|trapezius']],
]);

export const mathsJeePack2 = build('jnm2', 'maths', { 'jee-main': 'maths', 'jee-adv': 'maths' }, [
  ['math.sequences', 'Sequences and Series', [
    'AP|nth term a + (n−1)d; sum n/2 [2a + (n−1)d].',
    'GP|nth term arⁿ⁻¹; infinite sum a/(1−r) when |r| < 1.',
  ], ['The 10th term of 2, 5, 8, … is:|29|32|26|30', 'The sum 1 + ½ + ¼ + … equals:|2|1|1.5|infinity', 'The geometric mean of 4 and 9 is:|6|6.5|36|5']],
  ['math.probability', 'Probability and Statistics', [
    'Rules|P(A or B) = P(A) + P(B) − P(A and B). Independent events multiply.',
    'Statistics|Mean, median, mode; variance is the mean squared deviation.',
  ], ['The probability of two heads in two fair coin tosses is:|1/4|1/2|1/3|3/4', 'The probability of an even number on a fair die is:|1/2|1/3|1/6|2/3', 'The mean of 2, 4, 6, 8 is:|5|4|6|20']],
]);
