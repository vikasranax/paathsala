import { makePack } from './packMaker';

export const reasoningSetsPack = makePack('rsn', { 'ssc-cgl': 'reasoning', 'ibps-po': 'reasoning', 'sbi-po': 'reasoning', 'rrb-ntpc': 'reasoning' }, [
  ['reason.blood-relations-directions', 'Blood Relations and Directions', [
    'Draw a family tree: one line for each generation. Never guess gender from a name.',
    'For directions, sketch each turn. Right of north is east; right of east is south.',
    'For straight-line distance after a right-angle turn, use Pythagoras.',
  ], [
    'Pointing to a man, Asha says, “He is the son of my grandfather’s only son.” The man is Asha’s:|Brother|Cousin|Uncle|Father',
    'P is the brother of Q. Q is the sister of R. R is the father of S. P is S’s:|Uncle|Father|Brother|Grandfather',
    'A man walks 3 km north, turns right and walks 4 km. How far is he from the start?|5 km|7 km|1 km|12 km',
  ]],
  ['reason.puzzles-arrangements', 'Puzzles and Arrangements', [
    'Start with the most definite clue, then add the others.',
    'In a row: position from left + position from right = total + 1.',
  ], [
    'In a row of 40, Ravi is 12th from the left. His position from the right is:|29th|28th|27th|30th',
    'In a row, D is left of A, A is left of B, B is left of C and C is left of E. Who is in the middle?|B|A|C|D',
    'If today is Wednesday, the day after 10 days will be:|Saturday|Friday|Sunday|Monday',
  ]],
  ['reason.syllogism-statements', 'Syllogisms', [
    'Treat the statements as true even if they sound odd.',
    'Draw Venn diagrams. A conclusion must hold in every possible diagram.',
  ], [
    'All pens are books. All books are bags. Which conclusion follows?|All pens are bags|All bags are pens|No pen is a bag|All books are pens',
    'Some cats are dogs. All dogs are cows. Which conclusion follows?|Some cats are cows|All cats are cows|No cat is a cow|All cows are dogs',
    'No apple is a mango. All mangoes are fruits. Which conclusion follows?|Some fruits are not apples|No fruit is an apple|All fruits are mangoes|All apples are fruits',
  ]],
]);
