# 실행/배포 가이드

로컬 실행, 검증, 외부 공유(터널), 배포 기준을 정합니다.

## 목적

- 누구나 클론 후 바로 실행할 수 있게 합니다.
- 시연/공유 방식을 통일합니다.
- 배포 관련 결정을 한곳에 기록합니다.

## 기본값

### 로컬 실행

팀 표준은 Docker입니다. 실행 환경(Node 버전, 캐시)이 통일됩니다.

```bash
docker compose up -d    # http://localhost:5173
docker compose down     # 종료
```

Docker 없이 직접 실행할 수도 있습니다.

```bash
npm install
npm run dev     # http://localhost:3000
```

- 두 방식은 `.next` 캐시가 분리되어 있습니다. 호스트에서 `npm run build`를 돌려도 컨테이너는 영향받지 않습니다.
- 환경변수 없음 (.env 불필요). 백엔드/DB 연결 없음.
- 데모 조작은 좌하단 역할 스위처 사용.

### 검증 (PR 전 필수)

```bash
npm run build
npm run lint
```

- 둘 다 에러 0이어야 PR 가능. UI 변경 시 PC 1280/모바일 390 스크린샷 첨부.

### 외부 공유 (임시 시연)

- **Cloudflare 퀵 터널** 사용: `cloudflared tunnel --url http://localhost:3000`
  - 가입 불필요, 경고 페이지 없음, 원본 IP 비노출. URL은 실행마다 바뀜.
- ngrok은 사용하지 않습니다 — 무료 플랜 경고 페이지에 호스트 PC의 공인 IP가 노출됨 (2026-07-07 결정).
- 터널은 호스트 PC와 dev 서버가 켜져 있는 동안만 유효합니다.

### 정식 배포

- 대상: **Firebase Hosting** — 프로젝트 `al06team2`, URL <https://al06team2.web.app>
- 정적 export 방식입니다. `next.config.mjs`의 `output: "export"`가 `out/`을 만들고, `firebase.json`의 `hosting.public`이 이를 가리킵니다.

**수동 배포**

```bash
npm run deploy          # next build && firebase deploy --only hosting
```

- 사전에 `npx firebase login`이 필요합니다. Docker로 작업한다면 `firebase_config` 볼륨에 로그인 정보가 유지됩니다.

**자동 배포**

- `main`이 갱신되면 `.github/workflows/firebase-hosting.yml`이 린트·빌드 후 배포합니다.
- 저장소 시크릿 `FIREBASE_SERVICE_ACCOUNT_AL06TEAM2`가 필요합니다. 없으면 배포 단계를 건너뛰고 경고만 남깁니다.
- 발급: Firebase 콘솔 → 프로젝트 설정 → 서비스 계정 → 새 비공개 키 생성 → JSON 전체를 위 이름으로 등록.

**배포 전 확인**

- `npm run build`, `npm run lint` 통과
- 주요 화면(메인/공고/프로필/마이페이지/관리자) 스모크 확인
- 데모 역할 스위처(RoleSwitcher) 노출 여부 확인

### 금지

- 프로덕션 빌드 설정을 검증 우회 목적으로 수정하지 않습니다 (`ignoreBuildErrors` 등).
- 실 서비스 배포 시 데모 역할 스위처(RoleSwitcher) 노출 여부를 팀 확인 후 결정합니다.

## 논의할 항목

- Firebase 프로젝트 소유자와 배포 권한 (현재 cokdy2513 계정)
- 서비스 계정 키 발급·보관 주체
- 커스텀 도메인 여부
- 실 배포에서 RoleSwitcher를 계속 노출할지

## 최종 결정

- 외부 공유는 Cloudflare 퀵 터널, ngrok 폐기 (2026-07-07)
- 정식 배포 대상은 Vercel (2026-07-07) → **2026-08-10 변경: Firebase Hosting(`al06team2`)으로 배포 중.** 레포에 `firebase.json`·`.firebaserc`가 이미 있었고 실제 배포도 Firebase로 이뤄져 문서를 실제 기준에 맞춤
- 로컬 실행 표준은 Docker(5173), 직접 실행(3000)은 대안 (2026-08-10, 검토 필요)
- `main` 갱신 시 GitHub Actions 자동 배포 (2026-08-10, 시크릿 등록 필요)

## 변경 이력

- 2026-07-07: 최초 작성 — 터널 방식 결정과 배포 예정 기준 기록
- 2026-08-10: 실제 배포 환경에 맞게 정정 — 배포 대상을 Vercel에서 Firebase Hosting으로, 로컬 실행에 Docker(5173) 추가, GitHub Actions 자동 배포 워크플로 기록
