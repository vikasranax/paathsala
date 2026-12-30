import { makePack } from './packMaker';

export const constitutionPack = makePack('cons', { 'upsc-cse': 'polity', 'ssc-cgl': 'ga', 'rrb-ntpc': 'ga-railway', nda: 'gat', cds: 'ga-defence' }, [
  ['polity.features-amendments', 'Features and Amendments of the Constitution', [
    'Borrowed features: Fundamental Rights (USA), Directive Principles (Ireland), parliamentary system (Britain), Concurrent List (Australia).',
    'Article 368 deals with amendment. Kesavananda Bharati (1973) held that the basic structure cannot be destroyed.',
    '42nd (1976): added Socialist, Secular and Integrity. 44th (1978): property ceased to be a Fundamental Right.',
    '52nd (1985): anti-defection. 61st (1989): voting age 18. 73rd and 74th (1992): local government.',
    '86th (2002): Article 21A. 101st (2016): GST. 106th (2023): reservation for women in legislatures.',
  ], [
    'The words Socialist and Secular were added to the Preamble by the:|42nd Amendment|44th Amendment|24th Amendment|52nd Amendment',
    'The basic structure doctrine was laid down in:|Kesavananda Bharati case|Golaknath case|Minerva Mills case|Maneka Gandhi case',
    'The Directive Principles were inspired by the constitution of:|Ireland|USA|Canada|Australia',
    'The right to property is now a legal right under Article:|300A|31A|19|368',
    'The voting age was lowered from 21 to 18 by the:|61st Amendment|52nd Amendment|73rd Amendment|86th Amendment',
    'The Tenth Schedule deals with:|Disqualification for defection|Panchayats|Municipalities|Languages',
    'Article 21A provides for:|Right to education|Right to privacy|Right to work|Right to information',
    'The Goods and Services Tax was enabled by the:|101st Amendment|99th Amendment|103rd Amendment|106th Amendment',
  ]],
]);
