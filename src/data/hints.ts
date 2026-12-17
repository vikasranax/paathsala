// Hints for the practice quiz. These are study nudges by subject, not answers.
export const nudges: Record<string, { en: string; hi: string }> = {
  quant: {
    en: 'Round the numbers first and estimate. Which options are clearly too big or too small?',
    hi: 'पहले संख्याओं को पूर्णांक में बदलकर अनुमान लगाइए। कौन-से विकल्प साफ़ तौर पर बहुत बड़े या बहुत छोटे हैं?',
  },
  reasoning: {
    en: 'Look at how each step changes: add, multiply or shift. Write the pattern down.',
    hi: 'देखिए हर चरण में क्या बदल रहा है: जोड़, गुणा या खिसकाव। पैटर्न लिखकर देखिए।',
  },
  english: {
    en: 'Read the sentence aloud with each option. The right one usually sounds natural.',
    hi: 'हर विकल्प के साथ वाक्य को ज़ोर से पढ़िए। सही विकल्प आमतौर पर स्वाभाविक सुनाई देता है।',
  },
  polity: {
    en: 'Think of the Article or Part of the Constitution this belongs to.',
    hi: 'सोचिए यह संविधान के किस अनुच्छेद या भाग से जुड़ा है।',
  },
  history: {
    en: 'Place it on a timeline. Is it before or after 1857? Before or after 1947?',
    hi: 'इसे समय-रेखा पर रखिए। यह 1857 से पहले का है या बाद का? 1947 से पहले या बाद?',
  },
  geography: {
    en: 'Picture a map. Where is it, and which river, mountain or sea is nearby?',
    hi: 'नक्शे की कल्पना कीजिए। यह कहाँ है और पास में कौन-सी नदी, पर्वत या सागर है?',
  },
  economy: {
    en: 'Ask what happens to money, prices or interest rates if this changes.',
    hi: 'सोचिए इसके बदलने पर पैसे, कीमतों या ब्याज दरों का क्या होगा।',
  },
  science: {
    en: 'Recall the basic definition, the unit and one everyday example.',
    hi: 'मूल परिभाषा, इकाई और रोज़मर्रा का एक उदाहरण याद कीजिए।',
  },
  ethics: {
    en: 'Who is affected? What does the law say, and what is the right thing to do?',
    hi: 'किस पर असर पड़ेगा? कानून क्या कहता है और सही क्या है?',
  },
  ir: {
    en: 'Think about which countries or groups are involved, and the year.',
    hi: 'सोचिए कौन-से देश या समूह जुड़े हैं और वर्ष कौन-सा है।',
  },
  default: {
    en: 'Cross out the options you know are wrong, then choose from the rest.',
    hi: 'जिन विकल्पों के गलत होने का आपको पता है उन्हें काट दीजिए, फिर बाकी में से चुनिए।',
  },
};

const alias: Record<string, string> = {
  maths: 'quant',
  physics: 'science',
  chemistry: 'science',
  botany: 'science',
  zoology: 'science',
  environment: 'geography',
  'ga-banking': 'economy',
};

export function nudgeFor(topicId: string, locale: string): string {
  const n = nudges[alias[topicId] ?? topicId] ?? nudges.default;
  return locale === 'hi' ? n.hi : n.en;
}

// Two wrong options to hide for a 50-50 hint. The right answer is never hidden.
export function fiftyFifty(correctIndex: number, optionCount: number, seed: number): number[] {
  const wrong = Array.from({ length: optionCount }, (_, i) => i).filter((i) => i !== correctIndex);
  if (wrong.length < 3) return [];
  const start = Math.abs(seed) % wrong.length;
  return [wrong[start], wrong[(start + 1) % wrong.length]];
}
