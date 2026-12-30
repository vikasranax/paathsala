import { makePack } from './packMaker';

export const quantNumbersPack = makePack('qnum', { 'ssc-cgl': 'quant', 'ibps-po': 'quant', 'sbi-po': 'quant', 'rrb-ntpc': 'maths', nda: 'maths', cds: 'maths' }, [
  ['quant.number-system', 'Number System', [
    'HCF × LCM of two numbers equals their product.',
    'Sum of the first n natural numbers is n(n + 1)/2.',
    'For remainders of large powers, look for a repeating cycle.',
  ], [
    'The HCF of 36 and 48 is:|12|6|18|24',
    'The LCM of 12 and 18 is:|36|72|54|6',
    'The remainder when 2 to the power 10 is divided by 7 is:|2|1|4|3',
    'The sum of the first 20 natural numbers is:|210|200|190|420',
  ]],
  ['quant.data-interpretation', 'Data Interpretation', [
    'Read the units and the base year first.',
    'Percentage change = (new − old) ÷ old × 100.',
  ], [
    'Sales were 120 in 2022 and 150 in 2023. The percentage increase was:|25%|20%|30%|15%',
    'Sales over four years were 120, 150, 180 and 150. The average is:|150|140|160|155',
    'Sales were 180 in 2024 and 120 in 2022. The ratio of 2024 to 2022 is:|3:2|2:3|4:3|9:5',
    'Sales fell from 180 to 150. The percentage fall was about:|16.7%|20%|30%|12.5%',
  ]],
]);
