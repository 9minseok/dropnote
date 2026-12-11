'use client';

import Script from 'next/script';
import { useEffect, useRef, useState } from 'react';

import type { Event } from '@/lib/data';
type MapEvent = Event;
type Marker = { setMap(map: null): void };
type MapsApi = {
  LatLng: new (lat: number, lng: number) => unknown;
  Map: new (element: HTMLElement, options: object) => { setCenter(point: unknown): void; destroy(): void };
  Marker: new (options: object) => Marker;
  Event: { addListener(marker: Marker, name: string, callback: () => void): void; clearInstanceListeners(marker: Marker): void };
  Service: { Status: { OK: number }; geocode(query: { query: string }, callback: (status: number, result: { v2?: { addresses?: { x: string; y: string }[] } }) => void): void };
};
declare global { interface Window { naver?: { maps: MapsApi } } }

export default function EventMap({ events, clientId, onSelect, selectedId }: { events: MapEvent[]; clientId?: string; onSelect: (event: MapEvent) => void; selectedId: number | null }) {
  const element = useRef<HTMLDivElement>(null);
  const mapRef = useRef<{ setCenter(point: unknown): void; destroy(): void } | null>(null);
  const points = useRef(new Map<number, unknown>());
  const [scriptLoaded, setScriptLoaded] = useState(false);
  const [ready, setReady] = useState(false);
  const [message, setMessage] = useState('지도를 불러오는 중입니다.');

  useEffect(() => {
    if (!scriptLoaded) return;
    let attempts = 0;
    let timer: number | undefined;
    const waitForMaps = () => {
      if (window.naver?.maps?.Service) {
        setReady(true);
      } else if (++attempts >= 100) {
        setMessage('지도를 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.');
      } else {
        timer = window.setTimeout(waitForMaps, 100);
      }
    };
    waitForMaps();
    return () => window.clearTimeout(timer);
  }, [scriptLoaded]);

  useEffect(() => {
    if (!ready || !element.current) return;
    const maps = window.naver?.maps;
    if (!maps?.Service) { setMessage('지도를 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.'); return; }
    const map = new maps.Map(element.current, { center: new maps.LatLng(37.5665, 126.978), zoom: 12 });
    mapRef.current = map;
    return () => { mapRef.current = null; map.destroy(); };
  }, [ready]);

  useEffect(() => {
    const maps = window.naver?.maps;
    const map = mapRef.current;
    if (!ready || !maps?.Service || !map) return;
    let cancelled = false;
    const markers: Marker[] = [];
    points.current.clear();
    const groups = new Map<string, MapEvent[]>();
    events.forEach(event => groups.set(event.address, [...(groups.get(event.address) || []), event]));
    const addresses = [...groups.entries()].slice(0, 50);
    let found = 0;
    let failed = 0;
    setMessage(addresses.length ? '행사 위치를 불러오는 중입니다.' : '표시할 일정이 없습니다.');

    const load = async () => {
      for (const [address, matches] of addresses) {
        const result = await new Promise<{ x: string; y: string } | null>(resolve => {
          const timer = window.setTimeout(() => resolve(null), 8000);
          maps.Service.geocode({ query: address }, (status, response) => {
            window.clearTimeout(timer);
            resolve(status === maps.Service.Status.OK ? response?.v2?.addresses?.[0] || null : null);
          });
        });
        if (cancelled) return;
        if (!result || !Number.isFinite(Number(result.x)) || !Number.isFinite(Number(result.y))) { failed++; continue; }
        const point = new maps.LatLng(Number(result.y), Number(result.x));
        matches.forEach(event => points.current.set(event.id, point));
        const marker = new maps.Marker({ position: point, map, title: matches.map(event => event.title).join(', ') });
        maps.Event.addListener(marker, 'click', () => onSelect(matches[0]));
        markers.push(marker);
        if (found++ === 0) map.setCenter(point);
      }
      if (!cancelled) setMessage(`${found}곳을 지도에 표시했습니다.${failed ? ` ${failed}곳은 주소를 확인할 수 없습니다.` : ''}${groups.size > 50 ? ' 처음 50개 주소만 표시합니다.' : ''}`);
    };
    void load();
    return () => { cancelled = true; points.current.clear(); markers.forEach(marker => { maps.Event.clearInstanceListeners(marker); marker.setMap(null); }); };
  }, [ready, events, onSelect]);

  useEffect(() => {
    if (selectedId === null) return;
    const point = points.current.get(selectedId);
    if (point) mapRef.current?.setCenter(point);
  }, [selectedId]);

  if (!clientId) return <p className="notice">지도 설정이 필요합니다.</p>;
  return <div className="explore-map">
    <Script src={`https://oapi.map.naver.com/openapi/v3/maps.js?ncpKeyId=${encodeURIComponent(clientId)}&submodules=geocoder`} onReady={() => setScriptLoaded(true)} onError={() => setMessage('지도를 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.')} />
    <div ref={element} className="event-map" aria-label="일정 위치 지도" />
    <p className="map-message" role="status">{message}</p>
  </div>;
}
