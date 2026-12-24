// 랜딩 Works 패널의 움직이는 구성도.
// 노드·연결·문구는 이미 공개된 것만 쓴다 — 분석 파이프라인(AnalysisPipeline.vue), 시스템 구성도(shared.ts systemMaps), 프로젝트 본문.
// 좌표는 1160×560 칸 기준, 시각은 한 바퀴 5초 기준이다.

import type { FlowSpec } from './types'

const SIZE: [number, number] = [1160, 560]

// 파이프라인의 단계 열
const XS = [128, 354, 580, 806, 1032]

const siemAi: FlowSpec = {
  size: SIZE,
  nodeH: 76,
  head: 'MULTI_AGENT_ANALYSIS',
  note: 'SIEM · AI server',
  tags: ['TRIAGE', 'GROUNDING', 'INTELLIGENCE', 'SYNTHESIS', 'ENRICHMENT'].map((text, i) => ({
    x: XS[i],
    y: 40,
    text: `${i} · ${text}`,
    align: 'middle' as const,
    gold: true,
  })),
  nodes: [
    { id: 'triage', label: 'TriageAgent', sub: '0 · LLM', x: XS[0], y: 300, w: 176, lit: [[0, 0.9]] },
    { id: 'ioc', label: 'IOCAgent', sub: '1.1 · code', x: XS[1], y: 150, w: 176, lit: [[1.1, 2.0]] },
    { id: 'mitre', label: 'MITREAgent', sub: '1.2 · code', x: XS[1], y: 300, w: 176, lit: [[1.1, 2.0]] },
    { id: 'network', label: 'NetworkAgent', sub: '1.3 · code', x: XS[1], y: 450, w: 176, dashed: true, lit: [[1.1, 2.0]] },
    { id: 'secint', label: 'SecurityIntel', sub: '2.1 · LLM', x: XS[2], y: 300, w: 176, dashed: true, lit: [[2.3, 3.0]] },
    { id: 'correlation', label: 'Correlation', sub: '3.1 · LLM', x: XS[3], y: 300, w: 176, lit: [[3.3, 4.1]] },
    { id: 'compliance', label: 'Compliance', sub: '4.1 · LLM', x: XS[4], y: 205, w: 176, dashed: true, lit: [[4.4, 5]] },
    { id: 'translation', label: 'Translation', sub: '4.2 · code', x: XS[4], y: 395, w: 176, dashed: true, lit: [[4.4, 5]] },
  ],
  edges: [
    { id: 't-i', from: 'triage', to: 'ioc', dir: 'h', flow: true },
    { id: 't-m', from: 'triage', to: 'mitre', dir: 'h', flow: true },
    { id: 't-n', from: 'triage', to: 'network', dir: 'h', flow: true },
    { id: 'i-s', from: 'ioc', to: 'secint', dir: 'h', flow: true },
    { id: 'm-s', from: 'mitre', to: 'secint', dir: 'h', flow: true },
    { id: 'n-s', from: 'network', to: 'secint', dir: 'h', flow: true },
    { id: 's-c', from: 'secint', to: 'correlation', dir: 'h', flow: true },
    { id: 'c-p', from: 'correlation', to: 'compliance', dir: 'h', flow: true },
    { id: 'c-t', from: 'correlation', to: 'translation', dir: 'h', flow: true },
  ],
  packets: [
    { edge: 't-i', t: [0.5, 1.1] },
    { edge: 't-m', t: [0.5, 1.1] },
    { edge: 't-n', t: [0.5, 1.1] },
    { edge: 'i-s', t: [1.7, 2.3] },
    { edge: 'm-s', t: [1.7, 2.3] },
    { edge: 'n-s', t: [1.7, 2.3] },
    { edge: 's-c', t: [2.7, 3.3] },
    { edge: 'c-p', t: [3.8, 4.4] },
    { edge: 'c-t', t: [3.8, 4.4] },
  ],
  steps: [
    {
      t: [0, 1.1],
      label: 'STAGE 0 — TRIAGE',
      caption: {
        ko: '인시던트를 분류해 판정·신뢰도·우선순위를 정하고, 뒤 단계의 실행 범위를 고릅니다',
        en: 'Classifies the incident into a verdict, confidence, and priority, and gates what runs next.',
      },
    },
    {
      t: [1.1, 2.3],
      label: 'STAGE 1 — GROUNDING',
      caption: {
        ko: 'IOC 매칭 · MITRE ATT&CK 매핑 · 네트워크 아티팩트 분석',
        en: 'IOC matching · MITRE ATT&CK mapping · network artifact analysis',
      },
    },
    {
      t: [2.3, 3.3],
      label: 'STAGE 2 — INTELLIGENCE',
      caption: {
        ko: '외부 보안 인텔리전스로 악성 IOC 를 보강합니다 (필요할 때만 실행)',
        en: 'Enriches malicious IOCs with external security intelligence (runs only when needed).',
      },
    },
    {
      t: [3.3, 4.4],
      label: 'STAGE 3 — SYNTHESIS',
      caption: {
        ko: '모든 결과를 종합해 위협 점수·공격 체인·kill-chain 그래프를 만듭니다',
        en: 'Synthesizes every result into a threat score, attack chain, and kill-chain graph.',
      },
    },
    {
      t: [4.4, 5],
      label: 'STAGE 4 — ENRICHMENT',
      caption: {
        ko: '컴플라이언스 분석과 다국어 번역을 백그라운드로 처리합니다',
        en: 'Runs compliance analysis and translation in the background.',
      },
    },
  ],
}

const siemWeb: FlowSpec = {
  size: SIZE,
  nodeH: 84,
  head: 'REQUEST_FLOW',
  note: 'SIEM · web platform',
  tags: [
    { x: 40, y: 92, text: 'SERVICES' },
    { x: 40, y: 384, text: 'INFRA' },
    { x: 580, y: 152, text: 'REST · SSE', align: 'middle', gold: true },
  ],
  nodes: [
    { id: 'web', label: 'Web', sub: 'Next.js · full-stack', x: 325, y: 170, w: 224, current: true },
    { id: 'ai', label: 'AI Server', sub: 'Fastify · BullMQ', x: 835, y: 170, w: 224, lit: [[2.4, 4.6]] },
    { id: 'os', label: 'OpenSearch', sub: 'SIEM logs', x: 205, y: 460, w: 200, lit: [[0.7, 1.1]] },
    { id: 'pg', label: 'PostgreSQL', sub: 'shared', x: 455, y: 460, w: 200 },
    { id: 'rd', label: 'Redis', sub: 'queue', x: 705, y: 460, w: 200, lit: [[2.9, 3.3]] },
    { id: 'llm', label: 'LLM Gateway', sub: 'LiteLLM', x: 955, y: 460, w: 200, lit: [[3.2, 3.7]] },
  ],
  edges: [
    { id: 'w-os', from: 'web', to: 'os', dir: 'v', a: -40 },
    { id: 'w-pg', from: 'web', to: 'pg', dir: 'v', a: 20, b: -20, flow: true },
    { id: 'w-rd', from: 'web', to: 'rd', dir: 'v', a: 60, b: -20 },
    { id: 'a-pg', from: 'ai', to: 'pg', dir: 'v', a: -40, b: 20, flow: true },
    { id: 'a-rd', from: 'ai', to: 'rd', dir: 'v', b: 20 },
    { id: 'a-llm', from: 'ai', to: 'llm', dir: 'v', a: 40 },
    { id: 'w-a', from: 'web', to: 'ai', dir: 'h' },
  ],
  packets: [
    { edge: 'w-os', t: [0.1, 0.7] },
    { edge: 'w-os', t: [1.0, 1.6], reverse: true },
    { edge: 'w-a', t: [1.7, 2.4] },
    { edge: 'a-rd', t: [2.4, 2.9] },
    { edge: 'a-llm', t: [2.6, 3.2] },
    { edge: 'a-llm', t: [3.5, 4.0], reverse: true },
    { edge: 'w-a', t: [3.9, 4.5], reverse: true },
    { edge: 'w-a', t: [4.1, 4.7], reverse: true },
    { edge: 'w-a', t: [4.3, 4.9], reverse: true },
  ],
  steps: [
    {
      t: [0, 1.6],
      label: 'OPENSEARCH',
      caption: {
        ko: '보안 이벤트 로그의 검색·집계는 OpenSearch 로 처리합니다',
        en: 'Security event logs are searched and aggregated in OpenSearch.',
      },
    },
    {
      t: [1.6, 2.5],
      label: 'REST',
      caption: {
        ko: '오래 걸리는 분석·리포트 생성은 AI 서버에 맡깁니다',
        en: 'Long-running analysis and report generation are handed to the AI server.',
      },
    },
    {
      t: [2.5, 3.9],
      label: 'QUEUE → LLM GATEWAY',
      caption: {
        ko: 'AI 서버가 큐에 쌓인 분석을 LLM 게이트웨이를 거쳐 처리합니다',
        en: 'The AI server works through queued analyses via the LLM gateway.',
      },
    },
    {
      t: [3.9, 5],
      label: 'SSE',
      caption: {
        ko: '진행률·부분 결과·완료·오류를 SSE 로 관제 화면에 전달합니다',
        en: 'Progress, partial results, completion, and errors stream back to the console over SSE.',
      },
    },
  ],
}

const bkTheater: FlowSpec = {
  size: SIZE,
  nodeH: 76,
  head: 'REQUEST_FLOW',
  note: { ko: '1인 · 기획부터 인프라까지', en: 'Solo · planning to infrastructure' },
  screen: { x: 260, y: 280, w: 440, h: 332, label: 'BROWSER' },
  tags: [
    { x: 702, y: 206, text: 'static', align: 'end', gold: true },
    { x: 702, y: 358, text: '/api', align: 'end', gold: true },
  ],
  nodes: [
    { id: 'nginx', label: 'Nginx', sub: 'reverse proxy', x: 615, y: 280, w: 150, lit: [[0.5, 1.0], [2.7, 3.2]] },
    { id: 'front', label: 'Frontend', sub: 'Vue 3 · vite-ssg', x: 835, y: 170, w: 180, lit: [[1.1, 1.7]] },
    { id: 'api', label: 'Koa API', sub: ':3000 · PM2', x: 835, y: 390, w: 180, lit: [[3.3, 4.3]] },
    { id: 'pg', label: 'PostgreSQL', x: 1045, y: 320, w: 150, lit: [[3.8, 4.2]] },
    { id: 's3', label: 'AWS S3', sub: 'upload', x: 1045, y: 470, w: 150, lit: [[3.8, 4.2]] },
  ],
  edges: [
    { id: 'b-n', from: 'screen', to: 'nginx', dir: 'h' },
    { id: 'n-f', from: 'nginx', to: 'front', dir: 'h' },
    { id: 'n-a', from: 'nginx', to: 'api', dir: 'h' },
    { id: 'a-pg', from: 'api', to: 'pg', dir: 'h', a: -14 },
    { id: 'a-s3', from: 'api', to: 's3', dir: 'h', a: 14 },
  ],
  packets: [
    { edge: 'b-n', t: [0.1, 0.5] },
    { edge: 'n-f', t: [0.5, 1.1] },
    { edge: 'n-f', t: [1.2, 1.7], reverse: true },
    { edge: 'b-n', t: [1.7, 2.1], reverse: true },
    { edge: 'b-n', t: [2.3, 2.7] },
    { edge: 'n-a', t: [2.7, 3.3] },
    { edge: 'a-pg', t: [3.3, 3.8] },
    { edge: 'a-s3', t: [3.3, 3.8] },
    { edge: 'n-a', t: [4.2, 4.6], reverse: true },
    { edge: 'b-n', t: [4.6, 4.95], reverse: true },
  ],
  steps: [
    {
      t: [0, 2.2],
      label: 'STATIC',
      caption: {
        ko: '정적 페이지는 vite-ssg 로 미리 만든 프론트엔드가 응답합니다',
        en: 'Static pages are served by the frontend pre-rendered with vite-ssg.',
      },
    },
    {
      t: [2.2, 5],
      label: '/API',
      caption: {
        ko: '/api 요청은 Koa 백엔드가 받아 PostgreSQL · S3 로 처리합니다',
        en: '/api requests go to the Koa backend, which works with PostgreSQL and S3.',
      },
    },
  ],
}

// eSIM: 프론트 세 종이 API 하나를 함께 쓴다. 왼쪽 첫 칸이 이 프로젝트다.
const CLIENTS = {
  service: { label: 'Service Web', sub: 'Vue 3 · PWA' },
  kiosk: { label: 'Kiosk', sub: 'WebView · ESC/POS' },
  admin: { label: 'Admin', sub: 'Vue 3 · i18n' },
}
const CLIENT_X = [624, 822, 1020]

function esimBase(order: (keyof typeof CLIENTS)[]) {
  return {
    clients: order.map((k, i) => ({ id: k, ...CLIENTS[k], x: CLIENT_X[i], y: 140, w: 184, h: 80, current: i === 0 })),
    clientEdges: order.map((k, i) => ({
      id: `c-${k}`,
      from: k,
      to: 'api',
      dir: 'v' as const,
      b: (CLIENT_X[i] - 822) / 4,
      flow: i !== 0,
    })),
    tags: [
      { x: 1112, y: 82, text: 'CLIENTS', align: 'end' as const },
      { x: 532, y: 315, text: 'API' },
      { x: 532, y: 485, text: 'INFRA' },
    ],
  }
}

const esimService: FlowSpec = (() => {
  const base = esimBase(['service', 'kiosk', 'admin'])
  return {
    size: SIZE,
    nodeH: 80,
    head: 'PAY → ISSUE → MAIL',
    note: 'eSIM · online channel',
    screen: { x: 260, y: 280, w: 440, h: 332, label: 'BROWSER' },
    tags: base.tags,
    nodes: [
      ...base.clients,
      { id: 'api', label: 'Shared API', sub: 'Koa · Node.js', x: 820, y: 310, w: 200, lit: [[0.8, 1.5], [2.0, 2.6]] },
      { id: 'pg', label: 'PostgreSQL', sub: 'TypeORM', x: 700, y: 480, w: 180, lit: [[1.4, 1.8]] },
      { id: 'aws', label: 'S3 · SES', sub: 'upload · mail', x: 940, y: 480, w: 180, lit: [[2.6, 3.3]] },
    ],
    edges: [
      ...base.clientEdges,
      { id: 'a-pg', from: 'api', to: 'pg', dir: 'v', a: -40 },
      { id: 'a-aws', from: 'api', to: 'aws', dir: 'v', a: 40 },
      { id: 'link', from: 'screen', to: 'service', dir: 'h', a: -120 },
    ],
    packets: [
      { edge: 'c-service', t: [0.2, 0.8] },
      { edge: 'a-pg', t: [0.9, 1.4] },
      { edge: 'a-aws', t: [2.0, 2.6] },
      { edge: 'c-service', t: [2.7, 3.3], reverse: true },
      { edge: 'c-kiosk', t: [3.6, 4.3] },
      { edge: 'c-admin', t: [3.8, 4.5] },
    ],
    steps: [
      {
        t: [0, 1.9],
        label: 'PAY',
        caption: {
          ko: '결제 요청을 공유 API 가 받아 주문을 저장합니다',
          en: 'The shared API takes the payment request and stores the order.',
        },
      },
      {
        t: [1.9, 3.4],
        label: 'ISSUE → MAIL',
        caption: {
          ko: 'eSIM 을 발급하고 설치 QR 과 영수증을 메일로 보냅니다',
          en: 'It issues the eSIM and emails the install QR and receipt.',
        },
      },
      {
        t: [3.4, 5],
        label: 'SHARED',
        caption: {
          ko: '키오스크·어드민도 같은 API 를 함께 씁니다',
          en: 'The kiosk and admin share the same API.',
        },
      },
    ],
  }
})()

const esimKiosk: FlowSpec = (() => {
  const base = esimBase(['kiosk', 'service', 'admin'])
  return {
    size: SIZE,
    nodeH: 80,
    head: 'PAY → ISSUE → RECEIPT',
    note: 'eSIM · offline channel',
    screen: { x: 260, y: 252, w: 216, h: 384, label: 'KIOSK SCREEN' },
    tags: base.tags,
    nodes: [
      ...base.clients,
      { id: 'api', label: 'Shared API', sub: 'Koa · Node.js', x: 820, y: 310, w: 200, lit: [[2.3, 3.0]] },
      { id: 'pg', label: 'PostgreSQL', sub: 'TypeORM', x: 700, y: 480, w: 180, lit: [[2.8, 3.2]] },
      { id: 'aws', label: 'S3 · SES', sub: 'upload · mail', x: 940, y: 480, w: 180, lit: [[4.2, 4.8]] },
      { id: 'pay', label: { ko: '결제 단말', en: 'Payment terminal' }, sub: 'Card · QR · NFC', x: 150, y: 514, w: 196, h: 64, lit: [[0.7, 1.3]] },
      { id: 'printer', label: { ko: '영수증 프린터', en: 'Receipt printer' }, sub: 'ESC/POS', x: 370, y: 514, w: 196, h: 64, lit: [[4.0, 4.8]] },
    ],
    edges: [
      ...base.clientEdges,
      { id: 'a-pg', from: 'api', to: 'pg', dir: 'v', a: -40 },
      { id: 'a-aws', from: 'api', to: 'aws', dir: 'v', a: 40 },
      { id: 'link', from: 'screen', to: 'kiosk', dir: 'h', a: -112 },
      { id: 's-pay', from: 'screen', to: 'pay', dir: 'v', a: -45 },
      { id: 's-prn', from: 'screen', to: 'printer', dir: 'v', a: 45 },
    ],
    packets: [
      { edge: 's-pay', t: [0.2, 0.7] },
      { edge: 's-pay', t: [1.2, 1.6], reverse: true },
      { edge: 'c-kiosk', t: [1.7, 2.3] },
      { edge: 'a-pg', t: [2.3, 2.8] },
      { edge: 'c-kiosk', t: [2.9, 3.4], reverse: true },
      { edge: 's-prn', t: [3.5, 4.0] },
      { edge: 'a-aws', t: [3.6, 4.2] },
    ],
    steps: [
      {
        t: [0, 1.7],
        label: 'PAY',
        caption: {
          ko: '결제 단말(카드 · QR · NFC)로 직원 없이 결제합니다',
          en: 'Customers pay at the terminal (card, QR, NFC) with no staff.',
        },
      },
      {
        t: [1.7, 3.5],
        label: 'ISSUE',
        caption: {
          ko: '공유 API 에서 eSIM 을 발급받아 화면에 QR 을 띄웁니다',
          en: 'The shared API issues the eSIM and the screen shows its QR.',
        },
      },
      {
        t: [3.5, 5],
        label: 'RECEIPT',
        caption: {
          ko: '영수증을 출력하고 메일로도 보냅니다',
          en: 'It prints the receipt and emails a copy.',
        },
      },
    ],
  }
})()

export const flows: Record<string, FlowSpec> = {
  'siem-ai': siemAi,
  'siem-web': siemWeb,
  'bk-theater': bkTheater,
  'esim-service': esimService,
  'esim-kiosk': esimKiosk,
}
