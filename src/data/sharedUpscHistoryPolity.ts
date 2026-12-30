import { makePack } from './packMaker';

export const upscHistoryPack = makePack('uhis', { 'upsc-cse': 'history', 'ssc-cgl': 'ga', nda: 'gat', cds: 'ga-defence' }, [
  ['hist.revolutionary-movements', 'Revolutionary Movements', [
    'The Ghadar Party was formed in 1913 in San Francisco. The Kakori train action took place in 1925.',
    'The HSRA took its new name in 1928. Surya Sen led the Chittagong Armoury Raid in 1930.',
  ], [
    'The Chittagong Armoury Raid was led by:|Surya Sen|Bhagat Singh|Ram Prasad Bismil|Sachindranath Sanyal',
    'The Ghadar Party was founded in:|San Francisco|London|Berlin|Tokyo',
    'The Kakori train action took place in:|1925|1915|1929|1930',
    'Who threw bombs in the Central Legislative Assembly with Bhagat Singh in 1929?|Batukeshwar Dutt|Rajguru|Sukhdev|Chandrasekhar Azad',
  ]],
  ['hist.constitutional-developments', 'Constitutional Developments before 1947', [
    '1773 Regulating Act; 1784 Pitt’s India Act (Board of Control); 1833 Charter Act (Governor-General of India).',
    '1909 separate electorates; 1919 dyarchy in provinces; 1935 provincial autonomy and a proposed federation.',
  ], [
    'The Board of Control was set up by:|Pitt’s India Act, 1784|Regulating Act, 1773|Charter Act, 1813|Charter Act, 1853',
    'Separate electorates for Muslims were introduced in:|1909|1919|1935|1892',
    'Dyarchy in the provinces was introduced by the Act of:|1919|1909|1935|1861',
    'The post of Governor-General of India was created by the:|Charter Act, 1833|Regulating Act, 1773|Charter Act, 1853|Government of India Act, 1858',
  ]],
]);

export const upscPolityPack = makePack('upol', { 'upsc-cse': 'polity', 'ssc-cgl': 'ga', nda: 'gat', cds: 'ga-defence' }, [
  ['polity.union-executive', 'Union Executive', [
    'Article 61: impeachment of the President. Article 72: pardon. Article 123: ordinances.',
    'Under Article 75 the Council of Ministers is collectively responsible to the Lok Sabha. Article 76: Attorney General.',
  ], [
    'The President’s power to issue ordinances is in Article:|123|72|143|213',
    'The Council of Ministers is collectively responsible to the:|Lok Sabha|Rajya Sabha|President|Prime Minister',
    'The Attorney General of India is appointed under Article:|76|148|165|324',
    'The 91st Amendment limits the size of the Council of Ministers to what share of the Lok Sabha?|15%|10%|12%|20%',
  ]],
  ['polity.judiciary', 'Judiciary', [
    'Article 32 (Supreme Court) and Article 226 (High Courts) provide writs. Article 131: original jurisdiction. Article 143: advisory.',
    'Supreme Court judges retire at 65 and High Court judges at 62. The NJAC was struck down in 2015.',
  ], [
    'Disputes between the Union and a State fall under the Supreme Court’s:|Original jurisdiction|Appellate jurisdiction|Advisory jurisdiction|Writ jurisdiction',
    'The President seeks the Supreme Court’s opinion under Article:|143|131|136|141',
    'The retirement age of a High Court judge is:|62|60|65|70',
    'The writ meaning “to have the body” is:|Habeas corpus|Mandamus|Certiorari|Quo warranto',
  ]],
  ['polity.federalism', 'Federalism', [
    'The Seventh Schedule has the Union, State and Concurrent Lists. Residuary powers lie with Parliament (Article 248).',
    'Article 263: Inter-State Council. Article 279A: GST Council. Article 280: Finance Commission.',
  ], [
    'Residuary powers of legislation lie with:|Parliament|State legislatures|The President|The Supreme Court',
    'The Inter-State Council is provided for in Article:|263|262|280|312',
    'The GST Council is constituted under Article:|279A|246A|269A|280',
    'The Union, State and Concurrent Lists are in the:|Seventh Schedule|Fifth Schedule|Ninth Schedule|Eleventh Schedule',
  ]],
  ['polity.local-government', 'Local Government', [
    'The 73rd Amendment added Part IX and the Eleventh Schedule (29 subjects). The 74th added Part IXA and the Twelfth (18 subjects).',
    'Not less than one-third of seats are reserved for women. State Election Commissions hold the elections.',
  ], [
    'The Eleventh Schedule lists how many subjects for Panchayats?|29|18|22|47',
    'Panchayat elections are conducted by the:|State Election Commission|Election Commission of India|District Collector|Finance Commission',
    'The committee of 1957 that recommended three-tier Panchayati Raj was headed by:|Balwant Rai Mehta|Ashok Mehta|L. M. Singhvi|G. V. K. Rao',
    'The minimum share of Panchayat seats reserved for women is:|One-third|One-fourth|Half|Two-fifths',
  ]],
]);
