import type { ContentPack } from './contentPacks';
import type { TopicKey } from './topics';
import { pts } from './packHelpers';

// Detailed notes: [topic, title, [heading, points][]]
type Note = [TopicKey, string, [string, string[]][]];

export function notesPack(slug: string, category: string, list: Note[]): ContentPack {
  return {
    topicByExam: { 'upsc-cse': category, 'ssc-cgl': 'ga', nda: 'gat', cds: 'ga-defence' },
    questions: [],
    flashcards: [],
    notes: list.map(([, title, sections], i) => ({ id: `${slug}-${i}`, title, sections: sections.map(([heading, points]) => ({ heading, body: pts(points) })) })),
    tags: { questions: {}, flashcards: {}, notes: Object.fromEntries(list.map(([key], i) => [`${slug}-${i}`, [key]])) },
  };
}

export const historyNotesPack = notesPack('dnh', 'history', [
  ['hist.revolt-1857', 'Revolt of 1857 in detail', [
    ['Causes', [
      'Political: annexations under Dalhousie’s Doctrine of Lapse (Satara, Jhansi, Nagpur) and the annexation of Awadh in 1856.',
      'Economic: heavy land revenue, ruin of artisans and loss of land by talukdars.',
      'Social and religious: fear of conversion and resentment at interference in custom.',
      'Military: low pay, the General Service Enlistment Act (1856) and the greased cartridges.',
    ]],
    ['Course and leaders', [
      'Mangal Pandey acted at Barrackpore in March 1857. The Meerut sepoys rose on 10 May and marched to Delhi.',
      'Bahadur Shah Zafar was proclaimed leader. General Bakht Khan directed the troops in Delhi.',
      'Kanpur: Nana Saheb and Tantia Tope. Lucknow: Begum Hazrat Mahal. Jhansi: Rani Lakshmibai. Bihar: Kunwar Singh.',
    ]],
    ['Why it failed', [
      'It was limited mainly to north and central India, lacked a common plan and had weaker arms and communication.',
      'Several princes and many of the English-educated middle class did not join.',
    ]],
    ['Results and exam traps', [
      'The Government of India Act, 1858 ended Company rule. The Governor-General also became Viceroy (Canning was first).',
      'The army was reorganised and the Queen’s Proclamation promised no further annexations.',
      'Trap: Mangal Pandey’s action was at Barrackpore; the general outbreak began at Meerut.',
    ]],
  ]],
  ['hist.reform-movements', 'Social and Religious Reform in detail', [
    ['Background', [
      'Western education, the printing press and criticism from within society encouraged reform in the 19th century.',
      'Reformers used both reason and scripture to argue against sati, child marriage and caste discrimination.',
    ]],
    ['Main organisations', [
      'Brahmo Sabha (1828), Ram Mohan Roy: one God, against idol worship and sati.',
      'Prarthana Samaj (1867), Atmaram Pandurang; M. G. Ranade was a leading figure.',
      'Arya Samaj (1875), Dayananda Saraswati: “Back to the Vedas”.',
      'Ramakrishna Mission (1897), Swami Vivekananda: service to humanity.',
    ]],
    ['Caste, women and Muslim reform', [
      'Phule’s Satyashodhak Samaj (1873) challenged caste domination; Savitribai Phule was a pioneer of girls’ education.',
      'Vidyasagar’s campaign led to the Hindu Widows’ Remarriage Act, 1856.',
      'Syed Ahmad Khan founded the college at Aligarh (1875) to promote modern education.',
    ]],
    ['Quick recap', [
      'Sati banned 1829 (Bentinck). Age of Consent Act 1891. Sharda Act on child marriage 1929.',
      'Trap: Brahmo Sabha was founded in 1828; the name Brahmo Samaj is used for the later body.',
    ]],
  ]],
  ['hist.constitutional-developments', 'Constitutional Developments in detail', [
    ['Company period', [
      '1773 Regulating Act: Governor-General of Bengal and a Supreme Court at Calcutta (1774).',
      '1784 Pitt’s India Act: Board of Control for political affairs.',
      '1833 Charter Act: Governor-General of India; the Company’s trading role ended.',
      '1853 Charter Act: open competition for the civil service and a separate legislative wing.',
    ]],
    ['Crown period', [
      '1858: Secretary of State for India with a Council.',
      '1861: Indians could be nominated to the Viceroy’s legislative council.',
      '1909 Morley-Minto: separate electorates for Muslims.',
      '1919 Montagu-Chelmsford: dyarchy in provinces and a bicameral central legislature.',
    ]],
    ['Government of India Act, 1935', [
      'Provincial autonomy, dyarchy proposed at the centre, three lists and a Federal Court (1937).',
      'The all-India federation never came into being because the princely states did not join.',
      'Much of the administrative detail of the Constitution draws on this Act.',
    ]],
    ['Exam trap', ['Dyarchy came to the provinces in 1919 and was ended there in 1935.']],
  ]],
]);

export const polityNotesPack = notesPack('dnp', 'polity', [
  ['polity.union-executive', 'Union Executive in detail', [
    ['President', [
      'Elected by an electoral college of elected MPs and elected MLAs, including those of Delhi and Puducherry.',
      'Term of five years; impeachment under Article 61 for violation of the Constitution, by two-thirds of total membership.',
      'Powers: assent to Bills, ordinances (123), pardon (72), emergencies (352, 356, 360).',
    ]],
    ['Vice-President', [
      'Elected by all members of both Houses, including nominated members. Ex officio Chairman of the Rajya Sabha.',
    ]],
    ['Prime Minister and Council', [
      'Article 74: the Council aids and advises the President, who may return advice once for reconsideration.',
      'Article 75: collective responsibility to the Lok Sabha. Ministers are limited to 15% of its strength.',
    ]],
    ['Attorney General and traps', [
      'Article 76: chief legal adviser; may speak in Parliament but cannot vote as AG.',
      'Trap: nominated MPs vote for the Vice-President but not for the President.',
    ]],
  ]],
  ['polity.judiciary', 'Judiciary in detail', [
    ['Structure', [
      'India has a single integrated judiciary: Supreme Court, High Courts and subordinate courts.',
      'Supreme Court judges retire at 65 and High Court judges at 62.',
    ]],
    ['Jurisdiction', [
      'Original (131): Union-State and State-State disputes. Appellate (132-136), including special leave.',
      'Advisory (143): opinion to the President, not binding. Law declared binds all courts (141).',
    ]],
    ['Writs', [
      'Habeas corpus, mandamus, prohibition, certiorari and quo warranto.',
      'Article 32 is itself a Fundamental Right. High Court writs under 226 are wider in scope.',
    ]],
    ['Independence and reform', [
      'Security of tenure, charged expenditure and no discussion of judges’ conduct in Parliament except on removal.',
      'Judges are appointed through the collegium system; the NJAC was struck down in 2015.',
      'Public Interest Litigation widened access to justice from around 1980.',
    ]],
  ]],
  ['polity.federalism', 'Federalism in detail', [
    ['Nature', [
      'Article 1 calls India a Union of States. The system is federal with a strong Centre.',
      'Federal features: written Constitution, division of powers, independent judiciary, Rajya Sabha.',
      'Unitary features: single citizenship, All India Services, Governors, emergency powers.',
    ]],
    ['Division of powers', [
      'Seventh Schedule: Union, State and Concurrent Lists. In a Concurrent List conflict, Union law generally prevails (254).',
      'Parliament may make law on a State subject under Article 249, after a two-thirds Rajya Sabha resolution.',
    ]],
    ['Money and coordination', [
      'Finance Commission (280) recommends tax sharing. GST Council (279A) decides GST matters.',
      'In the GST Council the Centre has one-third of the voting weight and the States two-thirds.',
    ]],
    ['Commissions to remember', [
      'Sarkaria Commission (set up 1983) and Punchhi Commission (set up 2007) examined Centre-State relations.',
      'S. R. Bommai (1994) limited the misuse of Article 356.',
    ]],
  ]],
]);
