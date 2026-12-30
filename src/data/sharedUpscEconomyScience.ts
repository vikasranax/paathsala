import { makePack } from './packMaker';

export const upscEconomyPack = makePack('ueco', { 'upsc-cse': 'economy', 'ibps-po': 'ga-banking', 'sbi-po': 'ga-banking' }, [
  ['eco.basic-concepts', 'Basic Concepts', [
    'Real GDP removes the effect of price changes; nominal GDP does not.',
    'The inflation target is CPI based: 4% with a band of 2% either side.',
  ], [
    'GDP measured at constant prices is called:|Real GDP|Nominal GDP|Net GDP|Potential GDP',
    'India’s inflation target is measured using the:|Consumer Price Index|Wholesale Price Index|GDP deflator|Index of Industrial Production',
    'The rate at which the RBI lends short term to banks against securities is the:|Repo rate|Reverse repo rate|Bank deposit rate|Cash reserve ratio',
    'A general and sustained fall in prices is called:|Deflation|Disinflation|Stagflation|Reflation',
  ]],
  ['eco.poverty-inclusion', 'Poverty and Inclusion', [
    'Tendulkar (2009) and Rangarajan (2014) committees studied poverty estimation.',
    'NITI Aayog’s Multidimensional Poverty Index covers health, education and standard of living. PM Jan Dhan Yojana began in 2014.',
  ], [
    'PM Jan Dhan Yojana was launched in:|2014|2011|2016|2019',
    'Which is a dimension of the Multidimensional Poverty Index?|Standard of living|Military spending|Exports|Stock market value',
    'Which committee on poverty estimation reported in 2009?|Tendulkar|Rangarajan|Narasimham|Kelkar',
    'Financial inclusion mainly means:|access to affordable financial services|higher stock prices|more foreign loans|fewer bank branches',
  ]],
  ['eco.industry-infra-external', 'Industry, Infrastructure and External Sector', [
    'The New Industrial Policy of 1991 ended most industrial licensing.',
    'The current account covers goods, services, income and transfers. FDI brings lasting interest; portfolio flows can leave quickly.',
  ], [
    'Most industrial licensing was ended by the policy of:|1991|1956|1980|2005',
    'Remittances are recorded in the:|Current account|Capital account|Fiscal account|Revenue budget',
    'Which flow is usually the most volatile?|Foreign portfolio investment|Foreign direct investment|Long-term aid|Sovereign gold holding',
    'India’s foreign exchange reserves are managed by the:|RBI|SEBI|Finance Commission|EXIM Bank',
  ]],
]);

export const upscScienceGeoPack = makePack('usci', { 'upsc-cse': 'science', 'ssc-cgl': 'ga', 'rrb-ntpc': 'ga-railway' }, [
  ['sci.physics-everyday', 'Everyday Physics', [
    'Scattering makes the sky blue. Total internal reflection guides light in optical fibres.',
    'A pressure cooker raises the boiling point of water.',
  ], [
    'The sky looks blue mainly because of:|scattering of light|reflection from oceans|total internal reflection|diffraction by clouds',
    'Optical fibres work on:|total internal reflection|interference|polarisation|dispersion',
    'A pressure cooker cooks faster because pressure:|raises the boiling point|lowers the boiling point|lowers the temperature|removes heat loss fully',
    'Short-sightedness is corrected using a:|concave lens|convex lens|cylindrical mirror|plane mirror',
  ]],
  ['sci.biotech-nano', 'Biotechnology and Nanotechnology', [
    'PCR makes many copies of DNA. CRISPR-Cas9 edits genes.',
    'Nanoscale means about 1 to 100 nanometres. Graphene is a single layer of carbon atoms.',
  ], [
    'PCR is used to:|amplify DNA|measure blood pressure|separate metals|cool vaccines',
    'CRISPR-Cas9 is a tool for:|gene editing|water purification|satellite navigation|data storage',
    'Bt cotton carries a gene from:|a bacterium|a fungus|a virus|an insect',
    'Graphene is a single layer of:|carbon atoms|silicon atoms|boron atoms|gold atoms',
  ]],
  ['env.sustainable-practices', 'Sustainable Practices', [
    'Reduce, reuse, recycle. A circular economy keeps materials in use.',
    'Mission LiFE (2022) promotes lifestyles that are kind to the environment. Sikkim became the first fully organic state.',
  ], [
    'Mission LiFE stands for:|Lifestyle for Environment|Life in Forest Ecosystems|Low Impact Fuel Economy|Livelihood for Every Farmer',
    'India’s first fully organic state is:|Sikkim|Kerala|Mizoram|Meghalaya',
    'Extended Producer Responsibility makes producers responsible for:|managing products after use|setting retail prices|training consumers only|exporting all waste',
    'A circular economy aims to:|keep materials in use|increase landfill|use each item once|raise raw material demand',
  ]],
  ['geo.minerals-industries', 'Minerals and Industries', [
    'Jharia is known for coking coal, Khetri for copper and Bailadila for iron ore.',
    'Bhilai, Rourkela and Durgapur steel plants were set up with Soviet, West German and British help.',
  ], [
    'Khetri is known for:|copper|iron ore|coal|bauxite',
    'The Bailadila iron ore mines are in:|Chhattisgarh|Jharkhand|Odisha|Karnataka',
    'The Rourkela steel plant was set up with help from:|West Germany|Soviet Union|United Kingdom|Japan',
    'Jharia is famous for:|coking coal|mica|manganese|petroleum',
  ]],
]);
