import { notesPack } from './sharedDetailedNotes1';
import type { TopicKey } from './topics';

// Each section is 'Heading|point|point'.
type Row = [TopicKey, string, string[]];
const build = (slug: string, category: string, rows: Row[]) =>
  notesPack(slug, category, rows.map(([key, title, sections]) => [key, title, sections.map((s) => { const [heading, ...points] = s.split('|'); return [heading, points] as [string, string[]]; })]));

export const economyNotesPack2 = build('dne2', 'economy', [
  ['eco.basic-concepts', 'Basic Economic Concepts in detail', [
    'National income|GDP counts output within the country; GNP adds net factor income from abroad. NNP deducts depreciation.|Real values remove price change; nominal values do not.',
    'Prices|Inflation may be demand-pull or cost-push. Stagflation is high inflation with weak growth.|CPI tracks retail prices; WPI tracks wholesale prices.',
    'Markets and goods|Public goods are non-rival and non-excludable. Opportunity cost is the best alternative given up.',
  ]],
  ['eco.planning', 'Planning in India in detail', [
    'Plans|Planning Commission (1950). First Plan (1951-56): agriculture. Second Plan: heavy industry, Mahalanobis model.|Plan holiday: 1966-69. The Twelfth Plan (2012-17) was the last.',
    'NITI Aayog|Set up on 1 January 2015. The Prime Minister chairs it. It advises and does not allocate funds as the Planning Commission did.',
  ]],
  ['eco.poverty-inclusion', 'Poverty and Inclusion in detail', [
    'Concepts|Absolute poverty uses a minimum standard; relative poverty compares with others.',
    'Measurement|Lakdawala, Tendulkar (2009) and Rangarajan (2014) committees. NITI Aayog publishes a Multidimensional Poverty Index.',
    'Inclusion|Jan Dhan accounts, Aadhaar and mobile linking (JAM), small loans, self-help groups and insurance.',
  ]],
  ['eco.demographics', 'Demographics in detail', [
    'Measures|Birth rate, death rate, total fertility rate, infant mortality, life expectancy and dependency ratio.',
    'Transition|Death rates fall first and birth rates later, so population grows fastest in between.',
    'Dividend|A large working-age share helps only with health, skills and jobs. Census 2011: sex ratio 943, literacy about 73%.',
  ]],
  ['eco.agriculture-food', 'Agriculture and Food Security in detail', [
    'Support|CACP recommends Minimum Support Prices; FCI procures and stores. NABARD leads rural credit.',
    'Food security|National Food Security Act, 2013: subsidised grain for up to 75% of rural and 50% of urban people through the public distribution system.',
    'Reforms and issues|e-NAM links markets online. Issues include small holdings, storage losses and water stress.',
  ]],
  ['eco.industry-infra-external', 'Industry and External Sector in detail', [
    'Industry|Industrial Policy Resolution of 1956 gave the public sector a leading role; the 1991 policy liberalised.',
    'External accounts|Balance of payments has a current account and a capital and financial account.|Current account deficit means payments for goods, services and income exceed receipts.',
    'Institutions|IMF supports payment stability; the World Bank funds development; the WTO sets trade rules (1995).',
  ]],
  ['eco.social-sector', 'Social Sector in detail', [
    'Education|Article 21A and the RTE Act, 2009 (ages 6-14). National Education Policy 2020 uses a 5+3+3+4 structure.',
    'Health|National Health Mission; Ayushman Bharat includes PM-JAY health cover and Ayushman Arogya Mandirs.',
    'Indices|HDI (UNDP) covers health, education and income.',
  ]],
  ['eco.sustainable-development', 'Sustainable Development in detail', [
    'Milestones|Stockholm (1972), Brundtland Report (1987), Rio Earth Summit (1992), SDGs (2015).',
    'SDGs|17 goals with a 2030 target. NITI Aayog publishes the SDG India Index.',
    'Ideas|Balance economy, society and environment; fairness between present and future generations.',
  ]],
]);

export const scienceNotesPack = build('dns', 'science', [
  ['sci.physics-everyday', 'Everyday Physics in detail', [
    'Motion|Newton’s laws: inertia; F = ma; action and reaction.',
    'Light|Reflection, refraction, total internal reflection, dispersion and scattering.|Concave lens corrects myopia; convex lens corrects hypermetropia.',
    'Heat, sound, electricity|Heat moves by conduction, convection and radiation. Sound needs a medium. Ohm’s law: V = IR.',
  ]],
  ['sci.chemistry-everyday', 'Everyday Chemistry in detail', [
    'Acids and bases|pH 7 is neutral. Vinegar: acetic acid. Lemon: citric acid. Curd: lactic acid.',
    'Common compounds|Baking soda: sodium hydrogen carbonate. Washing soda: sodium carbonate. Bleaching powder: calcium oxychloride. Plaster of Paris: calcium sulphate hemihydrate.',
    'Processes|Rusting needs oxygen and water; galvanising coats iron with zinc.',
  ]],
  ['sci.biology-health', 'Biology and Health in detail', [
    'Cell and body|Mitochondria release energy; DNA carries genes. Insulin from the pancreas lowers blood sugar.',
    'Vitamins|A: night blindness. B1: beriberi. C: scurvy. D: rickets. K: clotting.',
    'Diseases|Bacterial: TB, cholera, typhoid. Viral: dengue, measles, polio. Protozoan: malaria.|Antibiotics do not treat viral infections.',
  ]],
  ['sci.space', 'Space in detail', [
    'ISRO|Set up in 1969. Aryabhata (1975) was India’s first satellite.',
    'Launchers and orbits|PSLV, GSLV and LVM3. Geostationary orbit is about 36,000 km above the equator.',
    'Missions|Chandrayaan-3 landed near the lunar south polar region on 23 August 2023. Mars Orbiter Mission reached Mars in 2014. Aditya-L1 studies the Sun.',
  ]],
  ['sci.defence-nuclear', 'Defence and Nuclear in detail', [
    'Nuclear power|Fission splits heavy nuclei; fusion joins light ones. India plans three stages, ending with thorium.',
    'Milestones|Pokhran tests in 1974 and 1998. Policy: No First Use with credible minimum deterrence.',
    'Missiles|Agni (ballistic), Prithvi (surface-to-surface), Akash (surface-to-air), Nag (anti-tank), BrahMos (supersonic cruise, with Russia).',
  ]],
  ['sci.biotech-nano', 'Biotechnology and Nanotechnology in detail', [
    'Tools|Recombinant DNA, PCR, CRISPR-Cas9, cloning and stem cells.',
    'Uses|Human insulin, vaccines, Bt cotton and gene therapy.',
    'Nano|1 to 100 nanometres; used in drug delivery, sensors and materials. Safety and ethics need care.',
  ]],
  ['sci.it-ai', 'IT and Artificial Intelligence in detail', [
    'Basics|Hardware, software, networks and cloud computing. IPv6 uses 128-bit addresses.',
    'AI|Machine learning finds patterns in data; deep learning uses layered neural networks. Generative AI creates text or images.',
    'Safety|Phishing, malware and ransomware. India passed the Digital Personal Data Protection Act in 2023.',
  ]],
]);

export const environmentNotesPack2 = build('dnv2', 'environment', [
  ['env.laws-conventions', 'Environmental Laws and Conventions in detail', [
    'Indian laws|Wild Life (Protection) Act 1972, Water Act 1974, Forest (Conservation) Act 1980, Air Act 1981, Environment (Protection) Act 1986, NGT Act 2010.',
    'Conventions|Ramsar (wetlands), CITES (wildlife trade), CBD (biodiversity), Montreal Protocol (ozone), Basel (hazardous waste).',
  ]],
  ['env.pollution', 'Pollution in detail', [
    'Air|PM2.5, PM10, sulphur dioxide, nitrogen oxides, carbon monoxide and ozone. The Air Quality Index reports levels.',
    'Water|High BOD shows more organic pollution. Excess nutrients cause eutrophication.',
    'Waste|Segregate at source; e-waste and plastic rules use extended producer responsibility.',
  ]],
  ['env.sustainable-practices', 'Sustainable Practices in detail', [
    'Ideas|Reduce, reuse, recycle; circular economy; Mission LiFE.',
    'Practices|Rainwater harvesting, drip irrigation, organic farming, composting, solar and wind energy.',
  ]],
]);
