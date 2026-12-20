import { randomInt } from 'node:crypto';
import { getSupabaseAdmin } from '@/lib/supabaseAdmin';
import { getAuthenticatedUser, getDisplayName, jsonError, safeRoute } from '@/lib/serverAuth';
import { arenaTopics, type ArenaTopic } from '@/data/arenaQuestions';
import { getArenaPoolQuestions } from '@/data/arenaPool';

const CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; // no O/0/I/1 to avoid confusion

function generateRoomCode(): string {
  let code = '';
  for (let i = 0; i < 6; i++) code += CHARS[randomInt(CHARS.length)];
  return code;
}

async function handler(req: Request) {
  const user = await getAuthenticatedUser(req);
  if (!user) return jsonError('You must be logged in to create a match.', 401);

  let body: { topic?: unknown };
  try {
    body = await req.json();
  } catch {
    return jsonError('Invalid request body.', 400);
  }

  const topic = typeof body.topic === 'string' ? (body.topic as ArenaTopic) : null;
  if (!topic || !(arenaTopics as readonly string[]).includes(topic)) {
    return jsonError('Unknown arena topic.', 400);
  }

  const questions = getArenaPoolQuestions(topic, 10);
  if (questions.length === 0) return jsonError('No questions available for this topic.', 400);

  // Clients never receive correctIndex: the answer key lives in a private table.
  const publicQuestions = questions.map((q) => ({ id: q.id, text: q.text, options: q.options }));
  const correctIndexes = questions.map((q) => q.correctIndex);

  const admin = getSupabaseAdmin();
  const userName = await getDisplayName(user.id, user.email);

  // One open challenge per player: a new one cancels any older waiting challenge.
  await admin.from('arena_matches').update({ status: 'finished', winner_id: null }).eq('player1_id', user.id).eq('status', 'waiting');

  let roomCode = generateRoomCode();
  for (let attempt = 0; attempt < 5; attempt++) {
    const { count } = await admin.from('arena_matches').select('id', { count: 'exact', head: true }).eq('room_code', roomCode);
    if (!count) break;
    roomCode = generateRoomCode();
  }

  const { data: match, error } = await admin
    .from('arena_matches')
    .insert({
      topic,
      questions: publicQuestions,
      room_code: roomCode,
      player1_id: user.id,
      player1_name: userName,
      player1_progress: 0,
      player2_progress: 0,
      status: 'waiting',
    })
    .select()
    .single();

  if (error || !match) {
    console.error('arena/create insert error:', error);
    return jsonError('Could not create the match. Please try again.', 500);
  }

  const { error: keyError } = await admin.from('arena_answer_keys').insert({ match_id: match.id, correct_indexes: correctIndexes });
  if (keyError) {
    console.error('arena/create answer key error:', keyError);
    await admin.from('arena_matches').delete().eq('id', match.id); // never leave a match without its key
    return jsonError('Could not create the match. Please try again.', 500);
  }

  return Response.json({ match });
}

export const POST = safeRoute(handler);
