/**
 * Explanation bank.
 *
 * Keys:
 *   - `${examId}:${questionId}` for exam questions (merged in getQuestions)
 *   - `arena:${questionId}`     for arena questions (used by /api/arena/answer)
 *
 * Phase 3 grows this map as content packs get explanations.
 */
export const explanations: Record<string, string> = {
  // ---------- SSC CGL ----------
  'ssc-cgl:q1': '15% of 200 = (15/100) x 200 = 30.',
  'ssc-cgl:q2': 'The pattern is n x (n+1): 2 = 1x2, 6 = 2x3, 12 = 3x4, 20 = 4x5, so the next term is 5x6 = 30.',
  'ssc-cgl:q3': 'Abundant means existing in large quantities, so its synonym is Plentiful. Scarce, Rare and Limited are antonyms.',
  'ssc-cgl:q4': 'Circle, Square and Triangle are two-dimensional shapes. Sphere is the only three-dimensional shape.',
  'ssc-cgl:q5': 'New Delhi is the capital of India. Mumbai, Kolkata and Chennai are state capitals.',

  // ---------- NEET ----------
  'neet:q1': 'Ampere (A) is the SI base unit of electric current. Volt measures potential difference and Ohm measures resistance.',
  'neet:q2': 'Mitochondria are called the powerhouse of the cell because they produce ATP through cellular respiration.',

  // ---------- JEE Main ----------
  'jee-main:q1': 'Force = mass x acceleration, so its SI unit is the newton (N). Joule is energy, pascal is pressure and watt is power.',
  'jee-main:q2': 'sin(90 degrees) = 1. Memorise: sin 0 = 0, sin 30 = 1/2, sin 45 = 1/root2, sin 60 = root3/2, sin 90 = 1.',
  'jee-main:q3': 'Oxygen has atomic number 8 (configuration 1s2 2s2 2p4). Carbon is 6 and nitrogen is 7.',

  // ---------- JEE Advanced ----------
  'jee-adv:q1': 'By the power rule, d/dx of x-cubed is 3x-squared: bring the exponent down and reduce it by one.',
  'jee-adv:q2': 'Work = force x distance, which has the same dimensions as energy (M L2 T-2). Power is work per time (M L2 T-3).',

  // ---------- UPSC CSE ----------
  'upsc-cse:q1': 'The Constitution guarantees 6 Fundamental Rights (Articles 12-35). The Right to Property was removed from this list by the 44th Amendment, 1978, and is now only a legal right.',
  'upsc-cse:q2': 'The Indian National Congress was founded in December 1885 by retired British ICS officer A.O. Hume; W.C. Bonnerjee was its first president.',
  'upsc-cse:q3': 'The Ganga (about 2,525 km) is the longest river flowing within India. The Brahmaputra is longer overall, but most of its course lies outside India.',

  // ---------- IBPS PO ----------
  'ibps-po:q1': 'SI = (P x R x T) / 100, so 200 = (1000 x R x 2) / 100, which gives R = 10%.',
  'ibps-po:q2': 'The RBI was established on 1 April 1935 under the Reserve Bank of India Act, 1934, and was nationalised in 1949.',

  // ---------- SBI PO ----------
  'sbi-po:q1': 'NPA stands for Non-Performing Asset — a loan on which interest or principal has remained overdue for 90 days or more.',
  "sbi-po:q2": "B is C's father, so B is C's male parent. A is B's sister, i.e. B's sibling. The sister of one's father is one's aunt.",

  // ---------- RRB NTPC ----------
  'rrb-ntpc:q1': 'The headquarters of Indian Railways (Rail Bhavan) is in New Delhi.',
  'rrb-ntpc:q2': 'LCM of 4 and 10: 4 = 2x2 and 10 = 2x5, so the LCM = 2 x 2 x 5 = 20.',

  // ---------- NDA ----------
  'nda:q1': '(2+3) squared = 5 squared = 25. Square the sum, not the sum of the squares.',
  'nda:q2': 'The Indian peafowl (peacock) is the national bird of India.',

  // ---------- CDS ----------
  'cds:q1': 'Under Article 53(2) of the Constitution, the President of India is the Supreme Commander of the Armed Forces.',
  'cds:q2': '12 x 12 = 144. Fun fact: 144 is called a gross (12 dozens).',

  // ---------- Arena: reasoning ----------
  'arena:ar1': 'Differences grow by 3 each step: +3, +6, +9, +12, so 32 + 15 = 47.',
  'arena:ar2': 'Circle, Square and Triangle are flat (2D). Sphere is the only solid (3D) shape.',
  'arena:ar3': 'Each letter is moved one place forward in the alphabet (S to T, T to U, U to V and so on). Applying the same shift to TEACHER gives UFBDIFS.',
  'arena:ar4': 'A film is created by a director; a book is created by a writer.',
  'arena:ar5': 'Differences should rise by 2 each time: +4, +6, +8, +10, +12, +14. After 23 the next term should be 33, not 34 — so 34 is the wrong term.',
  'arena:ar6': 'Letter jumps grow by one: +3, +4, +5, +6, +7, then +8 (wrapping past Z). From B, 8 letters ahead is J.',
  'arena:ar7': 'A group of horses is a herd; a group of soldiers is a regiment.',
  'arena:ar8': 'A thermometer measures temperature; a barometer measures atmospheric pressure.',
  'arena:ar9': 'The pairs are opposites: peace is the absence of unrest, knowledge is the absence of ignorance.',
  'arena:ar10': 'Differences alternate -11, -13, -11, -13... After 40 the next term should be 27, not 28 — so 28 is the wrong term.',

  // ---------- Arena: maths ----------
  'arena:am1': '15% of 200 = (15/100) x 200 = 30.',
  'arena:am2': '12 x 12 = 144. Learn squares up to 20 by heart.',
  'arena:am3': '4 = 2x2 and 10 = 2x5, so the LCM = 2 x 2 x 5 = 20.',
  'arena:am4': 'SI = (P x R x T) / 100, so 200 = (1000 x R x 2) / 100, which gives R = 10%.',
  'arena:am5': 'sin(90 degrees) = 1.',
  'arena:am6': '(2+3) squared = 5 squared = 25.',
  'arena:am7': '12 x 12 = 144, so the square root of 144 is 12.',
  'arena:am8': '7 x 8 = 56.',
  'arena:am9': '20% of 150 = (20/100) x 150 = 30.',
  'arena:am10': 'Average = (4 + 8 + 12) / 3 = 24 / 3 = 8.',

  // ---------- Arena: english ----------
  'arena:ae1': 'Abundant = plentiful. Scarce, Rare and Limited are opposites.',
  'arena:ae2': 'Ancient means very old, so its antonym is Modern.',
  'arena:ae3': 'Remember "i before e except after c": re-cei-ve — Receive.',
  'arena:ae4': 'Happy = joyful. Sad, angry and tired are unrelated or opposite.',
  'arena:ae5': 'Difficult means hard to do, so its antonym is Easy.',
  'arena:ae6': 'With he/she/it in the simple present, the verb takes -s: she goes to school every day.',
  'arena:ae7': 'Child has an irregular plural: children (not childs or childes).',
  'arena:ae8': 'Brave = courageous. Cowardly and timid are antonyms.',
  'arena:ae9': 'Apple starts with a vowel sound, so we use "An": an apple a day.',
  'arena:ae10': 'Increase means to go up; its opposite is Decrease.',

  // ---------- Arena: general studies ----------
  'arena:ag1': 'New Delhi is the capital of India.',
  'arena:ag2': 'The Constitution guarantees 6 Fundamental Rights (Articles 12-35).',
  'arena:ag3': 'The Ganga (about 2,525 km) is the longest river within India.',
  'arena:ag4': 'The Indian National Congress was founded in 1885 by A.O. Hume.',
  'arena:ag5': 'The RBI was established on 1 April 1935 under the RBI Act, 1934.',
  'arena:ag6': 'The Indian peafowl (peacock) is the national bird of India.',
  'arena:ag7': 'Goa is the smallest Indian state by area (about 3,702 sq km).',
  'arena:ag8': 'Under Article 53(2), the President is the Supreme Commander of the Armed Forces.',
  'arena:ag9': 'India became independent on 15 August 1947.',
  'arena:ag10': 'Indian Railways has 18 zones. Kolkata Metro (2010) was the 17th, and the South Coast Railway zone (Visakhapatnam) began operating on 1 June 2026 as the 18th.',

  // ---------- Arena: current affairs ----------
  'arena:ac1': 'The repo rate is set by the RBI through its Monetary Policy Committee.',
  'arena:ac2': 'Fiscal policy (taxing and spending) is controlled by the Finance Ministry; the RBI handles monetary policy.',
  'arena:ac3': 'NPA = Non-Performing Asset — a loan overdue for 90 days or more.',
  'arena:ac4': 'Since 2017 the Union Budget is presented on 1 February, so the budget month is February.',
  'arena:ac5': 'Skill development schemes come under the Ministry of Skill Development and Entrepreneurship.',
};
