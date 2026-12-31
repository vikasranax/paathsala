import { getSupabaseAdmin } from '@/lib/supabaseAdmin';
import { getAuthenticatedUser, jsonError, safeRoute } from '@/lib/serverAuth';

// A student's own city and contact email. The browser database cannot read these columns.
async function handler(req: Request) {
  const user = await getAuthenticatedUser(req);
  if (!user) return jsonError('You must be logged in.', 401);

  const { data, error } = await getSupabaseAdmin().from('profiles').select('*').eq('id', user.id).maybeSingle();
  if (error) {
    console.error('profile/private error:', error);
    return jsonError('Could not load your details.', 500);
  }

  return Response.json(
    { city: data?.city ?? '', contactEmail: data?.contact_email ?? '', gender: data?.gender ?? '' },
    { headers: { 'Cache-Control': 'no-store' } },
  );
}

export const GET = safeRoute(handler);
