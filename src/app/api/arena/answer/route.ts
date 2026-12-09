import { getSupabaseAdmin } from '@/lib/supabaseAdmin';
import { getAuthenticatedUser, jsonError, safeRoute } from '@/lib/serverAuth';
import { explanations } from '@/data/explanations';

const NETWORK_GRACE_SECONDS = 5;

const RPC_ERRORS: Record<string, [string, number]> = {
  already_answered: ['You have already answered this question.', 409],
  not_active: ['This match is not active.', 409],
  not_player: ['You are not a player in this match.', 403],
  not_found: ['Match not found.', 404],
};

async function handler(req: Request) {
  const user = await getAuthenticatedUser(req);
  if (!user) return jsonError('You must be logged in.', 401);

  let body: { matchId?: unknown; questionIndex?: unknown; optionIndex?: unknown };
  try {
    body = await req.json();
  } catch {
    return jsonError('Invalid request body.', 400);
  }

  const matchId = typeof body.matchId === 'string' ? body.matchId : null;
  const questionIndex = typeof body.questionIndex === 'number' ? body.questionIndex : null;
  const optionIndex = typeof body.optionIndex === 'number' ? body.optionIndex : null;

  if (!matchId || questionIndex === null || optionIndex === null) {
    return jsonError('Missing matchId, questionIndex or optionIndex.', 400);
  }
  if (!Number.isInteger(questionIndex) || questionIndex < 0) return jsonError('Invalid questionIndex.', 400);
  if (!Number.isInteger(optionIndex) || optionIndex < 0) return jsonError('Invalid optionIndex.', 400);

  const admin = getSupabaseAdmin();
  const { data: match } = await admin.from('arena_matches').select('*').eq('id', matchId).single();

  if (!match) return jsonError('Match not found.', 404);
  if (match.status !== 'in_progress') return jsonError('This match is not active.', 409);

  const isPlayer1 = match.player1_id === user.id;
  const isPlayer2 = match.player2_id === user.id;
  if (!isPlayer1 && !isPlayer2) return jsonError('You are not a player in this match.', 403);

  const questions = Array.isArray(match.questions) ? match.questions : [];
  if (questionIndex >= questions.length) return jsonError('Invalid questionIndex.', 400);

  const options = questions[questionIndex]?.options;
  if (!Array.isArray(options) || optionIndex >= options.length) return jsonError('Invalid optionIndex.', 400);

  if (!match.started_at) return jsonError('This match has not started yet.', 409);

  // Server-side time limit, with a small grace for network delay.
  const elapsedSeconds = (Date.now() - new Date(match.started_at).getTime()) / 1000;
  const timeLimit = typeof match.time_limit_seconds === 'number' ? match.time_limit_seconds : 300;
  if (elapsedSeconds > timeLimit + NETWORK_GRACE_SECONDS) return jsonError('Time is up for this match.', 403);

  // Early, friendly check. The database function below is the real guard.
  const attempted: number[] = (isPlayer1 ? match.p1_answered : match.p2_answered) ?? [];
  if (attempted.includes(questionIndex)) return jsonError('You have already answered this question.', 409);

  const { data: keyRow, error: keyError } = await admin
    .from('arena_answer_keys')
    .select('correct_indexes')
    .eq('match_id', match.id)
    .single();

  if (keyError || !keyRow) {
    console.error('arena/answer key error:', keyError);
    return jsonError('Answer key is missing for this match.', 500);
  }

  const correctIndexes: unknown[] = Array.isArray(keyRow.correct_indexes) ? keyRow.correct_indexes : [];
  const correctIndex = correctIndexes[questionIndex];
  if (typeof correctIndex !== 'number') return jsonError('Answer key is missing for this question.', 500);

  const correct = optionIndex === correctIndex;

  // Atomic: locks the match row, rejects a second attempt, updates progress and the winner together.
  const { data: result, error: rpcError } = await admin.rpc('arena_record_answer', {
    p_match_id: match.id,
    p_user_id: user.id,
    p_question_index: questionIndex,
    p_correct: correct,
  });

  if (rpcError || !result) {
    console.error('arena/answer rpc error:', rpcError);
    return jsonError('Could not record your answer.', 500);
  }

  const out = result as { error?: string; progress?: number; finished?: boolean; total?: number };
  if (out.error) {
    const [message, status] = RPC_ERRORS[out.error] ?? ['Could not record your answer.', 500];
    return jsonError(message, status);
  }

  // The correct answer is only revealed once this attempt has been recorded.
  const questionId = typeof questions[questionIndex]?.id === 'string' ? questions[questionIndex].id : null;
  const explanation = questionId ? (explanations[`arena:${questionId}`] ?? null) : null;

  return Response.json({
    ok: true,
    correct,
    correctIndex,
    explanation,
    progress: out.progress ?? 0,
    finished: out.finished ?? false,
    total: out.total ?? questions.length,
  });
}

export const POST = safeRoute(handler);
