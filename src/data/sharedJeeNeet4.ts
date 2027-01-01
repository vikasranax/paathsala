import { build } from './sharedJeeNeet1';

export const botanyPack4 = build('jnb4', 'science', { neet: 'botany' }, [
  ['bio.plant-kingdom', 'Plant Kingdom', [
    'Groups|Algae, bryophytes, pteridophytes, gymnosperms and angiosperms.',
    'Key facts|Bryophytes need water for fertilisation. Pteridophytes are the first land plants with vascular tissue. Gymnosperms have naked seeds.',
  ], ['The first vascular land plants are:|pteridophytes|bryophytes|algae|fungi', 'Seeds are not enclosed in fruit in:|gymnosperms|angiosperms|bryophytes|algae', 'The dominant stage in bryophytes is the:|gametophyte|sporophyte|seed|zygote']],
  ['bio.morphology', 'Morphology of Flowering Plants', [
    'Root, stem, leaf|Tap and fibrous roots; venation is reticulate in most dicots and parallel in most monocots.',
    'Flower|Calyx, corolla, androecium and gynoecium. Placentation: marginal, axile, parietal, basal, free central.',
  ], ['Parallel venation is typical of:|monocots|dicots|gymnosperms|ferns', 'The male whorl of a flower is the:|androecium|gynoecium|calyx|corolla', 'Placentation in pea is:|marginal|axile|basal|parietal']],
  ['bio.anatomy', 'Anatomy of Flowering Plants', [
    'Tissues|Xylem conducts water; phloem conducts food. Meristems divide.',
    'Bundles|Dicot stems have open vascular bundles in a ring; monocot stems have scattered closed bundles.',
  ], ['Water is conducted mainly by:|xylem|phloem|cork|collenchyma', 'Vascular bundles are scattered in a:|monocot stem|dicot stem|dicot root|monocot leaf only', 'Secondary growth is due mainly to:|lateral meristems|apical meristems|permanent tissue|the epidermis']],
  ['bio.plant-respiration', 'Respiration in Plants', [
    'Pathway|Glycolysis in the cytoplasm; Krebs cycle in the mitochondrial matrix; electron transport on the inner membrane.',
    'Yield|Glycolysis gives a net 2 ATP. Aerobic respiration of one glucose is counted as 38 ATP in the classical balance sheet.',
  ], ['Glycolysis takes place in the:|cytoplasm|mitochondrial matrix|nucleus|chloroplast', 'Net ATP gain in glycolysis is:|2|4|36|8', 'The final electron acceptor in aerobic respiration is:|oxygen|NAD⁺|pyruvate|water']],
  ['bio.plant-growth', 'Plant Growth and Development', [
    'Hormones|Auxin: apical dominance. Gibberellin: stem elongation. Cytokinin: cell division. ABA: stress and dormancy. Ethylene: ripening.',
    'Light and cold|Photoperiodism is response to day length; vernalisation is a cold requirement for flowering.',
  ], ['The gaseous plant hormone is:|ethylene|auxin|gibberellin|cytokinin', 'Apical dominance is caused by:|auxin|ethylene|ABA|cytokinin', 'Stomatal closure under water stress is promoted by:|abscisic acid|auxin|gibberellin|cytokinin']],
  ['bio.plant-reproduction', 'Sexual Reproduction in Flowering Plants', [
    'Structures|Pollen is the male gametophyte; the embryo sac is usually seven-celled and eight-nucleate.',
    'Fertilisation|Double fertilisation gives a diploid zygote and a triploid primary endosperm nucleus.',
  ], ['The endosperm of angiosperms is usually:|triploid|diploid|haploid|tetraploid', 'A typical mature embryo sac is:|7-celled, 8-nucleate|8-celled, 7-nucleate|4-celled, 4-nucleate|2-celled, 2-nucleate', 'Pollination by wind is called:|anemophily|entomophily|hydrophily|zoophily']],
  ['bio.biotechnology', 'Biotechnology', [
    'Tools|Restriction enzymes cut DNA at palindromic sites; ligase joins; plasmids act as vectors; PCR amplifies.',
    'Applications|Bt crops, recombinant insulin, gene therapy.',
  ], ['Molecular scissors are:|restriction enzymes|ligases|polymerases|helicases', 'The enzyme used in PCR is:|Taq polymerase|DNA ligase|pepsin|amylase', 'DNA fragments are separated by size using:|gel electrophoresis|chromatography of pigments|distillation|filtration']],
]);

export const zoologyPack4 = build('jnz4', 'science', { neet: 'zoology' }, [
  ['bio.animal-kingdom', 'Animal Kingdom', [
    'Basis|Symmetry, germ layers, body cavity and segmentation.',
    'Markers|Porifera: canal system. Cnidaria: cnidoblasts. Arthropoda: jointed legs. Echinodermata: water vascular system.',
  ], ['The largest animal phylum is:|Arthropoda|Mollusca|Chordata|Annelida', 'A water vascular system is found in:|Echinodermata|Porifera|Annelida|Mollusca', 'Cnidoblasts are typical of:|Cnidaria|Porifera|Platyhelminthes|Arthropoda']],
  ['bio.excretion', 'Excretory Products', [
    'Nephron|Filtration, reabsorption and secretion form urine.',
    'Control|ADH saves water; the renin-angiotensin system raises blood pressure.',
  ], ['The functional unit of the kidney is the:|nephron|neuron|alveolus|villus', 'Urea is formed mainly in the:|liver|kidney|spleen|lung', 'ADH is released from the:|posterior pituitary|adrenal cortex|pancreas|thyroid']],
  ['bio.locomotion', 'Locomotion and Movement', [
    'Muscle|Sliding filament theory: actin slides over myosin; Ca²⁺ binds troponin.',
    'Skeleton|The adult human has 206 bones.',
  ], ['The number of bones in an adult human is:|206|300|106|256', 'Calcium ions bind to:|troponin|myosin head|collagen|keratin', 'The functional unit of muscle contraction is the:|sarcomere|nephron|axon|osteon']],
  ['bio.neural', 'Neural Control and Coordination', [
    'Impulse|Resting membrane is polarised; Na⁺ entry depolarises it.',
    'System|Brain and spinal cord form the central system; nerves form the peripheral system.',
  ], ['Depolarisation is mainly due to entry of:|sodium ions|potassium ions|chloride ions|proteins', 'Balance and posture are controlled by the:|cerebellum|cerebrum|medulla|hypothalamus', 'Gaps in the myelin sheath are:|nodes of Ranvier|synapses|dendrites|Nissl bodies']],
  ['bio.hormones', 'Chemical Coordination', [
    'Glands|Pituitary, thyroid, parathyroid, adrenal, pancreas, pineal, thymus and gonads.',
    'Pairs|Insulin lowers and glucagon raises blood sugar; PTH raises and thyrocalcitonin lowers blood calcium.',
  ], ['Insulin is secreted by:|beta cells of the islets|alpha cells of the islets|adrenal medulla|thyroid follicles', 'Iodine deficiency affects the:|thyroid|pancreas|adrenal|pineal', 'The emergency hormone is:|adrenaline|melatonin|oxytocin|prolactin']],
  ['bio.health-disease', 'Human Health and Disease', [
    'Pathogens|Typhoid: Salmonella. Malaria: Plasmodium, carried by female Anopheles. AIDS: HIV.',
    'Immunity|Innate and acquired; B cells make antibodies, T cells give cell-mediated immunity.',
  ], ['Malaria is transmitted by:|female Anopheles|male Anopheles|Aedes only|housefly', 'Antibodies are produced by:|B lymphocytes|platelets|RBCs|neurons', 'The Widal test is used for:|typhoid|malaria|AIDS|tuberculosis']],
]);
