// Extra pictures for the sculpture and bronzes group. Imported by fetch-gallery-images.mjs.
export const sculptureTargets = [
  { id: 'didarganj-yakshi', wiki: 'Didarganj Yakshi', query: 'Didarganj Yakshi' },
  { id: 'rampurva-bull-capital', wiki: 'Rampurva capitals', query: 'Rampurva bull capital' },
  { id: 'dhauli-elephant', query: 'Dhauli elephant rock-cut Ashoka' },
  { id: 'kanishka-statue', query: 'Kanishka headless statue Mathura Museum' },
  { id: 'udayagiri-varaha', query: 'Varaha Udayagiri Vidisha Cave 5' },
  { id: 'deogarh-vishnu', query: 'Vishnu Anantashayana Deogarh Dashavatara' },
  { id: 'sultanganj-buddha', query: 'Sultanganj Buddha Birmingham' },
  { id: 'descent-of-the-ganges', wiki: 'Descent of the Ganges', query: "Arjuna's Penance Mahabalipuram" },
  { id: 'mahishasuramardini-relief', wiki: 'Mahishasuramardini Cave', query: 'Mahishasuramardini relief Mahabalipuram' },
  { id: 'gommateshwara', wiki: 'Gommateshwara statue', query: 'Gommateshwara Shravanabelagola' },
  { id: 'ugra-narasimha', query: 'Ugra Narasimha Hampi' },
  { id: 'chola-parvati', query: 'Chola bronze Parvati' },
  { id: 'bamiyan-buddhas', wiki: 'Buddhas of Bamiyan', query: 'Buddhas of Bamiyan' },
  { id: 'statue-of-unity', wiki: 'Statue of Unity', query: 'Statue of Unity Kevadia' },
];

export const sculptureHints = {
  'didarganj-yakshi': { portraitOk: true, must: ['didarganj|yakshi|chauri|chamara'] },
  'rampurva-bull-capital': { portraitOk: true, must: ['rampurva|bull'], avoid: ['lion'] },
  'dhauli-elephant': { must: ['dhauli|elephant'], avoid: ['stupa', 'shanti', 'peace', 'pagoda'] },
  'kanishka-statue': { portraitOk: true, must: ['kanishka|kaniska'], avoid: ['coin', 'casket', 'stupa'] },
  'udayagiri-varaha': { portraitOk: true, must: ['varaha|udayagiri'], avoid: ['odisha', 'orissa', 'khandagiri', 'bhubaneswar', 'hathigumpha'] },
  'deogarh-vishnu': { must: ['deogarh|dashavatara'], avoid: ['jain'] },
  'sultanganj-buddha': { portraitOk: true, must: ['sultanganj'] },
  'descent-of-the-ganges': { must: ['penance|ganga|ganges|descent'], avoid: ['detail', 'close'] },
  'mahishasuramardini-relief': { must: ['mahishasura|mahisasura|durga'], avoid: ['detail'] },
  gommateshwara: { portraitOk: true, must: ['gomma|bahubali|shravan|sravan'], avoid: ['detail'] },
  'ugra-narasimha': { portraitOk: true, must: ['narasimha|narsimha|nrisimha'] },
  'chola-parvati': { portraitOk: true, must: ['parvati|uma'], avoid: ['painting', 'relief'] },
  'bamiyan-buddhas': { portraitOk: true, must: ['bamiyan|bamian'], avoid: ['destroyed', 'destruction'] },
  'statue-of-unity': { portraitOk: true, must: ['unity'], avoid: ['construction', 'night'] },
};
