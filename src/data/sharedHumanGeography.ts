import type { ContentPack } from './contentPacks';
import type { TopicKey } from './topics';
import { pts } from './packHelpers';

// Original content on NCERT geography themes. Population figures are from Census 2011.
type Q = [question: string, correct: string, b: string, c: string, d: string];

const sets: { key: TopicKey; slug: string; title: string; points: string[]; questions: Q[] }[] = [
  {
    key: 'geo.population-urbanisation',
    slug: 'pop',
    title: 'Population, Migration and Urbanisation',
    points: [
      'Census 2011: India had about 121 crore people, a density of 382 per sq km and a literacy rate of about 73%.',
      'Uttar Pradesh was the most populous state and Sikkim the least. Bihar was the densest state and Arunachal Pradesh the least dense.',
      'Sex ratio (females per 1000 males) was 943. Kerala had the highest among states and Haryana the lowest.',
      'About 31% of people lived in urban areas. Goa was the most urbanised state and Himachal Pradesh the least.',
      'Migration has push factors (unemployment, disasters) and pull factors (jobs, education). Marriage is the largest recorded reason for female migration.',
    ],
    questions: [
      ['As per Census 2011, the population density of India (per sq km) was:', '382', '325', '412', '464'],
      ['Which state had the highest population density in Census 2011?', 'Bihar', 'West Bengal', 'Kerala', 'Uttar Pradesh'],
      ['As per Census 2011, the most urbanised state was:', 'Goa', 'Maharashtra', 'Tamil Nadu', 'Gujarat'],
      ['The largest recorded reason for female migration in India is:', 'Marriage', 'Employment', 'Education', 'Business'],
      ['A push factor for migration is:', 'Unemployment at home', 'Better schools elsewhere', 'Higher wages in cities', 'Better health care elsewhere'],
    ],
  },
  {
    key: 'geo.transport-trade',
    slug: 'trn',
    title: 'Transport and Trade',
    points: [
      'Roads carry most of the passenger and freight traffic. The Golden Quadrilateral links Delhi, Mumbai, Chennai and Kolkata.',
      'NH 44, from Srinagar to Kanniyakumari, is the longest National Highway.',
      'The first passenger train ran from Bombay to Thane in 1853.',
      'National Waterway 1 runs on the Ganga-Bhagirathi-Hooghly system from Prayagraj to Haldia.',
      'Major ports include Kandla and Mumbai on the west coast and Chennai, Visakhapatnam and Paradip on the east coast.',
    ],
    questions: [
      ['The longest National Highway of India is:', 'NH 44', 'NH 27', 'NH 48', 'NH 16'],
      ['National Waterway 1 runs between:', 'Prayagraj and Haldia', 'Sadiya and Dhubri', 'Kollam and Kottapuram', 'Kakinada and Puducherry'],
      ['Which of these is a major port on the east coast?', 'Paradip', 'Kandla', 'Mormugao', 'New Mangalore'],
      ['India’s first passenger train ran from Bombay to:', 'Thane', 'Pune', 'Surat', 'Nashik'],
      ['The Golden Quadrilateral does NOT directly link:', 'Hyderabad', 'Delhi', 'Chennai', 'Kolkata'],
    ],
  },
  {
    key: 'geo.world-regions',
    slug: 'wld',
    title: 'World Regions and Resources',
    points: [
      'Grasslands: Prairies (North America), Pampas (South America), Steppes (Eurasia), Veld (South Africa), Downs (Australia).',
      'The Persian Gulf region holds a very large share of the world’s proven oil reserves.',
      'The Democratic Republic of the Congo is the leading producer of cobalt; Chile is the leading producer of copper.',
      'The Lithium Triangle covers parts of Argentina, Bolivia and Chile.',
    ],
    questions: [
      ['The temperate grasslands of South America are called:', 'Pampas', 'Prairies', 'Veld', 'Downs'],
      ['The leading producer of cobalt is:', 'DR Congo', 'Chile', 'South Africa', 'Australia'],
      ['The Lithium Triangle includes Argentina, Bolivia and:', 'Chile', 'Peru', 'Brazil', 'Paraguay'],
      ['The leading producer of copper is:', 'Chile', 'Zambia', 'China', 'Mexico'],
      ['The Veld grasslands are found in:', 'South Africa', 'Australia', 'Canada', 'Russia'],
    ],
  },
  {
    key: 'geo.maps',
    slug: 'map',
    title: 'Maps and Locations',
    points: [
      'Straits: Hormuz (Persian Gulf to Gulf of Oman), Malacca (Andaman Sea to South China Sea), Bab-el-Mandeb (Red Sea to Gulf of Aden), Gibraltar (Atlantic to Mediterranean).',
      'The Palk Strait separates India and Sri Lanka. The Ten Degree Channel separates the Andaman and Nicobar groups.',
      'Canals: Suez links the Mediterranean and Red Seas; Panama links the Atlantic and Pacific Oceans.',
    ],
    questions: [
      ['The Strait of Hormuz connects the Persian Gulf with the:', 'Gulf of Oman', 'Red Sea', 'Gulf of Aden', 'Mediterranean Sea'],
      ['The Ten Degree Channel separates:', 'Andaman from Nicobar islands', 'India from Sri Lanka', 'Lakshadweep from Maldives', 'Minicoy from Amindivi islands'],
      ['The Bab-el-Mandeb strait links the Red Sea with the:', 'Gulf of Aden', 'Persian Gulf', 'Gulf of Kutch', 'Mediterranean Sea'],
      ['The Suez Canal links the Red Sea with the:', 'Mediterranean Sea', 'Black Sea', 'Caspian Sea', 'Atlantic Ocean'],
      ['The Strait of Malacca lies between the Malay Peninsula and:', 'Sumatra', 'Java', 'Borneo', 'Sri Lanka'],
    ],
  },
];

// The correct answer is written first above; here it is moved to a spread of positions.
const questions = sets.flatMap(({ slug, questions: list }) =>
  list.map(([text, correct, ...wrong], i) => {
    const correctIndex = (i + slug.length + slug.charCodeAt(0)) % 4;
    const options: string[] = [...wrong];
    options.splice(correctIndex, 0, correct);
    return { id: `hgeo-${slug}-${i + 1}`, text, options, correctIndex };
  }),
);

export const humanGeographyPack: ContentPack = {
  topicByExam: { 'upsc-cse': 'geography', 'ssc-cgl': 'ga', 'rrb-ntpc': 'ga-railway', nda: 'gat', cds: 'ga-defence' },
  questions,
  flashcards: sets.map((s) => ({ id: `hgeo-fc-${s.slug}`, front: s.title, back: s.points.join(' ') })),
  notes: sets.map((s) => ({ id: `hgeo-note-${s.slug}`, title: s.title, sections: [{ heading: 'Key points', body: pts(s.points) }] })),
  tags: {
    questions: Object.fromEntries(sets.flatMap((s) => s.questions.map((_, i) => [`hgeo-${s.slug}-${i + 1}`, [s.key]]))),
    flashcards: Object.fromEntries(sets.map((s) => [`hgeo-fc-${s.slug}`, [s.key]])),
    notes: Object.fromEntries(sets.map((s) => [`hgeo-note-${s.slug}`, [s.key]])),
  },
};
