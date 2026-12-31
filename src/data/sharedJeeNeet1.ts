import type { ContentPack } from './contentPacks';
import type { TopicKey } from './topics';
import { makePack } from './packMaker';
import { notesPack } from './sharedDetailedNotes1';

// Chapter: [topic, title, 'Heading|point|point' sections, 'question|correct|wrong|wrong|wrong']
type Chapter = [TopicKey, string, string[], string[]];

export function build(slug: string, category: string, topicByExam: Record<string, string>, list: Chapter[]): ContentPack {
  const split = (s: string) => s.split('|');
  const base = makePack(slug, topicByExam, list.map(([key, title, sections, questions]) => [key, title, split(sections[0]).slice(1), questions]));
  const detail = notesPack(`${slug}d`, category, list.map(([key, title, sections]) => [key, title, sections.map((s) => [split(s)[0], split(s).slice(1)] as [string, string[]])]));
  return { ...base, notes: detail.notes, tags: { ...base.tags!, notes: detail.tags!.notes } };
}

export const physicsPack1 = build('jnp', 'science', { neet: 'physics', 'jee-main': 'physics', 'jee-adv': 'physics' }, [
  ['phy.kinematics', 'Kinematics', [
    'Equations (constant acceleration)|v = u + at|s = ut + ½at²|v² = u² + 2as',
    'Graphs|Slope of position-time is velocity; slope of velocity-time is acceleration; area under velocity-time is displacement.',
    'Projectile|Horizontal velocity stays constant. Range is u² sin 2θ / g, greatest at 45° on level ground without air resistance.',
  ], [
    'A body starts from rest with acceleration 2 m/s². Distance covered in 5 s is:|25 m|10 m|50 m|20 m',
    'The slope of a velocity-time graph gives:|acceleration|displacement|speed|momentum',
    'On level ground without air resistance, range is greatest at:|45°|30°|60°|90°',
  ]],
  ['phy.laws-of-motion', 'Laws of Motion', [
    'Laws|A body keeps its state without a net force. F = dp/dt, which is ma for constant mass. Forces come in equal and opposite pairs on different bodies.',
    'Friction|Static friction adjusts up to μsN. Kinetic friction is μkN.',
    'Momentum|Impulse equals change in momentum. Momentum is conserved when net external force is zero.',
  ], [
    'The force needed to give 5 kg an acceleration of 2 m/s² is:|10 N|2.5 N|7 N|20 N',
    'Impulse is equal to the change in:|momentum|kinetic energy|velocity|force',
    'Action and reaction forces act on:|different bodies|the same body|only moving bodies|only bodies at rest',
  ]],
  ['phy.work-energy', 'Work, Energy and Power', [
    'Core ideas|Work W = Fs cos θ. Kinetic energy ½mv². Potential energy mgh near the surface. KE = p²/2m.',
    'Theorem and power|Net work equals change in kinetic energy. Power is work per unit time; 1 kWh = 3.6 × 10⁶ J.',
  ], [
    'The kinetic energy of a 2 kg body moving at 3 m/s is:|9 J|6 J|18 J|3 J',
    'The work done by a centripetal force in uniform circular motion is:|zero|positive|negative|infinite',
    'If momentum is doubled, kinetic energy becomes:|four times|double|half|unchanged',
  ]],
  ['phy.current-electricity', 'Current Electricity', [
    'Basics|I = Q/t. Ohm’s law V = IR. R = ρl/A.',
    'Circuits|Series resistances add. In parallel, reciprocals add.|Kirchhoff’s junction rule conserves charge; the loop rule conserves energy.',
    'Power|P = VI = I²R = V²/R.',
  ], [
    'Two 6 Ω resistors in parallel give:|3 Ω|12 Ω|6 Ω|1.5 Ω',
    'A 100 W bulb rated at 200 V has resistance:|400 Ω|200 Ω|2 Ω|100 Ω',
    'Kirchhoff’s junction rule is based on conservation of:|charge|energy|momentum|mass',
  ]],
  ['phy.optics', 'Optics', [
    'Mirrors and lenses|For a spherical mirror f = R/2. Lens power in dioptres is 1/f with f in metres.',
    'Refraction|n1 sin i = n2 sin r. Total internal reflection needs denser to rarer and i above the critical angle.',
    'Wave optics|Interference and diffraction show the wave nature of light; polarisation shows it is transverse.',
  ], [
    'The power of a convex lens of focal length 50 cm is:|2 D|0.5 D|5 D|50 D',
    'A mirror with radius of curvature 30 cm has focal length:|15 cm|30 cm|60 cm|10 cm',
    'Polarisation shows that light waves are:|transverse|longitudinal|mechanical|stationary',
  ]],
]);

export const chemistryPack1 = build('jnc', 'science', { neet: 'chemistry', 'jee-main': 'chemistry', 'jee-adv': 'chemistry' }, [
  ['chem.basic-concepts', 'Basic Concepts of Chemistry', [
    'Mole|One mole has 6.022 × 10²³ entities. Moles = mass / molar mass.',
    'Concentration|Molarity: moles per litre of solution. Molality: moles per kg of solvent.',
    'Stoichiometry|Balance the equation first; the limiting reagent decides the yield.',
  ], [
    'The number of moles in 36 g of water is:|2|1|18|0.5',
    '4 g of NaOH in 500 mL of solution has molarity:|0.2 M|0.1 M|0.4 M|2 M',
    'Which concentration term does not change with temperature?|Molality|Molarity|Normality|Volume percent',
  ]],
  ['chem.atomic-structure', 'Atomic Structure', [
    'Quantum numbers|n (shell), l (0 to n−1), ml (−l to +l), ms (±½).',
    'Filling rules|Aufbau, Pauli exclusion and Hund’s rule. Chromium is [Ar] 3d⁵ 4s¹.',
    'Models|Bohr explains the hydrogen spectrum. de Broglie: λ = h/mv. Heisenberg limits position and momentum together.',
  ], [
    'The maximum number of electrons in the n = 3 shell is:|18|8|32|9',
    'Which value of l is not allowed for n = 3?|3|0|1|2',
    'No two electrons in an atom have the same four quantum numbers. This is:|Pauli’s principle|Hund’s rule|Aufbau principle|Heisenberg’s principle',
  ]],
  ['chem.bonding', 'Chemical Bonding', [
    'Bond types|Ionic (transfer), covalent (sharing), coordinate and hydrogen bonds.',
    'Shapes (VSEPR)|CH₄ tetrahedral, NH₃ pyramidal, H₂O bent, CO₂ linear, BF₃ trigonal planar.',
    'Orbitals|Bond order = half of (bonding − antibonding electrons). O₂ is paramagnetic.',
  ], [
    'The shape of methane is:|tetrahedral|square planar|linear|pyramidal',
    'The hybridisation of carbon in CO₂ is:|sp|sp²|sp³|dsp²',
    'Which molecule is paramagnetic?|O₂|N₂|H₂|F₂',
  ]],
]);

export const biologyPack1 = build('jnb', 'science', { neet: 'botany' }, [
  ['bio.cell', 'Cell: Structure and Function', [
    'Types|Prokaryotes lack a membrane-bound nucleus and have 70S ribosomes. Eukaryotes have organelles.',
    'Organelles|Mitochondria make ATP; chloroplasts photosynthesise; Golgi packages; lysosomes digest.',
    'Membrane|Fluid mosaic model (Singer and Nicolson, 1972).',
  ], [
    'Ribosomes in prokaryotes are:|70S|80S|60S|40S',
    'Hydrolytic enzymes are mainly found in:|lysosomes|ribosomes|centrioles|nucleoli',
    'The fluid mosaic model was proposed by:|Singer and Nicolson|Watson and Crick|Schleiden and Schwann|Robert Hooke',
  ]],
  ['bio.photosynthesis', 'Photosynthesis', [
    'Light reaction|In thylakoids; water is split, releasing oxygen and making ATP and NADPH.',
    'Calvin cycle|In the stroma; RuBisCO fixes CO₂. The first stable product in C3 plants is 3-PGA.',
    'C4 plants|First product is oxaloacetic acid; Kranz anatomy reduces photorespiration.',
  ], [
    'The oxygen released in photosynthesis comes from:|water|carbon dioxide|glucose|chlorophyll',
    'The Calvin cycle takes place in the:|stroma|thylakoid lumen|cytoplasm|mitochondrial matrix',
    'The first stable product in C4 plants is:|oxaloacetic acid|3-PGA|pyruvate|RuBP',
  ]],
  ['bio.inheritance', 'Principles of Inheritance', [
    'Mendel|Dominance, segregation and independent assortment.|F2 ratios: monohybrid 3:1; dihybrid 9:3:3:1.',
    'Beyond Mendel|Incomplete dominance (snapdragon, 1:2:1), codominance (AB blood group), linkage.',
  ], [
    'The F2 phenotypic ratio of a monohybrid cross with complete dominance is:|3:1|1:2:1|9:3:3:1|1:1',
    'AB blood group is an example of:|codominance|incomplete dominance|linkage|mutation',
    'The number of chromosomes in a normal human body cell is:|46|23|48|44',
  ]],
]);

export const zoologyPack0 = build('jnz0', 'science', { neet: 'zoology' }, [
  ['bio.circulation', 'Body Fluids and Circulation', [
    'Blood|Plasma, RBCs, WBCs and platelets. O negative red cells are used as the universal donor.',
    'Heart|Four chambers. The SA node is the pacemaker. Double circulation: pulmonary and systemic.',
  ], [
    'The pacemaker of the human heart is the:|SA node|AV node|bundle of His|Purkinje fibres',
    'Oxygenated blood is pumped into the aorta by the:|left ventricle|right ventricle|left atrium|right atrium',
    'Which cells help in blood clotting?|Platelets|RBCs|Lymphocytes|Neurons',
  ]],
]);

export const mathsJeePack1 = build('jnm', 'maths', { 'jee-main': 'maths', 'jee-adv': 'maths' }, [
  ['math.quadratic', 'Complex Numbers and Quadratics', [
    'Quadratics|Roots of ax² + bx + c: sum −b/a, product c/a. Discriminant b² − 4ac decides their nature.',
    'Complex numbers|i² = −1. |a + ib| = √(a² + b²). Conjugate is a − ib.',
  ], [
    'The sum of the roots of x² − 5x + 6 = 0 is:|5|6|−5|1',
    'The modulus of 3 + 4i is:|5|7|1|25',
    'If the discriminant is negative, a quadratic with real coefficients has:|no real roots|two equal roots|two distinct real roots|one real root only',
  ]],
  ['math.trigonometry', 'Trigonometry', [
    'Identities|sin²θ + cos²θ = 1; 1 + tan²θ = sec²θ.|sin 2θ = 2 sin θ cos θ; cos 2θ = cos²θ − sin²θ.',
    'Periods|sin and cos: 2π; tan: π.',
  ], [
    'The period of tan x is:|π|2π|π/2|4π',
    'The value of cos 60° is:|1/2|√3/2|1|0',
    '1 + tan²θ equals:|sec²θ|cosec²θ|cot²θ|cos²θ',
  ]],
]);
