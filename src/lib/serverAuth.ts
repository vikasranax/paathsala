import { getSupabaseAdmin } from './supabaseAdmin';
import type { User } from '@supabase/supabase-js';

/**
 * Verifies the Supabase access token sent by the client in the
 * `Authorization: Bearer <token>` header. Returns the user, or null.
 */
export async function getAuthenticatedUser(req: Request): Promise<User | null> {
  const authHeader = req.headers.get('authorization') ?? '';
  const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';
  if (!token) return null;

  const { data, error } = await getSupabaseAdmin().auth.getUser(token);
  if (error || !data.user) return null;
  return data.user;
}

export function jsonError(message: string, status: number) {
  return Response.json({ error: message }, { status });
}
