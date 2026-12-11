'use server';
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { supabase, requireAdmin } from '@/lib/supabase';
import { districts, types, reservations } from '@/lib/data';
function fail(message: string, path = '/admin'): never { redirect(`${path}?error=${encodeURIComponent(message)}`); }
export async function login(form: FormData) {
 let error = false; try { const db = await supabase(); const result = await db.auth.signInWithPassword({email: String(form.get('email') || '').trim(), password: String(form.get('password') || '')}); error = !!result.error; if (result.error) console.error('[admin login] Supabase Auth 실패:', { code: result.error.code ?? 'unknown', status: result.error.status ?? 'unknown' }); } catch { error = true; console.error('[admin login] Supabase 연결 또는 설정 오류'); }
 if (error) fail('로그인하지 못했습니다. 계정과 연결 설정을 확인해 주세요.', '/admin/login');
 redirect('/admin');
}
export async function logout() { const db = await supabase(); await db.auth.signOut(); redirect('/admin/login'); }
export async function saveEvent(form: FormData) {
 const db = await requireAdmin(); if (!db) redirect('/admin/login');
 const id = String(form.get('id') || ''); const path = id && /^\d+$/.test(id) ? `/admin/events/${id}` : '/admin';
 const get = (key: string) => String(form.get(key) || '').trim();
 const title=get('title'), brand_name=get('brand_name'), event_type=get('event_type'), district=get('district'), venue_name=get('venue_name'), address=get('address'), start_date=get('start_date'), end_date=get('end_date'), reservation_status=get('reservation_status'), official_url=get('official_url'), last_verified_date=get('last_verified_date'), status=get('status');
 let validUrl = false; try { const url = new URL(official_url); validUrl = ['http:', 'https:'].includes(url.protocol); } catch {}
 const validDate = (s: string) => /^\d{4}-\d{2}-\d{2}$/.test(s) && !Number.isNaN(Date.parse(s)) && new Date(s).toISOString().slice(0,10) === s;
 if (!title || !brand_name || !venue_name || !address || !Object.hasOwn(types,event_type) || !districts.includes(district) || !Object.hasOwn(reservations,reservation_status) || !['active','cancelled'].includes(status) || !validDate(start_date) || !validDate(end_date) || !validDate(last_verified_date) || end_date < start_date || !validUrl || (id && !/^\d+$/.test(id))) fail('입력값과 기간, 공식 링크를 확인해 주세요.', path);
 const record = {title, brand_name, event_type, district, venue_name, address, start_date, end_date, reservation_status, official_url, last_verified_date, status, opening_time: get('opening_time') || null, closing_time: get('closing_time') || null, description: get('description') || null};
 const result = id ? await db.from('events').update(record).eq('id', id).select('id').single() : await db.from('events').insert(record).select('id').single();
 if (result.error) fail('저장하지 못했습니다. 입력값과 운영자 권한을 확인해 주세요.', path);
 revalidatePath('/'); redirect('/admin?saved=1');
}
