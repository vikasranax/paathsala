export type BoardKind = 'trick' | 'remember' | 'notice' | 'tip';

export type BoardMessage = {
  id: string;
  kind: BoardKind;
  title: string;
  body: string;
  example?: string;
};

export const kindLabels: Record<BoardKind, string> = {
  trick: 'Quick trick',
  remember: 'Remember',
  notice: 'Notice',
  tip: 'Study tip',
};

// What the classroom board shows. Keep each line short. Edit freely.
export const boardMessages: BoardMessage[] = [
  { id: 'm-sq5', kind: 'trick', title: 'Square a number ending in 5', body: 'Multiply the tens digit by the next number, then write 25.', example: '35 squared: 3 x 4 = 12, so 1225' },
  { id: 'm-11', kind: 'trick', title: 'Multiply by 11', body: 'Keep the first and last digits and put their sum in the middle.', example: '43 x 11: 4, (4+3), 3 = 473' },
  { id: 'm-15', kind: 'trick', title: 'Find 15% quickly', body: 'Take 10%, then add half of it.', example: '15% of 80: 8 + 4 = 12' },
  { id: 'm-speed', kind: 'trick', title: 'km/h to m/s', body: 'Multiply by 5 and divide by 18.', example: '72 km/h x 5/18 = 20 m/s' },
  { id: 'm-change', kind: 'trick', title: 'Percentage change', body: 'Change divided by the original, times 100.', example: '40 to 50: 10 / 40 x 100 = 25% up' },
  { id: 'e-affect', kind: 'trick', title: 'Affect or effect?', body: 'Affect is usually a verb; effect is usually a noun.', example: 'Rain can affect crops. The effect was severe.' },
  { id: 'e-principal', kind: 'trick', title: 'Principal or principle?', body: 'Principal means head or main; principle means a rule.', example: 'The principal explained the principle.' },
  { id: 'e-fewer', kind: 'trick', title: 'Fewer or less?', body: 'Use fewer for things you can count and less for amounts.', example: 'Fewer books, less water' },
  { id: 'r-odd', kind: 'trick', title: 'Odd one out', body: 'Name the group first, then find what does not belong.', example: 'Circle, square, triangle, sphere: only the sphere is solid' },
  { id: 'p-rights', kind: 'remember', title: 'Part III of the Constitution', body: 'Fundamental Rights are in Articles 12 to 35.', example: 'Directive Principles: Articles 36 to 51' },
  { id: 'p-duties', kind: 'remember', title: 'Fundamental Duties', body: 'They are in Article 51A, added in 1976.', example: 'There are eleven; the eleventh came in 2002' },
  { id: 'g-cancer', kind: 'remember', title: 'Tropic of Cancer', body: 'It passes through eight Indian states.', example: 'Gujarat, Rajasthan, MP, Chhattisgarh, Jharkhand, West Bengal, Tripura, Mizoram' },
  { id: 'h-1857', kind: 'remember', title: 'The Revolt of 1857', body: 'It began at Meerut on 10 May 1857.' },
  { id: 'e-repo', kind: 'remember', title: 'Repo rate', body: 'When the RBI raises it, bank loans usually become costlier.', example: 'Higher repo rate, higher EMI' },
  { id: 's-vit', kind: 'remember', title: 'Vitamins and diseases', body: 'Vitamin C: scurvy. Vitamin D: rickets.', example: 'Vitamin A: night blindness' },
  { id: 'g-rivers', kind: 'remember', title: 'Peninsular rivers', body: 'Most flow east into the Bay of Bengal; the Narmada and Tapi flow west.' },
  { id: 'p-money', kind: 'remember', title: 'Money Bill', body: 'It can be introduced only in the Lok Sabha.', example: 'The Rajya Sabha can only recommend changes' },
  { id: 'x-ssc', kind: 'remember', title: 'SSC CGL Tier 1', body: '100 questions in 60 minutes: about 36 seconds each.', example: 'Skip fast, come back later' },
  { id: 'x-neet', kind: 'remember', title: 'NEET at a glance', body: '180 questions for 720 marks.', example: 'Each correct answer gives 4 marks' },
  { id: 'x-upsc', kind: 'remember', title: 'UPSC Prelims', body: 'GS and CSAT are 200 marks each; CSAT only needs 33% to qualify.' },
  { id: 'n-quiz', kind: 'notice', title: 'Daily quiz', body: "Take today's quiz and keep your streak alive." },
  { id: 'n-arena', kind: 'notice', title: 'Challenge a friend', body: 'Create a room in the Arena and share the code.' },
  { id: 'n-pictures', kind: 'notice', title: 'Pictures', body: 'Open Pictures and try the Name that picture quiz.' },
  { id: 'n-upsc', kind: 'notice', title: 'New for UPSC', body: 'Society and Physical Geography notes are now live.' },
  { id: 'n-hindi', kind: 'notice', title: 'Hindi', body: 'Switch the language to Hindi and open Fundamental Rights.' },
  { id: 't-pomo', kind: 'tip', title: 'Pomodoro', body: 'Study for 25 minutes, then rest for 5.' },
  { id: 't-revise', kind: 'tip', title: 'Revise early', body: 'A quick revision within a day helps you remember more.' },
  { id: 't-sleep', kind: 'tip', title: 'Sleep is study time', body: 'Sleep helps your brain store what you learned today.' },
  { id: 't-teach', kind: 'tip', title: 'Teach it back', body: 'Explain a topic aloud in your own words. The gaps show up fast.' },
  { id: 't-small', kind: 'tip', title: 'Small steps', body: 'Short daily sessions are easier to keep up than long weekend ones.' },
];
