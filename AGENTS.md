# AI 공통 작업 규칙

이 저장소에서 작업하는 모든 AI는 작업 전에 이 문서와 [첫 버전 기획](docs/MVP.md), [작업 순서](docs/WORK.md)를 읽습니다. 사용자 지시와 저장소의 더 구체적인 지시가 있으면 그에 따라 적용합니다.

## 작업 방식

- 시작 전 기존 파일, 변경 사항, 관련 문서를 확인하고 다른 작업자의 변경을 보존합니다. 담당 범위를 분명히 하고 공유 파일 수정이나 인터페이스 변경은 관련 작업자와 조율합니다.
- 요청과 첫 버전 범위에 맞게 작게 나누어 작업합니다. 범위나 요구가 불명확하면 가정을 명시하고 필요한 결정을 확인합니다.
- 승인된 MVP 기술 구성은 [기술 설계](docs/TECH.md)를 따릅니다. 호스팅과 추가 외부 서비스는 미확정이며 승인 없이 도입하지 않습니다.
- 화면과 서버가 만나는 데이터 형식, 필터 의미, 취소 상태, 오류 처리와 접근 권한을 구현 전에 합의하고 변경 시 문서에 반영합니다.
- 새 기능이나 설정은 실제로 동작하는 범위만 완료로 표시합니다. 비밀값은 저장소에 기록하지 않고 예시 설정에는 가짜 값만 사용합니다.
- 운영자 인증과 권한 검사는 서버에서 적용하고, 공식 링크와 사용자 입력은 안전하게 처리합니다. 개인정보는 필요한 경우에만 수집합니다.
- 작업에 맞는 검증을 수행하고 결과와 미검증 사항을 기록합니다. 테스트를 실행할 수 없으면 이유를 알립니다.
- 파괴적인 작업, 외부 배포, 유료 서비스 연결 또는 돌이키기 어려운 변경은 사용자 지시와 권한을 확인합니다.

## 범위 관리

첫 버전에는 공개 일정 탐색과 운영자의 수동 일정 관리만 포함합니다. 카카오톡 알림, 동행 매칭, 대리 줄서기, 사용자 간 교환 및 자동 수집은 구현하지 않습니다. 후속 기능은 검증되지 않은 외부 서비스의 지원 여부나 정책을 확정하지 않고 기록합니다.

## 인수인계

작업을 마칠 때 변경 내용, 검증 결과, 남은 문제와 다음 담당자가 알아야 할 결정 사항을 전달합니다. 완료되지 않은 작업은 완료로 보고하지 않습니다.

## Git 작업 방식

- `main`은 검증된 상태로 유지하고 작업별로 `feat/`, `fix/`, `docs/` 등의 브랜치를 만듭니다.
- 변경 내용을 검토하고 적절히 검증한 뒤 의미 있는 단위로 커밋합니다. 작업 브랜치 푸시와 PR 생성은 별도 확인 없이 진행합니다.
- `main`에 병합하기 전에는 사용자 확인을 받습니다. 강제 푸시, 이력 변경, 브랜치 삭제 등 되돌리기 어렵거나 다른 작업에 영향을 줄 수 있는 작업도 미리 확인합니다.
- 푸시나 병합이 자동 배포를 유발할 수 있으므로 원격 저장소와 배포 설정을 먼저 확인합니다.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
