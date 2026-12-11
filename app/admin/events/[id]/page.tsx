import Link from 'next/link';
import { redirect, notFound } from 'next/navigation';
import { requireAdmin } from '@/lib/supabase';
import EventForm from '../../EventForm';
import type { Event } from '@/lib/data';
export default async function Edit({params, searchParams}: {params: Promise<{id: string}>; searchParams: Promise<{error?: string}>}) { const {id} = await params; if (!/^\d+$/.test(id)) notFound(); const db = await requireAdmin(); if (!db) redirect('/admin/login'); const {data, error} = await db.from('events').select('*').eq('id',id).maybeSingle(); if (error) return <p role="alert">일정을 불러오지 못했습니다.</p>; if (!data) notFound(); const p = await searchParams; return <section><Link href="/admin">← 일정 관리</Link><h1>일정 수정</h1><p>취소 시 상태를 취소로 변경하세요.</p>{p.error && <p className="notice" role="alert">{p.error}</p>}<EventForm event={data as Event}/></section>; }
