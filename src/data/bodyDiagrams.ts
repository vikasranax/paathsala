// Original schematic diagrams (not to scale). A front view: the body's right is on your left.
// Each part: name, note, colour, SVG path, line width (0 = filled shape), number position.
export type Part = [name: string, note: string, color: string, path: string, width: number, x: number, y: number];
// Each notes line is 'Heading|point|point'.
export type Diagram = { title: string; parts: Part[]; notes: string[] };

export const diagrams: Diagram[] = [
  {
    title: 'Heart',
    parts: [
      ['Superior vena cava', 'Returns deoxygenated blood from the upper body to the right atrium.', '#3a6ea5', 'M95 40 L95 135', 26, 95, 55],
      ['Inferior vena cava', 'Returns deoxygenated blood from the lower body to the right atrium.', '#2f5a88', 'M92 192 L62 222 L48 310', 22, 52, 285],
      ['Right atrium', 'Receives deoxygenated blood. The SA node lies in its upper wall.', '#5b8fd1', 'M70 130 Q50 175 80 210 L140 200 L140 135 Q105 110 70 130 Z', 0, 95, 165],
      ['Right ventricle', 'Pumps blood into the pulmonary artery.', '#4a7ab8', 'M80 214 Q95 300 165 330 L150 205 Z', 0, 115, 255],
      ['Pulmonary artery', 'Carries deoxygenated blood to the lungs. A semilunar valve guards it.', '#7aa6dd', 'M148 205 L148 120 Q150 90 215 90', 22, 195, 92],
      ['Aorta', 'Carries oxygenated blood to the body. A semilunar valve guards it.', '#c1363d', 'M175 205 L175 85 Q180 35 225 55 L235 110', 24, 190, 52],
      ['Pulmonary veins', 'Bring oxygenated blood from the lungs to the left atrium.', '#e8747a', 'M280 140 L220 155 M280 170 L220 170', 12, 265, 156],
      ['Left atrium', 'Receives oxygenated blood.', '#e0636a', 'M160 135 L160 195 L230 205 Q255 165 225 135 Q195 115 160 135 Z', 0, 200, 165],
      ['Left ventricle', 'Has the thickest wall and pumps blood to the whole body.', '#b23a42', 'M157 205 L172 330 Q240 300 235 212 Z', 0, 195, 275],
      ['Tricuspid valve', 'Three cusps between the right atrium and right ventricle.', '#f4c542', 'M95 210 L107 220 L119 208 L131 218 L143 206', 4, 119, 222],
      ['Bicuspid (mitral) valve', 'Two cusps between the left atrium and left ventricle.', '#f4a742', 'M175 210 L190 222 L205 211 L220 220', 4, 198, 225],
      ['Interventricular septum', 'The thick wall separating the two ventricles.', '#5e1b22', 'M153 210 L168 326', 7, 162, 296],
    ],
    notes: [
      'Structure|A muscular organ of mesodermal origin, inside a double-walled pericardium.|Two atria and two ventricles. Chordae tendineae hold the AV valve cusps.',
      'Conducting system|SA node (pacemaker, about 70-75 per minute), then AV node, bundle of His and Purkinje fibres.',
      'Cardiac cycle|About 0.8 s. Stroke volume about 70 mL; cardiac output about 5 L per minute.|First sound (lub): AV valves close. Second (dub): semilunar valves close.',
      'ECG|P: atrial depolarisation. QRS: ventricular depolarisation. T: ventricular repolarisation.',
      'Circulation|Double circulation: pulmonary and systemic, so oxygenated and deoxygenated blood do not mix.',
      'Disorders|Hypertension (140/90 or higher), coronary artery disease, angina and heart failure.',
    ],
  },
  {
    title: 'Digestive system',
    parts: [
      ['Mouth', 'Teeth chew food and the tongue mixes it with saliva.', '#d9687a', 'M130 22 Q150 10 170 22 Q150 40 130 22 Z', 0, 150, 23],
      ['Salivary glands', 'Three pairs. Saliva has amylase and lysozyme.', '#e8a15a', 'M182 34 a14 10 0 1 0 28 0 a14 10 0 1 0 -28 0', 0, 196, 34],
      ['Oesophagus', 'Moves food to the stomach by peristalsis.', '#c98a5a', 'M150 34 L150 130 L170 150', 12, 150, 80],
      ['Liver', 'The largest gland; its hepatocytes make bile.', '#8d4a3a', 'M55 140 Q110 120 165 145 L120 190 Q60 195 55 140 Z', 0, 95, 155],
      ['Stomach', 'Parietal cells secrete HCl and intrinsic factor; chief cells secrete pepsinogen.', '#e59866', 'M168 145 Q235 135 232 190 Q225 232 160 220 Q200 195 168 145 Z', 0, 212, 180],
      ['Gall bladder', 'Stores and concentrates bile.', '#4f8a54', 'M103 185 Q98 215 115 214 Q128 205 118 185 Z', 0, 112, 200],
      ['Pancreas', 'Exocrine: digestive enzymes. Endocrine: insulin and glucagon.', '#e8c25a', 'M128 232 Q170 222 215 232 Q175 250 128 232 Z', 0, 190, 234],
      ['Large intestine', 'Caecum, colon and rectum. Absorbs water and some minerals.', '#a9745b', 'M90 345 L85 255 L225 255 L225 340 L170 350', 20, 85, 300],
      ['Small intestine', 'Duodenum, jejunum and ileum. Most digestion ends and most absorption happens here.', '#e8a0a8', 'M120 265 H195 Q210 280 195 285 H120 Q105 300 120 305 H195 Q210 320 195 325 H115', 14, 157, 285],
      ['Appendix', 'A narrow finger-like tube from the caecum; a vestigial organ in humans.', '#7a4f3d', 'M90 345 Q80 375 100 385', 7, 88, 372],
      ['Rectum', 'Stores faeces before egestion.', '#8a5a45', 'M170 350 L160 392', 18, 164, 375],
    ],
    notes: [
      'Teeth and wall|Dental formula 2123/2123; humans are thecodont, diphyodont and heterodont.|Wall layers from outside: serosa, muscularis, submucosa, mucosa.',
      'Digestion by site|Mouth: amylase starts starch. Stomach: pepsin acts on proteins.|Small intestine: trypsinogen is activated by enterokinase; lipases act on emulsified fats.',
      'Absorption|Glucose and amino acids enter blood capillaries. Fats enter lacteals as chylomicrons.',
      'Energy values|Physiological: carbohydrate and protein about 4 kcal/g, fat about 9 kcal/g.',
      'Disorders|Jaundice, vomiting, diarrhoea, constipation, indigestion, marasmus and kwashiorkor.',
    ],
  },
  {
    title: 'Respiratory system',
    parts: [
      ['Nasal cavity', 'Filters, warms and moistens air.', '#d9687a', 'M122 30 Q150 2 178 30 L166 46 H134 Z', 0, 150, 28],
      ['Pharynx', 'The common passage for food and air.', '#c98a5a', 'M150 50 L150 80', 18, 150, 64],
      ['Larynx', 'The voice box; the epiglottis covers its opening during swallowing.', '#8d6ab0', 'M135 84 H165 L159 112 H141 Z', 0, 150, 97],
      ['Trachea', 'The windpipe, held open by C-shaped cartilage rings.', '#5b8fd1', 'M150 114 L150 180', 15, 150, 140],
      ['Right lung', 'Has three lobes. A double pleura covers each lung.', '#f2b8bf', 'M128 132 Q55 140 40 300 Q48 332 138 300 Z', 0, 62, 250],
      ['Left lung', 'Has two lobes and makes room for the heart.', '#eea6af', 'M172 132 Q245 140 260 300 Q250 332 182 304 Q155 265 172 215 Z', 0, 238, 250],
      ['Bronchi and bronchioles', 'The trachea divides into branches that end in alveoli.', '#2f6f9f', 'M150 180 L105 228 M150 180 L195 228 M118 214 L82 220 M182 214 L218 220 M105 228 L92 260 M195 228 L208 260', 7, 122, 210],
      ['Alveoli', 'Thin-walled air sacs where gases are exchanged.', '#c1363d', 'M80 272 a9 9 0 1 0 18 0 a9 9 0 1 0 -18 0 M97 278 a9 9 0 1 0 18 0 a9 9 0 1 0 -18 0 M84 289 a9 9 0 1 0 18 0 a9 9 0 1 0 -18 0', 0, 98, 281],
      ['Diaphragm', 'A dome-shaped muscle. It contracts and flattens during inspiration.', '#a9745b', 'M30 350 Q150 290 270 350', 12, 150, 321],
    ],
    notes: [
      'Breathing|Inspiration: diaphragm and external intercostals contract, so chest volume rises and pressure falls.|Normal expiration is passive.',
      'Volumes|Tidal about 500 mL; inspiratory reserve 2500-3000 mL; expiratory reserve 1000-1100 mL; residual 1100-1200 mL.|Vital capacity = TV + IRV + ERV. Total lung capacity = VC + RV.',
      'Gas transport|Oxygen: about 97% on haemoglobin. Carbon dioxide: about 70% as bicarbonate, 20-25% as carbamino-haemoglobin, 7% dissolved.',
      'Regulation|Rhythm centre in the medulla; pneumotaxic centre in the pons.',
      'Disorders|Asthma, emphysema (damaged alveolar walls) and occupational lung diseases.',
    ],
  },
  {
    title: 'Nephron',
    parts: [
      ['Afferent arteriole', 'Brings blood into the glomerulus.', '#d9444c', 'M22 24 L64 62', 10, 34, 35],
      ['Efferent arteriole', 'Narrower vessel that carries blood away, keeping filtration pressure high.', '#8b2a2f', 'M90 62 L138 24', 6, 126, 33],
      ['Glomerulus', 'A tuft of capillaries where ultrafiltration occurs.', '#c1363d', 'M55 75 a22 22 0 1 0 44 0 a22 22 0 1 0 -44 0', 0, 77, 75],
      ['Bowman’s capsule', 'A double-walled cup with podocytes that collects the filtrate.', '#e59866', 'M95 40 Q35 25 38 75 Q42 125 98 108', 10, 40, 75],
      ['Proximal convoluted tubule', 'Reabsorbs about 70-80% of water and electrolytes, and nearly all glucose and amino acids.', '#e8c25a', 'M98 108 Q140 140 105 150 Q80 170 130 170 Q175 160 150 195 L140 210', 12, 118, 160],
      ['Loop of Henle', 'The descending limb passes water; the ascending limb moves out salt. It builds the medullary gradient.', '#5b8fd1', 'M140 210 L140 345 Q158 372 176 345 L176 200', 10, 158, 358],
      ['Distal convoluted tubule', 'Conditional reabsorption of sodium and water; secretes H⁺ and K⁺.', '#4f8a54', 'M176 200 Q160 165 200 170 Q235 185 215 145 Q200 115 250 120', 12, 215, 150],
      ['Collecting duct', 'Concentrates urine; ADH increases water reabsorption.', '#8d6ab0', 'M250 95 L250 380', 18, 250, 260],
    ],
    notes: [
      'Basics|About one million nephrons in each kidney: cortical and juxtamedullary.|GFR about 125 mL per minute (180 L a day); urine about 1.5 L a day.',
      'Urine formation|Glomerular filtration, tubular reabsorption and tubular secretion.',
      'Counter current|Loop of Henle and vasa recta raise medullary osmolarity from about 300 to 1200 mOsmol/L.',
      'Regulation|ADH, the renin-angiotensin-aldosterone system (renin from JG cells) and atrial natriuretic factor.',
      'Excretory types|Ammonotelic (many fishes), ureotelic (mammals), uricotelic (birds and reptiles).',
      'Disorders|Uraemia, kidney stones and glomerulonephritis. Haemodialysis removes urea when kidneys fail.',
    ],
  },
];

diagrams.push(
  {
    title: 'Neuron',
    parts: [
      ['Dendrites', 'Short branches that carry impulses towards the cell body.', '#8d6ab0', 'M75 70 L35 35 M75 70 L25 80 M75 70 L45 125 M75 70 L100 25 M75 70 L130 55', 7, 30, 38],
      ['Cell body', 'Contains the nucleus and Nissl’s granules.', '#e59866', 'M45 75 a35 35 0 1 0 70 0 a35 35 0 1 0 -70 0', 0, 58, 88],
      ['Nucleus', 'Controls the activities of the cell.', '#7a3b2e', 'M68 70 a13 13 0 1 0 26 0 a13 13 0 1 0 -26 0', 0, 81, 70],
      ['Axon', 'A long fibre that carries impulses away from the cell body.', '#5b8fd1', 'M105 95 L230 300', 9, 125, 128],
      ['Myelin sheath', 'Insulating layer made by Schwann cells.', '#e8c25a', 'M126 130 L145 161 M157 180 L176 212 M188 231 L207 263', 24, 167, 196],
      ['Node of Ranvier', 'Gap in the myelin; the impulse jumps from node to node.', '#c1363d', 'M145 170 a6 6 0 1 0 12 0 a6 6 0 1 0 -12 0', 0, 130, 184],
      ['Synaptic knobs', 'Release neurotransmitters into the synapse.', '#4f8a54', 'M230 300 L205 350 M230 300 L240 360 M230 300 L275 335 M205 350 h1 M240 360 h1 M275 335 h1', 10, 258, 362],
    ],
    notes: [
      'Types|Multipolar (cerebral cortex), bipolar (retina) and unipolar (mainly embryonic).',
      'Nerve impulse|At rest the inside is negative; the Na⁺/K⁺ pump moves 3 Na⁺ out for 2 K⁺ in.|Depolarisation: Na⁺ enters. Repolarisation: K⁺ leaves.',
      'Synapse|Electrical synapses are faster. Chemical synapses use neurotransmitters such as acetylcholine.',
    ],
  },
  {
    title: 'Brain',
    parts: [
      ['Cerebrum', 'Thinking, memory, speech and voluntary actions.', '#eea6af', 'M40 190 Q30 70 150 60 Q275 65 265 180 Q260 240 190 225 Q120 235 70 220 Q42 215 40 190 Z', 0, 150, 105],
      ['Corpus callosum', 'A band of fibres joining the two cerebral hemispheres.', '#fff1c9', 'M95 170 Q150 130 210 170', 12, 150, 150],
      ['Thalamus', 'Relay centre for sensory and motor signals.', '#8d6ab0', 'M130 185 a24 17 0 1 0 48 0 a24 17 0 1 0 -48 0', 0, 154, 185],
      ['Hypothalamus', 'Controls temperature, hunger, thirst and releasing hormones.', '#4f8a54', 'M115 205 a16 12 0 1 0 32 0 a16 12 0 1 0 -32 0', 0, 124, 208],
      ['Midbrain', 'Between the forebrain and pons; handles visual and auditory reflexes.', '#5b8fd1', 'M160 205 L170 245', 22, 168, 224],
      ['Pons', 'Fibre tracts connecting parts of the brain; helps control breathing.', '#e59866', 'M150 262 a24 20 0 1 0 48 0 a24 20 0 1 0 -48 0', 0, 162, 262],
      ['Medulla oblongata', 'Controls breathing, heart rate and reflexes such as vomiting.', '#c1363d', 'M178 282 L188 345', 24, 183, 315],
      ['Cerebellum', 'Maintains posture, balance and coordination.', '#c98a5a', 'M205 240 Q275 225 268 275 Q245 320 200 285 Z', 0, 240, 268],
    ],
    notes: [
      'Divisions|Forebrain: cerebrum, thalamus, hypothalamus. Midbrain. Hindbrain: pons, cerebellum, medulla.',
      'Protection|Cranium and three meninges: dura mater, arachnoid and pia mater.',
      'Matter|In the cerebrum grey matter is outside and white matter inside.',
      'Limbic system|Includes the amygdala and hippocampus; linked with emotion and motivation.',
    ],
  },
  {
    title: 'Eye',
    parts: [
      ['Sclera', 'The tough white outer coat.', '#b9bec9', 'M55 200 a100 100 0 1 0 200 0 a100 100 0 1 0 -200 0', 10, 155, 100],
      ['Choroid', 'A vascular, pigmented middle layer.', '#8d4a3a', 'M68 200 a87 87 0 1 0 174 0 a87 87 0 1 0 -174 0', 8, 155, 287],
      ['Retina', 'Has rods for dim light and cones for colour.', '#e8a15a', 'M150 123 Q235 125 232 200 Q235 275 150 277', 8, 222, 160],
      ['Cornea', 'The transparent front part that bends light most.', '#7ac4e8', 'M68 155 Q20 200 68 245', 9, 40, 200],
      ['Iris', 'Controls the size of the pupil.', '#4f8a54', 'M85 140 L85 180 M85 220 L85 260', 10, 85, 158],
      ['Lens', 'Held by ligaments; changes shape to focus.', '#5b8fd1', 'M105 165 Q135 200 105 235 Q80 200 105 165 Z', 0, 106, 200],
      ['Fovea', 'The point of sharpest vision; only cones.', '#c1363d', 'M222 200 a8 8 0 1 0 16 0 a8 8 0 1 0 -16 0', 0, 214, 202],
      ['Optic nerve', 'Carries impulses to the brain. The blind spot lies where it leaves.', '#e8c25a', 'M243 235 L290 270', 18, 272, 257],
    ],
    notes: [
      'Chambers|Aqueous humour lies in front of the lens; vitreous humour behind it.',
      'Pigments|Rhodopsin (rods) contains retinal, made from vitamin A. Cones give colour and daylight vision.',
      'Defects|Myopia: concave lens. Hypermetropia: convex lens. Cataract: clouded lens.',
    ],
  },
  {
    title: 'Ear',
    parts: [
      ['Pinna', 'Collects sound waves.', '#e8a15a', 'M70 90 Q15 110 30 200 Q40 290 85 300 Q75 250 90 215 L90 180 Q95 110 70 90 Z', 0, 55, 150],
      ['Auditory canal', 'Leads sound to the eardrum.', '#c98a5a', 'M88 198 L140 198', 20, 112, 198],
      ['Tympanic membrane', 'The eardrum; vibrates with sound.', '#c1363d', 'M144 175 L150 222', 7, 144, 232],
      ['Ear ossicles', 'Malleus, incus and stapes amplify vibrations.', '#8d6ab0', 'M153 195 L167 175 L178 196 L192 192', 7, 168, 165],
      ['Semicircular canals', 'Three canals that sense rotation of the head.', '#5b8fd1', 'M195 180 C165 95 235 95 210 170 M210 170 C230 100 290 150 222 185', 9, 232, 122],
      ['Cochlea', 'Coiled tube with the organ of Corti, the hearing receptor.', '#4f8a54', 'M205 200 C260 185 270 265 220 255 C190 245 205 212 232 222 C248 232 232 245 222 235', 10, 252, 248],
      ['Eustachian tube', 'Joins the middle ear to the pharynx and equalises pressure.', '#a9745b', 'M172 210 L200 320', 9, 190, 288],
    ],
    notes: [
      'Regions|Outer ear (pinna, canal), middle ear (ossicles), inner ear (cochlea and vestibular apparatus).',
      'Hearing|Sound moves the eardrum, ossicles and oval window; fluid waves bend hair cells on the basilar membrane.',
      'Balance|Otolith organs (utricle, saccule) sense gravity and straight movement; cristae in the canals sense rotation.',
    ],
  },
);
