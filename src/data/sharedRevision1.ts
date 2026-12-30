import { makePack } from './packMaker';

export const revisionHistoryPack = makePack('rvh', { 'upsc-cse': 'history', 'ssc-cgl': 'ga', 'rrb-ntpc': 'ga-railway', nda: 'gat', cds: 'ga-defence' }, [
  ['hist.revolt-1857', 'Revolt of 1857', [
    'It began at Meerut on 10 May 1857. Leaders included Nana Saheb (Kanpur), Begum Hazrat Mahal (Lucknow) and Kunwar Singh (Bihar).',
    'The Government of India Act, 1858 moved power from the East India Company to the Crown.',
  ], [
    'The Revolt of 1857 broke out on 10 May at:|Meerut|Barrackpore|Delhi|Kanpur',
    'Who led the revolt in Lucknow?|Begum Hazrat Mahal|Rani Lakshmibai|Nana Saheb|Kunwar Singh',
    'Who was the Governor-General during the revolt?|Lord Canning|Lord Dalhousie|Lord Lytton|Lord Ripon',
    'Kunwar Singh led the revolt in:|Bihar|Awadh|Jhansi|Bareilly',
  ]],
  ['hist.reform-movements', 'Social and Religious Reform', [
    'Raja Ram Mohan Roy founded the Brahmo Sabha (1828). Sati was banned in 1829.',
    'Jyotirao Phule founded the Satyashodhak Samaj (1873); Dayananda Saraswati the Arya Samaj (1875).',
  ], [
    'Sati was banned in 1829 under:|William Bentinck|Lord Canning|Lord Dalhousie|Lord Curzon',
    'The Satyashodhak Samaj was founded by:|Jyotirao Phule|B. R. Ambedkar|Gopal Ganesh Agarkar|M. G. Ranade',
    'The Arya Samaj was founded in:|1875|1828|1897|1867',
    'Who campaigned strongly for the Widow Remarriage Act of 1856?|Ishwar Chandra Vidyasagar|Keshub Chandra Sen|Swami Vivekananda|Syed Ahmad Khan',
  ]],
  ['hist.partition-independence', 'Towards Independence', [
    '1942 Quit India; 1946 Cabinet Mission; 3 June 1947 Mountbatten Plan.',
    'The Radcliffe Line marked the boundary between India and Pakistan.',
  ], [
    'The Cabinet Mission came to India in:|1946|1942|1945|1947',
    'The boundary commissions of 1947 were chaired by:|Cyril Radcliffe|Stafford Cripps|Lord Wavell|Pethick-Lawrence',
    'The Quit India resolution was passed in August 1942 at:|Bombay|Wardha|Lahore|Calcutta',
    'The Prime Minister of Britain when India became independent was:|Clement Attlee|Winston Churchill|Neville Chamberlain|Ramsay MacDonald',
  ]],
]);

export const revisionGeneralPack = makePack('rvg', { 'upsc-cse': 'geography', 'ssc-cgl': 'ga', 'rrb-ntpc': 'ga-railway', nda: 'gat', cds: 'ga-defence' }, [
  ['geo.soils-vegetation', 'Soils and Vegetation', [
    'Black soil suits cotton. Alluvial soil is the most widespread. Laterite forms by heavy leaching.',
  ], [
    'Black soil is especially suited to:|cotton|tea|jute|saffron',
    'The most widespread soil group in India is:|alluvial|black|laterite|desert',
    'Laterite soil is formed mainly by:|leaching in heavy rain|river deposits|wind deposits|glacial action',
    'Mangrove forests grow mainly in:|tidal coastal areas|high mountains|deserts|dry plateaus',
  ]],
  ['geo.india-climate', 'Climate of India', [
    'The southwest monsoon brings most rain. Tamil Nadu gets much of its rain from the northeast monsoon.',
  ], [
    'The Coromandel coast gets much of its rain from the:|northeast monsoon|southwest monsoon|western disturbances|local hail storms',
    'Winter rain in north-west India is mainly due to:|western disturbances|trade winds|cyclones from the Arabian Sea|the southwest monsoon',
  ]],
  ['env.biodiversity', 'Biodiversity', [
    'In-situ conservation protects species in their habitat; ex-situ moves them out, as in zoos and seed banks.',
  ], [
    'Which is an example of ex-situ conservation?|Seed bank|National park|Wildlife sanctuary|Biosphere reserve',
    'The IUCN Red List records:|the extinction risk of species|forest cover|air quality|carbon emissions',
    'CITES regulates:|international trade in wild species|ozone depletion|hazardous waste|wetlands',
  ]],
  ['env.climate-change', 'Climate Change', [
    'UNFCCC (1992), Kyoto Protocol (1997), Paris Agreement (2015).',
  ], [
    'The Paris Agreement aims to hold warming well below:|2°C|3°C|4°C|5°C',
    'The Kyoto Protocol was adopted in:|1997|1992|2009|2015',
    'Which is a greenhouse gas?|Methane|Nitrogen|Oxygen|Argon',
  ]],
  ['sci.chemistry-everyday', 'Everyday Chemistry', [
    'Baking soda is sodium hydrogen carbonate. Vinegar contains acetic acid.',
  ], [
    'The chemical name of baking soda is:|sodium hydrogen carbonate|sodium carbonate|sodium chloride|calcium carbonate',
    'Vinegar mainly contains:|acetic acid|citric acid|lactic acid|formic acid',
    'Rusting of iron needs:|oxygen and water|nitrogen only|carbon dioxide only|hydrogen only',
  ]],
]);
