'use client';

import { useEffect, useState } from 'react';
import { supabase } from './supabase';
import { matchFighters, type CharacterId } from '@/data/characters';

/** What the match stage shows: the two characters, and a note when Nova Bot stands in. */
export function useMatchFighters(matchId: string, player2Id: string | null | undefined, viewerId: string | null, player1Id: string | undefined) {
  const [picked, setPicked] = useState<{ p1: CharacterId; p2: CharacterId } | null>(null);

  useEffect(() => {
    if (!player2Id) return;
    let alive = true;
    async function load() {
      const {
        data: { session },
      } = await supabase.auth.getSession();
      if (!session) return;
      const res = await fetch(`/api/arena/characters?matchId=${encodeURIComponent(matchId)}`, {
        headers: { Authorization: `Bearer ${session.access_token}` },
      });
      if (res.ok && alive) setPicked(await res.json());
    }
    load().catch((e) => console.error('useMatchFighters error:', e));
    return () => {
      alive = false;
    };
  }, [matchId, player2Id]);

  const viewer = viewerId === player1Id ? 'p1' : viewerId === player2Id ? 'p2' : null;
  return matchFighters(picked, viewer);
}
