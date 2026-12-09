import { getSupabaseAdmin } from '@/lib/supabaseAdmin';

export const dynamic = 'force-dynamic';

// Open /api/health to see whether the server is set up. It shows yes/no only, never the keys.
export async function GET() {
  const checks = {
    supabaseUrl: Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL),
    anonKey: Boolean(process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY),
    serviceKey: Boolean(process.env.SUPABASE_SERVICE_ROLE_KEY),
    database: false,
  };
  if (checks.supabaseUrl && checks.serviceKey) {
    try {
      const { error } = await getSupabaseAdmin().from('profiles').select('id', { head: true, count: 'exact' });
      checks.database = !error;
    } catch {
      checks.database = false;
    }
  }
  const ok = Object.values(checks).every(Boolean);
  return Response.json({ ok, checks }, { status: ok ? 200 : 503 });
}
