import { supabase } from '@/lib/supabase';

const LOCAL_KEY = 'paathsala_chosen_exams';

export type ChosenExams = { ids: string[]; userId: string | null };

function readLocal(): string[] {
  try {
    const raw = localStorage.getItem(LOCAL_KEY);
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

// The exams this student has added: from the profile when logged in, otherwise from this browser.
export async function loadChosenExams(): Promise<ChosenExams> {
  const {
    data: { session },
  } = await supabase.auth.getSession();

  if (session) {
    const { data, error } = await supabase.from('profiles').select('chosen_exams').eq('id', session.user.id).single();
    const ids = error || !data ? readLocal() : (data.chosen_exams ?? []);
    return { ids, userId: session.user.id };
  }
  return { ids: readLocal(), userId: null };
}

export async function saveChosenExams(ids: string[], userId: string | null): Promise<void> {
  try {
    localStorage.setItem(LOCAL_KEY, JSON.stringify(ids));
  } catch {
    // Private mode or full storage: the profile copy below still works for logged-in students.
  }
  if (userId) {
    await supabase.from('profiles').update({ chosen_exams: ids }).eq('id', userId);
  }
}
