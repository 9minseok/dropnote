import Link from 'next/link';
import { notFound } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import { reservations, types, type Event } from '@/lib/data';
export const dynamic = 'force-dynamic';
export default async function Detail({params}: {params: Promise<{id: string}>}) {
 const {id} = await params; if (!/^\d+$/.test(id)) notFound(); let e: Event | null = null; let error = false;
 try { const db = await supabase(); const result = await db.from('events').select('*').eq('id', id).maybeSingle(); if (result.error) throw result.error; e = result.data as Event | null; } catch { error = true; }
 if (error) return <p className="notice" role="alert">일정을 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.</p>;
 if (!e) notFound();
 return <article className="detail"><Link href="/">← 목록으로</Link><p className="eyebrow">{types[e.event_type]} / {e.district}</p>{e.status === 'cancelled' && <strong className="cancel">취소된 일정입니다</strong>}<p className="brand">{e.brand_name}</p><h1>{e.title}</h1><dl><dt>기간</dt><dd>{e.start_date} — {e.end_date}</dd>{(e.opening_time || e.closing_time) && <><dt>운영시간</dt><dd>{e.opening_time?.slice(0,5) || '미확인'} — {e.closing_time?.slice(0,5) || '미확인'}</dd></>}<dt>장소</dt><dd>{e.venue_name}<br/>{e.address}</dd><dt>예약</dt><dd>{reservations[e.reservation_status]}</dd><dt>마지막 확인</dt><dd>{e.last_verified_date}</dd></dl>{e.description && <p className="description">{e.description}</p>}<a className="button" href={e.official_url} target="_blank" rel="noopener noreferrer">공식 정보 확인하기 ↗</a><p className="muted">방문 전 공식 출처에서 변경 사항을 확인해 주세요.</p></article>;
}
