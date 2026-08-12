# CLIPBee — 촬영 분야 전용 인재 매칭 플랫폼

AI 부트캠프 6기 **2팀** 프로젝트입니다. 영상 편집자 매칭 서비스인 편집몬(editmon.com)의 공개 기능 구조를 분석해, **촬영 분야에 특화한 플랫폼**으로 재구성했습니다.

## 프로젝트 성격

기존 서비스의 정보 구조와 사용자 흐름을 조사·분석한 뒤, 그 결과를 자체 제품 요구사항으로 재설계한 벤치마킹 기반 프로젝트입니다. 조사 방식과 근거 캡처는 `docs/PRD.MD`에 정리되어 있습니다.

> 편집몬의 로고·이미지·문구·게시글 원문·사업자 정보는 복제하지 않습니다. (`AGENTS.md` 금지 규정)

## 역할 모델

인증은 백엔드 없이 `lib/auth-context.tsx`의 역할 스위처로 시뮬레이션합니다. 역할은 5종입니다.

`guest` · `personal` · `company-unverified` · `company-verified` · `admin`

지원·스크랩·승인·결제 같은 쓰기 동작은 localStorage 기반으로 동작합니다.

## 기술 스택

Next.js 14 (App Router) · TypeScript · Tailwind CSS · lucide-react · Firebase Hosting · Docker

백엔드·DB·외부 API·의존성 추가는 팀 합의 전까지 금지되어 있습니다.

## 실행 방법

```bash
npm install
```

```bash
npm run dev
```

Windows는 `start.bat`, macOS는 `start.command`로도 실행할 수 있습니다. (종료는 `stop.bat` / `stop.command`)

검증 명령 — 변경 범위에 맞춰 반드시 확인합니다.

```bash
npm run build && npm run lint
```

## 폴더 구조

```
app/          Next.js App Router 라우트
components/   공통 컴포넌트 (새로 만들기 전에 먼저 재사용할 것을 찾습니다)
lib/          auth-context · policy 등 공통 로직
data/         샘플 데이터
scripts/      조사·수집 스크립트
output/       Playwright 조사 캡처 산출물
docs/         설계 문서
```

미확정 정책 값은 하드코딩하지 않고 `lib/policy.ts` 상수만 사용합니다.

## 문서

| 문서 | 내용 |
| --- | --- |
| `AGENTS.md` | AI 실행 규칙 (`CLAUDE.md`가 이 문서를 참조) |
| `docs/PRD.MD` | 제품 요구사항 — 기능이 애매하면 최우선 기준 |
| `docs/architecture.md` | 라우트·권한·페이지 플로우 |
| `docs/data-guide.md` | 역할·데이터 이름·상태값 사전 |
| `docs/design-system.md` | 화면 디자인 기준 |
| `docs/project-rules.md` | 협업·브랜치·PR·병합 기준 |
| `docs/deploy-guide.md` | 실행·빌드·터널 공유·배포 기준 |

새 라우트는 `docs/architecture.md` 3장에 먼저 추가한 뒤 구현합니다. 데이터 이름을 새로 만들 때는 코드보다 `docs/data-guide.md`의 공통 이름 사전을 먼저 거칩니다.

## 브랜치

기본 브랜치는 `main`이며, 총 15개 브랜치가 보존되어 있습니다. `develop`, `legacy/team2-base`, 개인 작업 브랜치(`junhyeong/*`, `student/*`), AI 작업 브랜치(`codex/*`)로 나뉩니다.

```bash
git branch -r
```

## 주의사항

- lint 완화, `any` 남발, 빌드 에러 우회 설정은 그 자체로 리뷰 반려 사유입니다.
- 팀원의 변경사항을 되돌리는 행위(`git checkout --`, force push)는 금지입니다.
- 팀장이 PR 최종 병합을 담당합니다.

---

## 아카이브 안내

이 저장소는 AI 부트캠프 **6기 수료 자료를 보존하기 위한 아카이브**입니다.

- 원본 저장소 `AL06-Class/AL06TEAM02` 는 그대로 유지되며, 이 저장소는 사본입니다.
- 브랜치 15개와 전체 커밋 히스토리를 원본과 동일하게 보존했습니다. (README 커밋만 추가)
- `.github/workflows/` 의 배포 워크플로가 남아 있으나, **GitHub Actions는 비활성화**되어 실행되지 않습니다.
- `.firebaserc` 가 원본 팀의 Firebase 프로젝트(`al06team2`)를 가리키고 있습니다. 운영 환경을 덮어쓰지 않도록 **배포하지 마세요.**
- 코드와 문서는 학습·참고용입니다. 로컬 실행은 가능하지만 운영 용도로 사용하지 않습니다.
