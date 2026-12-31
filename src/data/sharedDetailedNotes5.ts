import { notesPack } from './sharedDetailedNotes1';
import type { TopicKey } from './topics';

// Each section is 'Heading|point|point'.
type Row = [TopicKey, string, string[]];
const build = (slug: string, category: string, rows: Row[]) =>
  notesPack(slug, category, rows.map(([key, title, sections]) => [key, title, sections.map((s) => { const [heading, ...points] = s.split('|'); return [heading, points] as [string, string[]]; })]));

export const historyNotesPack3 = build('dnh3', 'history', [
  ['hist.prehistory-indus', 'Prehistory and the Indus Civilisation in detail', [
    'Stone ages|Palaeolithic hunters, Mesolithic microliths, Neolithic farming. Bhimbetka has rock paintings; Mehrgarh shows early farming.',
    'Indus sites|Harappa, Mohenjo-daro (Great Bath), Lothal (dockyard), Kalibangan (ploughed field), Dholavira (water management).',
    'Features|Grid planning, drains, standard bricks and weights, seals, and a script not yet deciphered.',
  ]],
  ['hist.vedic-mahajanapada', 'Vedic Age and Mahajanapadas in detail', [
    'Vedic literature|Rig, Sama, Yajur and Atharva Vedas; Brahmanas, Aranyakas and Upanishads.',
    'Society|Early Vedic life was mainly pastoral with sabha and samiti; later Vedic life saw settled farming and a firmer varna order.',
    'Mahajanapadas|Sixteen states around the 6th century BCE. Magadha rose through fertile land, iron and able rulers. Vajji was a confederacy.',
  ]],
  ['hist.buddhism-jainism', 'Buddhism and Jainism in detail', [
    'Buddha|Born at Lumbini, enlightened at Bodh Gaya, first sermon at Sarnath, died at Kushinagar.|Four Noble Truths and the Eightfold Path.',
    'Mahavira|The 24th Tirthankara. Five vows: non-violence, truth, non-stealing, non-possession and celibacy.',
    'Councils and schools|Buddhist councils: Rajagriha, Vaishali, Pataliputra, Kashmir. Jain sects: Digambara and Svetambara.',
  ]],
  ['hist.mauryan-postmauryan', 'Mauryas and After in detail', [
    'Mauryas|Chandragupta founded the dynasty; Ashoka turned to Dhamma after the Kalinga war. Arthashastra is linked with Kautilya.',
    'Sources|Ashokan edicts, mostly in Prakrit in Brahmi script. James Prinsep deciphered Brahmi in 1837.',
    'After the Mauryas|Shungas, Satavahanas, Indo-Greeks, Shakas and Kushanas. Kanishka; Gandhara and Mathura art.',
  ]],
  ['hist.gupta-regional', 'Guptas and Regional Powers in detail', [
    'Rulers|Chandragupta I, Samudragupta (Prayag inscription), Chandragupta II.',
    'Achievements|Kalidasa, Aryabhata, Ajanta painting and early temple building. Faxian visited under Chandragupta II.',
    'Later|Harsha of Kannauj; Xuanzang visited. Nalanda was a great centre of learning.',
  ]],
  ['hist.early-medieval-south', 'Early Medieval India and the South in detail', [
    'North|Tripartite struggle for Kannauj: Palas, Pratiharas and Rashtrakutas.',
    'South|Pallavas (Mahabalipuram), Chalukyas (Badami), Cholas with navy and village assemblies (Uttaramerur).',
    'Architecture|Brihadisvara temple at Thanjavur was built by Rajaraja I. Kailasa temple at Ellora is Rashtrakuta.',
  ]],
  ['hist.delhi-sultanate', 'Delhi Sultanate in detail', [
    'Dynasties|Slave, Khalji, Tughlaq, Sayyid, Lodi (1206-1526).',
    'Key rulers|Iltutmish (iqta), Razia, Balban, Alauddin Khalji (market control), Muhammad bin Tughlaq (token currency), Firoz Shah (canals).',
    'Culture|Qutub Minar, Alai Darwaza, Amir Khusrau.',
  ]],
  ['hist.mughals', 'Mughals in detail', [
    'Rulers|Babur (Panipat 1526), Humayun, Akbar, Jahangir, Shah Jahan, Aurangzeb. Sher Shah Suri ruled in between.',
    'Administration|Mansabdari ranks; Todar Mal’s zabti revenue system; subas.',
    'Religion and art|Sulh-i kul, miniature painting, Fatehpur Sikri, Taj Mahal.',
  ]],
  ['hist.regional-states', 'Regional States in detail', [
    'Vijayanagara and Bahmani|Both arose in the 14th century. Krishnadevaraya; Hampi. Talikota (1565).',
    'Marathas|Shivaji (crowned 1674), ashtapradhan, chauth and sardeshmukhi; later the Peshwas. Third Panipat (1761).',
    '18th century|Hyderabad, Bengal, Awadh, Mysore and the Sikh kingdom of Ranjit Singh.',
  ]],
  ['hist.bhakti-sufi', 'Bhakti and Sufi Movements in detail', [
    'Bhakti|Alvars and Nayanars; Ramanuja; Basavanna; Kabir, Guru Nanak, Mirabai, Tulsidas, Chaitanya, Tukaram.',
    'Sufi orders|Chishti (Muinuddin at Ajmer, Nizamuddin Auliya in Delhi), Suhrawardi, Qadiri, Naqshbandi.',
    'Impact|Devotion in local languages, questioning of caste and ritual, shared music such as qawwali.',
  ]],
  ['hist.british-expansion', 'British Expansion in detail', [
    'Wars|Plassey (1757), Buxar (1764), Diwani of Bengal (1765); wars with Mysore, the Marathas and the Sikhs.',
    'Policies|Subsidiary Alliance (Wellesley), Doctrine of Lapse (Dalhousie).',
    'Economy|Permanent Settlement (1793), Ryotwari and Mahalwari; drain of wealth argued by Dadabhai Naoroji.',
  ]],
  ['hist.nationalism-congress', 'Nationalism and the Congress in detail', [
    'Early phase|Congress founded 1885; first president W. C. Bonnerjee. Moderates used petitions.',
    'Assertive phase|Partition of Bengal (1905), Swadeshi; Surat split (1907); Lucknow Pact and Home Rule (1916).',
  ]],
  ['hist.gandhian-movements', 'Gandhian Movements in detail', [
    'Early satyagrahas|Champaran (1917), Ahmedabad and Kheda (1918).',
    'Mass movements|Non-Cooperation (1920-22, ended after Chauri Chaura), Civil Disobedience (Dandi March, 1930), Quit India (1942).',
    'Pacts|Gandhi-Irwin Pact (1931) and Poona Pact (1932).',
  ]],
  ['hist.world-history', 'World History in detail', [
    'Revolutions|American (1776), French (1789), Industrial (from Britain), Russian (1917).',
    'World wars|1914-18 and 1939-45. League of Nations, then the United Nations (1945).',
    'After 1945|Decolonisation, Cold War, Non-Alignment and the end of the USSR (1991).',
  ]],
  ['cult.art-architecture', 'Art and Architecture in detail', [
    'Temple styles|Nagara (north, curved shikhara), Dravida (south, vimana and gopuram), Vesara (mixed).',
    'Buddhist forms|Stupa, chaitya (prayer hall), vihara (monastery). Sanchi and Ajanta.',
    'Painting|Ajanta murals; Mughal, Rajput and Pahari miniatures; Madhubani and Warli.',
  ]],
  ['cult.performing-arts-literature', 'Performing Arts and Literature in detail', [
    'Classical dances|Bharatanatyam, Kathak, Kathakali, Kuchipudi, Odissi, Manipuri, Mohiniyattam, Sattriya.',
    'Music|Hindustani and Carnatic traditions.',
    'Literature|Sangam (Tamil), Sanskrit drama and epics, and regional Bhakti poetry.',
  ]],
]);
