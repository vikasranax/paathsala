import type { Question } from './questions';
import type { Flashcard } from './flashcards';
import type { Note } from './notes';
import type { NoteCategory } from './categories';
import type { TopicKey } from './topics';
import {
  getAncientHistoryQuestions,
  getAncientHistoryFlashcards,
  getAncientHistoryNotes,
} from './sharedAncientHistory';
import { polityPack } from './sharedPolity';
import { modernHistoryPack } from './sharedModernHistory';
import { geographyPack } from './sharedGeography';
import { economyPack } from './sharedEconomy';
import { mathsPack1 } from './sharedMaths1';
import { englishPack1 } from './sharedEnglish1';
import { environmentPack } from './sharedEnvironment';
import { scienceTechPack } from './sharedScienceTech';
import { medievalPack } from './sharedMedieval';
import { artCulturePack } from './sharedArtCulture';
import { ancientEarlyPack } from './sharedAncientEarly';
import { worldHistoryPack } from './sharedWorldHistory';
import { polityGovernancePack } from './sharedPolityGovernance';
import { ethicsPack } from './sharedEthics';
import { irPack } from './sharedIR';
import { securityPack } from './sharedSecurity';
import { societyPack } from './sharedSociety';
import { physicalGeographyPack } from './sharedPhysicalGeography';
import { humanGeographyPack } from './sharedHumanGeography';
import { historyNotesPack, polityNotesPack } from './sharedDetailedNotes1';
import { physicsPack1, chemistryPack1, biologyPack1, zoologyPack0, mathsJeePack1 } from './sharedJeeNeet1';
import { botanyPack4, zoologyPack4 } from './sharedJeeNeet4';
import { physicsPack3, chemistryPack3, zoologyPack3, mathsJeePack3 } from './sharedJeeNeet3';
import { physicsPack2, chemistryPack2, botanyPack2, zoologyPack2, mathsJeePack2 } from './sharedJeeNeet2';
import { polityNotesPack3, societyNotesPack, governanceNotesPack, irNotesPack, securityNotesPack, ethicsNotesPack } from './sharedDetailedNotes6';
import { historyNotesPack3 } from './sharedDetailedNotes5';
import { economyNotesPack2, scienceNotesPack, environmentNotesPack2 } from './sharedDetailedNotes4';
import { geographyNotesPack, environmentNotesPack, economyNotesPack } from './sharedDetailedNotes3';
import { historyNotesPack2, polityNotesPack2 } from './sharedDetailedNotes2';
import { revisionHistoryPack, revisionGeneralPack } from './sharedRevision1';
import { postIndependencePack } from './sharedPostIndependence';
import { constitutionPack } from './sharedConstitution';
import { economySocialPack } from './sharedEconomySocial';
import { reasoningSetsPack } from './sharedReasoningSets';
import { quantNumbersPack } from './sharedQuantNumbers';
import { csatPack } from './sharedCsat';
import { current2026Pack } from './sharedCurrent2026';
import { upscHistoryPack, upscPolityPack } from './sharedUpscHistoryPolity';
import { upscEconomyPack, upscScienceGeoPack } from './sharedUpscEconomyScience';

// A pack can carry its own topic tags (ids to topic keys). Older packs are tagged in contentTags.ts.
export type PackTags = {
  questions: Record<string, TopicKey[]>;
  flashcards: Record<string, TopicKey[]>;
  notes: Record<string, TopicKey[]>;
};

export type ContentPack = {
  topicByExam: Record<string, string>;
  questions: Omit<Question, 'topicId'>[];
  flashcards: Flashcard[];
  notes: Omit<Note, 'topicId'>[];
  tags?: PackTags;
};

type RegisteredPack = { category: NoteCategory; pack: ContentPack };

// New batch: create the pack file (with its tags), import it above, add one line here.
const packs: RegisteredPack[] = [
  { category: 'polity', pack: polityPack },
  { category: 'history', pack: modernHistoryPack },
  { category: 'geography', pack: geographyPack },
  { category: 'economy', pack: economyPack },
  { category: 'maths', pack: mathsPack1 },
  { category: 'english', pack: englishPack1 },
  { category: 'environment', pack: environmentPack },
  { category: 'science', pack: scienceTechPack },
  { category: 'history', pack: medievalPack },
  { category: 'history', pack: artCulturePack },
  { category: 'history', pack: ancientEarlyPack },
  { category: 'history', pack: worldHistoryPack },
  { category: 'polity', pack: polityGovernancePack },
  { category: 'ethics', pack: ethicsPack },
  { category: 'ir', pack: irPack },
  { category: 'security', pack: securityPack },
  { category: 'society', pack: societyPack },
  { category: 'geography', pack: physicalGeographyPack },
  { category: 'geography', pack: humanGeographyPack },
  { category: 'history', pack: historyNotesPack },
  { category: 'polity', pack: polityNotesPack },
  { category: 'science', pack: physicsPack1 },
  { category: 'science', pack: chemistryPack1 },
  { category: 'science', pack: biologyPack1 },
  { category: 'maths', pack: mathsJeePack1 },
  { category: 'science', pack: botanyPack4 },
  { category: 'science', pack: zoologyPack4 },
  { category: 'science', pack: physicsPack3 },
  { category: 'science', pack: chemistryPack3 },
  { category: 'science', pack: zoologyPack3 },
  { category: 'maths', pack: mathsJeePack3 },
  { category: 'science', pack: zoologyPack0 },
  { category: 'science', pack: physicsPack2 },
  { category: 'science', pack: chemistryPack2 },
  { category: 'science', pack: botanyPack2 },
  { category: 'science', pack: zoologyPack2 },
  { category: 'maths', pack: mathsJeePack2 },
  { category: 'polity', pack: polityNotesPack3 },
  { category: 'society', pack: societyNotesPack },
  { category: 'polity', pack: governanceNotesPack },
  { category: 'ir', pack: irNotesPack },
  { category: 'security', pack: securityNotesPack },
  { category: 'ethics', pack: ethicsNotesPack },
  { category: 'history', pack: historyNotesPack3 },
  { category: 'economy', pack: economyNotesPack2 },
  { category: 'science', pack: scienceNotesPack },
  { category: 'environment', pack: environmentNotesPack2 },
  { category: 'geography', pack: geographyNotesPack },
  { category: 'environment', pack: environmentNotesPack },
  { category: 'economy', pack: economyNotesPack },
  { category: 'history', pack: historyNotesPack2 },
  { category: 'polity', pack: polityNotesPack2 },
  { category: 'history', pack: revisionHistoryPack },
  { category: 'geography', pack: revisionGeneralPack },
  { category: 'history', pack: postIndependencePack },
  { category: 'polity', pack: constitutionPack },
  { category: 'economy', pack: economySocialPack },
  { category: 'reasoning', pack: reasoningSetsPack },
  { category: 'maths', pack: quantNumbersPack },
  { category: 'reasoning', pack: csatPack },
  { category: 'gk', pack: current2026Pack },
  { category: 'history', pack: upscHistoryPack },
  { category: 'polity', pack: upscPolityPack },
  { category: 'economy', pack: upscEconomyPack },
  { category: 'science', pack: upscScienceGeoPack },
];

export function getRegisteredPacks(): ContentPack[] {
  return packs.map((p) => p.pack);
}

export function getPackQuestions(examId: string): Question[] {
  const fromPacks = packs.flatMap(({ pack }) => {
    const topicId = pack.topicByExam[examId];
    return topicId ? pack.questions.map((q) => ({ ...q, topicId })) : [];
  });
  return [...getAncientHistoryQuestions(examId), ...fromPacks];
}

export function getPackFlashcards(examId: string): Flashcard[] {
  const fromPacks = packs.flatMap(({ pack }) => (pack.topicByExam[examId] ? pack.flashcards : []));
  return [...getAncientHistoryFlashcards(examId), ...fromPacks];
}

export function getPackNotes(examId: string): Note[] {
  const ancient = getAncientHistoryNotes(examId).map((n) => ({ ...n, category: 'history' as const }));
  const fromPacks = packs.flatMap(({ category, pack }) => {
    const topicId = pack.topicByExam[examId];
    return topicId ? pack.notes.map((n) => ({ ...n, topicId, category })) : [];
  });
  return [...ancient, ...fromPacks];
}
