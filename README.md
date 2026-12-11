# 드롭노트 (Dropnote)

서울의 패션·인디 브랜드 팝업과 한정 발매 일정을 모아 보여주는 공개 웹 서비스입니다. 사용자는 회원가입 없이 일정을 검색하고, 장소와 기간 및 공식 출처를 확인할 수 있습니다.

첫 버전에서는 운영자가 공식 출처를 확인해 일정을 직접 등록하고 관리합니다. 모바일 화면을 우선하되 PC도 지원합니다.

- [첫 버전 기획과 범위](docs/MVP.md)
- [AI 역할과 작업 순서](docs/WORK.md)
- [AI 공통 작업 규칙](AGENTS.md)

MVP 기술 구성은 Next.js, Supabase PostgreSQL과 Supabase Auth입니다. 배포 환경은 아직 확정되지 않았습니다. 카카오톡 알림, 사용자 간 거래·매칭 및 자동 수집은 후속 검토 대상입니다.

## 현재 상태

[기술 설계](docs/TECH.md)와 MVP 코드를 준비했습니다. Supabase 연결과 실제 환경 검증이 필요합니다.

## 로컬 실행

1. `npm install`로 패키지를 설치합니다.
2. 새 Supabase 프로젝트의 SQL 편집기에서 [스키마](supabase/schema.sql)를 실행합니다. 기존 데이터베이스에 적용하기 전에는 변경 내용을 검토하세요.
3. Supabase Auth에서 공개 회원가입을 끄고 운영자 계정을 생성합니다. 사용자 UUID를 확인한 뒤 SQL 편집기에서 아래 UUID를 실제 값으로 바꿔 실행합니다.

   ```sql
   insert into public.admin_users (user_id) values ('운영자-UUID');
   ```

4. `.env.example`을 `.env.local`로 복사하고 Supabase 프로젝트 URL과 공개 가능 키, 네이버 Maps Client ID를 입력합니다. 서비스 역할 키와 네이버 Client Secret은 입력하지 않습니다.
5. `npm run dev`를 실행하고 `http://localhost:3000`에서 공개 화면, `/admin/login`에서 운영자 로그인을 확인합니다.

운영 환경에서는 백업, 계정 복구, 호스팅 및 이용 요금을 별도로 결정해야 합니다.

지도에는 네이버 클라우드 Maps의 Dynamic Map과 Geocoding을 사용합니다. Maps 애플리케이션의 웹 서비스 URL에 개발 및 운영 도메인을 등록하세요. 지도는 현재 검색 결과에서 최대 50개 고유 주소를 변환하므로 사용량을 확인하고 Maps 콘솔에서 이용 한도를 설정하세요. 변환할 수 없는 주소는 지도에 표시되지 않으며 목록에는 남습니다.
