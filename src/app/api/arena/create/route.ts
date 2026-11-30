import { getSupabaseAdmin } from '@/lib/supabaseAdmin';
import { getAuthenticatedUser, jsonError } from '@/lib/serverAuth';
import { getArenaQuestions, arenaTopics, type ArenaTopic } from '@/data/arenaQuestions';

const CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; // no O/0/I/1 to avoid confusion

function generateRoomCode(): string {
  let code = '';
  for (let i = 0; i < 6; i++) {
    code += CHARS[Math.floor(Math.random() * CHARS.length)];
  }
  return code;
}

export async function POST(req: Request) {
  const user = await getAuthenticatedUser(req);
  if (!user) return jsonError('You must be logged in to create a match.', 401);

  let body: { userName?: unknown; topic?: unknown };
  try {
    body = await req.json();
  } catch {
    return jsonError('Invalid request body.', 400);
  }

  const topic = typeof body.topic === 'string' ? (body.topic as ArenaTopic) : null;
  if (!topic || !(arenaTopics as readonly string[]).includes(topic)) {
    return jsonError('Unknown arena topic.', 400);
  }

  const userName =
    typeof body.userName === 'string' && body.userName.trim()
      ? body.userName.trim().slice(0, 40)
      : 'Student';

  const questions = getArenaQuestions(topic, 10);
  if (questions.length === 0) {
    return jsonError('No questions available for this topic.', 400);
  }

  // The client must never receive correctIndex. Store sanitized questions in
  // the match row and keep the answer key in a table only the server reads.
  const publicQuestions = questions.map((q) => ({ id: q.id, text: q.text, options: q.options }));
  const correctIndexes = questions.map((q) => q.correctIndex);

  const admin = getSupabaseAdmin();

  // Pick a room code that is not already in use.
  let roomCode = generateRoomCode();
  for (let attempt = 0; attempt < 5; attempt++) {
    const { count } = await admin
      .from('arena_matches')
      .select('id', { count: 'exact', head: true })
      .eq('room_code', roomCode);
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

  const { error: keyError } = await admin
    .from('arena_answer_keys')
    .insert({ match_id: match.id, correct_indexes: correctIndexes });

  if (keyError) {
    console.error('arena/create answer key error:', keyError);
    return jsonError('Match created but the answer key could not be stored.', 500);
  }

  return Response.json({ match });
}
