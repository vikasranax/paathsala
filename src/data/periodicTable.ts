// The 118 elements as "symbol name", in order of atomic number.
const LIST = 'H Hydrogen,He Helium,Li Lithium,Be Beryllium,B Boron,C Carbon,N Nitrogen,O Oxygen,F Fluorine,Ne Neon,Na Sodium,Mg Magnesium,Al Aluminium,Si Silicon,P Phosphorus,S Sulfur,Cl Chlorine,Ar Argon,K Potassium,Ca Calcium,Sc Scandium,Ti Titanium,V Vanadium,Cr Chromium,Mn Manganese,Fe Iron,Co Cobalt,Ni Nickel,Cu Copper,Zn Zinc,Ga Gallium,Ge Germanium,As Arsenic,Se Selenium,Br Bromine,Kr Krypton,Rb Rubidium,Sr Strontium,Y Yttrium,Zr Zirconium,Nb Niobium,Mo Molybdenum,Tc Technetium,Ru Ruthenium,Rh Rhodium,Pd Palladium,Ag Silver,Cd Cadmium,In Indium,Sn Tin,Sb Antimony,Te Tellurium,I Iodine,Xe Xenon,Cs Caesium,Ba Barium,La Lanthanum,Ce Cerium,Pr Praseodymium,Nd Neodymium,Pm Promethium,Sm Samarium,Eu Europium,Gd Gadolinium,Tb Terbium,Dy Dysprosium,Ho Holmium,Er Erbium,Tm Thulium,Yb Ytterbium,Lu Lutetium,Hf Hafnium,Ta Tantalum,W Tungsten,Re Rhenium,Os Osmium,Ir Iridium,Pt Platinum,Au Gold,Hg Mercury,Tl Thallium,Pb Lead,Bi Bismuth,Po Polonium,At Astatine,Rn Radon,Fr Francium,Ra Radium,Ac Actinium,Th Thorium,Pa Protactinium,U Uranium,Np Neptunium,Pu Plutonium,Am Americium,Cm Curium,Bk Berkelium,Cf Californium,Es Einsteinium,Fm Fermium,Md Mendelevium,No Nobelium,Lr Lawrencium,Rf Rutherfordium,Db Dubnium,Sg Seaborgium,Bh Bohrium,Hs Hassium,Mt Meitnerium,Ds Darmstadtium,Rg Roentgenium,Cn Copernicium,Nh Nihonium,Fl Flerovium,Mc Moscovium,Lv Livermorium,Ts Tennessine,Og Oganesson';

export type Element = { z: number; symbol: string; name: string; period: number; group: number | null; row: number; col: number; block: string; category: string };

function place(z: number): [row: number, col: number, period: number] {
  if (z === 1) return [1, 1, 1];
  if (z === 2) return [1, 18, 1];
  if (z <= 18) { const period = z <= 10 ? 2 : 3; const n = z - (period === 2 ? 2 : 10); return [period, n <= 2 ? n : n + 10, period]; }
  if (z <= 36) return [4, z - 18, 4];
  if (z <= 54) return [5, z - 36, 5];
  if (z <= 56) return [6, z - 54, 6];
  if (z <= 71) return [8, z - 54, 6];
  if (z <= 86) return [6, z - 68, 6];
  if (z <= 88) return [7, z - 86, 7];
  if (z <= 103) return [9, z - 86, 7];
  return [7, z - 100, 7];
}

function categoryOf(z: number, col: number, row: number): string {
  if (row === 8) return 'Lanthanoid';
  if (row === 9) return 'Actinoid';
  if ([5, 14, 32, 33, 51, 52].includes(z)) return 'Metalloid';
  if ([1, 6, 7, 8, 15, 16, 34].includes(z)) return 'Non-metal';
  if (col === 18) return 'Noble gas';
  if (col === 17) return 'Halogen';
  if (col === 1) return 'Alkali metal';
  if (col === 2) return 'Alkaline earth metal';
  return col <= 12 ? 'Transition metal' : 'Other metal';
}

export const elements: Element[] = LIST.split(',').map((item, i) => {
  const z = i + 1;
  const [symbol, name] = item.split(' ');
  const [row, col, period] = place(z);
  const f = row >= 8;
  const block = f ? 'f' : col <= 2 || z === 2 ? 's' : col <= 12 ? 'd' : 'p';
  return { z, symbol, name, period, group: f ? null : col, row, col, block, category: categoryOf(z, col, row) };
});

export const categoryColors: Record<string, string> = {
  'Alkali metal': '#ffb4a2', 'Alkaline earth metal': '#ffd6a5', 'Transition metal': '#fdf0a6', 'Other metal': '#cdeac0', Metalloid: '#a8e6cf',
  'Non-metal': '#a9def9', Halogen: '#bdc8ff', 'Noble gas': '#e2c6ff', Lanthanoid: '#ffc8dd', Actinoid: '#f1c0e8',
};

export const tricks: { title: string; line: string; stands: string }[] = [
  { title: 'Group 1', line: 'Hali Na Ki Rab Se Fariyaad', stands: 'H, Li, Na, K, Rb, Cs, Fr' },
  { title: 'Group 2', line: 'Beta Mange Car Scooter, Baap Razi', stands: 'Be, Mg, Ca, Sr, Ba, Ra' },
  { title: 'Group 17', line: 'Fir Kal Bahar I Aunty', stands: 'F, Cl, Br, I, At' },
  { title: 'Group 18', line: 'He Never Arrived; Karan Xeroxed Rani’s notes', stands: 'He, Ne, Ar, Kr, Xe, Rn' },
  { title: 'First transition series', line: 'Scary Tiny Vicious Creatures Mostly Feel Cold, Nights Cuddling Zebras', stands: 'Sc, Ti, V, Cr, Mn, Fe, Co, Ni, Cu, Zn' },
  { title: 'Reactivity series', line: 'Please Stop Calling Me A Careless Zebra, Instead Try Learning How Copper Saves Gold', stands: 'K, Na, Ca, Mg, Al, C, Zn, Fe, Sn, Pb, H, Cu, Ag, Au (C and H for reference)' },
  { title: 'Oxidation and reduction', line: 'OIL RIG', stands: 'Oxidation Is Loss, Reduction Is Gain (of electrons)' },
];
