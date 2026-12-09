import { getSupabaseAdmin } from '@/lib/supabaseAdmin';
import { getAuthenticatedUser, jsonError, safeRoute } from '@/lib/serverAuth';

const ALLOWED_COLUMNS = [
  'total_quizzes_completed',
  'total_mocks_completed',
  'forum_post_count',
  'resources_shared_count',
] as const;

type StatColumn = (typeof ALLOWED_COLUMNS)[number];

async function handler(req: Request) {
  const user = await getAuthenticatedUser(req);
  if (!user) return jsonError('You must be logged in.', 401);

  let body: { column?: unknown };
  try {
    body = await req.json();
  } catch {
    return jsonError('Invalid request body.', 400);
  }

  const column = body.column as StatColumn | undefined;
  if (!column || !ALLOWED_COLUMNS.includes(column)) {
    return jsonError('Unknown stat column.', 400);
  }

  const admin = getSupabaseAdmin();
  const { data } = await admin.from('profiles').select(column).eq('id', user.id).single();

  const current = (data as Record<string, number> | null)?.[column] ?? 0;
  const newValue = current + 1;

  const { error } = await admin
    .from('profiles')
    .update({ [column]: newValue })
    .eq('id', user.id);

  if (error) {
    console.error('stats/increment error:', error);
    return jsonError('Could not record the stat.', 500);
  }

  return Response.json({ ok: true, column, value: newValue });
}

export const POST = safeRoute(handler);
