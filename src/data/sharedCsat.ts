import { makePack } from './packMaker';

// CSAT is a separate UPSC paper, so this pack appears on topic pages only.
export const csatPack = makePack('csat', {}, [
  ['csat.comprehension', 'Reading Comprehension', [
    'Read the question first, then the passage.',
    'An inference must follow from the passage, not from outside knowledge.',
    'Be careful with words such as all, never and only.',
  ], [
    'Passage: “Planting trees helps cities stay cool, but young trees die without care.” Which is the best inference?|Planting must be followed by upkeep|Trees cannot grow in cities|All young trees die|Cooling needs no trees',
    'Passage: “Cheap data has widened access to lessons, yet many homes share one phone.” The author suggests that:|access is still limited for some|data is too costly|phones harm learning|every child has a phone',
    'Passage: “A rule works only when people believe it is applied equally.” The central idea is that:|fairness supports compliance|rules are useless|punishment alone works|people dislike all rules',
  ]],
  ['csat.reasoning', 'Logical and Analytical Ability', [
    'Check the difference and the ratio between terms in a series.',
    'In coding questions, find how far each letter has shifted.',
  ], [
    'Find the next term: 3, 9, 27, 81, ?|243|162|216|324',
    'If CAT is coded as DBU, then DOG is coded as:|EPH|EPG|CNF|FQI',
    'A is taller than B, C is shorter than B. Who is the shortest?|C|A|B|Cannot be said',
  ]],
  ['csat.decision-making', 'Decision Making', [
    'Prefer lawful, fair and timely action.',
    'Gather facts before acting, and protect people at immediate risk first.',
  ], [
    'As an officer, you hear a bridge in your area has developed cracks. You first:|restrict traffic and call an inspection|wait for a written complaint|blame the contractor publicly|repaint the bridge',
    'A colleague asks you to sign a report you have not checked. You should:|check it before signing|sign to keep goodwill|sign and complain later|tear it up',
    'Two villages dispute the sharing of water. The best first step is to:|hear both sides and check the records|support the larger village|stop all water|ignore the dispute',
  ]],
]);
