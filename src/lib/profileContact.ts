import { supabase } from './supabase';

// City and contact email are not readable from the browser database. The server hands them out.

/** The signed-in student's own city and contact email. null when they could not be loaded. */
export async function getOwnContact(): Promise<{ city: string; contactEmail: string; gender: string } | null> {
  try {
    const {
      data: { session },
    } = await supabase.auth.getSession();
    if (!session) return null;
    const res = await fetch('/api/profile/private', { headers: { Authorization: `Bearer ${session.access_token}` } });
    if (!res.ok) return null;
    const body = await res.json();
    return { city: body.city ?? '', contactEmail: body.contactEmail ?? '', gender: body.gender ?? '' };
  } catch (e) {
    console.error('getOwnContact error:', e);
    return null;
  }
}

/** What a student chose to show publicly. A field is null unless its switch is on. */
export async function getPublicContact(userId: string): Promise<{ city: string | null; contactEmail: string | null }> {
  const empty = { city: null, contactEmail: null };
  try {
    const res = await fetch(`/api/profile/contact?userId=${encodeURIComponent(userId)}`);
    if (!res.ok) return empty;
    const body = await res.json();
    return { city: body.city ?? null, contactEmail: body.contactEmail ?? null };
  } catch (e) {
    console.error('getPublicContact error:', e);
    return empty;
  }
}
