# CLAUDE.md

개인 포트폴리오 사이트(<https://mmyonaa.github.io/>). Vue 3 + TypeScript + Vite,
정적 사이트. 기능·구조 상세는 `README.md`.

## 검증

`pnpm typecheck` (`vue-tsc --noEmit`). `pnpm build` 도 같은 검사를 먼저 거친다.

## 콘텐츠를 고칠 때

텍스트·프로젝트·연락처는 전부 `src/content/` 한 곳에 있고 `src/data.ts` 가 로케일에
맞춰 병합한다. 스키마는 `src/content/types.ts` 가 강제하므로 **필드·번역 누락은 빌드가
잡는다** — 한쪽 언어만 고치고 넘어갈 수 없다.

- 프로젝트 텍스트 → `src/content/projects/<slug>.ts` (한 파일에 `ko`·`en` 나란히).
  새 프로젝트는 파일 추가 후 `projects/index.ts` 에 등록
- 공통 필드(기간·태그·링크·이미지 경로) → `src/content/shared.ts`.
  **배열 순서가 곧 랜딩 노출 순서다.** 랜딩에는 앞의 `featuredCount`(5)개만, 전체는 `#/archive`
- 사이트 텍스트(소개·타임라인) → `src/content/site.ts`
- 이미지는 webp 로 `public/projects/` 에 두고 **`node scripts/image-dims.mjs` 를 다시 돌린다** —
  `<img width/height>` 가 이 표에서 나온다. 서체를 바꾸면 `node scripts/fetch-fonts.mjs`
- 손으로 그린 그림(`ai-workspace` 의 작업 흐름·토큰 구성)은 `scripts/diagrams/*.html` 이 원본이다.
  글자·수치는 거기서 고치고 `node scripts/build-diagrams.mjs` 로 국문·영문 × 다크·라이트 4벌을 다시 뽑는다

## 문서별 원본 위치

경력 문서는 이 레포와 private 레포 `~/claude-shared/career/` 에 나뉘어 있다.
**공개되는 것은 이 레포, 비공개로 둘 것은 claude-shared** 가 기준이다. 고칠 때는 원본을 고치고
산출물을 다시 뽑는다.

| 문서 | 원본 | 산출물 |
|---|---|---|
| 사실·수치(기간·지표·발표 등) | claude-shared `career/ledger.md` — 모든 문서의 근거 | — |
| 사이트 | 이 레포 `src/content/` | 배포 사이트 |
| 포트폴리오 PDF | 이 레포 `src/content/` (사이트와 같은 데이터) | `public/portfolio-*.pdf` (gitignore · 로컬 전용) |
| 이력서 | claude-shared `career/documents/resume-*.html` | `public/resume-*.pdf` — 사이트가 링크하므로 **커밋한다** |
| 잡코리아 등 상시 프로필 | claude-shared `career/profiles/<플랫폼>.md` (`---` 위가 게시 본문) | 각 플랫폼에 직접 붙여 넣기 |
| 지원 제출본 | claude-shared `career/archive/<YYYY-MM-회사>/` — 낸 그대로 보관, 고치지 않는다 | — |

- 이력서는 원본과 PDF 가 다른 레포라 **한 번 고치면 두 레포에 커밋이 생긴다.**
  `pnpm resume:pdf` 가 claude-shared 의 HTML 을 읽는다(위치가 다르면 `CAREER_DOCS_DIR`).
- 사실이 바뀌면 사이트·이력서·포트폴리오 PDF·프로필을 함께 맞춘다 — 같은 사실을 말해야 한다.
- `apply/` 는 회사별 지원 작업 파일이다. 그 안의 `경력-레퍼런스.md` 는 대장으로 합쳐졌으니 대장을 본다.

## 함정

- **제목 구분자는 앞뒤 공백이 있어야 한다.** 제목은 `이름 · 부제` 로 쓰고 `src/title.ts`
  가 나누는데, 인정하는 구분자는 `' · '` 와 `' — '` 뿐이다. `홍보·대관` 처럼 붙은
  가운뎃점은 낱말로 남는다(의도된 동작). 이름 쪽은 한 줄을 넘기지 않는다.
- **main 에 push 하면 바로 배포된다.** `.github/workflows/deploy.yml` 의 `push` 트리거가
  켜져 있다(v1.3 에서 자동화). 라이브 사이트라 되돌리려면 재배포가 필요하다.
- **`base` 는 `'/'`** — 사용자 사이트(루트)라서다. 프로젝트 페이지로 옮기면
  `vite.config.ts` 의 `base` 를 함께 바꿔야 링크가 깨지지 않는다.
- **`public/projects/nie/` 는 통째로 gitignore 고 파일별 `!` 예외만 추적된다.** 새 파일을 넣으면
  `.gitignore` 에 예외를 더해야 배포에 실린다.
- **`public/portfolio-*.pdf` 는 gitignore 라 사이트에서 링크하지 않는다.**
- **`apply/` · `4service/` 는 git 에 없다**(로컬 전용 지원 서류·자료). 러너에서도 유효해야
  하는 내용은 여기 두지 않는다.
- PDF 산출물은 `pnpm portfolio:pdf` · `pnpm resume:pdf` (`scripts/build-*.mjs`).
  인쇄 레이아웃은 화면과 따로 논다 — 이력서 쪽은 쪽수(국문 3쪽)가 기준선이다.

## 버전

버전 정본은 `package.json` 의 `version`, 기록은 `CHANGELOG.md`, 릴리스마다 `vX.Y.Z` 태그.
v1.0.0 ~ v1.7.0 은 2026-09-30 에 소급 부여했다("그 버전 기록이 README 에 추가된 커밋" 기준).
