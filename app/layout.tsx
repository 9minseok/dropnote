import './style.css';
import './design.css';
import Link from 'next/link';
export const metadata = { title: '드롭노트', description: '서울의 패션·인디 브랜드 팝업과 한정 발매 일정' };
export default function Layout({children}: Readonly<{children: React.ReactNode}>) { return <html lang="ko"><body><header><Link className="logo" href="/">DROP<span>NOTE</span><small>서울의 새로운 장면을 모아</small></Link><Link href="/admin">운영자</Link></header><main>{children}</main><footer>일정은 변경될 수 있습니다. 방문 전 공식 링크를 확인해 주세요.</footer></body></html>; }
