'use client';

import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { useLanguage } from '@/lib/LanguageContext';
import type { ShopCharacter } from '@/data/characters';

type ShopData = { signedIn: boolean; owned: string[]; selected: string; characters: ShopCharacter[] };

async function fetchShop(): Promise<ShopData | null> {
  const {
    data: { session },
  } = await supabase.auth.getSession();
  const res = await fetch('/api/shop/characters', { headers: session ? { Authorization: `Bearer ${session.access_token}` } : {} });
  return res.ok ? ((await res.json()) as ShopData) : null;
}

export default function ShopPage() {
  const { t } = useLanguage();
  const [data, setData] = useState<ShopData | null>(null);
  const [busy, setBusy] = useState<string | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    let alive = true;
    fetchShop().then((d) => {
      if (alive && d) setData(d);
    });
    return () => {
      alive = false;
    };
  }, []);

  async function equip(id: string) {
    setBusy(id);
    setError('');
    const {
      data: { session },
    } = await supabase.auth.getSession();
    const res = await fetch('/api/shop/equip', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${session?.access_token ?? ''}` },
      body: JSON.stringify({ characterId: id }),
    });
    if (!res.ok) {
      const body = await res.json().catch(() => null);
      setError(body?.error ?? 'Something went wrong.');
    }
    const fresh = await fetchShop();
    if (fresh) setData(fresh);
    setBusy(null);
  }

  return (
    <main className="home-main" style={{ maxWidth: 1100, margin: '0 auto', padding: 'clamp(20px, 4vw, 40px) clamp(16px, 4vw, 36px) 64px' }}>
      <style>{css}</style>
      <h1 className="font-display" style={{ fontSize: 'clamp(24px, 4vw, 32px)', color: 'var(--indigo)' }}>{t('shopTitle')}</h1>
      <p className="sh-intro">{t('shopIntro')}</p>
      {data && !data.signedIn && <p className="sh-note">{t('shopSignIn')}</p>}
      {error && <p role="alert" className="sh-error">{error}</p>}

      <div className="sh-grid">
        {(data?.characters ?? []).map((c) => {
          const owned = data?.owned.includes(c.id) ?? false;
          const inUse = data?.selected === c.id;
          return (
            <article key={c.id} className="sh-card">
              <div className="sh-art">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={c.portrait} alt={c.name} draggable={false} className={c.free || owned ? undefined : 'sh-blur'} />
              </div>
              <div className="sh-body">
                <h2 className="font-display sh-name">{c.name}</h2>
                <p className="sh-tag">{c.tagline}</p>
                <p className="sh-price">{c.free ? t('shopFree') : `₹${c.priceInr}`}</p>
                {!c.free && <p className="sh-adults">{t('shopAdults')}</p>}
                {!c.posesReady && <p className="sh-adults">{t('shopPosesSoon')}</p>}
                {owned && c.posesReady ? (
                  <button className={`sh-btn${inUse ? ' sh-btn-on' : ''}`} disabled={inUse || busy === c.id || !data?.signedIn} onClick={() => equip(c.id)}>
                    {inUse ? t('shopEquipped') : t('shopEquip')}
                  </button>
                ) : owned ? (
                  <span className="sh-soon">{t('shopOwned')}</span>
                ) : (
                  <button className="sh-btn" disabled>{c.onSale ? t('shopEquip') : t('shopSoon')}</button>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </main>
  );
}

const css = `
.sh-intro{font-size:15px;line-height:1.6;color:var(--text-muted);margin:6px 0 18px;max-width:62ch}
.sh-note{font-size:14px;color:var(--text-muted);margin-bottom:12px}
.sh-error{font-size:14px;color:var(--kumkum);margin-bottom:12px}
.sh-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:16px}
.sh-card{display:flex;flex-direction:column;border:1px solid var(--border);border-radius:14px;background:var(--surface);overflow:hidden}
.sh-art{display:flex;align-items:flex-end;justify-content:center;height:300px;padding-top:14px;background:radial-gradient(ellipse at 50% 35%,#1a1230,#000)}
.sh-art img.sh-blur{filter:blur(12px)}
.sh-art img{max-height:100%;max-width:90%;width:auto;height:auto;object-fit:contain}
.sh-body{display:flex;flex-direction:column;gap:4px;padding:14px 16px 16px}
.sh-name{font-size:18px;color:var(--indigo);margin:0}
.sh-tag{font-size:13px;color:var(--text-muted);margin:0}
.sh-price{font-size:16px;font-weight:700;color:var(--indigo);margin:6px 0 0}
.sh-adults{font-size:12px;color:var(--text-muted);margin:0}
.sh-btn{margin-top:10px;padding:9px 14px;font-size:14px;font-weight:600;border-radius:999px;border:1px solid var(--marigold);background:var(--marigold);color:var(--ink);cursor:pointer}
.sh-btn:disabled{opacity:.6;cursor:default}
.sh-btn-on{background:transparent;color:var(--leaf);border-color:var(--leaf);opacity:1!important}
.sh-soon{margin-top:10px;font-size:14px;color:var(--text-muted)}
`;
