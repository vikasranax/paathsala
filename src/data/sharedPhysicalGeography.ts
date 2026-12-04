import type { ContentPack } from './contentPacks';
import { expand } from './contentTags';
import { pts } from './packHelpers';

export const physicalGeographyPack: ContentPack = {
  topicByExam: {
    'upsc-cse': 'geography',
    'ssc-cgl': 'ga',
    'rrb-ntpc': 'ga-railway',
    nda: 'gat',
    cds: 'ga-defence',
  },

  questions: [
    // Geomorphology
    { id: 'pgeo-1', text: 'The layers of the Earth from the surface inward are:', options: ['Crust, mantle, core', 'Mantle, crust, core', 'Crust, core, mantle', 'Core, mantle, crust'], correctIndex: 0 },
    { id: 'pgeo-2', text: 'The boundary between the crust and the mantle is called the:', options: ['Gutenberg discontinuity', 'Mohorovicic discontinuity', 'Lehmann discontinuity', 'Conrad discontinuity'], correctIndex: 1 },
    { id: 'pgeo-3', text: 'Which type of rock is formed by the cooling and hardening of molten magma?', options: ['Sedimentary', 'Metamorphic', 'Igneous', 'Organic'], correctIndex: 2 },
    { id: 'pgeo-4', text: 'Marble is a metamorphic rock formed from:', options: ['Granite', 'Shale', 'Sandstone', 'Limestone'], correctIndex: 3 },
    { id: 'pgeo-5', text: 'The theory of continental drift was proposed by:', options: ['Harry Hess', 'Alfred Wegener', 'Charles Lyell', 'James Hutton'], correctIndex: 1 },
    { id: 'pgeo-6', text: 'The Himalaya were formed by the collision of the Indian plate with the:', options: ['Pacific plate', 'African plate', 'Eurasian plate', 'Antarctic plate'], correctIndex: 2 },
    { id: 'pgeo-7', text: 'The "Ring of Fire", a belt of volcanoes and earthquakes, surrounds the:', options: ['Atlantic Ocean', 'Indian Ocean', 'Arctic Ocean', 'Pacific Ocean'], correctIndex: 3 },
    { id: 'pgeo-8', text: 'The seismic waves that reach a seismograph first are the:', options: ['P waves', 'S waves', 'Love waves', 'Rayleigh waves'], correctIndex: 0 },
    { id: 'pgeo-9', text: 'A U-shaped valley is typically carved by a:', options: ['River', 'Glacier', 'Wind', 'Sea wave'], correctIndex: 1 },
    { id: 'pgeo-10', text: 'Barchans are crescent-shaped dunes made by:', options: ['Glaciers', 'Rivers', 'Wind', 'Sea waves'], correctIndex: 2 },

    // Climatology
    { id: 'pgeo-11', text: 'Most weather occurs in the:', options: ['Stratosphere', 'Mesosphere', 'Thermosphere', 'Troposphere'], correctIndex: 3 },
    { id: 'pgeo-12', text: 'The ozone layer lies in the:', options: ['Troposphere', 'Stratosphere', 'Mesosphere', 'Exosphere'], correctIndex: 1 },
    { id: 'pgeo-13', text: 'The Coriolis force deflects moving air to the right in the:', options: ['Southern Hemisphere', 'Both hemispheres', 'Northern Hemisphere', 'Neither hemisphere'], correctIndex: 2 },
    { id: 'pgeo-14', text: 'The belt of calm, light winds near the equator is called the:', options: ['Roaring Forties', 'Horse latitudes', 'Polar front', 'Doldrums'], correctIndex: 3 },
    { id: 'pgeo-15', text: 'The strong westerly winds between about 40 and 50 degrees south are called the:', options: ['Roaring Forties', 'Trade winds', 'Doldrums', 'Horse latitudes'], correctIndex: 0 },
    { id: 'pgeo-16', text: 'Tropical cyclones of the north-west Pacific Ocean are called:', options: ['Hurricanes', 'Typhoons', 'Willy-willies', 'Cyclones'], correctIndex: 1 },
    { id: 'pgeo-17', text: 'The eye of a tropical cyclone is marked by:', options: ['The heaviest rain', 'The strongest winds', 'Calm, clear weather', 'Thunderstorms'], correctIndex: 2 },
    { id: 'pgeo-18', text: 'Thin, high, feathery clouds are called:', options: ['Cumulus', 'Stratus', 'Nimbus', 'Cirrus'], correctIndex: 3 },
    { id: 'pgeo-19', text: 'The Koppen classification of climates is based mainly on:', options: ['Soil type only', 'Temperature and precipitation, linked to vegetation', 'Wind direction', 'Ocean currents'], correctIndex: 1 },
    { id: 'pgeo-20', text: 'The equator receives the most insolation because:', options: ["The Sun's rays fall nearly vertically", 'Days are much longer', 'It is closest to the Sun', 'It has the most water'], correctIndex: 0 },

    // Oceanography
    { id: 'pgeo-21', text: 'The Challenger Deep, the deepest known point of the oceans, lies in the:', options: ['Puerto Rico Trench', 'Mariana Trench', 'Java Trench', 'Tonga Trench'], correctIndex: 1 },
    { id: 'pgeo-22', text: 'The average salinity of ocean water is about:', options: ['15 parts per thousand', '25 parts per thousand', '35 parts per thousand', '50 parts per thousand'], correctIndex: 2 },
    { id: 'pgeo-23', text: 'Which of these seas has low salinity because of heavy river inflow and little evaporation?', options: ['Red Sea', 'Persian Gulf', 'Mediterranean Sea', 'Baltic Sea'], correctIndex: 3 },
    { id: 'pgeo-24', text: 'The Gulf Stream is a:', options: ['Cold current of the Pacific', 'Warm current of the North Atlantic', 'Cold current of the Indian Ocean', 'Warm current of the Arctic'], correctIndex: 1 },
    { id: 'pgeo-25', text: 'The Labrador Current is a:', options: ['Warm current', 'Tidal current', 'Cold current', 'Seasonal monsoon current'], correctIndex: 2 },
    { id: 'pgeo-26', text: 'Spring tides occur when the Sun, Moon and Earth are in a line, which happens at:', options: ['First and last quarter moons', 'New moon and full moon', 'Eclipses only', 'The equinoxes only'], correctIndex: 1 },
    { id: 'pgeo-27', text: 'Neap tides occur when the Sun and the Moon are:', options: ['In the same direction', 'On opposite sides of the Earth in a line', 'At right angles to each other as seen from the Earth', 'At their greatest distance from the Earth'], correctIndex: 2 },
    { id: 'pgeo-28', text: 'The Great Barrier Reef lies off the coast of:', options: ['Brazil', 'India', 'Indonesia', 'Australia'], correctIndex: 3 },
    { id: 'pgeo-29', text: 'El Nino is a periodic warming of surface water in the:', options: ['Equatorial Pacific Ocean', 'North Atlantic Ocean', 'Southern Ocean', 'Arctic Ocean'], correctIndex: 0 },
    { id: 'pgeo-30', text: 'The continental shelf is:', options: ['The deepest part of the ocean', 'The shallow, gently sloping seabed near a coast', 'A mid-ocean ridge', 'An underwater volcano'], correctIndex: 1 },
  ],

  flashcards: [
    { id: 'pgeo-fc-1', front: "Earth's layers and discontinuities", back: 'Crust (thin: about 5 to 10 km under oceans, 30 to 70 km under continents), mantle (to about 2,900 km) and core (liquid outer, solid inner). Discontinuities: Mohorovicic (crust-mantle), Gutenberg (mantle-core), Lehmann (outer-inner core).' },
    { id: 'pgeo-fc-2', front: 'Rock types and examples', back: 'Igneous: granite, basalt. Sedimentary: sandstone, limestone, shale. Metamorphic: marble (from limestone), slate (from shale), quartzite (from sandstone), gneiss (from granite).' },
    { id: 'pgeo-fc-3', front: 'Plate tectonics', back: 'Wegener (1912): continental drift and Pangaea. Hess (1960s): sea-floor spreading. Boundaries: divergent (Mid-Atlantic Ridge), convergent (Himalaya, Andes) and transform (San Andreas). The Pacific Ring of Fire holds about three quarters of active volcanoes.' },
    { id: 'pgeo-fc-4', front: 'Earthquakes and volcanoes', back: "Focus and epicentre. P waves arrive first; S waves do not pass through liquids. Richter scale: magnitude. Mercalli scale: intensity. Volcano types: shield (Mauna Loa), composite (Fuji), caldera. Barren Island is India's only active volcano." },
    { id: 'pgeo-fc-5', front: 'Landforms by agent', back: 'River: V-valley, meander, oxbow lake, delta. Glacier: cirque, U-valley, moraine, fjord. Wind: barchan, loess. Sea waves: cliff, arch, stack, spit. Karst (limestone): sinkhole, stalactite, stalagmite.' },
    { id: 'pgeo-fc-6', front: 'Atmosphere layers', back: 'Troposphere (weather), stratosphere (ozone layer), mesosphere (coldest), thermosphere (ionosphere) and exosphere. Air: about 78% nitrogen, 21% oxygen, 0.9% argon and 0.04% carbon dioxide.' },
    { id: 'pgeo-fc-7', front: 'Heat and pressure belts', back: 'Insolation is greatest at the equator. Albedo: the share of sunlight reflected (about 30 to 35% for the Earth). Pressure belts: equatorial low, subtropical highs (horse latitudes), subpolar lows and polar highs.' },
    { id: 'pgeo-fc-8', front: 'Winds', back: 'Trade winds (towards the equator), westerlies (Roaring Forties in the south), polar easterlies. Coriolis force: right in the north, left in the south. Local winds: Loo, Chinook, Foehn, Mistral, Harmattan, Sirocco.' },
    { id: 'pgeo-fc-9', front: 'Cyclones and clouds', back: 'Tropical cyclones need warm seas (above about 26.5 degrees Celsius). Names: hurricane (Atlantic), typhoon (north-west Pacific), cyclone (Indian Ocean), willy-willy (Australia). The eye is calm. Clouds: cirrus, cumulus, stratus, nimbus.' },
    { id: 'pgeo-fc-10', front: 'Rainfall and Koppen climates', back: 'Rain types: convectional, orographic and cyclonic. Koppen groups: A tropical, B dry, C warm temperate, D cold, E polar, H highland. Examples: Af rainforest, BWh hot desert, Cs Mediterranean, ET tundra.' },
    { id: 'pgeo-fc-11', front: 'Ocean relief and salinity', back: 'Continental shelf, slope, abyssal plain, ridges and trenches (Challenger Deep in the Mariana Trench). Average salinity is about 35 per thousand: higher where evaporation is high (Red Sea), lower near river mouths and in the Baltic Sea.' },
    { id: 'pgeo-fc-12', front: 'Currents, tides and El Nino', back: 'Warm currents: Gulf Stream, Kuroshio, Brazil, Agulhas. Cold currents: Labrador, California, Peru, Benguela, West Australian. Spring tides at new and full moon; neap tides at the quarter moons. El Nino: warming of the equatorial Pacific, often with a weaker Indian monsoon.' },
  ],

  notes: [
    {
      id: 'pgeo-note-geomorphology',
      title: 'Geomorphology: Earth Interior, Rocks, Plate Tectonics and Landforms',
      sections: [
        {
          heading: 'Interior of the Earth and Rocks',
          body: pts([
            'The Earth has three layers: the thin crust (about 5 to 10 km under oceans and about 30 to 70 km under continents), the mantle down to about 2,900 km, and the core, which has a liquid outer part and a solid inner part made mostly of iron and nickel.',
            'Discontinuities: Mohorovicic (between crust and mantle), Gutenberg (between mantle and core) and Lehmann (between outer and inner core).',
            'Igneous rocks form when magma or lava cools: granite (cooled slowly inside the Earth) and basalt (cooled quickly at the surface).',
            'Sedimentary rocks form from deposited and compacted material: sandstone, limestone and shale. Fossils are found mainly in them.',
            'Metamorphic rocks are changed by heat and pressure: limestone becomes marble, shale becomes slate, sandstone becomes quartzite and granite becomes gneiss.',
            'The rock cycle links the three types: any rock can be melted, eroded or changed into another.',
          ]),
        },
        {
          heading: 'Plate Tectonics, Earthquakes and Volcanoes',
          body: pts([
            'Alfred Wegener proposed continental drift in 1912, with a single supercontinent, Pangaea. Evidence: the fit of the coastlines, matching fossils such as Glossopteris and similar rock layers.',
            'Sea-floor spreading (Harry Hess, 1960s) and plate tectonics explain how plates move. At divergent boundaries (Mid-Atlantic Ridge) plates move apart, at convergent boundaries they collide or one sinks (subduction), and at transform boundaries they slide past each other (San Andreas Fault).',
            'The Himalaya rose where the Indian plate collided with the Eurasian plate. The Andes formed where an oceanic plate sinks under South America.',
            'An earthquake starts at the focus, and the point above it on the surface is the epicentre. P waves arrive first, S waves cannot pass through liquid, and surface waves cause the most damage.',
            'The Richter scale measures magnitude (energy released) and the Mercalli scale measures intensity (effects felt).',
            "Volcano types: shield (Mauna Loa), composite (Mount Fuji, Vesuvius) and calderas. About three quarters of the world's active volcanoes lie in the Pacific Ring of Fire. Barren Island is India's only active volcano.",
          ]),
        },
        {
          heading: 'Landforms Made by Rivers, Ice, Wind and Waves',
          body: pts([
            'Rivers: V-shaped valleys, waterfalls and gorges in the upper course, meanders in the middle course, and flood plains, oxbow lakes and deltas in the lower course.',
            'Glaciers: cirques, U-shaped valleys, hanging valleys, moraines, fjords (drowned glacial valleys), drumlins and eskers.',
            'Wind: deflation hollows, mushroom rocks, barchan and seif dunes, and loess deposits (fine wind-blown silt, as in northern China).',
            'Sea waves: cliffs, caves, arches and stacks by erosion; beaches, spits and bars by deposition.',
            'Limestone (karst) regions: sinkholes, caves, stalactites that hang from the roof and stalagmites that rise from the floor.',
            'Weathering breaks rock where it lies; erosion moves it away. Mass movements such as landslides are speeded up by heavy rain and steep slopes.',
          ]),
        },
      ],
    },
    {
      id: 'pgeo-note-climatology',
      title: 'Climatology: Atmosphere, Winds and Climate',
      sections: [
        {
          heading: 'Atmosphere and Heat',
          body: pts([
            'Dry air is about 78% nitrogen, 21% oxygen, about 0.9% argon and about 0.04% carbon dioxide, with a variable amount of water vapour.',
            'Layers: the troposphere (weather; about 8 km thick at the poles and 18 km at the equator; temperature falls about 6.5 degrees Celsius per km), the stratosphere (ozone layer, up to about 50 km), the mesosphere (the coldest layer), the thermosphere (very hot; its lower part, the ionosphere, reflects radio waves) and the exosphere.',
            "Insolation is the solar energy reaching the Earth. It is greatest where the Sun's rays are most vertical, so it falls from the equator towards the poles, and it also varies with the season and the length of day.",
            'Albedo is the share of sunlight reflected. Fresh snow reflects most; forests and oceans reflect little. The Earth reflects about 30 to 35% of incoming sunlight.',
            'The greenhouse effect: gases such as carbon dioxide and methane trap heat. A temperature inversion is a rise of temperature with height, as on clear winter nights.',
          ]),
        },
        {
          heading: 'Pressure Belts, Winds and Cyclones',
          body: pts([
            'Pressure belts: the equatorial low (doldrums), the subtropical highs (horse latitudes, about 30 degrees), the subpolar lows (about 60 degrees) and the polar highs.',
            'Planetary winds: trade winds blow from the subtropical highs to the equatorial low (north-east in the north, south-east in the south); westerlies blow between about 30 and 60 degrees (the Roaring Forties in the south); polar easterlies blow out from the poles.',
            "The Coriolis force, caused by the Earth's rotation, deflects winds to the right in the Northern Hemisphere and to the left in the Southern Hemisphere. It is zero at the equator.",
            'Jet streams are narrow, fast westerly winds high in the atmosphere. The subtropical jet stream carries western disturbances to north India.',
            'Local winds: Loo (north India), Chinook (Rockies), Foehn (Alps), Mistral (France), Harmattan (West Africa) and Sirocco (Mediterranean).',
            'Tropical cyclones form over warm oceans (above about 26.5 degrees Celsius), away from the equator. They are hurricanes in the Atlantic, typhoons in the north-west Pacific, cyclones in the Indian Ocean and willy-willies in Australia. The eye is calm.',
            'Temperate (extra-tropical) cyclones form along the polar front in mid-latitudes and bring most of the rain to western Europe.',
          ]),
        },
        {
          heading: 'Moisture, Rainfall and Climate Types',
          body: pts([
            'Clouds: cirrus (high and feathery), cumulus (heaped, fair weather), stratus (layered) and nimbus (rain-bearing).',
            'Types of rainfall: convectional (heated air rises, common in the tropics), orographic or relief (air is forced up a mountain, leaving a rain shadow on the far side) and cyclonic or frontal.',
            'Koppen climate groups: A tropical, B dry, C warm temperate, D cold snow-forest, E polar and H highland.',
            'Examples: Af tropical rainforest (Amazon, Congo), Aw savanna, BWh hot desert (Sahara), Cs Mediterranean, Cfa humid subtropical, Dfc taiga, ET tundra and EF ice cap.',
            'Monsoon climates are linked to a seasonal reversal of winds, as in South Asia. El Nino years often bring a weaker monsoon.',
            'Humidity is the water vapour in the air; relative humidity compares it with the most the air could hold at that temperature.',
          ]),
        },
      ],
    },
    {
      id: 'pgeo-note-oceanography',
      title: 'Oceanography: Relief, Water, Currents and Tides',
      sections: [
        {
          heading: 'Ocean Floor and Water Properties',
          body: pts([
            'Ocean floor features: the continental shelf (shallow and gently sloping, rich in fish, oil and gas), the continental slope, the abyssal plain, mid-ocean ridges and deep trenches. The Mariana Trench holds the Challenger Deep, the deepest known point.',
            'Average salinity is about 35 parts per thousand. It is higher where evaporation is high and rain is low, as in the Red Sea (about 40), and lower near river mouths, where ice melts, and in the Baltic Sea.',
            'Surface temperature falls from the equator towards the poles. A thermocline is a layer where temperature drops sharply with depth.',
            'Density rises with salinity and falls with temperature. Cold, salty water sinks, which drives deep ocean circulation.',
            'UNCLOS (1982): territorial sea of 12 nautical miles, contiguous zone of 24 nautical miles and exclusive economic zone of 200 nautical miles from the coast.',
          ]),
        },
        {
          heading: 'Currents, Tides and El Nino',
          body: pts([
            'Currents are driven by planetary winds, differences in temperature and salinity, and the Coriolis force. Ocean gyres turn clockwise in the Northern Hemisphere and anticlockwise in the Southern Hemisphere.',
            'Warm currents: Gulf Stream and North Atlantic Drift, Kuroshio, Brazil and Agulhas. Cold currents: Labrador, Oyashio, California, Canary, Peru (Humboldt), Benguela and West Australian.',
            'Warm currents raise temperature and rainfall on the coasts they touch. Cold currents off tropical west coasts help form deserts such as the Atacama and the Namib. Where a warm and a cold current meet, as off Newfoundland, there is fog and a rich fishery.',
            'The Indian Ocean has monsoon currents that reverse direction with the seasons.',
            'Tides are caused by the gravitational pull of the Moon and the Sun. Spring tides (the highest highs and lowest lows) occur at new moon and full moon, when the Sun, Moon and Earth are in a line. Neap tides (a smaller range) occur at the first and last quarters, when they are at right angles.',
            'Most coasts have two high tides a day. The Bay of Fundy in Canada has some of the highest tides in the world.',
            'El Nino is a warming of surface water in the central and eastern equatorial Pacific every few years. It weakens the trade winds and is often linked to a weaker Indian monsoon. La Nina is the opposite phase.',
          ]),
        },
        {
          heading: 'Coral Reefs and Marine Resources',
          body: pts([
            'Corals grow in warm (about 23 to 29 degrees Celsius), clear, shallow, salty water, mostly between 30 degrees north and 30 degrees south. Types: fringing reefs, barrier reefs and atolls.',
            'The Great Barrier Reef off Queensland, Australia, is the largest reef system. Atolls make up the Lakshadweep islands and the Maldives.',
            'Coral bleaching happens when heat stress makes corals lose the algae that live in them. It is a main sign of ocean warming.',
            'Marine resources: fisheries (the Grand Banks and the Peru coast), oil and gas on continental shelves, manganese nodules on the deep sea floor, and sand and minerals.',
            'Mangroves and coral reefs protect coasts from storm surges and tsunamis.',
          ]),
        },
      ],
    },
  ],

  tags: {
    questions: expand([
      ['pgeo', 1, 10, 'geo.geomorphology'],
      ['pgeo', 11, 20, 'geo.climatology'],
      ['pgeo', 21, 30, 'geo.oceanography'],
    ]),
    flashcards: expand([
      ['pgeo-fc', 1, 5, 'geo.geomorphology'],
      ['pgeo-fc', 6, 10, 'geo.climatology'],
      ['pgeo-fc', 11, 12, 'geo.oceanography'],
    ]),
    notes: {
      'pgeo-note-geomorphology': ['geo.geomorphology'],
      'pgeo-note-climatology': ['geo.climatology'],
      'pgeo-note-oceanography': ['geo.oceanography'],
    },
  },
};
