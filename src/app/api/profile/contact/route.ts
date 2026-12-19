import { getSupabaseAdmin } from '@/lib/supabaseAdmin';
import { jsonError, safeRoute } from '@/lib/serverAuth';

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

// What a student chose to show on their public profile. A field is sent only when its switch is on.
async function handler(req: Request) {
  const userId = new URL(req.url).searchParams.get('userId') ?? '';
  if (!UUID.test(userId)) return jsonError('Unknown profile.', 400);

  const { data, error } = await getSupabaseAdmin()
    .from('profiles')
    .select('city, contact_email, show_city, show_email')
    .eq('id', userId)
    .maybeSingle();
  if (error) {
    console.error('profile/contact error:', error);
    return jsonError('Could not load this profile.', 500);
  }

  const city = data?.show_city && data.city ? String(data.city) : null;
  const contactEmail = data?.show_email && data.contact_email ? String(data.contact_email) : null;
  return Response.json({ city, contactEmail }, { headers: { 'Cache-Control': 'no-store' } });
}

export const GET = safeRoute(handler);
