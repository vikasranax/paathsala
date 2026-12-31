import { notesPack } from './sharedDetailedNotes1';
import type { TopicKey } from './topics';

// Each section is 'Heading|point|point'.
type Row = [TopicKey, string, string[]];
const build = (slug: string, category: string, rows: Row[]) =>
  notesPack(slug, category, rows.map(([key, title, sections]) => [key, title, sections.map((s) => { const [heading, ...points] = s.split('|'); return [heading, points] as [string, string[]]; })]));

export const polityNotesPack3 = build('dnp3', 'polity', [
  ['polity.constitution-making', 'Making of the Constitution in detail', [
    'Assembly|Formed under the Cabinet Mission Plan; first met on 9 December 1946. Rajendra Prasad was President; B. N. Rau was constitutional adviser.',
    'Drafting|Objectives Resolution by Nehru. Drafting Committee chaired by B. R. Ambedkar.',
    'Dates|Adopted 26 November 1949; in force 26 January 1950.',
  ]],
  ['polity.fundamental-rights', 'Fundamental Rights in detail', [
    'Groups|Equality (14-18), freedom (19-22), against exploitation (23-24), religion (25-28), culture and education (29-30), remedies (32).',
    'Key points|Article 17 abolishes untouchability. Article 21 protects life and liberty, including privacy (Puttaswamy, 2017).',
    'Limits|Rights carry reasonable restrictions. Articles 20 and 21 cannot be suspended in an emergency.',
  ]],
  ['polity.dpsp-duties', 'Directive Principles and Duties in detail', [
    'Directive Principles|Part IV, Articles 36-51; not enforceable in court. Includes village panchayats (40), uniform civil code (44) and environment (48A).',
    'Duties|Article 51A. Added by the 42nd Amendment on the Swaran Singh Committee’s advice; the eleventh came with the 86th.',
  ]],
  ['polity.parliament', 'Parliament in detail', [
    'Composition|President, Rajya Sabha and Lok Sabha. Rajya Sabha is permanent; one-third retire every two years.',
    'Bills|Money Bills (110) start only in the Lok Sabha; the Speaker certifies them; Rajya Sabha has 14 days. Joint sitting: Article 108.',
    'Control|Question Hour, Zero Hour, motions and committees such as Public Accounts and Estimates.',
  ]],
  ['polity.state-government', 'State Government in detail', [
    'Governor|Appointed by the President. Powers include assent, reservation of Bills and ordinances (213).',
    'Executive and legislature|Chief Minister and Council are responsible to the Assembly. A few states have a Legislative Council.',
  ]],
  ['polity.constitutional-bodies', 'Constitutional Bodies in detail', [
    'Main bodies|Election Commission (324), UPSC (315), Finance Commission (280), CAG (148), Attorney General (76).',
    'Commissions|SC (338), ST (338A) and Backward Classes (338B).',
  ]],
  ['polity.statutory-bodies', 'Statutory and Other Bodies in detail', [
    'Statutory|NHRC (1993 Act), Central Information Commission (RTI Act), Lokpal (2013 Act), SEBI.',
    'Executive|NITI Aayog was created by a Cabinet resolution. CBI draws investigative powers from the DSPE Act, 1946.',
  ]],
  ['polity.elections', 'Elections in detail', [
    'Law|Universal adult franchise (326). Representation of the People Acts of 1950 and 1951.',
    'System|First-past-the-post for the Lok Sabha and Assemblies; single transferable vote for President and Rajya Sabha.',
    'Tools|EVM, VVPAT, NOTA and the Model Code of Conduct.',
  ]],
  ['polity.public-policy-rights', 'Public Policy and Rights in detail', [
    'Policy cycle|Agenda, formulation, adoption, implementation and evaluation.',
    'Rights-based laws|RTI (2005), Right to Education (2009), Food Security (2013).',
  ]],
]);

export const societyNotesPack = build('dnso', 'society', [
  ['soc.indian-society', 'Indian Society in detail', [
    'Features|Diversity of language, religion, caste and tribe with shared institutions.',
    'Change|Sanskritisation (M. N. Srinivas), westernisation, urbanisation and more nuclear families.',
  ]],
  ['soc.women-population-issues', 'Women and Population in detail', [
    'Concerns|Son preference, work participation, unpaid care and safety.',
    'Laws|Domestic Violence Act (2005), POSH Act (2013), Dowry Prohibition Act (1961).',
    'Population|Ageing, youth employment and migration.',
  ]],
  ['soc.globalisation-communalism', 'Globalisation and Social Harmony in detail', [
    'Globalisation|Wider trade, media and migration; new jobs and also cultural and income pressures.',
    'Terms|Communalism puts a religious community’s interest against others; regionalism does so for a region; secularism in India means equal respect and principled distance.',
  ]],
]);

export const governanceNotesPack = build('dngv', 'polity', [
  ['gov.transparency-egov', 'Transparency and e-Governance in detail', [
    'Accountability|RTI Act, citizen’s charters, social audit and grievance portals.',
    'Digital|Digital India (2015), DigiLocker, UPI and direct benefit transfer.',
  ]],
  ['gov.welfare-schemes', 'Welfare Schemes in detail', [
    'Examples|PM-JAY (health cover), PM Awas Yojana (housing), Jal Jeevan Mission (tap water), PM Poshan (school meals).',
    'Design issues|Targeting, leakage, monitoring and feedback.',
  ]],
]);

export const irNotesPack = build('dnir', 'ir', [
  ['ir.neighbourhood', 'India and its Neighbourhood in detail', [
    'Land neighbours|Pakistan, China, Nepal, Bhutan, Bangladesh, Myanmar and Afghanistan; Sri Lanka and Maldives by sea.',
    'Policy|Neighbourhood First and Act East.',
    'Markers|Indus Waters Treaty (1960), Simla (1972), Ganga water treaty with Bangladesh (1996, for 30 years).',
  ]],
  ['ir.groupings', 'International Groupings in detail', [
    'Regional|SAARC (1985), BIMSTEC (1997), ASEAN (1967), SCO.',
    'Global|G20, BRICS and the Quad (India, US, Japan, Australia).',
  ]],
  ['ir.institutions-diaspora', 'Institutions and Diaspora in detail', [
    'UN|General Assembly, Security Council (five permanent members), ECOSOC, ICJ at The Hague, Secretariat.',
    'Diaspora|Remittances and soft power. Pravasi Bharatiya Divas is linked with 9 January.',
  ]],
]);

export const securityNotesPack = build('dnse', 'security', [
  ['sec.internal-security', 'Internal Security in detail', [
    'Challenges|Terrorism, left wing extremism, insurgency and border crimes.',
    'Agencies and laws|NIA (2008), NSG, central armed police forces; UAPA.',
  ]],
  ['sec.cyber-organised-crime', 'Cyber and Organised Crime in detail', [
    'Cyber|IT Act, 2000; CERT-In handles incidents.',
    'Money and crime|PMLA (2002) targets money laundering; links between drugs, arms and terror funding.',
  ]],
  ['sec.disaster-management', 'Disaster Management in detail', [
    'Law and bodies|Disaster Management Act, 2005; NDMA chaired by the Prime Minister; NDRF.',
    'Cycle|Mitigation, preparedness, response and recovery. Sendai Framework (2015-2030).',
  ]],
]);

export const ethicsNotesPack = build('dnet', 'ethics', [
  ['eth.human-interface', 'Ethics and Human Interface in detail', [
    'Ideas|Ethics studies right conduct. Sources include family, society, education and conscience.',
    'Approaches|Consequences (utilitarianism), duties (deontology) and character (virtue ethics).',
  ]],
  ['eth.attitude', 'Attitude in detail', [
    'Components|Cognitive, affective and behavioural.',
    'Change|Persuasion depends on the source, message and audience; social influence also matters.',
  ]],
  ['eth.aptitude-ei', 'Aptitude and Emotional Intelligence in detail', [
    'Civil service values|Integrity, impartiality, objectivity, empathy and tolerance.',
    'Goleman|Self-awareness, self-regulation, motivation, empathy and social skills.',
  ]],
  ['eth.thinkers', 'Thinkers in detail', [
    'Indian|Gandhi (means and ends, trusteeship), Vivekananda (service), Ambedkar (social justice), Kautilya (welfare of subjects).',
    'Western|Socrates, Aristotle (golden mean), Kant (duty), Mill (utility), Rawls (justice as fairness).',
  ]],
  ['eth.public-service-values', 'Public Service Values in detail', [
    'Values|Accountability, transparency, neutrality and service to the public.',
    'Conflicts|Declare a conflict of interest and step back from the decision.',
  ]],
  ['eth.probity', 'Probity in Governance in detail', [
    'Meaning|Honesty and uprightness in public life.',
    'Tools|RTI, codes of conduct, citizen’s charters, audits, Lokpal and whistle-blower protection.',
  ]],
  ['eth.case-studies', 'Ethics Case Studies in detail', [
    'Method|State the facts, stakeholders and ethical conflict; list options with merits and risks; choose and justify.',
    'Check|Is it lawful, fair, transparent and humane?',
  ]],
]);
