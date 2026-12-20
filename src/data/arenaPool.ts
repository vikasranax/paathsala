import { arenaQuestionBank, type ArenaQuestion, type ArenaTopic } from './arenaQuestions';
import { getTopicContent } from './contentIndex';
import { englishPack1 } from './sharedEnglish1';
import { mathsPack1 } from './sharedMaths1';
import { reasoningQuestions } from './sharedReasoning';
import { TOPICS, type TopicKey } from './topics';

// Server-only: builds the Arena question pool from the content packs, so matches do not repeat
// the same ten questions. Needs no database change: the questions are copied into each match.

type Raw = { id: string; text: string; options: string[]; correctIndex: number };

const GS_GROUPS = ['hist.', 'geo.', 'polity.', 'eco.', 'sci.', 'env.', 'cult.', 'ir.', 'soc.', 'sec.', 'gov.'];

function keysWithPrefix(prefix: string): TopicKey[] {
  return TOPICS.filter((t) => t.key.startsWith(prefix)).map((t) => t.key as TopicKey);
}

// Questions that cannot be asked as plain text, or whose answer depends on the order of the options.
const NEEDS_PICTURE = /\b(figure|diagram|image|picture|passage|graph|table|chart|map shown)\b/i;
const ORDER_DEPENDENT = /\b(all of (the )?above|none of (the )?(above|these)|both\b|neither\b|\ball\b.*\babove\b)/i;

function usable(q: Raw): boolean {
  if (q.options.length !== 4) return false;
  if (new Set(q.options).size !== 4) return false;
  if (q.correctIndex < 0 || q.correctIndex > 3) return false;
  if (q.text.length > 220 || q.options.some((o) => o.length > 80)) return false;
  if (NEEDS_PICTURE.test(q.text)) return false;
  if (q.options.some((o) => ORDER_DEPENDENT.test(o))) return false;
  return true;
}

function shuffle<T>(items: T[]): T[] {
  const a = [...items];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function dedupe(list: Raw[]): Raw[] {
  const seenId = new Set<string>();
  const seenText = new Set<string>();
  const out: Raw[] = [];
  for (const q of list) {
    const text = q.text.trim().toLowerCase();
    if (seenId.has(q.id) || seenText.has(text)) continue;
    seenId.add(q.id);
    seenText.add(text);
    out.push(q);
  }
  return out;
}

function fromKeys(prefix: string): Raw[] {
  return getTopicContent(keysWithPrefix(prefix)).questions;
}

let cache: { groups: Record<ArenaTopic, Raw[][]> } | null = null;

function build() {
  const own = (topic: ArenaTopic): Raw[] => arenaQuestionBank[topic] as Raw[];
  const groups: Record<ArenaTopic, Raw[][]> = {
    reasoning: [dedupe([...own('reasoning'), ...reasoningQuestions, ...fromKeys('reason.')])],
    maths: [dedupe([...own('maths'), ...mathsPack1.questions, ...fromKeys('quant.')])],
    english: [dedupe([...own('english'), ...englishPack1.questions])],
    // General studies: one group per subject, so a match mixes history, geography, polity and so on.
    gs: [own('gs'), ...GS_GROUPS.map((p) => fromKeys(p))].map((g) => dedupe(g)),
    'current-affairs': [own('current-affairs')],
  };
  for (const topic of Object.keys(groups) as ArenaTopic[]) {
    groups[topic] = groups[topic].map((g) => g.filter(usable)).filter((g) => g.length > 0);
  }
  return { groups };
}

export function arenaPoolSize(topic: ArenaTopic): number {
  cache ??= build();
  return cache.groups[topic].reduce((n, g) => n + g.length, 0);
}

/** Random questions for a match: taken round-robin from the groups, with the answer options shuffled. */
export function getArenaPoolQuestions(topic: ArenaTopic, count: number): ArenaQuestion[] {
  cache ??= build();
  const groups = shuffle(cache.groups[topic].map((g) => shuffle(g)));
  const picked: Raw[] = [];
  let round = 0;
  while (picked.length < count && groups.some((g) => g.length > round)) {
    for (const g of groups) {
      if (picked.length < count && g.length > round) picked.push(g[round]);
    }
    round++;
  }
  return shuffle(picked).map((q) => {
    const order = shuffle([0, 1, 2, 3]);
    return {
      id: q.id,
      text: q.text,
      options: order.map((i) => q.options[i]),
      correctIndex: order.indexOf(q.correctIndex),
    };
  });
}
