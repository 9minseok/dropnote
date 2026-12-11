import { createServerClient } from '@supabase/ssr';
import { cookies } from 'next/headers';
export async function supabase() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) throw new Error('Supabase 연결 설정이 필요합니다.');
  const jar = await cookies();
  return createServerClient(url, key, { cookies: {
    getAll() { return jar.getAll(); },
    setAll(values) { try { values.forEach(({ name, value, options }) => jar.set(name, value, options)); } catch { /* Server Components cannot set cookies. */ } }
  }});
}
export async function requireAdmin() {
  const db = await supabase();
  const { data: { user }, error } = await db.auth.getUser();
  if (error || !user) return null;
  const { data } = await db.from('admin_users').select('user_id').eq('user_id', user.id).maybeSingle();
  return data ? db : null;
}
