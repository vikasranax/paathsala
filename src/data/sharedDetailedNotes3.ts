import { notesPack } from './sharedDetailedNotes1';
import type { TopicKey } from './topics';

// Each section is 'Heading|point|point'.
type Row = [TopicKey, string, string[]];
const build = (slug: string, category: string, rows: Row[]) =>
  notesPack(slug, category, rows.map(([key, title, sections]) => [key, title, sections.map((s) => { const [heading, ...points] = s.split('|'); return [heading, points] as [string, string[]]; })]));

export const geographyNotesPack = build('dng', 'geography', [
  ['geo.geomorphology', 'Geomorphology in detail', [
    'Earth’s interior|Crust, mantle and core, separated by the Moho and Gutenberg discontinuities.|S-waves do not pass through liquids, which shows the outer core is liquid.',
    'Plate tectonics|Divergent boundaries make ridges and rifts; convergent boundaries make trenches and fold mountains; transform boundaries cause earthquakes.|The Himalayas rose where the Indian and Eurasian plates collided.',
    'Rocks and processes|Igneous, sedimentary and metamorphic rocks. Weathering breaks rock in place; erosion carries it away.',
    'Landforms|Rivers: V-shaped valleys, meanders, deltas. Glaciers: U-shaped valleys, moraines. Wind: dunes, loess. Limestone: karst, stalactites and stalagmites.',
  ]],
  ['geo.climatology', 'Climatology in detail', [
    'Layers of the atmosphere|Troposphere (weather), stratosphere (ozone layer), mesosphere (meteors burn), thermosphere (ionosphere), exosphere.',
    'Pressure and winds|Equatorial low, subtropical highs, subpolar lows and polar highs drive trade winds, westerlies and polar easterlies.|The Coriolis effect turns winds right in the Northern Hemisphere and left in the Southern.',
    'Rain and storms|Convectional, orographic and cyclonic rainfall.|Tropical cyclones are called hurricanes in the Atlantic and typhoons in the north-west Pacific.',
    'Ocean-atmosphere links|El Niño is unusual warming of the eastern Pacific and often weakens the Indian monsoon. La Niña is the cool phase.',
  ]],
  ['geo.oceanography', 'Oceanography in detail', [
    'Relief|Continental shelf, slope, rise and abyssal plain; trenches are deepest. The Mariana Trench is the deepest known.',
    'Temperature and salinity|Surface salinity is high in subtropical seas with strong evaporation and low near large river mouths.',
    'Currents|Warm: Gulf Stream, Kuroshio, Brazil. Cold: Labrador, Humboldt (Peru), Benguela, California.|Good fishing grounds often lie where warm and cold currents meet.',
    'Tides|Caused mainly by the Moon’s pull. Spring tides at new and full moon; neap tides at the quarters.',
  ]],
  ['geo.india-physiography', 'Physiography of India in detail', [
    'Divisions|Himalayas, Northern Plains, Peninsular Plateau, Thar Desert, Coastal Plains and Islands.',
    'Himalayas|Himadri, Himachal and Shiwalik ranges from north to south. Kangchenjunga is the highest peak commonly counted in India.',
    'Peninsula|Old stable rock. The Western Ghats are higher and more continuous than the Eastern Ghats. Anamudi is the highest peak in the south.',
    'Coasts and islands|The west coast is narrow; the east has broad deltas. Lakshadweep is coral; Barren Island in the Andamans is an active volcano.',
  ]],
  ['geo.india-drainage', 'Drainage of India in detail', [
    'Himalayan rivers|Perennial, fed by snow and rain: Indus, Ganga and Brahmaputra systems.|Indus tributaries: Jhelum, Chenab, Ravi, Beas, Sutlej.',
    'Ganga system|Left bank: Ramganga, Gomti, Ghaghara, Gandak, Kosi. Right bank: Yamuna and Son.',
    'Peninsular rivers|East-flowing: Mahanadi, Godavari, Krishna, Kaveri, making deltas. West-flowing: Narmada and Tapi, through rift valleys to estuaries.',
    'Exam traps|The Godavari is the longest peninsular river. The Luni ends in the Rann of Kutch without reaching the sea.',
  ]],
  ['geo.india-climate', 'Climate of India in detail', [
    'Factors|Latitude, the Himalayas, distance from the sea, relief and jet streams.',
    'Seasons|Cold weather, hot weather, southwest monsoon and retreating monsoon.',
    'Monsoon|Arabian Sea and Bay of Bengal branches. It usually reaches Kerala around 1 June.|Mawsynram and Cherrapunji are among the wettest places.',
    'Local winds and rain|Loo, Kalbaisakhi, mango showers. Western disturbances bring winter rain to the north-west.',
  ]],
  ['geo.soils-vegetation', 'Soils and Vegetation in detail', [
    'Soils|Alluvial (most widespread), black (cotton), red, laterite (leached), arid and mountain soils.|Khadar is new alluvium; bhangar is old.',
    'Forests|Tropical evergreen, moist and dry deciduous, thorn, montane and mangrove.',
    'Conservation|Contour ploughing, terracing, strip cropping and shelter belts reduce erosion.',
  ]],
  ['geo.agriculture', 'Agriculture in detail', [
    'Seasons|Kharif: rice, cotton, maize, sown with the monsoon. Rabi: wheat, gram, mustard, sown in winter. Zaid: summer crops such as watermelon.',
    'Crop needs|Rice: heat and much water. Wheat: cool growing season. Cotton: black soil and frost-free days. Tea: slopes with well-drained soil and rain.',
    'Revolutions|Green (foodgrain), White (milk), Blue (fisheries), Yellow (oilseeds).',
    'Challenges|Small holdings, dependence on rain, soil health and groundwater depletion.',
  ]],
]);

export const environmentNotesPack = build('dnv', 'environment', [
  ['env.ecology', 'Ecology in detail', [
    'Organisation|Individual, population, community, ecosystem, biome, biosphere.',
    'Energy and matter|Energy flows one way; about 10% passes to the next trophic level. Nutrients cycle.',
    'Key ideas|A niche is a species’ role. An ecotone is a transition zone. Keystone species have an outsized effect.|Toxins such as DDT build up along food chains (biomagnification).',
  ]],
  ['env.biodiversity', 'Biodiversity in detail', [
    'Levels and hotspots|Genetic, species and ecosystem diversity.|Hotspots touching India: Himalaya, Indo-Burma, Western Ghats-Sri Lanka and Sundaland.',
    'Threats|Habitat loss, over-exploitation, pollution, invasive species and climate change.',
    'Conservation|In-situ: national parks, sanctuaries, biosphere reserves. Ex-situ: zoos, botanical gardens, seed banks.|India’s law: Biological Diversity Act, 2002.',
  ]],
  ['env.protected-areas', 'Protected Areas in detail', [
    'Categories|National parks have stricter protection than wildlife sanctuaries. Conservation and community reserves involve local people.',
    'Projects|Project Tiger (1973), Project Elephant (1992). Jim Corbett (1936) was India’s first national park.',
    'Biosphere reserves|Core, buffer and transition zones. The Nilgiri reserve (1986) was India’s first.',
  ]],
  ['env.climate-change', 'Climate Change in detail', [
    'Science|Greenhouse gases include carbon dioxide, methane, nitrous oxide and water vapour.',
    'Global agreements|UNFCCC (1992), Kyoto Protocol (1997), Paris Agreement (2015) with national pledges. The IPCC assesses the science.',
    'India|National Action Plan on Climate Change (2008) with eight missions. Net zero target: 2070.',
  ]],
]);

export const economyNotesPack = build('dne', 'economy', [
  ['eco.banking-monetary', 'Banking and Monetary Policy in detail', [
    'RBI|Set up in 1935 and nationalised in 1949. Issues currency, manages debt and reserves, and regulates banks.',
    'Policy tools|Repo and reverse repo rates, CRR, SLR, open market operations and the standing deposit facility.|Raising the repo rate tightens credit.',
    'Monetary Policy Committee|Six members; the RBI Governor chairs it and has a casting vote. Target: 4% CPI inflation, band 2% to 6%.',
    'Banking terms|NPA: a loan overdue for more than 90 days. CRR is kept with the RBI; SLR is held by the bank itself.',
  ]],
  ['eco.fiscal-taxation', 'Fiscal Policy and Taxation in detail', [
    'Budget|Article 112 calls it the Annual Financial Statement. Revenue and capital accounts.',
    'Deficits|Revenue deficit = revenue expenditure minus revenue receipts. Fiscal deficit = total spending minus receipts other than borrowing. Primary deficit = fiscal deficit minus interest.',
    'Taxes|Direct: income and corporation tax. Indirect: GST and customs.|GST began on 1 July 2017.',
    'Rules|The FRBM Act, 2003 sets the framework for fiscal discipline.',
  ]],
]);
