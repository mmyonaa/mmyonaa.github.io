// 언어 공통 데이터 (기술명·링크·날짜·연락처 등 번역이 필요 없는 항목)

import type { ContactItem, Project, SkillGroup, Social, SystemMap } from './types'

export const BLOG_URL = 'https://mmyonaa.github.io/blog/'
export const SITE_REPO = 'https://github.com/mmyonaa/mmyonaa.github.io'

export const profileBase = {
  name: 'Hyonah',
  role: 'Full-stack Developer',
  location: 'Seoul, Korea',
  email: 'apddfhsajrwk@gmail.com',
  resumeUrl: '/resume-ko.pdf', // 언어별 이력서 PDF — 영어는 en.ts 에서 '/resume-en.pdf' 로 교체 (docs/resume*.html 에서 생성)
}

export const contacts: ContactItem[] = [
  { icon: '✉️', label: 'Email', value: 'apddfhsajrwk@gmail.com', href: 'mailto:apddfhsajrwk@gmail.com' },
  { icon: '👩🏻‍💻', label: 'GitHub', value: 'github.com/mmyonaa', href: 'https://github.com/mmyonaa' },
  { icon: '🫴', label: 'LinkedIn', value: 'linkedin.com/in/hyona-lim-a3a626319/', href: 'https://www.linkedin.com/in/hyona-lim-a3a626319/' },
  { icon: '✍️', label: 'Blog', value: 'mmyonaa.github.io/blog', href: BLOG_URL },
]

export const skills: SkillGroup[] = [
  {
    category: 'Frontend',
    items: ['Vue 3', 'React', 'Next.js', 'TypeScript', 'JavaScript', 'Pinia', 'vue-i18n', 'Tailwind CSS', 'SCSS', 'PWA'],
  },
  {
    category: 'Backend · Data',
    items: ['Node.js', 'Fastify', 'Koa', 'TypeORM', 'Prisma', 'PostgreSQL', 'OpenSearch', 'Kafka', 'OCSF', 'Redis', 'BullMQ'],
  },
  {
    category: 'Infra · Tooling',
    items: ['AWS EC2', 'S3', 'SES', 'Docker', 'Nginx', 'PM2', 'Vite', 'vite-ssg', 'Jest', 'Grafana', 'Git', 'GitHub Actions', 'Jira', 'Confluence'],
  },
  {
    category: 'AI',
    items: ['LiteLLM', 'AI SDK', 'Multi-provider LLM', 'MCP'],
  },
]

export const socials: Social[] = [
  { label: 'GitHub', url: 'https://github.com/mmyonaa' },
  { label: 'Blog', url: BLOG_URL },
  { label: 'Email', url: 'mailto:apddfhsajrwk@gmail.com' },
]

// 랜딩 Works 에 보여주는 프로젝트 수 — 배열 앞에서부터. 나머지는 #/archive 표에서 본다.
export const featuredCount = 5

// 프로젝트 공통(언어 무관) 필드. 최신 → 과거 순.
export type ProjectText = Pick<
  Project,
  | 'title'
  | 'description'
  | 'highlights'
  | 'stats'
  | 'statsNote'
  | 'team'
  | 'status'
  | 'overview'
  | 'techNotes'
  | 'mediaNote'
  | 'imageNote'
  | 'qa'
  | 'presentationNote'
  | 'photosNote'
  | 'architectureCaptions'
  | 'architectureNotes'
>
type ProjectBase = Omit<Project, 'title' | 'description' | 'highlights'>

const projectBase: ProjectBase[] = [
  {
    slug: 'siem-ai',
    period: '2025.09 –',
    tags: ['Fastify', 'TypeScript', 'AI SDK', 'LiteLLM', 'Multi-provider LLM', 'Kafka', 'OpenSearch', 'OCSF', 'Redis', 'BullMQ', 'Prisma', 'PostgreSQL', 'Grafana'],
    link: '',
    company: '',
    repo: '',
    systemId: 'siem',
    analysisPipeline: true,
    // 출시 전 제품의 발표 이미지는 배포 자산에 포함하지 않습니다.
  },
  {
    slug: 'siem-web',
    period: '2025.09 –',
    tags: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'shadcn/ui', 'Prisma', 'PostgreSQL', 'BlockNote', 'Recharts', 'XY Flow', 'BullMQ', 'Redis', 'OpenSearch'],
    link: '',
    company: '',
    repo: '',
    systemId: 'siem',
  },
  {
    slug: 'bk-theater',
    period: '2025.04 – 2026.11',
    tags: ['Vue 3', 'TypeScript', 'vite-ssg', 'Koa', 'PostgreSQL', 'AWS S3', 'EC2', 'PM2', 'Nginx', 'SCSS'],
    link: '',
    company: '',
    repo: 'https://github.com/mmyonaa/outsourcing',
    releases: 'https://github.com/mmyonaa/outsourcing/releases',
    // 앞 3장은 사용자 화면(랜딩 카드 슬라이더용), 이후는 관리자 화면(상세 페이지용)
    images: [
      '/projects/bktheater/bk-theater.webp',
      '/projects/bktheater/bk-theater-performance.webp',
      '/projects/bktheater/bk-theater-notice.webp',
      '/projects/bktheater/bk-theater-admin-home.webp',
      '/projects/bktheater/bk-theater-admin-banner.webp',
      '/projects/bktheater/bk-theater-admin-performance.webp',
      '/projects/bktheater/bk-theater-admin-notice.webp',
      '/projects/bktheater/bk-theater-admin-notice-form.webp',
    ],
    // 다크 기본 경로 — 라이트 테마에선 컴포넌트가 '-light' 변형을 사용
    architectureImages: [
      '/projects/bktheater/arch-system.webp',
      '/projects/bktheater/arch-backend.webp',
      '/projects/bktheater/arch-frontend.webp',
    ],
  },
  {
    slug: 'esim-service',
    period: '2023.11 – 2024.08',
    tags: ['Vue 3', 'TypeScript', 'Pinia', 'vue-i18n', 'PWA', 'Koa', 'TypeORM', 'PostgreSQL', 'AWS EC2', 'AWS SES', 'AWS S3', 'SCSS'],
    link: 'https://pre-esim.shop/',
    company: '',
    repo: '',
    // 앞 3장은 랜딩 카드 슬라이더용, 전체는 상세 페이지용
    images: [
      '/projects/esim-site/esim-home.webp',
      '/projects/esim-site/esim-products.webp',
      '/projects/esim-site/esim-product-detail.webp',
      '/projects/esim-site/esim-guide.webp',
      '/projects/esim-site/esim-login.webp',
      '/projects/esim-site/esim-cs.webp',
    ],
    architectureImages: ['/projects/esim/system.webp'], // 키오스크·어드민과 공유하는 시스템 다이어그램
    systemId: 'esim',
  },
  {
    slug: 'esim-kiosk',
    period: '2024.08 – 2025.04',
    tags: ['Vue 3', 'TypeScript', 'Pinia', 'vue-i18n', 'PWA', 'qrcode', 'encoding-japanese', 'Kotlin', 'Android WebView', 'ESC/POS', 'Koa', 'PostgreSQL', 'SCSS'],
    link: '',
    company: '',
    repo: '',
    imageFrame: 'kiosk', // 세로 키오스크 화면 → 키오스크 기기 목업
    images: [
      '/projects/esim-kiosk/esim-kiosk-01.webp',
      '/projects/esim-kiosk/esim-kiosk-02.webp',
      '/projects/esim-kiosk/esim-kiosk-03.webp',
      '/projects/esim-kiosk/esim-kiosk-04.webp',
      '/projects/esim-kiosk/esim-kiosk-05.webp',
    ],
    photos: ['/projects/esim-kiosk/esim-kiosk-field-01.jpg'], // 일본 현지 매장 배포 현장 사진
    architectureImages: ['/projects/esim/system.webp'], // 서비스·어드민과 공유하는 시스템 다이어그램
    systemId: 'esim',
  },
  {
    slug: 'esim-admin',
    period: '2023.11 – 2025.05',
    tags: ['Vue 3', 'TypeScript', 'Pinia', 'vue-i18n', 'Quill', 'xlsx', 'moment-timezone', 'Koa', 'TypeORM', 'PostgreSQL', 'AWS EC2', 'SCSS'],
    link: '',
    company: '',
    repo: '',
    architectureImages: ['/projects/esim/system.webp'], // 서비스·키오스크와 공유하는 시스템 다이어그램
    systemId: 'esim',
  },
  {
    slug: 'ecology-content',
    period: '2025.07 – 2025.08',
    tags: ['Vue.js', 'Koa', 'PostgreSQL', 'SCSS', 'Kakao API', 'Batch'],
    link: '',
    company: '',
    repo: '',
    imageFrame: 'phone', // 모바일 콘텐츠 → 스마트폰 기기 목업
    images: [
      '/projects/nie/nie-stamp-board.webp',
      '/projects/nie/nie-content-detail.webp',
      '/projects/nie/nie-code-entry.webp',
    ],
    architectureImages: ['/projects/nie/flow.webp', '/projects/nie/kakao-flow.webp'],
  },
  {
    slug: 'apoc-renewal',
    period: '2023.07 – 2025.05',
    tags: ['Vue.js', 'Koa', 'PostgreSQL', 'SCSS'],
    link: 'https://www.apoc.day/',
    company: '',
    repo: '',
    images: ['/projects/apoc-platform/apoc-home.webp'],
    systemId: 'apoc',
  },
  {
    slug: 'apoc-studio',
    period: '2025.04 – 2025.08',
    tags: ['Vue.js', 'Koa', 'PostgreSQL', 'SCSS'],
    link: 'https://studio.apoc.day/#/',
    company: '',
    repo: '',
    imageFrame: 'tablet', // 태블릿 대응이 주제 → 태블릿 기기 목업
    images: ['/projects/apoc-studio/apoc-studio-tablet-editor.webp'],
    systemId: 'apoc',
  },
  {
    slug: 'apoc-payment',
    period: '2024.01 – 2025.05',
    tags: ['Koa', 'Jest', 'PostgreSQL'],
    link: '',
    company: '',
    repo: '',
    systemId: 'apoc',
    paymentFlow: true,
  },
  {
    slug: 'blog-mcp',
    live: true,
    systemId: 'dailymcp',
    period: '2026.07 –',
    tags: ['TypeScript', 'MCP', '@modelcontextprotocol/sdk', 'zod', 'Astro', 'pnpm', 'Shiki', 'Supabase', 'Tavily', 'GitHub Actions', 'GitHub Pages'],
    link: 'https://mmyonaa.github.io/blog/',
    company: '',
    repo: 'https://github.com/mmyonaa/blog',
    releases: 'https://github.com/mmyonaa/blog/releases',
    board: 'https://github.com/users/mmyonaa/projects/5',
    // 라이브 사이트 캡처 (홈 3D 히어로 · About 발행 히트맵 · 글 읽기 화면 · 토픽/태그) — 첫 장이 랜딩 카드 썸네일
    images: [
      '/projects/blog-mcp/blog-mcp-home.webp',
      '/projects/blog-mcp/blog-mcp-about.webp',
      '/projects/blog-mcp/blog-mcp-post.webp',
      '/projects/blog-mcp/blog-mcp-topics.webp',
    ],
    themedImages: true,
  },
  {
    slug: 'daily-quiz',
    live: true,
    systemId: 'dailymcp',
    period: '2026.08 –',
    tags: ['Astro', 'TypeScript', 'zod', 'Supabase', 'RLS', 'GitHub Actions', 'GitHub Pages'],
    link: 'https://mmyonaa.github.io/quiz/',
    company: '',
    repo: 'https://github.com/mmyonaa/quiz',
    releases: 'https://github.com/mmyonaa/quiz/releases',
    // 라이브 사이트 캡처 (필기 연습 · 개념 노트 · 암기 노트 · 실기 필답 · 정보보안기사) — 다크 기본 + '-light' 쌍
    images: [
      '/projects/daily-quiz/daily-quiz-home.webp',
      '/projects/daily-quiz/daily-quiz-notes.webp',
      '/projects/daily-quiz/daily-quiz-memo.webp',
      '/projects/daily-quiz/daily-quiz-practical.webp',
      '/projects/daily-quiz/daily-quiz-sec.webp',
    ],
    themedImages: true,
  },
  {
    slug: 'ai-workspace',
    live: true,
    // 작업 흐름·토큰 구성 그림과 작업 기록 대시보드 캡처 — 다크 기본, '-light'·'-en' 변형(대시보드는 국문 화면이라 '-en' 도 같은 캡처)
    images: [
      '/projects/ai-workspace/ai-workspace-activity.webp',
      '/projects/ai-workspace/ai-workspace-cycle.webp',
      '/projects/ai-workspace/ai-workspace-tokens.webp',
    ],
    themedImages: true,
    localizedImages: true,
    period: '2026.08 –',
    tags: ['Claude Code', 'Agent Skills', 'Hooks', 'MCP', 'Bash', 'Python'],
    link: '',
    company: '',
    repo: '',
    // 저장소는 비공개 — 같은 방식을 적용한 공개 저장소의 설정 폴더를 링크한다
    related: [
      { label: 'blog · .claude', url: 'https://github.com/mmyonaa/blog/tree/main/.claude' },
      { label: 'quiz · .claude', url: 'https://github.com/mmyonaa/quiz/tree/main/.claude' },
    ],
  },
  {
    slug: 'jb-front',
    period: '2026.09.10 – 09.20',
    tags: ['Vue 3', 'TypeScript', 'Pinia', 'Vue Router', 'Tailwind CSS v4', 'Vite', 'Kakao Maps SDK', 'Cloudflare Workers'],
    link: '', // Cloudflare Workers 배포본은 내려갔다 — 저장소만 링크한다
    company: '',
    repo: 'https://github.com/wanted-hackathon-2026/jb-front',
    imageFrame: 'phone', // 모바일 전용 웹앱 → 스마트폰 목업
    // 실기기 캡처에서 브라우저 크롬(상단 주소창·하단 툴바)을 잘라낸 화면
    images: [
      '/projects/jb-front/jb-front-recommend-list.webp',
      '/projects/jb-front/jb-front-filter.webp',
      '/projects/jb-front/jb-front-detail-score.webp',
      '/projects/jb-front/jb-front-anchor.webp',
      '/projects/jb-front/jb-front-async-done.webp',
      '/projects/jb-front/jb-front-history.webp',
    ],
  },
  {
    slug: 'portfolio',
    live: true,
    period: '2026.07 –',
    tags: ['Vue 3', 'TypeScript', 'Vite', 'GitHub Actions', 'CSS'],
    link: '',
    company: '',
    repo: 'https://github.com/mmyonaa/mmyonaa.github.io',
    board: 'https://github.com/users/mmyonaa/projects/2',
    // 사이트 자체 캡처 (히어로 · 시스템 다이어그램) — 사이트 개편 시 재캡처
    images: [
      '/projects/portfolio/portfolio-home.webp',
      '/projects/portfolio/portfolio-sysmap.webp',
    ],
    themedImages: true,
  },
]

// 'Part of the same system' 레이어 다이어그램 — 시스템 단위로 실제 구조를 정의.
// slug 있는 노드는 해당 프로젝트 상세로 링크, 없는 노드는 표시용(인프라·외부 화면).
export const systemMaps: Record<string, SystemMap> = {
  // 프론트 3종(서비스 웹·키오스크·어드민)이 Koa API 하나를 공유
  esim: {
    layers: ['Clients', 'API', 'Infra'],
    nodes: [
      { id: 'service', label: 'Service Web', sub: 'Vue 3 · PWA', slug: 'esim-service', layer: 0 },
      { id: 'kiosk', label: 'Kiosk', sub: 'WebView · ESC/POS', slug: 'esim-kiosk', layer: 0 },
      { id: 'admin', label: 'Admin', sub: 'Vue 3 · i18n', slug: 'esim-admin', layer: 0 },
      { id: 'api', label: 'Shared API', sub: 'Koa · Node.js', layer: 1 },
      { id: 'pg', label: 'PostgreSQL', sub: 'TypeORM', layer: 2 },
      { id: 'aws', label: 'S3 · SES', sub: 'upload · mail', layer: 2 },
    ],
    edges: [
      { from: 'service', to: 'api', label: 'REST' },
      { from: 'kiosk', to: 'api', label: 'REST' },
      { from: 'admin', to: 'api', label: 'REST' },
      { from: 'api', to: 'pg' },
      { from: 'api', to: 'aws' },
    ],
  },
  // 웹(Next.js 풀스택) ↔ AI 서버(Fastify)가 PostgreSQL 을 공유 (AI 서버는 read-only 동기화)
  siem: {
    layers: ['Services', 'Infra'],
    nodes: [
      { id: 'web', label: 'Web', sub: 'Next.js · full-stack', slug: 'siem-web', layer: 0, x: 28 },
      { id: 'ai', label: 'AI Server', sub: 'Fastify · BullMQ', slug: 'siem-ai', layer: 0, x: 72 },
      { id: 'os', label: 'OpenSearch', sub: 'SIEM logs', layer: 1 },
      { id: 'pg', label: 'PostgreSQL', sub: 'shared', layer: 1 },
      { id: 'redis', label: 'Redis', sub: 'queue', layer: 1 },
      { id: 'llm', label: 'LLM Gateway', sub: 'LiteLLM', layer: 1 },
    ],
    edges: [
      { from: 'web', to: 'ai', label: 'REST · SSE' },
      { from: 'web', to: 'os' },
      { from: 'web', to: 'pg' },
      { from: 'web', to: 'redis' },
      { from: 'ai', to: 'pg' },
      { from: 'ai', to: 'redis' },
      { from: 'ai', to: 'llm' },
    ],
  },
  // platform·studio 웹은 middleware(공유 API), 결제 페이지(별도 웹)는 payment API 사용
  apoc: {
    layers: ['Web', 'API', 'Data'],
    nodes: [
      { id: 'platform', label: 'Platform Web', sub: 'Vue.js', slug: 'apoc-renewal', layer: 0, x: 20 },
      { id: 'studio', label: 'Studio Web', sub: 'Vue.js', slug: 'apoc-studio', layer: 0, x: 50 },
      { id: 'payweb', label: 'Payment Pages', sub: 'separate web', layer: 0, x: 80 },
      { id: 'mw', label: 'Middleware API', sub: 'Koa', layer: 1, x: 35 },
      { id: 'payment', label: 'Payment API', sub: 'Koa', slug: 'apoc-payment', layer: 1, x: 80 },
      { id: 'pg', label: 'PostgreSQL', layer: 2, x: 57 },
    ],
    edges: [
      { from: 'platform', to: 'mw', label: 'REST' },
      { from: 'studio', to: 'mw', label: 'REST' },
      { from: 'payweb', to: 'payment', label: 'REST' },
      { from: 'mw', to: 'pg' },
      { from: 'payment', to: 'pg' },
    ],
  },
  // 블로그가 매일 발행한 글을 문제 은행이 개념 주제·문항에 연결 — 서로 API 를 열지 않고
  // RSS·git tree 같은 공개 산출물만으로 묶이며, 정합성은 빌드 게이트와 주간 리포트가 지킨다
  dailymcp: {
    layers: ['Publish', 'Link', 'Verify'],
    nodes: [
      { id: 'blog', label: 'daily.mcp', sub: 'MCP server · daily publish', slug: 'blog-mcp', layer: 0, x: 50 },
      { id: 'quiz', label: 'daily.quiz', sub: 'topic notes · question bank', slug: 'daily-quiz', layer: 1, x: 50 },
      { id: 'gate', label: 'Prebuild gate', sub: 'relatedPost · build fail', layer: 2, x: 20 },
      { id: 'report', label: 'Weekly sync report', sub: 'cron · GitHub issue', layer: 2, x: 80 },
    ],
    edges: [
      { from: 'blog', to: 'quiz', label: 'RSS · git tree' },
      { from: 'quiz', to: 'gate' },
      { from: 'quiz', to: 'report' },
      // 커버리지 갭(글은 있는데 문항이 없는 주제)을 찾아 블로그로 되돌아가는 되먹임 — 라벨은 노드와 겹쳐 생략
      { from: 'report', to: 'blog' },
    ],
  },
}

// 공통 필드 + 언어별 텍스트를 slug 기준으로 합쳐 Project[] 생성
export function buildProjects(text: Record<string, ProjectText>): Project[] {
  return projectBase.map((b) => ({ ...b, ...text[b.slug] }))
}
