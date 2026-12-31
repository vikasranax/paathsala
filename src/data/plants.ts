export const plantGroups = ['Flowering families', 'Modifications', 'Special plants', 'Plant groups'] as const;

export type Plant = { id: string; name: string; latin: string; group: (typeof plantGroups)[number]; label: string; about: string; neet: string };

// id, name, scientific name, group index, family or type, description, NEET point
const rows: [string, string, string, number, string, string, string][] = [
  ['mustard', 'Mustard', 'Brassica campestris', 0, 'Brassicaceae', 'An annual crop with yellow four-petalled flowers and long narrow fruits.', 'Cruciform corolla; six stamens, four long and two short (tetradynamous).'],
  ['pea', 'Pea', 'Pisum sativum', 0, 'Fabaceae', 'A climbing legume with butterfly-shaped flowers and pods.', 'Papilionaceous corolla, vexillary aestivation, diadelphous stamens, marginal placentation.'],
  ['china-rose', 'China rose', 'Hibiscus rosa-sinensis', 0, 'Malvaceae', 'A shrub with large showy flowers and a long central column.', 'Monadelphous stamens, twisted aestivation, axile placentation.'],
  ['tomato', 'Tomato', 'Solanum lycopersicum', 0, 'Solanaceae', 'A soft-stemmed plant grown for its juicy berry.', 'Persistent calyx, epipetalous stamens, axile placentation.'],
  ['lily', 'Lily', 'Lilium', 0, 'Liliaceae', 'A monocot that grows from a bulb and has six similar tepals.', 'Trimerous flower, perianth, epiphyllous stamens.'],
  ['sunflower', 'Sunflower', 'Helianthus annuus', 0, 'Asteraceae', 'Its “flower” is a head made of many small florets.', 'Capitulum inflorescence and basal placentation.'],
  ['banyan', 'Banyan', 'Ficus benghalensis', 1, 'Prop roots', 'A huge spreading tree with roots hanging from its branches.', 'Prop roots are adventitious roots that support branches.'],
  ['sweet-potato', 'Sweet potato', 'Ipomoea batatas', 1, 'Storage root', 'A creeper with swollen edible roots.', 'A root that stores food; compare with the potato, which is a stem.'],
  ['potato', 'Potato', 'Solanum tuberosum', 1, 'Stem tuber', 'The part eaten is a swollen underground stem.', 'The “eyes” are nodes with buds.'],
  ['opuntia', 'Prickly pear', 'Opuntia', 1, 'Phylloclade', 'A cactus with flat green fleshy stems and spines.', 'The stem photosynthesises; leaves are reduced to spines.'],
  ['pitcher-plant', 'Pitcher plant', 'Nepenthes', 2, 'Insectivorous', 'Its leaf forms a pitcher that traps insects.', 'Traps insects mainly to obtain nitrogen.'],
  ['rhizophora', 'Red mangrove', 'Rhizophora', 2, 'Mangrove', 'A tree of tidal shores with arching stilt roots.', 'Shows vivipary: seeds germinate while still on the parent plant.'],
  ['cuscuta', 'Dodder', 'Cuscuta', 2, 'Parasite', 'A thin yellow twining plant with almost no leaves.', 'A stem parasite that draws food through haustoria.'],
  ['marchantia', 'Marchantia', 'Marchantia', 3, 'Bryophyte (liverwort)', 'A flat green plant body found on damp ground.', 'Dioecious; reproduces asexually by gemmae in gemma cups.'],
  ['selaginella', 'Selaginella', 'Selaginella', 3, 'Pteridophyte', 'A small plant with tiny leaves in rows.', 'Heterosporous: it makes microspores and megaspores.'],
  ['cycas', 'Cycas', 'Cycas revoluta', 3, 'Gymnosperm', 'A palm-like plant with stiff leaves and exposed seeds.', 'Coralloid roots hold nitrogen-fixing cyanobacteria.'],
];

export const plants: Plant[] = rows.map(([id, name, latin, group, label, about, neet]) => ({ id: `plant-${id}`, name, latin, group: plantGroups[group], label, about, neet }));
