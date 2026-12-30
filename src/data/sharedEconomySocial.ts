import { makePack } from './packMaker';

export const economySocialPack = makePack('ecos', { 'upsc-cse': 'economy', 'ibps-po': 'ga-banking', 'sbi-po': 'ga-banking' }, [
  ['eco.demographics', 'Demographics', [
    'A demographic dividend arises when the working-age share of the population is large.',
    'Dependency ratio compares children and the elderly with people of working age.',
    'NFHS-5 (2019-21) put the total fertility rate at 2.0, below the replacement level of 2.1.',
  ], [
    'A demographic dividend arises when:|the working-age share is high|the birth rate is very high|the elderly share is high|the population stops growing',
    'The replacement level of fertility is about:|2.1|1.5|3.0|4.0',
    'As per NFHS-5, India’s total fertility rate was:|2.0|2.7|3.2|1.4',
  ]],
  ['eco.agriculture-food', 'Agriculture and Food Security', [
    'Minimum Support Prices are recommended by the CACP and approved by the Union government.',
    'The Food Corporation of India procures, stores and distributes foodgrains.',
    'The National Food Security Act, 2013 covers up to 75% of the rural and 50% of the urban population.',
  ], [
    'Minimum Support Prices are recommended by the:|CACP|FCI|NABARD|RBI',
    'The National Food Security Act was passed in:|2013|2005|2009|2016',
    'Under that Act, the rural population covered is up to:|75%|50%|60%|90%',
  ]],
  ['eco.social-sector', 'Social Sector', [
    'The Right to Education Act, 2009 covers children aged 6 to 14.',
    'ASHA workers were introduced under the National Rural Health Mission (2005).',
    'The Human Development Index, published by UNDP, combines health, education and income.',
  ], [
    'The Human Development Index is published by:|UNDP|World Bank|IMF|WHO',
    'Which is NOT a dimension of the Human Development Index?|Environment|Health|Education|Income',
    'The Right to Education Act covers the age group:|6 to 14 years|3 to 14 years|6 to 18 years|5 to 15 years',
  ]],
  ['eco.sustainable-development', 'Sustainable Development', [
    'The Brundtland Report, Our Common Future (1987), made the idea of sustainable development widely known.',
    'The 17 Sustainable Development Goals were adopted in 2015 with a 2030 target.',
    'India announced a net zero target of 2070 at COP26 in Glasgow (2021).',
  ], [
    'The number of Sustainable Development Goals is:|17|8|15|21',
    'The Brundtland Report is titled:|Our Common Future|The Limits to Growth|Silent Spring|Agenda 21',
    'India’s announced target year for net zero emissions is:|2070|2030|2050|2060',
  ]],
]);
