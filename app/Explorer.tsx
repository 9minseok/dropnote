'use client';

import Link from 'next/link';
import { useCallback, useState } from 'react';
import EventMap from './EventMap';
import { reservations, types, type Event } from '@/lib/data';

export default function Explorer({ events, error, clientId }: { events: Event[]; error: string; clientId?: string }) {
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const selected = events.find(event => event.id === selectedId);
  const selectEvent = useCallback((event: Event) => setSelectedId(event.id), []);

  return <div className={`explore-content${selected ? ' has-detail' : ''}`}>
    <aside className="results-panel" aria-label="일정 목록">
      <div className="results-heading"><div><p className="results-kicker">DISCOVER SEOUL</p><h1>서울의 새로운 장면</h1><p>취향을 따라 발견하는 팝업과 발매</p></div><span>{events.length}개의 일정</span></div>
      {error ? <p className="results-notice" role="alert">{error}</p> : events.length === 0 ? <p className="results-notice">조건에 맞는 일정이 없습니다.<br/>다른 검색 조건으로 찾아보세요.</p> : <div className="result-list">{events.map((event, index) =>
        <button type="button" className={`result-card${selectedId === event.id ? ' is-selected' : ''}`} key={event.id} onClick={() => selectEvent(event)} aria-pressed={selectedId === event.id}>
          <div className={`result-art art-${index % 4}`}><span>{types[event.event_type]}</span><b aria-hidden="true">✳</b><small>{event.district} / SEOUL</small></div>
          <div className="result-info"><div className="result-top"><span>{event.brand_name}</span>{event.status === 'cancelled' && <strong>취소</strong>}</div><h2>{event.title}</h2><p>{event.venue_name} · {event.district}</p><p>{event.start_date} — {event.end_date}</p><small>{reservations[event.reservation_status]} · 확인 {event.last_verified_date}</small></div>
        </button>)}</div>}
    </aside>
    <EventMap events={events} clientId={clientId} onSelect={selectEvent} selectedId={selectedId}/>
    {selected && <aside className="detail-panel" aria-label="선택한 일정">
      <button className="detail-close" type="button" aria-label="상세 닫기" onClick={() => setSelectedId(null)}>×</button>
      <div className="detail-art"><span>{types[selected.event_type]}</span><b aria-hidden="true">✳</b><small>SEOUL / {selected.district}</small></div>
      <div className="detail-body"><p className="detail-brand">{selected.brand_name}</p><h2>{selected.title}</h2>{selected.status === 'cancelled' && <strong className="detail-cancel">취소된 일정입니다</strong>}<p className="detail-location">⌁ {selected.venue_name}<br/>{selected.address}</p>
        <dl><div><dt>일정</dt><dd>{selected.start_date} — {selected.end_date}</dd></div><div><dt>예약</dt><dd>{reservations[selected.reservation_status]}</dd></div><div><dt>마지막 확인</dt><dd>{selected.last_verified_date}</dd></div></dl>
        {selected.description && <p className="detail-description">{selected.description}</p>}
        <Link className="detail-link" href={`/events/${selected.id}`}>일정 자세히 보기 <span>↗</span></Link>
      </div>
    </aside>}
  </div>;
}
