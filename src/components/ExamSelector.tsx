'use client';

import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import type { CSSProperties } from 'react';
import { ArrowRight, Check, Plus } from 'lucide-react';
import { exams } from '@/data/exams';
import { examMeta } from '@/data/examMeta';
import { getExamSyllabus } from '@/data/syllabus';
import { getCompleted } from '@/lib/syllabusProgress';
import { supabase } from '@/lib/supabase';
import { useLanguage } from '@/lib/LanguageContext';
import { useTr } from '@/lib/useTr';

const LOCAL_KEY = 'paathsala_chosen_exams';

// A colour for each kind of exam, used for the card edge.
const ACCENT: Record<string, string> = {
  SSC: '#d97706',
  UPSC: '#b91c1c',
  Medical: '#0f766e',
  Engineering: '#1d4ed8',
  Banking: '#7c3aed',
  Railway: '#be185d',
  Defence: '#15803d',
};

type Progress = Record<string, { done: number; total: number }>;

export default function ExamSelector({ onChange }: { onChange?: (ids: string[]) => void }) {
  const { t } = useLanguage();
  const tr = useTr();
  const [selected, setSelected] = useState<string[]>([]);
  const [userId, setUserId] = useState<string | null>(null);
  const [filter, setFilter] = useState('all');
  const [progress, setProgress] = useState<Progress>({});

  const topicTotals = useMemo(
    () =>
      Object.fromEntries(
        exams.map((e) => [e.id, (getExamSyllabus(e.id)?.stages ?? []).reduce((n, s) => n + s.subjects.reduce((m, su) => m + su.items.length, 0), 0)]),
      ) as Record<string, number>,
    [],
  );

  useEffect(() => {
    async function load() {
      const {
        data: { session },
      } = await supabase.auth.getSession();

      if (session) {
        setUserId(session.user.id);
        const { data } = await supabase.from('profiles').select('chosen_exams').eq('id', session.user.id).single();
        const ids = data?.chosen_exams ?? [];
        setSelected(ids);
        onChange?.(ids);
      } else {
        const raw = localStorage.getItem(LOCAL_KEY);
        const ids = raw ? JSON.parse(raw) : [];
        setSelected(ids);
        onChange?.(ids);
      }
    }
    load();
  }, [onChange]);

  // Progress is kept in this browser, so it is read after the page has loaded.
  useEffect(() => {
    const id = window.setTimeout(() => {
      setProgress(
        Object.fromEntries(
          exams.map((e) => [e.id, { done: Math.min(getCompleted(e.id).length, topicTotals[e.id]), total: topicTotals[e.id] }]),
        ),
      );
    }, 0);
    return () => window.clearTimeout(id);
  }, [topicTotals]);

  async function save(updated: string[]) {
    setSelected(updated);
    onChange?.(updated);
    if (userId) {
      await supabase.from('profiles').update({ chosen_exams: updated }).eq('id', userId);
    } else {
      localStorage.setItem(LOCAL_KEY, JSON.stringify(updated));
    }
  }

  const mine = exams.filter((e) => selected.includes(e.id));
  const categories = ['all', ...Array.from(new Set(exams.map((e) => e.category)))];
  const visible = exams.filter((e) => filter === 'all' || e.category === filter);

  return (
    <div>
      <style>{css}</style>

      <section className="es-sec">
        <h2 className="font-display es-h">{t('yourExams')}</h2>
        {mine.length === 0 ? (
          <p className="es-hint">{t('pickExamsHint')}</p>
        ) : (
          <div className="es-mine">
            {mine.map((exam) => {
              const Icon = examMeta[exam.id]?.icon;
              const p = progress[exam.id];
              const pct = p && p.total ? Math.round((p.done / p.total) * 100) : 0;
              return (
                <Link key={exam.id} href={`/exams/${exam.id}`} className="es-my" style={{ '--accent': ACCENT[exam.category] ?? '#d97706' } as CSSProperties}>
                  <span className="es-ico">{Icon && <Icon size={20} />}</span>
                  <span className="es-my-body">
                    <span className="es-my-name">{tr(exam.name)}</span>
                    <span className="es-bar"><span style={{ width: `${pct}%` }} /></span>
                    <span className="es-my-meta">{t('percentDone', { percent: pct })}</span>
                  </span>
                  <ArrowRight size={18} />
                </Link>
              );
            })}
          </div>
        )}
      </section>

      <section className="es-sec">
        <h2 className="font-display es-h">{t('exploreExams')}</h2>
        <div className="es-chips">
          {categories.map((c) => (
            <button key={c} className={`es-chip${filter === c ? ' es-chip-on' : ''}`} onClick={() => setFilter(c)}>
              {c === 'all' ? t('filterAll') : tr(c)}
            </button>
          ))}
        </div>

        <div className="es-grid">
          {visible.map((exam) => {
            const meta = examMeta[exam.id];
            const Icon = meta?.icon;
            const isSelected = selected.includes(exam.id);
            const topics = topicTotals[exam.id];
            const name = tr(exam.name);
            return (
              <article key={exam.id} className="es-card" style={{ '--accent': ACCENT[exam.category] ?? '#d97706' } as CSSProperties}>
                <div className="es-card-top">
                  <span className="es-ico">{Icon && <Icon size={20} />}</span>
                  <button
                    className={`es-add${isSelected ? ' es-add-on' : ''}`}
                    onClick={() => save(isSelected ? selected.filter((id) => id !== exam.id) : [...selected, exam.id])}
                    aria-pressed={isSelected}
                    aria-label={isSelected ? t('removeExam', { name }) : t('addExamAria', { name })}
                  >
                    {isSelected ? <Check size={14} /> : <Plus size={14} />}
                    {isSelected ? t('added') : t('addShort')}
                  </button>
                </div>
                <h3 className="font-display es-name">{name}</h3>
                <span className="es-cat">{tr(exam.category)}</span>
                <p className="es-desc">{meta?.description ? tr(meta.description) : null}</p>
                <div className="es-foot">
                  <span className="es-meta">{topics > 0 ? t('topicsCount', { count: topics }) : t('syllabusSoonShort')}</span>
                  <Link href={`/exams/${exam.id}`} className="es-open">
                    {t('openExam')} <ArrowRight size={14} />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}

const css = `
.es-sec{margin-bottom:34px}
.es-h{font-size:21px;color:var(--indigo);margin:0 0 14px}
.es-hint{font-size:14px;line-height:1.6;color:var(--text-muted);padding:16px 18px;border:1px dashed var(--border);border-radius:12px;background:var(--surface)}
.es-mine{display:grid;grid-template-columns:repeat(auto-fill,minmax(270px,1fr));gap:12px}
.es-my{display:flex;align-items:center;gap:14px;padding:14px 16px;border:1px solid var(--border);border-left:5px solid var(--accent);border-radius:12px;background:var(--surface);color:var(--indigo);text-decoration:none;transition:transform .12s ease,box-shadow .12s ease}
.es-my:hover{transform:translateY(-3px);box-shadow:0 10px 24px rgba(0,0,0,.14)}
.es-my-body{display:flex;flex-direction:column;gap:6px;flex:1;min-width:0}
.es-my-name{font-family:var(--font-space-grotesk,sans-serif);font-size:16px;font-weight:600;line-height:1.3}
.es-my-meta{font-size:12px;color:var(--text-muted)}
.es-bar{height:6px;border-radius:999px;background:var(--border);overflow:hidden}
.es-bar span{display:block;height:100%;border-radius:999px;background:var(--leaf)}
.es-ico{width:42px;height:42px;flex-shrink:0;display:flex;align-items:center;justify-content:center;border-radius:12px;background:var(--hero-bg);color:var(--marigold)}
.es-chips{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:16px}
.es-chip{padding:7px 15px;font-size:13.5px;border-radius:999px;border:1px solid var(--border);background:var(--surface);color:var(--indigo);cursor:pointer}
.es-chip-on{background:var(--hero-bg);border-color:var(--hero-bg);color:var(--hero-text)}
.es-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:16px}
.es-card{position:relative;display:flex;flex-direction:column;padding:18px;border:1px solid var(--border);border-top:4px solid var(--accent);border-radius:14px;background:var(--surface);transition:transform .12s ease,box-shadow .12s ease}
.es-card:hover{transform:translateY(-4px);box-shadow:0 12px 28px rgba(0,0,0,.16)}
.es-card-top{display:flex;align-items:flex-start;justify-content:space-between;gap:10px;margin-bottom:12px}
.es-add{position:relative;z-index:2;display:inline-flex;align-items:center;gap:5px;padding:6px 12px;font-size:12.5px;font-weight:600;border-radius:999px;border:1px solid var(--border);background:var(--paper);color:var(--indigo);cursor:pointer}
.es-add:hover{border-color:var(--indigo)}
.es-add-on{background:var(--marigold);border-color:var(--marigold);color:var(--ink)}
.es-name{font-size:18px;line-height:1.3;color:var(--indigo);margin:0 0 6px}
.es-cat{align-self:flex-start;font-size:11px;font-weight:600;letter-spacing:.05em;text-transform:uppercase;padding:3px 10px;border-radius:999px;color:var(--indigo);background:color-mix(in srgb,var(--accent) 16%,transparent);margin-bottom:10px}
.es-desc{font-size:13px;line-height:1.6;color:var(--text-muted);margin:0 0 16px;flex:1}
.es-foot{display:flex;align-items:center;justify-content:space-between;gap:10px;padding-top:12px;border-top:1px solid var(--border)}
.es-meta{font-size:12.5px;color:var(--text-muted)}
.es-open{display:inline-flex;align-items:center;gap:6px;font-size:13.5px;font-weight:600;color:var(--indigo);text-decoration:none}
.es-open::after{content:'';position:absolute;inset:0;border-radius:14px}
`;
