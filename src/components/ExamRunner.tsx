'use client';

import { useState } from 'react';

// Exam-style test screen: one question at a time, with a question palette and "mark for review".

type Question = { id: string; text: string; options: string[] };

type Props = {
  title: string;
  time: string;
  lowTime: boolean;
  questions: Question[];
  answers: Record<string, number>;
  onSelect: (id: string, option: number) => void;
  onClear: (id: string) => void;
  onSubmit: () => void;
  submitLabel: string;
};

export default function ExamRunner({ title, time, lowTime, questions, answers, onSelect, onClear, onSubmit, submitLabel }: Props) {
  const [index, setIndex] = useState(0);
  const [visited, setVisited] = useState<number[]>([0]);
  const [marked, setMarked] = useState<number[]>([]);
  const [confirming, setConfirming] = useState(false);
  const [sending, setSending] = useState(false);

  const q = questions[index];
  const last = questions.length - 1;
  const answered = questions.filter((x) => answers[x.id] !== undefined).length;

  function go(i: number) {
    setIndex(i);
    setVisited((v) => (v.includes(i) ? v : [...v, i]));
  }

  function toggleMark() {
    setMarked((m) => (m.includes(index) ? m.filter((i) => i !== index) : [...m, index]));
  }

  function state(i: number) {
    if (marked.includes(i)) return answers[questions[i].id] !== undefined ? 'marked done' : 'marked';
    if (answers[questions[i].id] !== undefined) return 'done';
    return visited.includes(i) ? 'seen' : 'new';
  }

  return (
    <main className="er">
      <style>{css}</style>
      <header className="er-top">
        <h1 className="font-display er-title">{title}</h1>
        <span className={`font-display er-time${lowTime ? ' low' : ''}`} role="timer">{time}</span>
      </header>

      <div className="er-grid">
        <section>
          <p className="er-count">Question {index + 1} of {questions.length}</p>
          <p className="er-text">{q.text}</p>
          <div className="er-options">
            {q.options.map((opt, oi) => (
              <button key={oi} className={`er-opt${answers[q.id] === oi ? ' on' : ''}`} aria-pressed={answers[q.id] === oi} onClick={() => onSelect(q.id, oi)}>
                {opt}
              </button>
            ))}
          </div>
          <div className="er-nav">
            <button className="er-btn" disabled={index === 0} onClick={() => go(index - 1)}>Previous</button>
            <button className="er-btn" disabled={answers[q.id] === undefined} onClick={() => onClear(q.id)}>Clear</button>
            <button className="er-btn" aria-pressed={marked.includes(index)} onClick={toggleMark}>{marked.includes(index) ? 'Unmark' : 'Mark for review'}</button>
            <button className="er-btn main" disabled={index === last} onClick={() => go(index + 1)}>Next</button>
          </div>
        </section>

        <aside>
          <div className="er-palette">
            {questions.map((x, i) => (
              <button key={x.id} className={`er-num ${state(i)}${i === index ? ' now' : ''}`} aria-label={`Question ${i + 1}, ${state(i)}`} onClick={() => go(i)}>
                {i + 1}
              </button>
            ))}
          </div>
          <p className="er-legend">
            <span><i className="done" /> Answered</span>
            <span><i className="seen" /> Not answered</span>
            <span><i className="marked" /> For review</span>
            <span><i className="new" /> Not visited</span>
          </p>
          {confirming ? (
            <div className="er-confirm" role="alert">
              <p>{answered} answered, {questions.length - answered} not answered, {marked.length} for review.</p>
              <button className="er-btn main" disabled={sending} onClick={() => { setSending(true); onSubmit(); }}>Yes, submit</button>
              <button className="er-btn" disabled={sending} onClick={() => setConfirming(false)}>Go back</button>
            </div>
          ) : (
            <button className="er-btn submit" onClick={() => setConfirming(true)}>{submitLabel}</button>
          )}
        </aside>
      </div>
    </main>
  );
}

const css = `
.er{max-width:980px;margin:0 auto;padding:clamp(14px,4vw,36px)}
.er-top{position:sticky;top:0;z-index:5;display:flex;justify-content:space-between;align-items:center;gap:12px;padding:10px 0;background:var(--paper);border-bottom:1px solid var(--border)}
.er-title{font-size:20px;color:var(--indigo);margin:0}
.er-time{font-size:20px;color:var(--indigo)}
.er-time.low{color:var(--kumkum)}
.er-grid{display:grid;grid-template-columns:minmax(0,1fr) 260px;gap:28px;margin-top:20px}
@media (max-width:760px){.er-grid{grid-template-columns:minmax(0,1fr)}}
.er-count{font-size:13px;color:var(--text-muted);margin:0 0 6px}
.er-text{font-size:16px;line-height:1.6;color:var(--ink);margin:0 0 14px;white-space:pre-line}
.er-options{display:flex;flex-direction:column;gap:8px}
.er-opt{padding:12px 14px;text-align:left;border:1px solid var(--border);background:var(--surface);color:var(--ink);cursor:pointer}
.er-opt.on{background:var(--marigold);border-color:var(--marigold)}
.er-nav{display:flex;flex-wrap:wrap;gap:8px;margin-top:18px}
.er-btn{padding:9px 14px;font-size:14px;border:1px solid var(--border);background:var(--surface);color:var(--indigo);cursor:pointer}
.er-btn:disabled{opacity:.5;cursor:default}
.er-btn.main{background:var(--indigo);color:var(--paper);border-color:var(--indigo)}
.er-btn.submit{width:100%;background:var(--marigold);border-color:var(--marigold);color:var(--ink);font-weight:600}
.er-palette{display:grid;grid-template-columns:repeat(auto-fill,minmax(40px,1fr));gap:6px}
.er-num{height:40px;border:1px solid var(--border);border-radius:6px;background:var(--surface);color:var(--ink);cursor:pointer;font-size:13px}
.er .done{background:var(--leaf);color:#fff}
.er .seen{background:var(--kumkum);color:#fff}
.er .marked{background:var(--indigo);color:var(--paper)}
.er .marked.done{box-shadow:inset 0 -5px 0 var(--leaf)}
.er-num.now{outline:3px solid var(--marigold);outline-offset:1px}
.er-legend{display:flex;flex-wrap:wrap;gap:6px 14px;font-size:12px;color:var(--text-muted);margin:12px 0}
.er-legend i{display:inline-block;width:11px;height:11px;border-radius:3px;border:1px solid var(--border);vertical-align:-1px}
.er-confirm{display:flex;flex-wrap:wrap;gap:8px}
.er-confirm p{width:100%;margin:0;font-size:14px;color:var(--ink)}
`;
