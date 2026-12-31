import type { StateId } from './stateTiles';

export type MapItem = {
  id: string;
  label: string;
  states: StateId[];
  leaders?: StateId[];
  note: string;
};

export type MapGroup = { id: string; label: string; blurb: string; items: MapItem[] };

export const mapGroups: MapGroup[] = [
  {
    id: 'political',
    label: 'Political',
    blurb: 'Coasts, borders and Union Territories. Tap any tile for its name and capital.',
    items: [
      { id: 'coastal', label: 'Coastal states', states: ['gj', 'mh', 'ga', 'ka', 'kl', 'tn', 'ap', 'od', 'wb'], note: 'Nine states touch the sea. Gujarat has the longest mainland coastline.' },
      { id: 'landlocked', label: 'Landlocked states', states: ['ar', 'as', 'br', 'cg', 'hr', 'hp', 'jh', 'mp', 'mn', 'ml', 'mz', 'nl', 'pb', 'rj', 'sk', 'tg', 'tr', 'up', 'uk'], note: 'Nineteen states have no coastline.' },
      { id: 'ut', label: 'Union Territories', states: ['an', 'ch', 'dn', 'dl', 'jk', 'la', 'ld', 'py'], note: 'Eight Union Territories. Jammu and Kashmir and Ladakh became Union Territories in 2019, and the two territories of Dadra and Nagar Haveli and Daman and Diu merged in 2020.' },
      { id: 'intl-border', label: 'International land borders', states: ['gj', 'rj', 'pb', 'hp', 'uk', 'up', 'br', 'sk', 'wb', 'as', 'ar', 'nl', 'mn', 'mz', 'ml', 'tr', 'jk', 'la'], note: 'Sixteen states and the two northern Union Territories share a land border with another country. Check an atlas for which country borders which.' },
      { id: 'second-seat', label: 'Second seats and shared capitals', states: ['hp', 'uk', 'mh', 'jk', 'pb', 'hr', 'ch'], note: 'Chandigarh is the capital of both Punjab and Haryana. Himachal Pradesh (Dharamshala), Uttarakhand (Gairsain), Maharashtra (Nagpur winter session) and Jammu and Kashmir (Srinagar and Jammu) use a second city.' },
    ],
  },
  {
    id: 'food',
    label: 'Crops and food',
    blurb: 'Leading producing states. A star marks the state that usually leads.',
    items: [
      { id: 'rice', label: 'Rice', states: ['wb', 'up', 'pb', 'ap', 'od', 'br', 'tg', 'cg', 'tn'], note: 'West Bengal and Uttar Pradesh are the two largest producers in most years. A Kharif crop.' },
      { id: 'wheat', label: 'Wheat', states: ['up', 'mp', 'pb', 'hr', 'rj', 'br', 'gj'], leaders: ['up'], note: 'Uttar Pradesh is the largest producer. A Rabi crop, strongest in the Ganga-Yamuna plains.' },
      { id: 'maize', label: 'Maize', states: ['ka', 'mp', 'mh', 'br', 'tg', 'tn'], note: 'Karnataka and Madhya Pradesh are among the largest producers.' },
      { id: 'millets', label: 'Millets', states: ['rj', 'mh', 'ka', 'up', 'hr', 'gj', 'tn'], note: 'Bajra: Rajasthan. Jowar: Maharashtra. Ragi: Karnataka.' },
      { id: 'pulses', label: 'Pulses', states: ['mp', 'rj', 'mh', 'up', 'ka'], leaders: ['mp'], note: 'Madhya Pradesh is the largest producer.' },
      { id: 'oilseeds', label: 'Oilseeds', states: ['gj', 'rj', 'mp', 'ka', 'mh', 'ap', 'tg', 'tn'], note: 'Groundnut: Gujarat. Mustard: Rajasthan. Soybean: Madhya Pradesh. Sunflower: Karnataka.' },
      { id: 'sugarcane', label: 'Sugarcane', states: ['up', 'mh', 'ka', 'tn', 'gj'], leaders: ['up'], note: 'Uttar Pradesh is the largest producer, followed by Maharashtra and Karnataka.' },
      { id: 'cotton', label: 'Cotton', states: ['gj', 'mh', 'tg', 'rj', 'hr', 'pb', 'mp', 'ka', 'ap', 'tn'], note: 'Gujarat and Maharashtra lead, with Telangana close behind. Black soil suits cotton.' },
      { id: 'jute', label: 'Jute', states: ['wb', 'br', 'as', 'od'], leaders: ['wb'], note: 'West Bengal grows most of the jute, mainly along the Hooghly.' },
      { id: 'tea', label: 'Tea', states: ['as', 'wb', 'tn', 'kl'], leaders: ['as'], note: 'Assam is the largest producer. Darjeeling is in West Bengal and the Nilgiris are in Tamil Nadu.' },
      { id: 'coffee', label: 'Coffee', states: ['ka', 'kl', 'tn'], leaders: ['ka'], note: 'Karnataka grows most of the coffee, especially around Kodagu and Chikmagalur.' },
      { id: 'rubber', label: 'Rubber', states: ['kl', 'tn', 'tr', 'ka', 'as'], leaders: ['kl'], note: 'Kerala is by far the largest producer.' },
      { id: 'spices', label: 'Spices', states: ['kl', 'ka', 'ap', 'gj', 'rj', 'tn'], leaders: ['kl'], note: 'Kerala: pepper and cardamom. Andhra Pradesh: chilli. Gujarat and Rajasthan: cumin and coriander.' },
      { id: 'coconut', label: 'Coconut', states: ['kl', 'ka', 'tn', 'ap'], note: 'Kerala, Karnataka, Tamil Nadu and Andhra Pradesh grow most of the coconut.' },
      { id: 'apples', label: 'Apples', states: ['jk', 'hp', 'uk'], leaders: ['jk'], note: 'Jammu and Kashmir is the largest producer, followed by Himachal Pradesh.' },
      { id: 'saffron', label: 'Saffron', states: ['jk'], leaders: ['jk'], note: 'Grown around Pampore in Kashmir.' },
    ],
  },
  {
    id: 'minerals',
    label: 'Minerals and energy',
    blurb: 'Where the main minerals, steel plants and nuclear power stations are.',
    items: [
      { id: 'iron-ore', label: 'Iron ore', states: ['od', 'cg', 'jh', 'ka', 'ga'], leaders: ['od'], note: 'Odisha is the largest producer. Keonjhar and Sundargarh (Odisha), Bailadila (Chhattisgarh), Singhbhum (Jharkhand), Bellary-Hospet (Karnataka).' },
      { id: 'coal', label: 'Coal', states: ['jh', 'od', 'cg', 'wb', 'mp', 'tg', 'mh'], note: 'Jharkhand, Odisha and Chhattisgarh hold the largest reserves. Raniganj (West Bengal) is the oldest coalfield, Jharia (Jharkhand) is the main coking coal field and Singareni is in Telangana.' },
      { id: 'bauxite', label: 'Bauxite', states: ['od', 'gj', 'jh', 'mh', 'cg', 'mp'], leaders: ['od'], note: 'Odisha leads, with deposits in Koraput and Kalahandi.' },
      { id: 'copper', label: 'Copper', states: ['mp', 'rj', 'jh'], leaders: ['mp'], note: 'Malanjkhand (Madhya Pradesh), Khetri (Rajasthan) and Singhbhum (Jharkhand).' },
      { id: 'manganese', label: 'Manganese', states: ['od', 'mp', 'mh', 'ka', 'ap'], note: 'Odisha and Madhya Pradesh are the main producers, followed by Maharashtra and Karnataka.' },
      { id: 'mica', label: 'Mica', states: ['jh', 'ap', 'rj'], note: 'The Koderma belt of Jharkhand is the best known.' },
      { id: 'gold', label: 'Gold', states: ['ka', 'ap', 'jh'], leaders: ['ka'], note: 'Hutti (Karnataka) is the main producing mine. The Kolar Gold Fields are closed.' },
      { id: 'limestone', label: 'Limestone', states: ['rj', 'mp', 'ap', 'gj', 'ka', 'cg', 'tn'], leaders: ['rj'], note: 'The raw material for cement. Rajasthan is the leading producer.' },
      { id: 'salt', label: 'Salt', states: ['gj', 'rj', 'tn'], leaders: ['gj'], note: 'Gujarat produces most of the salt, mainly in Kutch. Sambhar (Rajasthan) is the largest inland saline lake.' },
      { id: 'petroleum', label: 'Petroleum', states: ['as', 'gj', 'mh', 'rj', 'ap', 'tn'], note: 'Digboi (Assam) is the oldest oilfield, Mumbai High is the largest offshore field and Barmer (Rajasthan) is a major onshore field.' },
      { id: 'atomic', label: 'Atomic minerals', states: ['jh', 'kl', 'ap', 'od', 'tn'], note: 'Uranium at Jaduguda (Jharkhand) and Tummalapalle (Andhra Pradesh). Thorium-bearing monazite in the beach sands of Kerala, Tamil Nadu and Odisha.' },
      { id: 'steel', label: 'Steel plants', states: ['cg', 'od', 'wb', 'jh', 'ap', 'ka', 'tn'], note: 'Bhilai (Chhattisgarh), Rourkela (Odisha), Durgapur (West Bengal), Bokaro and Jamshedpur (Jharkhand), Visakhapatnam (Andhra Pradesh), Bhadravati (Karnataka), Salem (Tamil Nadu).' },
      { id: 'nuclear', label: 'Nuclear power stations', states: ['mh', 'rj', 'tn', 'up', 'gj', 'ka'], note: 'Tarapur (Maharashtra, India first), Rawatbhata (Rajasthan), Kalpakkam and Kudankulam (Tamil Nadu), Narora (Uttar Pradesh), Kakrapar (Gujarat), Kaiga (Karnataka).' },
    ],
  },
  {
    id: 'nature',
    label: 'Parks and wildlife',
    blurb: 'One famous protected area for each state, with what it is known for.',
    items: [
      { id: 'kaziranga', label: 'Kaziranga', states: ['as'], note: 'Home of the one-horned rhinoceros.' },
      { id: 'gir', label: 'Gir', states: ['gj'], note: 'The only wild home of the Asiatic lion.' },
      { id: 'corbett', label: 'Jim Corbett', states: ['uk'], note: 'India first national park (1936), known for tigers.' },
      { id: 'sundarbans', label: 'Sundarbans', states: ['wb'], note: 'The largest mangrove forest, home of the Royal Bengal tiger.' },
      { id: 'ranthambore', label: 'Ranthambore', states: ['rj'], note: 'A tiger reserve. Keoladeo (Bharatpur) in Rajasthan is famous for birds.' },
      { id: 'kanha', label: 'Kanha', states: ['mp'], note: 'Known for the barasingha. Bandhavgarh in Madhya Pradesh has many tigers.' },
      { id: 'periyar', label: 'Periyar', states: ['kl'], note: 'Known for elephants and tigers around a lake.' },
      { id: 'keibul', label: 'Keibul Lamjao', states: ['mn'], note: 'The only floating national park, home of the sangai deer.' },
      { id: 'hemis', label: 'Hemis', states: ['la'], note: 'A very large high-altitude park known for the snow leopard.' },
      { id: 'bhitarkanika', label: 'Bhitarkanika', states: ['od'], note: 'Mangroves and saltwater crocodiles.' },
      { id: 'namdapha', label: 'Namdapha', states: ['ar'], note: 'Four big cats live here: tiger, leopard, snow leopard and clouded leopard.' },
      { id: 'khangchendzonga', label: 'Khangchendzonga', states: ['sk'], note: 'A mixed World Heritage Site around the third highest peak in the world.' },
    ],
  },
  {
    id: 'culture',
    label: 'Art and culture',
    blurb: 'Classical dances and folk paintings by state.',
    items: [
      { id: 'bharatanatyam', label: 'Bharatanatyam', states: ['tn'], note: 'A classical dance of Tamil Nadu.' },
      { id: 'kuchipudi', label: 'Kuchipudi', states: ['ap'], note: 'A classical dance-drama from Andhra Pradesh.' },
      { id: 'kathakali', label: 'Kathakali', states: ['kl'], note: 'A Kerala dance-drama with elaborate make-up.' },
      { id: 'mohiniyattam', label: 'Mohiniyattam', states: ['kl'], note: 'A gentle classical dance of Kerala.' },
      { id: 'odissi', label: 'Odissi', states: ['od'], note: 'A classical dance of Odisha, known for the tribhanga posture.' },
      { id: 'manipuri', label: 'Manipuri', states: ['mn'], note: 'A soft, flowing dance often telling the Ras Lila.' },
      { id: 'sattriya', label: 'Sattriya', states: ['as'], note: 'Created in Vaishnava monasteries by Sankaradeva; recognised as classical in 2000.' },
      { id: 'kathak', label: 'Kathak', states: ['up', 'rj'], note: 'A North Indian storytelling dance. The Jaipur, Lucknow and Banaras gharanas are best known.' },
      { id: 'madhubani', label: 'Madhubani painting', states: ['br'], note: 'Bright line paintings from the Mithila region.' },
      { id: 'warli', label: 'Warli painting', states: ['mh'], note: 'White geometric figures on mud walls.' },
      { id: 'pattachitra', label: 'Pattachitra', states: ['od', 'wb'], note: 'Cloth-based scroll painting.' },
      { id: 'kalamkari', label: 'Kalamkari', states: ['ap'], note: 'Hand-painted or block-printed cloth, with centres at Srikalahasti and Machilipatnam.' },
      { id: 'phad', label: 'Phad painting', states: ['rj'], note: 'A long cloth scroll that tells the story of a local hero.' },
      { id: 'tanjore', label: 'Tanjore painting', states: ['tn'], note: 'Paintings that use gold foil.' },
      { id: 'gond', label: 'Gond painting', states: ['mp'], note: 'Colourful tribal art of Madhya Pradesh.' },
      { id: 'cheriyal', label: 'Cheriyal scrolls', states: ['tg'], note: 'Narrative cloth scrolls from Telangana.' },
      { id: 'kalighat', label: 'Kalighat painting', states: ['wb'], note: 'Bold paintings that began around the Kalighat temple in Kolkata.' },
    ],
  },
];

mapGroups.push(
  {
    id: 'transport',
    label: 'Transport',
    blurb: 'Ports, highways and freight corridors.',
    items: [
      { id: 'major-ports', label: 'Major ports', states: ['gj', 'mh', 'ga', 'ka', 'kl', 'tn', 'ap', 'od', 'wb'], note: 'Kandla, Mumbai, Jawaharlal Nehru, Mormugao, New Mangalore, Cochin, Chennai, Kamarajar, V.O. Chidambaranar, Visakhapatnam, Paradip and Kolkata.' },
      { id: 'golden-quadrilateral', label: 'Golden Quadrilateral', states: ['dl', 'hr', 'rj', 'gj', 'mh', 'ka', 'tn', 'ap', 'od', 'wb', 'jh', 'br', 'up'], note: 'The highway loop joining Delhi, Mumbai, Chennai and Kolkata.' },
      { id: 'western-dfc', label: 'Western freight corridor', states: ['up', 'hr', 'rj', 'gj', 'mh'], note: 'Runs from Dadri in Uttar Pradesh to Jawaharlal Nehru Port.' },
      { id: 'eastern-dfc', label: 'Eastern freight corridor', states: ['pb', 'hr', 'up', 'br'], note: 'Runs from Ludhiana in Punjab to Sonnagar in Bihar.' },
    ],
  },
  {
    id: 'population',
    label: 'Population (2011)',
    blurb: 'Leading states in Census 2011. A star marks the first.',
    items: [
      { id: 'most-populous', label: 'Most people', states: ['up', 'mh', 'br', 'wb'], leaders: ['up'], note: 'Uttar Pradesh, Maharashtra, Bihar and West Bengal, in that order.' },
      { id: 'densest', label: 'Highest density', states: ['br', 'wb', 'kl', 'up'], leaders: ['br'], note: 'Bihar, West Bengal, Kerala and Uttar Pradesh.' },
      { id: 'urban', label: 'Most urbanised', states: ['ga', 'mz', 'tn', 'kl'], leaders: ['ga'], note: 'Goa, Mizoram, Tamil Nadu and Kerala.' },
      { id: 'literacy', label: 'Highest literacy', states: ['kl', 'mz', 'ga', 'tr'], leaders: ['kl'], note: 'Kerala, Mizoram, Goa and Tripura.' },
    ],
  },
);

mapGroups.push(
  {
    id: 'rivers',
    label: 'Rivers',
    blurb: 'States along the main course of major rivers.',
    items: [
      { id: 'river-ganga', label: 'Ganga', states: ['uk', 'up', 'br', 'jh', 'wb'], note: 'Rises as the Bhagirathi at Gangotri and flows to the Bay of Bengal.' },
      { id: 'river-yamuna', label: 'Yamuna', states: ['uk', 'hp', 'hr', 'dl', 'up'], note: 'Rises at Yamunotri and joins the Ganga at Prayagraj.' },
      { id: 'river-brahmaputra', label: 'Brahmaputra', states: ['ar', 'as'], note: 'Enters India in Arunachal Pradesh as the Siang.' },
      { id: 'river-mahanadi', label: 'Mahanadi', states: ['cg', 'od'], note: 'The Hirakud dam is built across it.' },
      { id: 'river-godavari', label: 'Godavari', states: ['mh', 'tg', 'ap'], note: 'The longest river of peninsular India. Rises near Nashik.' },
      { id: 'river-krishna', label: 'Krishna', states: ['mh', 'ka', 'tg', 'ap'], note: 'Rises near Mahabaleshwar.' },
      { id: 'river-narmada', label: 'Narmada', states: ['mp', 'mh', 'gj'], note: 'Flows west through a rift valley from Amarkantak.' },
      { id: 'river-kaveri', label: 'Kaveri', states: ['ka', 'tn'], note: 'Rises at Talakaveri in Kodagu.' },
    ],
  },
  {
    id: 'heritage',
    label: 'World Heritage',
    blurb: 'Some of India’s UNESCO World Heritage properties.',
    items: [
      { id: 'unesco-western-ghats', label: 'Western Ghats', states: ['gj', 'mh', 'ga', 'ka', 'kl', 'tn'], note: 'A natural property and biodiversity hotspot.' },
      { id: 'unesco-mountain-railways', label: 'Mountain Railways', states: ['wb', 'tn', 'hp'], note: 'Darjeeling, Nilgiri and Kalka-Shimla lines.' },
      { id: 'unesco-moidams', label: 'Ahom Moidams', states: ['as'], note: 'Royal burial mounds, listed in 2024.' },
      { id: 'unesco-hoysala', label: 'Hoysala temples', states: ['ka'], note: 'Belur, Halebidu and Somanathapura, listed in 2023.' },
      { id: 'unesco-santiniketan', label: 'Santiniketan', states: ['wb'], note: 'Linked with Rabindranath Tagore, listed in 2023.' },
      { id: 'unesco-ramappa', label: 'Ramappa temple', states: ['tg'], note: 'A Kakatiya temple, listed in 2021.' },
      { id: 'unesco-dholavira', label: 'Dholavira', states: ['gj'], note: 'A Harappan city, listed in 2021.' },
    ],
  },
);

mapGroups.push(
  {
    id: 'dams',
    label: 'Dams',
    blurb: 'Major dams and the rivers they stand on.',
    items: [
      { id: 'dam-tehri', label: 'Tehri', states: ['uk'], note: 'On the Bhagirathi. One of the highest dams in India.' },
      { id: 'dam-bhakra', label: 'Bhakra Nangal', states: ['hp', 'pb'], note: 'On the Sutlej. Bhakra is in Himachal Pradesh and Nangal in Punjab.' },
      { id: 'dam-rihand', label: 'Rihand', states: ['up'], note: 'On the Rihand, a tributary of the Son.' },
      { id: 'dam-hirakud', label: 'Hirakud', states: ['od'], note: 'On the Mahanadi. A very long earthen dam.' },
      { id: 'dam-sardar-sarovar', label: 'Sardar Sarovar', states: ['gj'], note: 'On the Narmada.' },
      { id: 'dam-nagarjuna', label: 'Nagarjuna Sagar', states: ['tg', 'ap'], note: 'On the Krishna, shared by the two states.' },
      { id: 'dam-mettur', label: 'Mettur', states: ['tn'], note: 'On the Kaveri.' },
      { id: 'dam-idukki', label: 'Idukki', states: ['kl'], note: 'An arch dam on the Periyar.' },
    ],
  },
  {
    id: 'passes',
    label: 'Mountain passes',
    blurb: 'Passes and gaps that often appear in map questions.',
    items: [
      { id: 'pass-zoji', label: 'Zoji La', states: ['jk', 'la'], note: 'Links the Kashmir Valley with Ladakh.' },
      { id: 'pass-khardung', label: 'Khardung La', states: ['la'], note: 'On the route from Leh to the Nubra Valley.' },
      { id: 'pass-rohtang', label: 'Rohtang', states: ['hp'], note: 'Links the Kullu Valley with Lahaul and Spiti.' },
      { id: 'pass-shipki', label: 'Shipki La', states: ['hp'], note: 'The Sutlej enters India near this pass.' },
      { id: 'pass-lipulekh', label: 'Lipulekh', states: ['uk'], note: 'A route used for the Kailash Mansarovar pilgrimage.' },
      { id: 'pass-nathu', label: 'Nathu La', states: ['sk'], note: 'A trade point with China.' },
      { id: 'pass-bomdi', label: 'Bomdi La', states: ['ar'], note: 'On the way to Tawang.' },
      { id: 'pass-palakkad', label: 'Palakkad Gap', states: ['kl', 'tn'], note: 'A major break in the Western Ghats.' },
    ],
  },
  {
    id: 'lakes',
    label: 'Lakes',
    blurb: 'Well-known lakes and lagoons.',
    items: [
      { id: 'lake-wular', label: 'Wular', states: ['jk'], note: 'A large freshwater lake fed by the Jhelum.' },
      { id: 'lake-sambhar', label: 'Sambhar', states: ['rj'], note: 'A large inland salt lake.' },
      { id: 'lake-loktak', label: 'Loktak', states: ['mn'], note: 'Known for floating masses of vegetation called phumdis.' },
      { id: 'lake-chilika', label: 'Chilika', states: ['od'], note: 'A large brackish lagoon on the east coast.' },
      { id: 'lake-lonar', label: 'Lonar', states: ['mh'], note: 'A crater lake formed by a meteorite impact.' },
      { id: 'lake-kolleru', label: 'Kolleru', states: ['ap'], note: 'A freshwater lake between the Krishna and Godavari deltas.' },
      { id: 'lake-pulicat', label: 'Pulicat', states: ['ap', 'tn'], note: 'A lagoon next to Sriharikota.' },
      { id: 'lake-vembanad', label: 'Vembanad', states: ['kl'], note: 'The longest lake in India.' },
    ],
  },
);

// Major dams: 'name|state ids|river|extra note'. Replaces the shorter Dams list.
const damRows = [
  'Nimoo Bazgo|la|Indus', 'Uri|jk|Jhelum', 'Baglihar|jk|Chenab', 'Salal|jk|Chenab', 'Dul Hasti|jk|Chenab', 'Ranjit Sagar|pb,jk|Ravi|Also called Thein Dam.',
  'Chamera|hp|Ravi', 'Pong|hp|Beas|Its reservoir is Maharana Pratap Sagar.', 'Pandoh|hp|Beas', 'Bhakra Nangal|hp,pb|Sutlej|Bhakra is in Himachal Pradesh and Nangal in Punjab.', 'Kol|hp|Sutlej', 'Nathpa Jhakri|hp|Sutlej',
  'Tehri|uk|Bhagirathi|One of the highest dams in India.', 'Koteshwar|uk|Bhagirathi', 'Dhauliganga|uk|Dhauliganga', 'Ramganga|uk|Ramganga|Also called Kalagarh Dam.',
  'Rihand|up|Rihand|Its reservoir is Govind Ballabh Pant Sagar.', 'Matatila|up|Betwa', 'Rajghat|up,mp|Betwa',
  'Gandhi Sagar|mp|Chambal', 'Bargi|mp|Narmada', 'Indira Sagar|mp|Narmada', 'Omkareshwar|mp|Narmada', 'Tawa|mp|Tawa', 'Bansagar|mp|Son',
  'Rana Pratap Sagar|rj|Chambal', 'Jawahar Sagar|rj|Chambal', 'Bisalpur|rj|Banas', 'Jawai|rj|Jawai', 'Mahi Bajaj Sagar|rj|Mahi',
  'Dharoi|gj|Sabarmati', 'Kadana|gj|Mahi', 'Sardar Sarovar|gj|Narmada', 'Ukai|gj|Tapi',
  'Koyna|mh|Koyna', 'Jayakwadi|mh|Godavari', 'Ujani|mh|Bhima', 'Khadakwasla|mh|Mutha', 'Bhandardara|mh|Pravara|Also called Wilson Dam.', 'Gosikhurd|mh|Wainganga',
  'Salaulim|ga|Salaulim',
  'Minimata Bango|cg|Hasdeo', 'Gangrel|cg|Mahanadi|Also called Ravishankar Sagar.',
  'Hirakud|od|Mahanadi|A very long earthen dam.', 'Rengali|od|Brahmani', 'Indravati|od|Indravati', 'Balimela|od|Sileru',
  'Tilaiya|jh|Barakar', 'Maithon|jh|Barakar', 'Konar|jh|Konar', 'Panchet|jh|Damodar', 'Chandil|jh|Subarnarekha',
  'Kangsabati|wb|Kangsabati',
  'Sriram Sagar|tg|Godavari', 'Nizam Sagar|tg|Manjira', 'Singur|tg|Manjira', 'Lower Manair|tg|Manair', 'Nagarjuna Sagar|tg,ap|Krishna', 'Srisailam|ap,tg|Krishna',
  'Somasila|ap|Penna', 'Polavaram|ap|Godavari|A project under construction.',
  'Almatti|ka|Krishna', 'Narayanpur|ka|Krishna', 'Malaprabha|ka|Malaprabha', 'Tungabhadra|ka|Tungabhadra', 'Bhadra|ka|Bhadra', 'Supa|ka|Kali', 'Linganamakki|ka|Sharavati',
  'Hemavathi|ka|Hemavathi', 'Harangi|ka|Harangi', 'Krishna Raja Sagara|ka|Kaveri', 'Kabini|ka|Kabini',
  'Malampuzha|kl|Malampuzha', 'Banasura Sagar|kl|Karamanathodu|An earthen dam in Wayanad.', 'Idukki|kl|Periyar|An arch dam.', 'Mullaperiyar|kl|Periyar|In Kerala, operated by Tamil Nadu.', 'Kakki|kl|Kakki', 'Neyyar|kl|Neyyar',
  'Mettur|tn|Kaveri', 'Bhavanisagar|tn|Bhavani', 'Amaravathi|tn|Amaravathi', 'Aliyar|tn|Aliyar', 'Vaigai|tn|Vaigai', 'Sathanur|tn|Thenpennai',
  'Rangit|sk|Rangit', 'Teesta V|sk|Teesta', 'Ranganadi|ar|Ranganadi', 'Subansiri Lower|ar,as|Subansiri', 'Kopili|as|Kopili', 'Umiam|ml|Umiam',
  'Doyang|nl|Doyang', 'Khuga|mn|Khuga', 'Dumbur|tr|Gumti', 'Tuirial|mz|Tuirial',
];

const damGroup: MapGroup = {
  id: 'dams',
  label: 'Dams',
  blurb: 'Major dams of India and the rivers they stand on.',
  items: damRows.map((row) => {
    const [name, states, river, extra] = row.split('|');
    return {
      id: `dam-${name.toLowerCase().replace(/[^a-z]+/g, '-')}`,
      label: name,
      states: states.split(',') as MapGroup['items'][number]['states'],
      note: `River: ${river}.${extra ? ` ${extra}` : ''}`,
    };
  }),
};
const damIndex = mapGroups.findIndex((g) => g.id === 'dams');
if (damIndex < 0) mapGroups.push(damGroup);
else mapGroups[damIndex] = damGroup;
