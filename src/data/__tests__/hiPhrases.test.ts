import { describe, it, expect } from 'vitest';
import { hiPhrases } from '../translations/hiPhrases';
import { boardMessagesHi } from '../boardMessagesHi';
import { boardMessages } from '../boardMessages';
import { exams } from '../exams';
import { examMeta } from '../examMeta';
import { getExamSyllabus } from '../syllabus';
import { examResources } from '../officialResources';
import { mockTestsByExam } from '../mockTests';

function dataStrings(): Set<string> {
  const s = new Set<string>();
  for (const e of exams) {
    s.add(e.name);
    s.add(e.category);
    s.add(examMeta[e.id].description);
    const syl = getExamSyllabus(e.id);
    if (syl) {
      s.add(syl.note);
      for (const st of syl.stages) {
        s.add(st.name);
        for (const su of st.subjects) s.add(su.name);
      }
    }
    for (const r of examResources[e.id] ?? []) {
      s.add(r.title);
      s.add(r.note);
    }
    for (const m of mockTestsByExam[e.id] ?? []) s.add(m.name);
  }
  return s;
}

describe('Hindi names', () => {
  it('every Hindi entry matches a real English name in the data (no typos)', () => {
    const real = dataStrings();
    expect(Object.keys(hiPhrases).filter((k) => !real.has(k))).toEqual([]);
  });

  it('every Hindi entry is really different from its English key', () => {
    expect(Object.entries(hiPhrases).filter(([k, v]) => !v.trim() || v === k)).toEqual([]);
  });

  it('every stage, subject, description and mock test name has a Hindi version (acronym-only names may stay)', () => {
    const missing: string[] = [];
    for (const e of exams) {
      const names = [examMeta[e.id].description, e.category];
      const syl = getExamSyllabus(e.id);
      for (const st of syl?.stages ?? []) {
        names.push(st.name);
        for (const su of st.subjects) names.push(su.name);
      }
      for (const m of mockTestsByExam[e.id] ?? []) names.push(m.name);
      for (const n of names) if (!(n in hiPhrases) && /[a-z]{4}/.test(n.replace(/CBT|SSB|NEET|NDA|CDS/g, ''))) missing.push(n);
    }
    expect([...new Set(missing)]).toEqual([]);
  });

  it('every classroom board message has a Hindi version, and no extra ones', () => {
    expect(boardMessages.map((m) => m.id).sort()).toEqual(Object.keys(boardMessagesHi).sort());
  });
});
