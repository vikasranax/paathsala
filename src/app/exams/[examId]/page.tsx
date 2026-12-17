'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { ArrowRight, BarChart3, BookOpen, Clock, ExternalLink, Landmark, Layers, Link2, MessageSquare, Newspaper, PenLine, Swords, TrendingUp } from 'lucide-react';
import { exams } from '@/data/exams';
import { examMeta } from '@/data/examMeta';
import { getExamSyllabus } from '@/data/syllabus';
import type { SyllabusItem } from '@/data/syllabusTypes';
import { countTopicContent } from '@/data/contentIndex';
import { examResources } from '@/data/officialResources';
import { getCompleted, toggleTopic } from '@/lib/syllabusProgress';
import { mockTestsByExam } from '@/data/mockTests';
import { useLanguage } from '@/lib/LanguageContext';
import { useTr } from '@/lib/useTr';

const tools = [
  { key: 'quiz', title: 'toolQuiz', hint: 'hintQuiz', icon: PenLine, primary: true },
  { key: 'flashcards', title: 'toolFlashcards', hint: 'hintFlashcards', icon: Layers, primary: false },
  { key: 'notes', title: 'toolNotes', hint: 'hintNotes', icon: BookOpen, primary: false },
  { key: 'current-affairs', title: 'toolCurrent', hint: 'hintCurrent', icon: Newspaper, primary: false },
  { key: 'forum', title: 'toolForum', hint: 'hintForum', icon: MessageSquare, primary: false },
  { key: 'resources', title: 'toolResources', hint: 'hintResources', icon: Link2, primary: false },
  { key: 'cutoff', title: 'toolCutoff', hint: 'hintCutoff', icon: TrendingUp, primary: false },
  { key: 'analytics', title: 'toolAnalytics', hint: 'hintAnalytics', icon: BarChart3, primary: false },
];

function Ring({ percent }: { percent: number }) {
  const r = 34;
  const c = 2 * Math.PI * r;
  return (
    <svg width="88" height="88" viewBox="0 0 84 84" role="img" aria-label={`${percent}%`}>
      <circle cx="42" cy="42" r={r} fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="8" />
      <circle cx="42" cy="42" r={r} fill="none" stroke="var(--marigold)" strokeWidth="8" strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c * (1 - percent / 100)} transform="rotate(-90 42 42)" />
      <text x="42" y="47" textAnchor="middle" fontSize="16" fontWeight="700" fill="currentColor">{percent}%</text>
    </svg>
  );
}

function hasMaterial(topics: SyllabusItem['topics']): boolean {
  const c = countTopicContent(topics);
  return c.notes + c.flashcards + c.questions > 0;
}

export default function ExamDashboard() {
  const params = useParams<{ examId: string }>();
  const examId = params.examId;
  const { t } = useLanguage();
  const tr = useTr();

  const exam = exams.find((e) => e.id === examId);
  const meta = examMeta[examId];
  const Icon = meta?.icon;
  const syllabus = getExamSyllabus(examId);

  const [completed, setCompleted] = useState<string[]>([]);
  const [stageId, setStageId] = useState<string | null>(null);
  const [open, setOpen] = useState<Record<string, boolean>>({});

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setCompleted(getCompleted(examId));
  }, [examId]);

  function handleToggle(itemId: string) {
    setCompleted(toggleTopic(examId, itemId));
  }

  if (!exam) {
    return <main style={{ padding: '48px' }}>{t('examNotFound')}</main>;
  }

  const stages = syllabus?.stages ?? [];
  const activeStage = stages.find((s) => s.id === stageId) ?? stages[0];
  const allItems = stages.flatMap((s) => s.subjects.flatMap((su) => su.items));
  const doneTotal = allItems.filter((i) => completed.includes(i.id)).length;
  const progress = allItems.length ? Math.round((doneTotal / allItems.length) * 100) : 0;
  const linkedItems = allItems.filter((i) => i.topics.length > 0);
  const coveredItems = linkedItems.filter((i) => hasMaterial(i.topics));
  const next = coveredItems.find((i) => !completed.includes(i.id));
  const mockTests = mockTestsByExam[examId] ?? [];
  const officialLinks = examResources[examId] ?? [];
  const stageSubjectIds = activeStage ? activeStage.subjects.map((s) => s.id) : [];
  const allOpen = stageSubjectIds.length > 0 && stageSubjectIds.every((id) => open[id]);

  function setAll(value: boolean) {
    setOpen((prev) => ({ ...prev, ...Object.fromEntries(stageSubjectIds.map((id) => [id, value])) }));
  }

  return (
    <main className="ex-wrap home-main">
      <style>{css}</style>

      <section className="ex-banner">
        <div className="ex-id">
          <div className="ex-ico">{Icon && <Icon size={28} color="var(--marigold)" />}</div>
          <div style={{ minWidth: 0 }}>
            <h1 className="font-display ex-title">{tr(exam.name)}</h1>
            <p className="ex-desc">{meta ? tr(meta.description) : ''}</p>
          </div>
        </div>
        {allItems.length > 0 && (
          <div className="ex-prog">
            <Ring percent={progress} />
            <p>{t('progressTopics', { done: doneTotal, total: allItems.length })}</p>
          </div>
        )}
      </section>

      {next ? (
        <Link href={`/exams/${examId}/topic/${next.id}`} className="ex-next">
          <span>
            <span className="ex-next-label">{t('upNext')}</span>
            <span className="ex-next-title">{tr(next.name)}</span>
          </span>
          <span className="ex-next-go">
            {t('upNextOpen')} <ArrowRight size={15} />
          </span>
        </Link>
      ) : (
        coveredItems.length > 0 && <p className="ex-done">{t('upNextNone')}</p>
      )}

      <div className="ex-layout">
        <div className="ex-main">
          <section className="ex-sec">
            <h2 className="font-display ex-h">{t('sectionStudy')}</h2>
            <div className="ex-tools">
              {tools.map(({ key, title, hint, icon: ToolIcon, primary }) => (
                <Link key={key} href={`/exams/${examId}/${key}`} className={`ex-tool${primary ? ' ex-tool-primary' : ''}`}>
                  <span className="ex-tool-ico">
                    <ToolIcon size={19} />
                  </span>
                  <span className="ex-tool-title">{t(title)}</span>
                  <span className="ex-tool-hint">{t(hint)}</span>
                </Link>
              ))}
            </div>
          </section>

          <section className="ex-sec">
            <h2 className="font-display ex-h">{t('sectionMock')}</h2>
            {mockTests.length === 0 ? (
              <p className="ex-muted">{t('mockNone')}</p>
            ) : (
              <div className="ex-mocks">
                {mockTests.map((m) => (
                  <Link key={m.id} href={`/exams/${examId}/mock/${m.id}`} className="ex-mock">
                    <span className="ex-mock-name">
                      <Clock size={17} />
                      <span>
                        {tr(m.name)}
                        {m.durationMins >= 10 && <span className="ex-mock-min"> · {t('mockMinutes', { min: m.durationMins })}</span>}
                      </span>
                    </span>
                    <span className="ex-next-go">
                      {t('mockStart')} <ArrowRight size={14} />
                    </span>
                  </Link>
                ))}
              </div>
            )}
          </section>

          <section className="ex-sec">
            <div className="ex-sech">
              <h2 className="font-display ex-h" style={{ margin: 0 }}>{t('sectionSyllabus')}</h2>
              {activeStage && (
                <button className="ex-link" onClick={() => setAll(!allOpen)}>
                  {allOpen ? t('collapseAll') : t('expandAll')}
                </button>
              )}
            </div>

            {!syllabus || !activeStage ? (
              <p className="ex-muted">{t('syllabusSoon')}</p>
            ) : (
              <>
                {linkedItems.length > 0 && (
                  <p className="ex-muted" style={{ marginBottom: '14px' }}>
                    {t('progressMaterial', { covered: coveredItems.length, linked: linkedItems.length })}
                  </p>
                )}

                {stages.length > 1 && (
                  <div className="ex-pills">
                    {stages.map((s) => {
                      const ids = s.subjects.flatMap((su) => su.items.map((i) => i.id));
                      const done = ids.filter((id) => completed.includes(id)).length;
                      return (
                        <button key={s.id} onClick={() => setStageId(s.id)} className={`ex-pill${s.id === activeStage.id ? ' ex-pill-on' : ''}`}>
                          {tr(s.name)} <span className="ex-pill-n">{done}/{ids.length}</span>
                        </button>
                      );
                    })}
                  </div>
                )}

                {activeStage.pattern && <p className="ex-pattern">{tr(activeStage.pattern)}</p>}

                <div className="ex-subjects">
                  {activeStage.subjects.map((subj) => {
                    const done = subj.items.filter((i) => completed.includes(i.id)).length;
                    const pct = subj.items.length ? Math.round((done / subj.items.length) * 100) : 0;
                    return (
                      <details
                        key={subj.id}
                        id={`subj-${subj.id}`}
                        className="ex-subj"
                        open={!!open[subj.id]}
                        onToggle={(e) => {
                          const isOpen = e.currentTarget.open;
                          setOpen((p) => (p[subj.id] === isOpen ? p : { ...p, [subj.id]: isOpen }));
                        }}
                      >
                        <summary className="ex-subj-sum">
                          <span className="ex-subj-name">{tr(subj.name)}</span>
                          <span className="ex-subj-n">{done}/{subj.items.length}</span>
                          <span className="ex-bar"><span style={{ width: `${pct}%` }} /></span>
                        </summary>
                        <ul className="ex-items">
                          {subj.items.map((item) => (
                            <li key={item.id}>
                              <input
                                type="checkbox"
                                checked={completed.includes(item.id)}
                                onChange={() => handleToggle(item.id)}
                                aria-label={t('markDone', { name: tr(item.name) })}
                              />
                              {item.topics.length === 0 ? (
                                <span className="ex-item-name">{tr(item.name)}</span>
                              ) : (
                                <span style={{ minWidth: 0 }}>
                                  <Link href={`/exams/${examId}/topic/${item.id}`} className="ex-item-link">{tr(item.name)}</Link>
                                  <span className="ex-item-meta">
                                    {hasMaterial(item.topics)
                                      ? t('topicCounts', { notes: countTopicContent(item.topics).notes, questions: countTopicContent(item.topics).questions, flashcards: countTopicContent(item.topics).flashcards })
                                      : t('noMaterialYet')}
                                  </span>
                                </span>
                              )}
                            </li>
                          ))}
                        </ul>
                      </details>
                    );
                  })}
                </div>

                <p className="ex-note">{tr(syllabus.note)}</p>
              </>
            )}
          </section>
        </div>

        <aside className="ex-side">
          {activeStage && activeStage.subjects.length > 1 && (
            <div className="ex-card ex-toc">
              <h3 className="font-display ex-card-h">{t('inThisStage')}</h3>
              <ul>
                {activeStage.subjects.map((subj) => {
                  const done = subj.items.filter((i) => completed.includes(i.id)).length;
                  return (
                    <li key={subj.id}>
                      <a href={`#subj-${subj.id}`} onClick={() => setOpen((p) => ({ ...p, [subj.id]: true }))}>
                        <span>{tr(subj.name)}</span>
                        <span className="ex-subj-n">{done}/{subj.items.length}</span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}

          <div className="ex-card">
            <h3 className="font-display ex-card-h">{t('quickLinks')}</h3>
            <Link href="/arena" className="ex-quick"><Swords size={17} /> {t('linkArena')}</Link>
            <Link href="/gallery" className="ex-quick"><Landmark size={17} /> {t('linkGallery')}</Link>
          </div>

          {officialLinks.length > 0 && (
            <div className="ex-card">
              <h3 className="font-display ex-card-h">{t('officialSources')}</h3>
              {officialLinks.map((r) => (
                <a key={r.url} href={r.url} target="_blank" rel="noopener noreferrer" className="ex-official">
                  <span>
                    <span className="ex-item-link" style={{ textDecoration: 'none', fontWeight: 600 }}>{tr(r.title)}</span>
                    <span className="ex-item-meta">{tr(r.note)}</span>
                  </span>
                  <ExternalLink size={14} style={{ flexShrink: 0, marginTop: '3px' }} />
                </a>
              ))}
            </div>
          )}
        </aside>
      </div>
    </main>
  );
}

const css = `
.ex-wrap{max-width:1280px;margin:0 auto;padding:clamp(16px,3vw,36px)}
.ex-banner{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:20px;background:var(--hero-bg);color:var(--hero-text);border-radius:14px;padding:clamp(18px,3vw,28px)}
.ex-id{display:flex;align-items:center;gap:16px;min-width:0}
.ex-ico{width:58px;height:58px;flex-shrink:0;display:flex;align-items:center;justify-content:center;border-radius:12px;background:rgba(255,255,255,.1)}
.ex-title{font-size:clamp(24px,3.4vw,34px);line-height:1.2;color:var(--marigold)}
.ex-desc{font-size:14px;line-height:1.5;opacity:.88;margin-top:4px}
.ex-prog{display:flex;align-items:center;gap:14px}
.ex-prog p{font-size:13.5px;line-height:1.5;max-width:190px}
.ex-next{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;margin-top:16px;padding:14px 18px;border:1px solid var(--marigold);border-left-width:5px;border-radius:12px;background:var(--surface);text-decoration:none}
.ex-next-label{display:block;font-size:11.5px;letter-spacing:.06em;text-transform:uppercase;color:var(--marigold)}
.ex-next-title{display:block;font-size:16px;line-height:1.4;color:var(--indigo);font-weight:600;margin-top:2px}
.ex-next-go{display:inline-flex;align-items:center;gap:6px;font-size:13.5px;font-weight:600;color:var(--indigo);white-space:nowrap}
.ex-done{margin-top:16px;font-size:14px;color:var(--text-muted)}
.ex-layout{display:grid;grid-template-columns:minmax(0,1fr) 320px;gap:28px;align-items:start;margin-top:26px}
.ex-h{font-size:19px;color:var(--indigo);margin:0 0 12px}
.ex-sec{margin-bottom:30px}
.ex-sech{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:12px}
.ex-link{font-size:13px;color:var(--indigo);background:none;border:1px solid var(--border);border-radius:999px;padding:6px 14px;cursor:pointer}
.ex-muted{font-size:13.5px;line-height:1.6;color:var(--text-muted)}
.ex-tools{display:grid;grid-template-columns:repeat(auto-fill,minmax(190px,1fr));gap:12px}
.ex-tool{display:flex;flex-direction:column;gap:4px;padding:16px;border:1px solid var(--border);background:var(--surface);border-radius:12px;text-decoration:none;transition:transform .12s ease,box-shadow .12s ease}
.ex-tool:hover,.ex-mock:hover,.ex-quick:hover{transform:translateY(-3px);box-shadow:0 8px 20px rgba(0,0,0,.14)}
.ex-tool-ico{width:38px;height:38px;display:flex;align-items:center;justify-content:center;border-radius:10px;background:var(--hero-bg);color:var(--marigold);margin-bottom:8px}
.ex-tool-title{font-size:15px;font-weight:600;color:var(--indigo)}
.ex-tool-hint{font-size:12.5px;line-height:1.45;color:var(--text-muted)}
.ex-tool-primary{background:var(--marigold);border-color:var(--marigold)}
.ex-tool-primary .ex-tool-title,.ex-tool-primary .ex-tool-hint{color:var(--ink)}
.ex-tool-primary .ex-tool-ico{background:rgba(0,0,0,.14);color:var(--ink)}
.ex-mocks{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:12px}
.ex-mock{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:15px 18px;border:1px solid var(--border);border-radius:12px;background:var(--surface);text-decoration:none;color:var(--indigo);transition:transform .12s ease,box-shadow .12s ease}
.ex-mock-name{display:flex;align-items:center;gap:10px;font-size:15px;font-weight:600;line-height:1.4}
.ex-mock-min{font-weight:400;color:var(--text-muted)}
.ex-pills{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:14px}
.ex-pill{display:inline-flex;align-items:center;gap:8px;padding:8px 14px;font-size:13.5px;cursor:pointer;border-radius:999px;border:1px solid var(--border);background:var(--surface);color:var(--indigo)}
.ex-pill-on{background:var(--hero-bg);border-color:var(--hero-bg);color:var(--hero-text)}
.ex-pill-n{font-size:12px;opacity:.75}
.ex-pattern{font-size:13.5px;line-height:1.7;color:var(--ink);margin-bottom:14px;padding:12px 16px;border-left:4px solid var(--marigold);background:var(--surface);border-radius:0 10px 10px 0}
.ex-subjects{display:grid;grid-template-columns:repeat(auto-fill,minmax(340px,1fr));gap:12px;align-items:start}
.ex-subj{border:1px solid var(--border);background:var(--surface);border-radius:12px;scroll-margin-top:16px}
.ex-subj-sum{cursor:pointer;list-style:none;padding:13px 16px;display:grid;grid-template-columns:minmax(0,1fr) auto;gap:6px 12px;align-items:center}
.ex-subj-sum::-webkit-details-marker{display:none}
.ex-subj-name{font-family:var(--font-space-grotesk,sans-serif);font-size:15px;line-height:1.4;color:var(--indigo)}
.ex-subj-n{font-size:12.5px;color:var(--text-muted);white-space:nowrap}
.ex-bar{grid-column:1 / -1;height:6px;border-radius:999px;background:var(--border);overflow:hidden}
.ex-bar span{display:block;height:100%;background:var(--leaf);border-radius:999px}
.ex-items{list-style:none;margin:0;padding:4px 16px 14px;display:flex;flex-direction:column;gap:10px}
.ex-items li{display:flex;align-items:flex-start;gap:10px}
.ex-items input{margin-top:4px}
.ex-item-name{font-size:14px;line-height:1.5;color:var(--ink)}
.ex-item-link{font-size:14px;line-height:1.5;color:var(--indigo);text-decoration:underline}
.ex-item-meta{display:block;font-size:12px;line-height:1.5;color:var(--text-muted)}
.ex-note{font-size:12px;line-height:1.7;color:var(--text-muted);margin-top:18px}
.ex-side{position:sticky;top:16px;display:flex;flex-direction:column;gap:16px}
.ex-card{border:1px solid var(--border);background:var(--surface);border-radius:12px;padding:16px}
.ex-card-h{font-size:15px;color:var(--indigo);margin:0 0 10px}
.ex-toc ul{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:2px;max-height:340px;overflow:auto}
.ex-toc a{display:flex;justify-content:space-between;gap:10px;padding:7px 8px;border-radius:8px;font-size:13px;line-height:1.4;color:var(--ink);text-decoration:none}
.ex-toc a:hover{background:var(--border)}
.ex-quick{display:flex;align-items:center;gap:10px;padding:11px 12px;margin-top:8px;border:1px solid var(--border);border-radius:10px;font-size:13.5px;line-height:1.4;color:var(--indigo);text-decoration:none;transition:transform .12s ease,box-shadow .12s ease}
.ex-official{display:flex;justify-content:space-between;gap:10px;padding:10px 0;color:var(--text-muted);text-decoration:none}
.ex-banner{position:relative;overflow:hidden}
.ex-banner::after{content:"";position:absolute;right:0;bottom:0;width:min(560px,70%);height:78%;background:rgba(255,255,255,.08);-webkit-mask:url(/art/skyline.svg) no-repeat right bottom / auto 100%;mask:url(/art/skyline.svg) no-repeat right bottom / auto 100%;pointer-events:none}
.ex-id,.ex-prog{position:relative;z-index:1}
@media (max-width:980px){
  .ex-layout{grid-template-columns:minmax(0,1fr)}
  .ex-side{position:static}
  .ex-toc{display:none}
}
@media (max-width:520px){
  .ex-subjects{grid-template-columns:minmax(0,1fr)}
  .ex-mocks{grid-template-columns:minmax(0,1fr)}
}
`;
