import { makePack } from './packMaker';

// Current affairs checked in December 2026. Review every few months.
// Sources: pib.gov.in/unionbudget/2026, pmindia.gov.in (BRICS New Delhi Declaration),
// globalhungerindex.org/India.html, nobelprize.org, unfccc.int
export const current2026Pack = makePack('ca26', { 'ssc-cgl': 'ga', 'rrb-ntpc': 'ga-railway', 'ibps-po': 'ga-banking', 'sbi-po': 'ga-banking', nda: 'gat', cds: 'ga-defence' }, [
  ['ca.national', 'National 2026', [
    'The Union Budget 2026-27 was presented on 1 February 2026.',
    'The 16th Finance Commission kept the states’ share of the divisible tax pool at 41%.',
    'The Income Tax Act, 2025 came into effect on 1 April 2026.',
  ], [
    'The 16th Finance Commission set the states’ share of the divisible pool at:|41%|42%|32%|50%',
    'The Income Tax Act, 2025 came into effect from:|1 April 2026|1 January 2026|1 April 2025|1 July 2026',
    'The Union Budget 2026-27 was presented on:|1 February 2026|28 February 2026|1 April 2026|31 January 2026',
  ]],
  ['ca.international', 'International 2026', [
    'India hosted the 18th BRICS Summit in New Delhi on 12-13 September 2026. China chairs in 2027.',
    'COP31 in Antalya, Türkiye (November 2026) ended without an agreed cover decision.',
    'The US hosted the G20 Summit in Miami on 14-15 December 2026. The UK holds the 2027 presidency.',
  ], [
    'The 18th BRICS Summit was held in:|New Delhi|Kazan|Rio de Janeiro|Johannesburg',
    'COP31 was held in:|Antalya|Belém|Baku|Dubai',
    'The G20 presidency for 2027 is held by:|United Kingdom|United States|South Africa|Brazil',
    'The BRICS chair for 2027 is:|China|Russia|Brazil|Egypt',
  ]],
  ['ca.schemes-reports', 'Schemes 2026', [
    'The VB-G RAM G Act, 2025 replaced MGNREGA from 1 July 2026.',
    'It provides for 125 days of work a year, against 100 under MGNREGA.',
    'For most states, the cost is shared 60:40 between the Union and the state.',
  ], [
    'VB-G RAM G replaced which law?|MGNREGA|National Food Security Act|Right to Education Act|Forest Rights Act',
    'The days of work provided for under VB-G RAM G are:|125|100|150|200',
    'For most states, the state’s share of VB-G RAM G costs is:|40%|10%|25%|50%',
  ]],
  ['ca.indices', 'Indices 2026', [
    'Global Hunger Index 2026: India ranked 100th of 122 countries, score 24.1 (serious). The government has disputed this index’s method in the past.',
    'World Press Freedom Index 2026 (Reporters Without Borders): India ranked 157th of 180.',
  ], [
    'India’s rank in the Global Hunger Index 2026 was:|100th|94th|111th|127th',
    'In the Global Hunger Index 2026, India’s hunger level was classed as:|Serious|Low|Moderate|Alarming',
    'The World Press Freedom Index is published by:|Reporters Without Borders|Amnesty International|UNESCO|Freedom House',
  ]],
  ['ca.awards-sports', 'Awards and Sports 2026', [
    'Nobel 2026: Peace to Navi Pillay; Literature to Anne Carson; Physics to Francis Halzen.',
    'Chemistry: Henri Kagan and Kenso Soai. Medicine: Deisseroth, Hegemann and Nagel. Economics: Robert Hall and Michael Woodford.',
    'Asian Games, Aichi-Nagoya: India finished 4th with 85 medals (21 gold).',
    'Commonwealth Games, Glasgow: India finished 4th with 39 medals (13 gold).',
  ], [
    'The 2026 Nobel Peace Prize was awarded to:|Navi Pillay|María Corina Machado|Narges Mohammadi|Anne Carson',
    'The 2026 Nobel Prize in Literature went to:|Anne Carson|Han Kang|Jon Fosse|Annie Ernaux',
    'India’s medal total at the 2026 Asian Games was:|85|107|70|61',
    'The 2026 Commonwealth Games were held in:|Glasgow|Birmingham|Victoria|Ahmedabad',
  ]],
]);
