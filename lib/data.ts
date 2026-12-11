export const districts = '강남구 강동구 강북구 강서구 관악구 광진구 구로구 금천구 노원구 도봉구 동대문구 동작구 마포구 서대문구 서초구 성동구 성북구 송파구 양천구 영등포구 용산구 은평구 종로구 중구 중랑구'.split(' ');
export const types: Record<string, string> = { popup: '팝업', limited_release: '한정 발매', other: '기타' };
export const reservations: Record<string, string> = { required: '예약 필요', not_required: '예약 불필요', unknown: '미확인' };
export type Event = { id: number; title: string; brand_name: string; event_type: string; district: string; venue_name: string; address: string; start_date: string; end_date: string; opening_time: string | null; closing_time: string | null; reservation_status: string; official_url: string; last_verified_date: string; status: string; description: string | null };
