'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { supabase } from '@/lib/supabase';
import { Trophy } from 'lucide-react';

type LeaderRow = {
  id: string;
  display_name: string;
  streak_count: number;
};

function streakLabel(count: number): string {
  return count === 1 ? '1 day' : `${count} days`;
}

export default function LeaderboardPage() {
  const [rows, setRows] = useState<LeaderRow[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const { data, error } = await supabase
        .from('profiles')
        .select('id, display_name, streak_count')
        .eq('show_on_leaderboard', true)
        .order('streak_count', { ascending: false })
        .limit(50);

      if (error) {
        console.error('leaderboard error:', error);
      } else {
        setRows(data ?? []);
      }
      setLoading(false);
    }
    load();
  }, []);

  if (loading) return <main style={{ padding: '48px' }}>Loading...</main>;

  return (
    <main style={{ padding: 'clamp(20px, 5vw, 48px)', maxWidth: '560px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
        <Trophy size={22} color="var(--marigold)" />
        <h1 className="font-display text-2xl" style={{ color: 'var(--indigo)' }}>Leaderboard</h1>
      </div>
      <p style={{ color: 'var(--text-muted)', fontSize: '13px', marginBottom: '24px' }}>
        Daily quiz streaks. Shows only students who have opted in from their profile.
      </p>

      {rows.length === 0 ? (
        <div style={{ border: '1px solid var(--border)', padding: '20px', textAlign: 'center' }}>
          <p style={{ color: 'var(--text-muted)', fontSize: '14px', marginBottom: '12px' }}>
            No one has joined the leaderboard yet. Finish a quiz and turn it on in your profile settings.
          </p>
          <Link href="/exams/ssc-cgl/quiz" style={{ fontSize: '13px', color: 'var(--indigo)', fontWeight: 600, textDecoration: 'underline' }}>
            Try today&apos;s quiz
          </Link>
        </div>
      ) : (
        <div className="flex flex-col gap-1">
          {rows.map((r, i) => (
            <Link
              key={r.id}
              href={`/profile/${r.id}`}
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '10px 16px',
                border: '1px solid var(--border)',
                borderLeft: i < 3 ? '3px solid var(--marigold)' : '3px solid transparent',
                textDecoration: 'none',
                color: 'var(--ink)',
              }}
            >
              <span>
                <span style={{ color: 'var(--text-muted)', marginRight: '8px', fontSize: '13px' }}>{i + 1}.</span>
                {r.display_name}
              </span>
              <span style={{ color: 'var(--marigold-deep, var(--marigold))', fontSize: '13.5px', fontWeight: 600 }}>
                {streakLabel(r.streak_count ?? 0)}
              </span>
            </Link>
          ))}
        </div>
      )}
    </main>
  );
}
