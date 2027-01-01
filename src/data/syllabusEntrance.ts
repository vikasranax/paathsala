import { stage, subject } from './syllabusTypes';
import type { ExamSyllabus, ItemInput } from './syllabusTypes';

const physics: ItemInput[] = [
  ['Units and measurements', 'phy.units'],
  ['Kinematics', 'phy.kinematics'],
  ['Laws of motion', 'phy.laws-of-motion'],
  ['Work, energy and power', 'phy.work-energy'],
  ['Rotational motion', 'phy.rotation'],
  ['Gravitation', 'phy.gravitation'],
  'Properties of solids and liquids',
  ['Thermodynamics', 'phy.thermodynamics'],
  'Kinetic theory of gases',
  ['Oscillations and waves', 'phy.oscillations'],
  ['Electrostatics', 'phy.electrostatics'],
  ['Current electricity', 'phy.current-electricity'],
  ['Magnetic effects of current and magnetism', 'phy.magnetism'],
  ['Electromagnetic induction and AC', 'phy.induction'],
  'Electromagnetic waves',
  ['Optics', 'phy.optics'],
  ['Dual nature of matter and radiation', 'phy.modern'],
  ['Atoms and nuclei', 'phy.modern'],
  ['Electronic devices', 'phy.semiconductors'],
];

const chemPhysical: ItemInput[] = [
  ['Some basic concepts of chemistry', 'chem.basic-concepts'],
  ['Atomic structure', 'chem.atomic-structure'],
  ['Chemical bonding and molecular structure', 'chem.bonding'],
  'States of matter and thermodynamics',
  ['Equilibrium', 'chem.equilibrium'],
  ['Redox reactions', 'chem.redox-electro'],
  ['Solutions', 'chem.solutions'],
  ['Electrochemistry', 'chem.redox-electro'],
  ['Chemical kinetics', 'chem.kinetics'],
];

const chemInorganic: ItemInput[] = [
  ['Periodic table and periodicity', 'chem.periodic-table'],
  's-block and p-block elements',
  'd- and f-block elements',
  'Coordination compounds',
  'Environmental chemistry',
];

const chemOrganic: ItemInput[] = [
  ['Basic principles of organic chemistry', 'chem.organic-basics'],
  'Hydrocarbons',
  'Haloalkanes and haloarenes',
  'Alcohols, phenols and ethers',
  'Aldehydes, ketones and carboxylic acids',
  'Amines',
  ['Biomolecules', 'chem.biomolecules'],
  'Polymers and chemistry in everyday life',
];

const maths: ItemInput[] = [
  'Sets, relations and functions',
  ['Complex numbers and quadratic equations', 'math.quadratic'],
  ['Matrices and determinants', 'math.matrices'],
  'Permutations and combinations',
  'Binomial theorem',
  ['Sequences and series', 'math.sequences'],
  ['Limits, continuity and differentiability', 'math.calculus'],
  ['Integral calculus', 'math.calculus'],
  'Differential equations',
  'Coordinate geometry: straight lines and conics',
  'Three-dimensional geometry',
  'Vector algebra',
  ['Statistics and probability', 'math.probability'],
  ['Trigonometry', 'math.trigonometry'],
];

export const neetSyllabus: ExamSyllabus = {
  note: 'NEET chapters are notified each year by the NMC and NTA. These are the commonly followed Class 11 and 12 units. Confirm against the current NTA information bulletin.',
  stages: [
    stage('neet-ug', 'NEET UG', '180 compulsory MCQs · 720 marks · 3 hours · +4 / −1 · Physics 45, Chemistry 45, Biology 90', [
      subject('neet-phy', 'Physics', physics),
      subject('neet-chem-p', 'Chemistry: Physical', chemPhysical),
      subject('neet-chem-i', 'Chemistry: Inorganic', chemInorganic),
      subject('neet-chem-o', 'Chemistry: Organic', chemOrganic),
      subject('neet-bot', 'Biology: Botany', [
        'Diversity of living world',
        ['Plant kingdom', 'bio.plant-kingdom'],
        ['Morphology of flowering plants', 'bio.morphology'],
        ['Anatomy of flowering plants', 'bio.anatomy'],
        ['Cell: structure and function', 'bio.cell'],
        ['Cell cycle and division', 'bio.cell-division'],
        ['Photosynthesis', 'bio.photosynthesis'],
        ['Respiration in plants', 'bio.plant-respiration'],
        ['Plant growth and development', 'bio.plant-growth'],
        'Transport and mineral nutrition',
        ['Sexual reproduction in flowering plants', 'bio.plant-reproduction'],
        ['Principles of inheritance', 'bio.inheritance'],
        ['Molecular basis of inheritance', 'bio.molecular-inheritance'],
        ['Biotechnology: principles and applications', 'bio.biotechnology'],
        'Organisms and populations',
        'Ecosystem and biodiversity',
      ]),
      subject('neet-zoo', 'Biology: Zoology', [
        ['Animal kingdom', 'bio.animal-kingdom'],
        'Structural organisation in animals',
        ['Biomolecules', 'chem.biomolecules'],
        ['Digestion and absorption', 'bio.digestion'],
        ['Breathing and gas exchange', 'bio.breathing'],
        ['Body fluids and circulation', 'bio.circulation'],
        ['Excretory products', 'bio.excretion'],
        ['Locomotion and movement', 'bio.locomotion'],
        ['Neural control and coordination', 'bio.neural'],
        ['Chemical coordination', 'bio.hormones'],
        ['Human reproduction', 'bio.reproduction'],
        'Reproductive health',
        ['Evolution', 'bio.evolution'],
        ['Human health and disease', 'bio.health-disease'],
        'Microbes in human welfare',
      ]),
    ]),
  ],
};

export const jeeMainSyllabus: ExamSyllabus = {
  note: 'JEE Main topics follow the NTA syllabus for Class 11 and 12 and can change by session. Confirm against the current NTA bulletin.',
  stages: [
    stage('jeem-p1', 'Paper 1 (B.E./B.Tech.)', '75 questions · 300 marks · 3 hours · 25 per subject (20 MCQs and 5 numerical) · +4 / −1 for MCQs · check the NTA bulletin for the numerical-question rule', [
      subject('jeem-phy', 'Physics', [...physics, 'Experimental skills']),
      subject('jeem-chem-p', 'Chemistry: Physical', chemPhysical),
      subject('jeem-chem-i', 'Chemistry: Inorganic', chemInorganic),
      subject('jeem-chem-o', 'Chemistry: Organic', chemOrganic),
      subject('jeem-math', 'Mathematics', maths),
    ]),
  ],
};

export const jeeAdvancedSyllabus: ExamSyllabus = {
  note: 'The JEE Advanced paper pattern and marking change every year. Use the official brochure from the organising IIT as the final reference.',
  stages: [
    stage('jeea-main', 'Paper 1 and Paper 2', 'Two papers of 3 hours each · question types and marking vary by year', [
      subject('jeea-phy', 'Physics', [
        ['Mechanics', 'phy.kinematics', 'phy.laws-of-motion', 'phy.work-energy'],
        ['Thermal physics', 'phy.thermodynamics'],
        ['Electricity and magnetism', 'phy.current-electricity'],
        ['Optics', 'phy.optics'],
        ['Modern physics', 'phy.modern'],
        'Experimental physics',
      ]),
      subject('jeea-chem', 'Chemistry', [
        ['Physical chemistry', 'chem.basic-concepts', 'chem.atomic-structure'],
        ['Inorganic chemistry', 'chem.bonding'],
        'Organic chemistry',
      ]),
      subject('jeea-math', 'Mathematics', [
        ['Algebra', 'math.quadratic'],
        ['Trigonometry', 'math.trigonometry'],
        'Analytical geometry',
        ['Differential calculus', 'math.calculus'],
        ['Integral calculus', 'math.calculus'],
        'Vectors',
        ['Probability and statistics', 'math.probability'],
      ]),
    ]),
  ],
};
