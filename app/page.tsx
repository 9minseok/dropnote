import Link from 'next/link';
import { supabase } from '@/lib/supabase';
import { districts, types, reservations, type Event } from '@/lib/data';
import EventMap from './EventMap';
export const dynamic = 'force-dynamic';
export default async function Home({searchParams}: {searchParams: Promise<Record<string, string | string[] | undefined>>}) {
 const params = await searchParams;
 const first = (value: string | string[] | undefined) => Array.isArray(value) ? value[0] : value;
 const rawDate = first(params.date) || '';
 const validDate = /^\d{4}-\d{2}-\d{2}$/.test(rawDate) && !Number.isNaN(Date.parse(rawDate)) && new Date(rawDate).toISOString().slice(0, 10) === rawDate;
 const p = { q: first(params.q), district: first(params.district), type: first(params.type), date: validDate ? rawDate : '' };
 let events: Event[] = []; let error = '';
 try { const db = await supabase(); let query = db.from('events').select('*').order('start_date').order('id');
 if (p.q?.trim()) query = query.ilike('brand_name', `%${p.q.trim().replace(/[\\%_]/g, '\\$&')}%`);
 if (p.district && districts.includes(p.district)) query = query.eq('district', p.district);
 if (p.type && Object.hasOwn(types, p.type)) query = query.eq('event_type', p.type);
 if (p.date) query = query.lte('start_date', p.date).gte('end_date', p.date);
 const result = await query; if (result.error) throw result.error; events = result.data as Event[];
 } catch { error = '일정을 불러오지 못했습니다. 잠시 후 다시 시도하거나 서비스 설정을 확인해 주세요.'; }
 return <><section className="hero"><p className="eyebrow">SEOUL POP-UP &amp; RELEASE</p><h1>지금, 서울에서<br/><em>새로운 발견.</em></h1><p>좋아하는 브랜드의 순간을 놓치지 않도록.<br/>서울의 팝업과 한정 발매 소식을 모았어요.</p></section><section><div className="sectionhead"><div><p className="eyebrow">EXPLORE</p><h2>일정 둘러보기</h2></div><span>서울 전체</span></div><form className="filters"><label>브랜드 검색<input name="q" placeholder="브랜드명을 입력하세요" defaultValue={p.q}/></label><label>지역<select name="district" defaultValue={p.district || ''}><option value="">서울 전체</option>{districts.map(x=><option key={x}>{x}</option>)}</select></label><label>날짜<input type="date" name="date" defaultValue={p.date}/></label><label>행사 종류<select name="type" defaultValue={p.type || ''}><option value="">전체 종류</option>{Object.entries(types).map(([k,v])=><option value={k} key={k}>{v}</option>)}</select></label><button>찾아보기</button><Link className="reset" href="/">초기화</Link></form>{!error && <EventMap events={events.map(({id, title, brand_name, address, status}) => ({id, title, brand_name, address, status}))} clientId={process.env.NEXT_PUBLIC_NAVER_MAP_CLIENT_ID} />}{error ? <p className="notice" role="alert">{error}</p> : events.length === 0 ? <p className="notice">조건에 맞는 일정이 없습니다.</p> : <div className="grid">{events.map(e=><Link className="card" href={`/events/${e.id}`} key={e.id}><div className="cardtop"><span>{types[e.event_type]}</span><span>{e.status === 'cancelled' ? '취소' : e.district}</span></div><p className="brand">{e.brand_name}</p><h3>{e.title}</h3><p>{e.start_date} — {e.end_date}</p><p>{e.venue_name} · {reservations[e.reservation_status]}</p><small>마지막 확인 {e.last_verified_date}　↗</small></Link>)}</div>}</section></>;
}
