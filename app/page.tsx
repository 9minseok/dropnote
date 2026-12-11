import Link from 'next/link';
import { supabase } from '@/lib/supabase';
import { districts, types, type Event } from '@/lib/data';
import Explorer from './Explorer';
import FilterSelect from './FilterSelect';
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
 return <div className="explore">
  <form className="explore-filters">
   <div className="search-row"><label className="search-field"><svg className="search-icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="11" cy="11" r="7"/><path d="m16 16 4 4"/></svg><span className="sr-only">브랜드 검색</span><input name="q" placeholder="어떤 브랜드를 찾고 계신가요?" defaultValue={p.q}/></label><button type="submit">검색하기</button></div>
   <div className="filter-row"><label><span className="sr-only">지역</span><FilterSelect name="district" defaultValue={p.district || ''}><option value="">서울 전체</option>{districts.map(x=><option key={x}>{x}</option>)}</FilterSelect></label><label><span className="sr-only">행사 종류</span><FilterSelect name="type" defaultValue={p.type || ''}><option value="">전체 종류</option>{Object.entries(types).map(([k,v])=><option value={k} key={k}>{v}</option>)}</FilterSelect></label><label className="filter-date"><span>날짜</span><input type="date" name="date" defaultValue={p.date}/></label><Link className="filter-reset" href="/">↻ 초기화</Link></div>
  </form>
  <Explorer events={events} error={error} clientId={process.env.NEXT_PUBLIC_NAVER_MAP_CLIENT_ID}/>
 </div>;
}
