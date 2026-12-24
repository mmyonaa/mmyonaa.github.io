# Hyonah · Portfolio

Vue 3 + TypeScript + Vite로 만든 개인 포트폴리오. 다크/라이트 테마, 한/영 다국어, 해시 기반 프로젝트 상세 페이지, 스크롤 인터랙션을 갖춘 정적 사이트입니다.

**🔗 Live — [mmyonaa.github.io](https://mmyonaa.github.io/)** · **🗂 [Project board](https://github.com/users/mmyonaa/projects/2)**

## ✨ 특징

- **밝은 편집 디자인** — 큰 타이포그래피, 굵은 괘선으로 나눈 구획, 노란 원 강조. 다크 테마도 같은 구조로 볼 수 있다
- **움직이는 구성도** — 화면을 공개할 수 없는 프로젝트는 Works 에서 데이터가 흐르는 구성도로 보여 준다(`FlowDiagram`, 정의는 `src/content/flows.ts`)
- **추천 프로젝트 + 아카이브** — 랜딩에는 앞의 5개(`featuredCount`)만, 전체 15개는 `#/archive` 표(연도·팀/역할·기술·링크)
- **⌘K 커맨드 팔레트** — 프로젝트 점프·섹션 이동·테마/언어 토글을 키보드로 (Mac `⌘K` / 그 외 `Ctrl K` 자동 표시)
- **커서 반응형 별자리** — 커서 근처 별들이 얇은 선으로 연결되는 constellation 배경(캔버스, 다크 테마에서만 그린다)
- **터미널 부팅 인트로** — 첫 로드 시 mono 타이핑 시퀀스 (세션당 1회, 클릭/키로 스킵)
- **다크 / 라이트 테마 토글** — 선택값을 `localStorage`에 저장, 첫 페인트 전 적용으로 깜빡임 없음
- **한 / 영 다국어(i18n)** — 라이브러리 없이 반응형 로케일 전환, 선택값 `localStorage` 저장
- **프로젝트 상세 페이지** — 해시 라우팅(`#/project/<slug>`)으로 정적 호스팅에서도 새로고침·직접 링크 안전
- **아키텍처 다이어그램** — 프로젝트별 구조도를 다크/라이트·한/영 변형으로 표시, 클릭 시 확대(라이트박스)
- **시스템 그래프** — 함께 이루는 시스템(관련 프로젝트)을 인터랙티브 노드 그래프로 표시(호버 강조·클릭 이동)
- **스크롤 모션** — 등장(reveal) 애니메이션, Works 타임라인 스크럽 (외부 라이브러리 없이 IntersectionObserver + CSS)
- **반응형** + `prefers-reduced-motion` 대응 — 좁은 화면은 메뉴 버튼, 모션 최소화면 자동 넘김·별자리 루프도 멈춤
- **접근성 기본기** — 본문 바로가기, 전역 `:focus-visible`, 라이트박스·커맨드 팔레트는 `<dialog>`(포커스 가두기·ESC·복귀), 확대 이미지는 버튼
- **자가 호스팅 서체** — IBM Plex Sans KR·IBM Plex Mono 의 공식 조각 배포 파일(글자 묶음별 woff2)을 `public/fonts/` 에 두고, 영문·숫자가 든 두 파일은 preload
- **콜로폰·이메일 복사·llms.txt** — 푸터에 스택·버전·커밋 해시, 이메일 옆 복사 버튼, `/llms.txt` 로 구조화 소개(빌드 때 영문 콘텐츠에서 생성 — `src/llms.ts`)
- **콘텐츠 분리** — 모든 텍스트·프로젝트·연락처를 [`src/content/`](src/content) 한 곳에서 언어별로 관리

## 🛠 기술 스택

- [Vue 3](https://vuejs.org/) (`<script setup lang="ts">`)
- [TypeScript](https://www.typescriptlang.org/) (+ `vue-tsc` 타입 체크)
- [Vite 6](https://vite.dev/)
- 순수 CSS (변수 기반 테마) — 컴포넌트별 스타일은 [`src/styles/`](src/styles)로 분리
- 라우팅·테마·i18n·라이트박스·커맨드 팔레트는 외부 라이브러리 없이 직접 구현
- 패키지 매니저: **pnpm**

## 🚀 시작하기

요구사항: **Node 20+**, **pnpm**

```bash
pnpm install      # 의존성 설치
pnpm dev          # 개발 서버 (http://localhost:5173)
pnpm build        # 타입 체크 후 프로덕션 빌드 → dist/
pnpm preview      # 빌드 결과 미리보기
pnpm typecheck    # 타입 체크만 실행 (vue-tsc --noEmit)
```

> `pnpm build`는 `vue-tsc --noEmit && vite build`로 동작하여, 타입 에러가 있으면 빌드가 실패합니다.

## 📁 프로젝트 구조

```
portfolio/
├─ index.html                # 진입 HTML (+ 테마 사전 적용 스크립트)
├─ vite.config.ts
├─ src/
│  ├─ main.ts                # 앱 부트스트랩
│  ├─ App.vue                # 해시 라우팅 + reveal 옵저버
│  ├─ theme.ts               # 테마 상태 + localStorage
│  ├─ i18n.ts                # 로케일(ko/en) 상태 + localStorage
│  ├─ tints.ts               # 프로젝트별 색조
│  ├─ lightbox.ts            # 이미지 라이트박스 상태
│  ├─ command.ts             # ⌘K 커맨드 팔레트 상태 + 플랫폼별 단축키 라벨
│  ├─ title.ts              # 프로젝트 제목을 '이름 · 부제' 로 분해 (목록·상세 공용)
│  ├─ data.ts                # ★ 콘텐츠 파사드 — 언어별 콘텐츠를 현재 로케일로 병합해 반응형 export
│  ├─ fonts.css              # 자가 호스팅 @font-face (scripts/fetch-fonts.mjs 가 생성)
│  ├─ content/               # 콘텐츠 소스
│  │  ├─ types.ts            #   콘텐츠 타입 정의
│  │  ├─ image-dims.ts       #   이미지 고유 크기 표 (scripts/image-dims.mjs 가 생성)
│  │  ├─ shared.ts           #   언어 공통 (프로필·스킬·연락처, 프로젝트 slug·기간·태그·링크·이미지, 시스템 그래프)
│  │  ├─ site.ts             #   언어별 사이트 텍스트 (tagline·about·aboutDetail) — siteKo/siteEn
│  │  ├─ ko.ts / en.ts       #   로케일별 SiteContent 조립 (shared + site + projects 병합)
│  │  └─ projects/           #   프로젝트 텍스트 — <slug>.ts 안에 ko·en 나란히 (+ index.ts 집계)
│  ├─ components/            # Navbar·Hero·About(Detail)·Works·Archive·Contact·ProjectDetail
│  │                         # ImageSlider·Lightbox·CommandPalette·BootIntro·SystemGraph
│  │                         # ThemeToggle·LanguageToggle·CursorFollower·Stars·HudFrame·FlowDiagram
│  └─ styles/                # 컴포넌트별 추출 CSS
├─ public/projects/          # 프로젝트 스크린샷·아키텍처 다이어그램(webp)
├─ public/fonts/             # 서체 woff2
└─ scripts/                  # PDF 빌드 · fetch-fonts · image-dims · build-diagrams(그림 원본은 diagrams/)
```

## ✏️ 콘텐츠 수정

콘텐츠는 [`src/content/`](src/content)에서 관리하고, [`src/data.ts`](src/data.ts)가 현재 로케일에 맞춰 병합·제공합니다. 스키마가 [`types.ts`](src/content/types.ts)로 강제되어 필드·번역 누락이 빌드에서 잡힙니다.

- **프로젝트 텍스트** → [`src/content/projects/<slug>.ts`](src/content/projects) — 한 파일에 `ko`·`en`을 나란히 (제목·설명·overview·techNotes·다이어그램 캡션 등). 새 프로젝트는 파일 추가 후 [`projects/index.ts`](src/content/projects/index.ts)에 등록
  - 제목은 `이름 · 부제` 로 씁니다 — 목록·상세에서 이름은 크게, 부제는 한 줄 아래 작고 여리게 나뉩니다
    ([`title.ts`](src/title.ts)). 구분자는 **앞뒤 공백이 있는** `' · '`·`' — '` 만 인정하므로,
    `홍보·대관` 처럼 붙은 가운뎃점은 낱말로 남습니다. 이름은 한 줄을 넘지 않게 짧게 둡니다
- **프로젝트 공통 필드** → [`src/content/shared.ts`](src/content/shared.ts) — `slug`·기간·태그·링크(`link`/`company`/`repo`)·이미지/다이어그램 경로, 프로필·스킬·연락처, 시스템 그래프. **배열 순서 = 랜딩 노출 순서**, 앞의 `featuredCount`(5)개만 랜딩에 보이고 나머지는 `#/archive`
- **사이트 텍스트(소개·타임라인)** → [`src/content/site.ts`](src/content/site.ts) — `fullName`(About 상세 제목)·`tagline`·`about`·`aboutDetail` (`siteKo`/`siteEn`)
- **이미지를 더하거나 바꿨다면** → `public/projects/` 에 webp 로 두고 `node scripts/image-dims.mjs` 를 돌려 크기 표를 갱신 (`<img width/height>` 로 레이아웃 밀림을 막는 용도)

주요 항목:

- `profile` — 이름, 역할, 위치, 이메일 등
- `about` / `aboutDetail` — 소개 문단, About 페이지 상세(원칙·타임라인·활동·학력)
- `skills` — 카테고리별 스택
- `projects` — 프로젝트 목록(랜딩 노출 순서 = 배열 순서). `slug`로 상세 페이지와 연결되며 `link`/`company`/`repo`가 있으면 상세에 링크가 노출됩니다. `related`로 관련 프로젝트를 상호 연결할 수 있습니다
- `contacts` — Contact 섹션 연락처

## 🌗 테마 · 🌐 다국어

- **테마**: 기본은 라이트. 우상단 토글로 전환하며 값은 `localStorage`에 저장됩니다. `index.html`의 인라인 스크립트가 첫 페인트 전에 테마를 적용해 깜빡임을 막고, `?theme=light` 쿼리로도 강제할 수 있습니다.
- **언어**: 한국어/영어 토글([`src/i18n.ts`](src/i18n.ts)). 콘텐츠는 [`src/content/ko.ts`](src/content/ko.ts)·[`src/content/en.ts`](src/content/en.ts)에서 로케일별로 제공되며, 선택값은 `localStorage`에 저장됩니다. 다이어그램도 `-light` / `-en` 변형을 자동 선택합니다.

## 📦 배포

**GitHub Pages(사용자 사이트)** 로 배포됩니다 — <https://mmyonaa.github.io/>

- [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml)가 `pnpm build` 후 `dist/`를 Pages에 업로드합니다.
- `main` push 마다 자동 배포됩니다(v1.3 에서 활성화). 수동 실행도 가능합니다:
  **Actions 탭 → Deploy to GitHub Pages → Run workflow**.
- 사용자 사이트(루트)라 [`vite.config.ts`](vite.config.ts)의 `base`는 `'/'`. 프로젝트 페이지(`/<repo>/`)로 옮기면 `base`를 그에 맞게 변경하세요.

## 📝 커밋 규칙

Conventional Commits를 따릅니다.

## 🗓 버전 기록

[CHANGELOG.md](CHANGELOG.md) 를 본다.
