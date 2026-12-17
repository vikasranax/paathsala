'use client';

import Image from 'next/image';
import { useLanguage } from '@/lib/LanguageContext';
import { nudgeFor } from '@/data/hints';

type Props = {
  index: number; // the question number: it decides which teacher speaks
  topicId: string;
  answered: boolean;
  correct: boolean;
  explanation?: string;
  nudgeShown: boolean;
  fiftyUsed: boolean;
  canFifty: boolean;
  onNudge: () => void;
  onFifty: () => void;
};

export default function HintBuddy({ index, topicId, answered, correct, explanation, nudgeShown, fiftyUsed, canFifty, onNudge, onFifty }: Props) {
  const { t, locale } = useLanguage();
  const face = index % 2 === 0 ? '/hints/hint-a.webp' : '/hints/hint-b.webp';

  return (
    <div className="hb">
      <style>{css}</style>
      <Image className="hb-face" src={face} alt="" width={64} height={64} />
      <div className="hb-bubble" aria-live="polite">
        {answered ? (
          <>
            <p className="hb-title">{correct ? t('hintGood') : t('hintNotQuite')}</p>
            <p className="hb-text">{explanation ?? t('hintKeepGoing')}</p>
          </>
        ) : (
          <>
            <p className="hb-title">{t('hintAsk')}</p>
            {nudgeShown && <p className="hb-text">{nudgeFor(topicId, locale)}</p>}
            <div className="hb-actions">
              {!nudgeShown && <button className="hb-btn" onClick={onNudge}>{t('hintNudge')}</button>}
              {canFifty && !fiftyUsed && <button className="hb-btn" onClick={onFifty}>{t('hintFifty')}</button>}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

const css = `
.hb{display:flex;align-items:flex-end;gap:14px;margin-top:20px}
.hb-face{flex-shrink:0;width:64px;height:64px;border-radius:50%;border:3px solid var(--marigold);background:var(--surface);object-fit:cover}
.hb-bubble{position:relative;flex:1;min-width:0;padding:12px 16px;border:1px solid var(--border);border-radius:14px 14px 14px 4px;background:var(--surface)}
.hb-bubble::before{content:'';position:absolute;left:-7px;bottom:14px;width:12px;height:12px;background:var(--surface);border-left:1px solid var(--border);border-bottom:1px solid var(--border);transform:rotate(45deg)}
.hb-title{font-size:13px;font-weight:600;color:var(--indigo);margin:0 0 6px}
.hb-text{font-size:13.5px;line-height:1.65;color:var(--ink);margin:0}
.hb-actions{display:flex;flex-wrap:wrap;gap:8px;margin-top:8px}
.hb-btn{font-size:13px;padding:7px 14px;border-radius:999px;border:1px solid var(--border);background:var(--paper);color:var(--indigo);cursor:pointer}
.hb-btn:hover{border-color:var(--indigo)}
`;
