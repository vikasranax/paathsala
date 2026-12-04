import { supabase } from './supabase';
import type { ArenaTopic } from '@/data/arenaQuestions';

export type SanitizedArenaQuestion = {
  id: string;
  text: string;
  options: string[];
};

export type ArenaMatchRow = {
  id: string;
  room_code: string;
  topic: string;
  status: string;
  questions: SanitizedArenaQuestion[];
  player1_id: string;
  player1_name: string;
  player1_progress: number;
  player2_id: string | null;
  player2_name: string | null;
  player2_progress: number;
  winner_id: string | null;
  started_at: string | null;
  time_limit_seconds: number;
  p1_answered?: number[];
  p2_answered?: number[];
};

export type ArenaAnswerResult = {
  correct: boolean;
  correctIndex: number;
  explanation: string | null;
  progress: number;
  finished: boolean;
  total: number;
};

async function postToApi<T>(path: string, body: Record<string, unknown>): Promise<T> {
  const { data: { session } } = await supabase.auth.getSession();
  const token = session?.access_token;

  const res = await fetch(path, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: JSON.stringify(body),
  });

  const json = await res.json().catch(() => null);
  if (!res.ok) {
    throw new Error(json && typeof json.error === 'string' ? json.error : `Request failed (${res.status})`);
  }
  return json as T;
}

/**
 * Creates a match on the server. The server picks the questions, keeps the answer
 * key private and takes the player name from the profile. The first two arguments
 * are kept so existing call sites still compile.
 */
export async function createMatch(_userId: string, _userName: string, topic: ArenaTopic) {
  try {
    const { match } = await postToApi<{ match: ArenaMatchRow }>('/api/arena/create', { topic });
    return match;
  } catch (e) {
    console.error('createMatch error:', e);
    return null;
  }
}

/** Room code lookup stays client-side: match rows no longer contain answers. */
export async function findMatchByCode(code: string) {
  const { data, error } = await supabase
    .from('arena_matches')
    .select('id, room_code, status')
    .eq('room_code', code.toUpperCase())
    .maybeSingle();

  if (error) {
    console.error('findMatchByCode error:', error);
    return null;
  }
  return data;
}

// Extra arguments (the old userId and userName style) are accepted and ignored.
// eslint-disable-next-line @typescript-eslint/no-unused-vars
export async function joinMatch(matchId: string, ..._legacy: string[]) {
  try {
    const { match } = await postToApi<{ match: ArenaMatchRow }>('/api/arena/join', { matchId });
    return match;
  } catch (e) {
    console.error('joinMatch error:', e);
    return null;
  }
}

export async function submitAnswer(matchId: string, questionIndex: number, optionIndex: number) {
  try {
    return await postToApi<ArenaAnswerResult>('/api/arena/answer', { matchId, questionIndex, optionIndex });
  } catch (e) {
    console.error('submitAnswer error:', e);
    return null;
  }
}

export async function forfeitMatch(matchId: string) {
  try {
    await postToApi('/api/arena/forfeit', { matchId });
    return true;
  } catch (e) {
    console.error('forfeitMatch error:', e);
    return false;
  }
}

export async function timeoutMatch(matchId: string) {
  try {
    await postToApi('/api/arena/timeout', { matchId });
    return true;
  } catch (e) {
    console.error('timeoutMatch error:', e);
    return false;
  }
}
