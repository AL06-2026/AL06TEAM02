# 디자인 시스템

모든 화면이 따라야 할 최소 디자인 기준입니다. 상세 명세는 `docs/reference/ui-components.md`(컴포넌트/토큰)와 `docs/reference/design.md`(배경 원칙)에 있고, **실제 컴포넌트 코드(`components/ui`, `components/layout`)가 1차 참조**입니다.

## 목적

- 화면마다 다른 디자인 톤이 생기지 않게 합니다.
- AI가 새 색상, 새 간격, 새 버튼 스타일을 임의로 만들지 않게 합니다.

## 기본값

### 토큰 (tailwind.config.ts에 등록됨 — 임의 추가 금지)

- 색상: `primary #1276B1` / `primary-dark #0D5E8E` / `accent #DFFE17` / `success #0A7B52` / `warning #B25E09` / `danger #D92D20` / `ink #101828` / `ink-soft #344054` / `muted #667085` / `line #EAECF0` / `line-strong #D6DAE1` / `surface #FFFFFF` / `page #F7F8FA` + soft 5종
- Primary는 주요 액션용 블루, Accent는 추천·프리미엄 강조 배경용 라임으로 사용합니다. Accent 위 텍스트는 가독성을 위해 `ink`를 사용합니다.
- `ink-soft`는 본문 보조 텍스트(제목보다 약하고 `muted`보다 진한 단계), `line-strong`은 hover 테두리와 구분선 강조에 사용합니다.
- radius: sm 8px / md 14px / lg 20px. **카드는 `rounded-md`, 모달·히어로는 `rounded-lg`, 배지·칩은 `rounded-full`**이 기본입니다. 버튼·입력은 컴포넌트가 10px을 직접 지정합니다.
- 그림자: card / hover / modal 3단계만. 각 단계는 접촉 그림자 + 확산 그림자 2겹 구성입니다.
- 모션: `duration-200~300` + `ease-out`(`cubic-bezier(.16,1,.3,1)`)이 기본. `animate-fade-up`, `animate-fade-in` 2종만 사용합니다.
- 새 토큰이 필요하면 `docs/reference/ui-components.md` 1장 수정 PR을 먼저 냅니다.

### 컴포넌트 재사용

- 새 UI가 필요하면 먼저 `components/ui`(20종)와 `components/layout`(11종)에서 찾습니다.
- 있으면 재사용, 변형이 필요하면 variant 추가, 정말 없을 때만 신규 생성 후 `components/ui`에 배치합니다.
- 배지 색은 `architecture.md` 9장 상태 매핑을 따릅니다 (프리미엄/추천=accent, 심사중=warning, 마감/반려=danger 등).

### 레이아웃 최소 기준

- PC 본문 최대폭 1180px, 모바일 좌우 패딩 16px.
- 반응형: <768 모바일 / 768~1023 태블릿 / ≥1024 PC. 상세 페이지는 모바일에서 하단 고정 액션 바.
- 버튼 높이: PC 40px / 모바일 44px (터치 최소). 한 줄에 primary 버튼은 1개만.
- 헤더는 PC·모바일 모두 `sticky top-0` + 반투명 배경 + `backdrop-blur`. PC 헤더는 유틸바(36px) + 메인바(64px) 2단이며, 장식용 컬러 띠는 두지 않습니다.
- 카드 안에 카드 중첩 금지, 카드 전체 배경색 강조 금지 (프리미엄도 배지로만 구분).
- 카드 hover는 `-translate-y-0.5` + `shadow-hover` + `border-line-strong` 조합만 사용합니다.
- 제목 줄임: 공고 카드 PC 2줄·모바일 3줄, 프로필 카드 2줄.
- 한국어 줄바꿈은 전역 `word-break: keep-all`로 어절 단위를 유지합니다.

### 정보 구조 (2026-08-10 개편)

국내외 채용·재능마켓 플랫폼(원티드, 크몽)의 공통 패턴을 적용한 배치 기준입니다.

- **홈**: 로그인 폼을 두지 않습니다. 진입점은 `검색 히어로 → 카테고리 아이콘 → 캐러셀 섹션` 순서이며, 배너는 히어로 우측 보조 자리로 내려갑니다.
- **목록**: 좌측 사이드바를 두지 않고 본문 전체 폭을 씁니다. 필터는 `빠른 필터 칩 → 접이식 상세 필터 → 적용 칩` 3단이며, 정렬은 세그먼트 컨트롤, 기본 뷰는 카드 그리드(PC 4열)입니다.
- **헤더**: 단일 바 1단, 주 메뉴 6개. 여기서 빠진 서비스 링크는 푸터 3그룹(서비스/탐색/이용안내)이 담당합니다.
- 적용된 필터는 항상 칩으로 노출하고, 2개 이상이면 `전체 해제`를 제공합니다.

### 모던 인터랙션 컴포넌트

외부 애니메이션 라이브러리를 추가하지 않고 CSS와 자체 훅으로 구현합니다.

- `Carousel` — scroll-snap 가로 캐러셀. 스크롤 위치에 따라 화살표가 자동으로 숨겨집니다.
- `Reveal` — 뷰포트 진입 시 1회 페이드업. 인쇄·전체 캡처 대비 2초 안전장치가 있습니다.
- `SegmentedControl` — 인디케이터가 미끄러지는 정렬·뷰 전환 컨트롤.
- `CountUp` — 진입 시 숫자 카운트업. `prefers-reduced-motion`이면 즉시 최종값.
- `QuickFilterChips` — URL 쿼리와 연동되는 원클릭 토글 필터 칩.
- 아이콘 전용 버튼은 `Button`의 `iconOnly`를 씁니다.

### 이미지

- 이미지는 `SmartImage` 컴포넌트로만 표시합니다 (누락 시 플레이스홀더 자동 폴백).
- 새 이미지는 `docs/reference/image-presets.md` 프리셋 기준으로 생성, 이미지 안에 글자/로고 금지.

### 접근성 최소 기준

- 아이콘 단독 버튼에 `aria-label` 필수. 아이콘만 있는 버튼은 `Button`의 `iconOnly` prop을 사용합니다 (`px-0`을 className으로 덮어쓰면 Tailwind 출력 순서 때문에 패딩이 남아 아이콘이 찌그러집니다).
- 색상만으로 상태를 구분하지 않습니다 (배지 = soft 배경 + 텍스트 + `ring-1`).
- 시맨틱 색(success/warning/danger)은 soft 배경 위에서 4.5:1 이상 대비를 확보한 값을 씁니다.
- 모달에 focus trap과 ESC 닫기 유지.
- `prefers-reduced-motion` 사용자에게는 애니메이션과 트랜지션을 끕니다 (globals.css에서 전역 처리).

## 논의할 항목

- 다크 모드 지원 여부
- 태블릿 전용 레이아웃 고도화 여부

## 최종 결정

- 토큰 임의 추가 금지, 변경은 문서 수정 PR 선행 (2026-07-06)
- 이미지는 SmartImage 경유 (2026-07-07)
- radius 최댓값 8px, 카드 중첩 금지 (2026-07-06) → **2026-08-10 개정**: radius sm 8 / md 14 / lg 20으로 상향, 카드 중첩 금지는 유지
- 브랜드 색상은 Primary Blue `#1276B1` + Accent Lime `#DFFE17` 조합 사용 (2026-07-15)
- 공통 헤더 로고는 `public/images/brand/clipbee-logo.png`의 CLIPBee 워드마크 사용 (2026-07-15)
- 브라우저 파비콘은 `app/icon.png`의 CLIPBee 캐릭터 원본 사용 (2026-07-16)
- 디자인 톤은 모던 미니멀(여백·깊이 중심, 장식 최소)로 통일. 그라디언트·글래스·두꺼운 테두리 스타일은 채택하지 않음 (2026-08-10, 검토 필요)
- 다크 모드는 이번 개편 범위에서 제외. 미확정 상태 유지 (2026-08-10)

## 변경 이력

- 2026-07-07: 최초 작성 — ui-components.md/design.md의 최소 기준 요약본, team2 design-system 형식 준용
- 2026-07-14: 메인 컬러를 오렌지에서 블루·라임 조합으로 변경하고 접근성 대비 규칙 추가
- 2026-07-15: Accent Lime을 `#DFFE17`로 변경하고 PC·모바일 헤더에 CLIPBee 로고 적용
- 2026-07-16: CLIPBee 캐릭터 이미지를 브라우저 파비콘으로 적용
- 2026-08-10: 정보 구조 재배치 — 홈을 검색 히어로+카테고리+캐러셀로 재구성(로그인 폼 제거), 목록에서 사이드바 제거 후 빠른 필터 칩·접이식 상세 필터·카드 그리드 도입, 헤더 단일 바 6메뉴로 축소하고 푸터 3그룹 신설. 모던 인터랙션 컴포넌트 5종 추가(의존성 추가 없음)
- 2026-08-10: 모던 미니멀 톤으로 공통 디자인 시스템 전면 개편 — radius 상향(sm 8/md 14/lg 20), 2겹 그림자, 뉴트럴 색 정제, `ink-soft`·`line-strong` 토큰 추가, 배지·칩 pill화, sticky 반투명 헤더, 모션 토큰 도입. 브랜드 컬러(Primary Blue·Accent Lime)와 카드 중첩 금지 원칙은 유지
