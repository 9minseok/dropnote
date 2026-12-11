import Link from 'next/link';
import { redirect } from 'next/navigation';
import { requireAdmin } from '@/lib/supabase';
import { logout } from './actions';
import EventForm from './EventForm';
import type { Event } from '@/lib/data';
export const dynamic = 'force-dynamic';
export default async function Admin({searchParams}: {searchParams: Promise<{error?: string; saved?: string}>}) {
 let db; try { db = await requireAdmin(); } catch { return <p className="notice">Supabase 연결 설정을 확인해 주세요.</p>; } if (!db) redirect('/admin/login');
 const p = await searchParams; const {data, error} = await db.from('events').select('*').order('created_at', {ascending: false});
 return <section><div className="sectionhead"><div><p className="eyebrow">ADMIN</p><h1>일정 관리</h1></div><form action={logout}><button className="secondary">로그아웃</button></form></div>{p.error && <p className="notice" role="alert">{p.error}</p>}{p.saved && <p className="notice">저장했습니다.</p>}<h2>등록된 일정</h2>{error ? <p role="alert">일정을 불러오지 못했습니다.</p> : !data?.length ? <p>등록된 일정이 없습니다.</p> : <ul className="adminlist">{(data as Event[]).map(e=><li key={e.id}><Link href={`/admin/events/${e.id}`}>{e.brand_name} · {e.title} {e.status === 'cancelled' && '(취소)'}</Link></li>)}</ul>}<h2>새 일정 등록</h2><p>공식 출처를 확인한 뒤 입력해 주세요.</p><EventForm/></section>;
}
