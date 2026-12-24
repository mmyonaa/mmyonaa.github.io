// 사이트 텍스트(프로젝트 외) — 프로필 태그라인 · About · About 상세. ko · en 나란히.

import type { AboutContent, AboutDetail } from './types'

export interface SiteText {
  fullName: string
  tagline: string
  taglineLines: string[]
  about: AboutContent
  aboutDetail: AboutDetail
}

export const siteKo: SiteText = {
  fullName: '임현아',
  tagline: '사용자 중심의 안정적이고 확장 가능한 웹 서비스를 구현하는 풀스택 개발자입니다.',
  taglineLines: ['사용자 중심의', '안정적이고 확장 가능한', '웹 서비스를 구현하는', '풀스택 개발자입니다.'],
  about: {
    paragraphs: [
      '보안 AI 플랫폼부터 글로벌 커머스·키오스크까지, 서비스의 처음부터 끝까지 직접 만들어 온 풀스택 개발자입니다.',
      '프론트엔드부터 백엔드, 인프라까지 폭넓게 다루며, 작은 디테일이 만드는 사용성의 차이를 중요하게 생각합니다.',
    ],
  },
  aboutDetail: {
    intro:
      '기획 단계의 요구사항부터 배포 후 운영까지, 서비스의 한 사이클 전체를 책임지는 풀스택 개발자입니다.',
    timelineNote: '막대를 누르면 아래 해당 항목으로 이동합니다.',
    paragraphs: [
      '프론트엔드부터 백엔드, 그리고 인프라 구성까지 폭넓게 다룹니다. 한 영역에 머무르지 않고 서비스 전반을 보면서, 어디에 병목이 있고 어떤 결정이 사용자 경험과 유지보수성에 영향을 주는지 판단하는 것을 좋아합니다.',
      '여러 프로젝트를 1인 또는 소수 인원으로 주도하며, 설계·개발·테스트·배포·현장 대응까지 직접 챙겼습니다. 그 과정에서 “끝까지 동작하게 만드는 것”과 “다음 사람이 이어받기 좋게 만드는 것”을 모두 중요하게 생각하게 됐습니다.',
      '작은 디테일이 만드는 사용성의 차이를 놓치지 않으려 합니다. 로딩 한 번, 깜빡임 한 번, 한 번의 클릭이 줄어드는 경험이 결국 서비스의 인상을 결정한다고 믿습니다.',
    ],
    principles: [
      {
        title: '사용자 중심으로 판단합니다',
        body: '기능의 완성도보다 “실제로 쓰기 편한가”를 먼저 봅니다. 화면 흐름과 마이크로 인터랙션까지 사용자의 동선을 기준으로 다듬습니다.',
      },
      {
        title: '안정성과 확장성을 함께 봅니다',
        body: '당장 동작하는 코드보다, 트래픽과 요구사항이 늘어도 무너지지 않는 구조를 우선합니다. 컴포넌트화와 테스트로 변경에 강한 코드를 지향합니다.',
      },
      {
        title: '끝까지 책임집니다',
        body: '개발에서 끝내지 않고 배포·운영·장애 대응까지 직접 챙깁니다. 해외 현장 키오스크 이슈처럼 코드 밖의 문제도 현장에서 해결해 왔습니다.',
      },
      {
        title: '디테일이 차이를 만든다고 믿습니다',
        body: '로딩, 깜빡임, 불필요한 클릭 하나까지 줄이려 합니다. 작은 개선들이 모여 서비스의 인상과 신뢰를 만든다고 생각합니다.',
      },
    ],
    timeline: [
      {
        period: '2025.09 – 현재',
        title: '인브릿지 · 풀스택 개발자',
        shortLabel: '인브릿지',
        body: '멀티테넌트 SIEM 보안 플랫폼을 만듭니다. Fastify AI 서버의 멀티 에이전트 인시던트 분석 파이프라인과 LiteLLM 게이트웨이·멀티테넌트 BYOK 설계·개발을 주도하고, Next.js 15 풀스택 웹(대시보드·리포트 에디터)에도 협업으로 참여하고 있습니다.',
      },
      {
        period: '2025.04 – 2026.11',
        title: '외주 · 보광 극장 홍보·대관 사이트',
        shortLabel: '외주 · 보광극장',
        body: '재직과 병행하는 외주 작업입니다. 기획·설계·개발·인프라까지 1인으로 완성했고, vite-ssg 기반 SSG와 동적 메타/JSON-LD로 SEO를 최적화하고 AWS · PM2 · Nginx로 배포·운영했고, 오픈 후에도 전면 코드 리뷰·보안 하드닝 스프린트로 정비를 이어갔습니다. 발주처의 운영 종료 결정에 따라 2026년 11월 서비스를 내리고 AWS 인프라 삭제와 데이터 백업까지 마무리했습니다.',
      },
      {
        period: '2023.07 – 2025.09',
        title: '팜피 주식회사 · 풀스택 개발자',
        shortLabel: '팜피',
        body: 'eSIM 판매 플랫폼(서비스·키오스크·어드민·공유 미들웨어)에 핵심 개발자로 참여해 다중 PG 결제·RBAC 정산·eSIM 발급과 키오스크 하드웨어 연동까지 맡고 일본 현지 운영을 대응했습니다. 자사 SaaS 저작도구 apoc의 플랫폼 리뉴얼·결제 시스템·태블릿 대응을 담당했고, 국립생태원 참여 인증제 콘텐츠·관리 시스템은 1인으로 개발했습니다.',
      },
    ],
    activities: [
      {
        period: '2026.12',
        title: '임원 대상 통합 제안 · 협력사 제품 소개 프레젠테이션',
        shortLabel: '임원·협력사 발표',
        body: '국내 대기업 실무진 대상 제품 발표(2026.07) 뒤 후속 논의가 이어져, 보안 관제에 네트워크 관제를 더한 통합 제안을 IT 담당 임원과 현업 담당자에게 발표했습니다 (2026.12.15). 이튿날에는 일본계 SI 기업을 대상으로 제품 소개 발표를 진행했습니다 (2026.12.16). 두 자리 모두 발표와 제품 시연, 질의응답을 맡았습니다.',
      },
      {
        period: '2026.11',
        title: '협력 제안 프레젠테이션',
        shortLabel: '협력 제안 발표',
        body: '국내 IT 서비스 기업을 대상으로 회사와 SIEM 보안 관제·네트워크 운영 플랫폼을 소개하고 협력 방안을 제안하는 발표를 진행했습니다 (2026.11.18). 제품 구성과 데이터 보호 설계, 비즈니스 모델과 적용 영역을 담은 발표 자료를 직접 만들었고, 발표에서 상영한 제품 소개·데모 영상은 AI에 프롬프트를 직접 설계해 제작했습니다.',
      },
      {
        period: '2026.05 – 07',
        title: '고객사 대상 제품 프레젠테이션',
        shortLabel: '고객사 제품 발표',
        body: '고객사 3개사를 대상으로 SIEM 제품을 월 1회씩 발표했습니다 — 글로벌 IT 기업, 대기업 계열사(영문), 국내 대기업. 국·영문 발표 자료와 데모 시나리오를 직접 만들어 발표를 진행했습니다. 이 세 번을 시작으로 2026년 12월까지 고객사·협력사 대상 제품 발표를 모두 6회(한국어 5회 · 영문 1회) 진행했습니다.',
      },
      {
        period: '2026.03',
        title: 'RSAC 2026 참관',
        body: '글로벌 보안 컨퍼런스(RSA Conference) 참관 — 최신 보안 트렌드·솔루션 리서치.',
      },
      {
        period: '2022.08 – 2023.06',
        title: '광교 코딩 학원 TEdI · 조교 및 강사',
        shortLabel: 'TEdI 조교·강사',
        body: '초·중·고 대상 강의 — 중학생 Python 기초반, 대회준비반·내신반 C/C++ 알고리즘·자료구조.',
      },
    ],
    education: [
      {
        period: '2020.03 – 2025.02',
        school: '아주대학교',
        degree: '사이버보안학과 학사',
        notes: ['Cloud/Bigdata 보안 트랙 이수'],
      },
      {
        period: '2022.08 – 2023.02',
        school: '코드스테이츠',
        degree: '소프트웨어 엔지니어링 부트캠프 (프론트엔드)',
        shortLabel: '코드스테이츠 부트캠프 (국비지원)',
        notes: [
          '국비지원 직업능력개발훈련 · 960시간 (응용SW엔지니어링)',
          '최종 프로젝트: 프론트·백엔드 팀을 나눠 챌린지 인증 서비스를 기획부터 배포까지',
        ],
      },
    ],
    certifications: [{ name: '정보처리기사', detail: '한국산업인력공단 · 2026.12 취득' }],
    languages: [
      { name: '한국어', level: '모국어' },
      { name: 'English', level: '업무 회화 · 영문 제품 데모·발표' },
    ],
  },
}

export const siteEn: SiteText = {
  fullName: 'Hyonah Lim',
  tagline: 'A full-stack developer building user-centered, stable, and scalable web services.',
  taglineLines: ['A full-stack developer', 'building user-centered,', 'stable, and scalable', 'web services.'],
  about: {
    paragraphs: [
      'A full-stack developer who has built services end to end — from a security AI platform to global commerce and kiosks.',
      'I work across the stack — frontend, backend, and infrastructure — and care about the small details that make a real difference in usability.',
    ],
  },
  aboutDetail: {
    intro:
      'A full-stack developer who owns the entire service cycle — from gathering requirements to post-launch operations.',
    timelineNote: 'Select a bar to jump to its entry below.',
    paragraphs: [
      'I work broadly across frontend, backend, and infrastructure. Rather than staying in one area, I like to see the whole service — spotting where the bottlenecks are and how each decision affects user experience and maintainability.',
      'I have led many projects solo or in small teams, handling design, development, testing, deployment, and on-site support myself. Along the way I came to value both “making it actually work end to end” and “making it easy for the next person to take over.”',
      'I try never to overlook the difference small details make. I believe one less load, one less flicker, one fewer click is what ultimately shapes the impression a service leaves.',
    ],
    principles: [
      {
        title: 'I decide with the user in mind',
        body: 'Before feature completeness, I ask “is this actually easy to use?” I refine everything — from screen flow to micro-interactions — around the user’s path.',
      },
      {
        title: 'I balance stability and scalability',
        body: 'I prioritize structures that hold up as traffic and requirements grow, over code that merely works right now. Componentization and tests keep the code resilient to change.',
      },
      {
        title: 'I see it through to the end',
        body: 'I don’t stop at development — I handle deployment, operations, and incident response myself. I’ve solved problems beyond the code too, like kiosk issues on-site overseas.',
      },
      {
        title: 'I believe details make the difference',
        body: 'I try to cut every unnecessary load, flicker, and click. Small improvements add up to the impression and trust a service earns.',
      },
    ],
    timeline: [
      {
        period: '2025.09 – Present',
        title: 'InBridge · Full-stack Developer',
        shortLabel: 'InBridge',
        body: 'Building a multi-tenant SIEM security platform. I lead the design and development of the Fastify AI server’s multi-agent incident-analysis pipeline, LiteLLM gateway, and multi-tenant BYOK, and also contribute to the Next.js 15 full-stack web (dashboard, report editor).',
      },
      {
        period: '2025.04 – 2026.11',
        title: 'Freelance · Bogwang Theater Promotion & Booking Site',
        shortLabel: 'Bogwang Theater',
        body: 'Freelance work running alongside my day job. I delivered the site single-handedly — planning, design, development, and infrastructure — optimized SEO with vite-ssg SSG and dynamic meta/JSON-LD, deployed and operated it on AWS with PM2 and Nginx, and kept it in shape with post-launch code-review and security-hardening sprints. When the client no longer needed the service, I took it down in November 2026, deleted the AWS infrastructure, and backed up the data.',
      },
      {
        period: '2023.07 – 2025.09',
        title: 'Famppy Inc. · Full-stack Developer',
        shortLabel: 'Famppy',
        body: 'A key developer on the eSIM sales platform (service, kiosk, admin, shared middleware) — multi-gateway payments, RBAC and settlement, eSIM issuance, kiosk hardware integration, and live operations on-site in Japan. I also owned the platform renewal, payment system, and tablet support for apoc, our in-house SaaS authoring tool, and solo-built the National Institute of Ecology participation-certification service and its admin.',
      },
    ],
    activities: [
      {
        period: '2026.12',
        title: 'Executive Proposal and Partner Product Presentations',
        shortLabel: 'Exec & partner talks',
        body: "A July product presentation to a major Korean enterprise's practitioners led to follow-up talks, and I presented a proposal expanded from security operations to integrated security and network operations to its IT leadership and practitioners (Dec 15, 2026). The next day I gave a product presentation to a Japanese SI company (Dec 16, 2026). In both I delivered the presentation, ran the product demo, and handled the Q&A.",
      },
      {
        period: '2026.11',
        title: 'Partnership Proposal Presentation',
        shortLabel: 'Partnership pitch',
        body: 'Presented the company and its SIEM security-operations and network-operations platform to a Korean IT services company and proposed a partnership (Nov 18, 2026). I authored the deck — covering the product lineup, data-protection design, business models, and areas of application — and produced the product introduction and demo videos shown in the talk with generative AI, writing the prompts myself.',
      },
      {
        period: '2026.05 – 07',
        title: 'Client Product Presentations',
        shortLabel: 'Client demos',
        body: 'Presented the SIEM product to three enterprise clients, one a month — a global IT firm, a large-enterprise affiliate (in English), and a major Korean enterprise. I authored the decks in both languages, built the demo scenario, and delivered the presentations. Counting the later ones through December 2026, I have given six product presentations to customers and partners (five in Korean, one in English).',
      },
      {
        period: '2026.03',
        title: 'RSAC 2026 (attended)',
        body: 'Attended the RSA Conference to research the latest security trends and solutions.',
      },
      {
        period: '2022.08 – 2023.06',
        title: 'TEdI Coding Academy · Teaching Assistant & Instructor',
        shortLabel: 'TEdI · teaching',
        body: 'Taught elementary through high school students — Python fundamentals for middle schoolers, and C/C++ algorithms and data structures for the competition-prep and school-exam classes.',
      },
    ],
    education: [
      {
        period: '2020.03 – 2025.02',
        school: 'Ajou University',
        degree: 'B.S. in Cyber Security',
        notes: ['Completed the Cloud/Big Data Security track'],
      },
      {
        period: '2022.08 – 2023.02',
        school: 'Code States',
        degree: 'Software Engineering Bootcamp (Frontend)',
        shortLabel: 'Code States Bootcamp (state-funded)',
        notes: [
          'Government-funded vocational training · 960 hours',
          'Final team project: a challenge-verification service taken from planning through deployment, split across frontend and backend teams',
        ],
      },
    ],
    certifications: [{ name: 'Engineer Information Processing', detail: 'Korean national certification (정보처리기사) · HRD Korea · Dec 2026' }],
    languages: [
      { name: 'Korean', level: 'Native' },
      { name: 'English', level: 'Working proficiency · product demos & presentations in English' },
    ],
  },
}
