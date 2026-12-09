import type { User } from '@supabase/supabase-js';
import { getSupabaseAdmin } from './supabaseAdmin';

/** Verifies the access token sent as `Authorization: Bearer <token>`. */
export async function getAuthenticatedUser(req: Request): Promise<User | null> {
  const authHeader = req.headers.get('authorization') ?? '';
  const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';
  if (!token) return null;

  const { data, error } = await getSupabaseAdmin().auth.getUser(token);
  if (error || !data.user) return null;
  return data.user;
}

/** The player's name comes from their profile, never from the request. */
export async function getDisplayName(userId: string, email?: string | null): Promise<string> {
  const { data } = await getSupabaseAdmin().from('profiles').select('display_name').eq('id', userId).maybeSingle();
  const name = typeof data?.display_name === 'string' ? data.display_name.trim() : '';
  return (name || email?.split('@')[0] || 'Student').slice(0, 40);
}

export function jsonError(message: string, status: number) {
  return Response.json({ error: message }, { status });
}

// Wraps an API handler so a server problem comes back as a clear JSON message, not an empty 500.
export function safeRoute(handler: (req: Request) => Promise<Response>) {
  return async (req: Request): Promise<Response> => {
    try {
      return await handler(req);
    } catch (error) {
      console.error('API error:', error);
      const missingKey = error instanceof Error && error.message.includes('SUPABASE_SERVICE_ROLE_KEY');
      return jsonError(
        missingKey ? 'The server is missing its SUPABASE_SERVICE_ROLE_KEY. Add it and restart.' : 'Something went wrong on the server.',
        500,
      );
    }
  };
}
