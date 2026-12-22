import type { ProjectText } from '../shared'

export const ko: ProjectText = {
  stats: [
    { value: "8종", label: "역할별 분석 에이전트" },
    { value: "6종", label: "LLM 프로바이더" },
    { value: "4종", label: "XDR 연동 벤더" },
  ],
  statsNote: "2026.07 기준 코드 실측 · 구조 수치",
  "team": "10인 이하 팀 · 단독 설계·개발",
  "status": "PoC · 데모 (진행 중)",
  "title": "SIEM AI 분석 서버 · 보안 인시던트 자동 분석",
  "description": "보안 인시던트를 자동 분석하고 관제 화면에 결과를 전달하는 Fastify 기반 AI 서버입니다.",
  "mediaNote": "출시 전 제품으로 화면은 비공개합니다.",
  "presentationNote": "고객사를 대상으로 SIEM 솔루션을 소개한 발표 자료입니다. 제품 개요와 핵심 기능, 도입 효과를 중심으로 구성했고, 국·영문 발표와 데모·질의응답을 직접 진행했습니다. 위협 탐지 → AI 자동 분석 → 호스트 격리 대응 → 다국어 리포트 생성으로 이어지는 end-to-end 데모 시나리오를 직접 구성해 제품의 실제 운영 흐름을 보여줬습니다.",
  "overview": [
    "SIEM 보안 플랫폼에서 오케스트레이터·LLM 게이트웨이·테넌트별 모델 관리를 단독 설계·개발했습니다. 다른 구성원이 수집·정규화한 여러 보안 벤더의 보안 이벤트 데이터를 받아 분석하며, 고객사 데모에도 이 데이터를 활용했습니다."
  ],
  "highlights": [
    "역할별 에이전트 8종과 Redis 큐 기반 자동 분석 파이프라인 개발",
    "LLM 호출 통합 · 테넌트별 모델 관리와 BYOK 접근 제어",
    "분석 결과의 구조화 출력 · SSE 스트리밍 · 비동기 리포트 생성"
  ],
  "techNotes": [
    {
      "title": "수집 계층과 분석 워커 분리",
      "body": "별도 계층에서 여러 보안 벤더의 이벤트를 OCSF로 정규화하고 Kafka를 거쳐 OpenSearch에 적재합니다. 저는 Kafka에서 이벤트를 읽어 Redis 큐에 넣는 소비자와 큐 이후의 분석 파이프라인을 개발했습니다. 입력 규격과 분석 처리를 분리해 분석 워커를 독립적으로 증설할 수 있도록 구성했습니다."
    },
    {
      "title": "분석 근거 수집과 LLM 추론 분리",
      "body": "인시던트 1건을 판정하려면 IOC·MITRE·네트워크·외부 위협 조회를 모두 거쳐야 해서, 전 단계를 항상 실행하면 LLM 호출 비용과 분석 시간이 함께 늘어납니다. 그래서 Triage가 우선순위에 따라 실행 범위를 먼저 정하고, 근거 수집은 LLM을 쓰지 않는 코드 기반 IOC·MITRE·Network 에이전트가 병렬로 맡습니다. Triage는 위협 인텔에 매칭되면 LLM 없이 코드로 즉시 판정하고, 그렇지 않을 때만 위협 인텔·엔드포인트·파일 평판·서명·유사 인시던트 조회 도구 5종 중 필요한 것을 LLM이 골라 호출합니다(Tool Use · 최대 5단계). 판정은 zod 스키마로 형식을 강제해 받고, 해석에 실패하면 판정 보류로 돌아갑니다. 비용이 큰 SecurityIntel은 판정이 서지 않을 때만 실행해 보안 권고문을 검색하고 본문에서 IOC를 추출해 위협 인텔 DB에 적재하며, 마지막에 Correlation이 결과를 종합합니다. kill-chain 그래프·위협 점수·신뢰도는 출력 형식을 zod로 정의·검증합니다. AI 서버와 웹이 분리돼 있어, 형식이 어긋나면 화면과 리포트가 서로 다른 값을 보여줄 수 있기 때문입니다."
    },
    {
      "title": "진행 상황 스트리밍과 수동 재분석",
      "body": "분석이 오래 걸려도 화면이 결과만 기다리지 않도록 SSE로 진행률·부분 결과·완료·오류 이벤트를 전달합니다. 이전 분석 맥락을 반영하는 수동 재분석도 자동 분석과 같은 파이프라인을 사용합니다. 컴플라이언스 분석과 번역은 백그라운드로, 리포트 생성은 BullMQ·Redis 비동기 작업으로 분리해 요청 처리 경로와 떼어냈습니다."
    },
    {
      "title": "LLM 호출과 장애 대비 정책 통합",
      "body": "공급자별 SDK 호출이 코드 여러 곳에 흩어져 있어, 재시도나 호출량 제어를 넣으려면 같은 코드를 공급자 수만큼 고쳐야 했습니다. 그래서 모든 호출을 LiteLLM의 OpenAI 호환 경로 하나로 모으고, 429·5xx 응답의 재시도(Retry-After를 우선한 지수 백오프)와 공급자별 동시 호출 상한, 요청 단위 토큰 상한을 공통 계층 한 곳에서 제어했습니다. 공급자 상태는 10초 TTL 캐시로 확인합니다."
    },
    {
      "title": "테넌트별 모델 관리와 BYOK",
      "body": "LiteLLM Admin API로 모델을 생성·검증·삭제하고, 한 테넌트의 키로 다른 테넌트의 모델을 호출할 수 없도록 가상 키와 팀별 허용목록으로 접근 범위를 제한했습니다. 관리자 키는 AI 서버에만 두어 웹에서 LLM 프록시로 직접 접근하는 경로를 없앴습니다. 모델을 등록한 직후에는 가상 키와 별칭으로 실제 호출을 한 번 보내 검증하고, 검증이나 허용목록 갱신이 실패하면 방금 만든 배포를 되돌립니다. 등록은 됐는데 호출되지 않는 모델이 남지 않게 하기 위해서입니다."
    },
    {
      "title": "오류·트래픽 관측",
      "body": "사내에 구축된 Grafana에서 대시보드를 필요에 맞게 커스터마이징해 AI 서버와 웹 플랫폼의 오류·트래픽을 확인했습니다. 배포 후 오류율·트래픽 변화를 통해 서버와 웹 플랫폼의 동작 상태를 점검했습니다."
    },
    {
      "title": "보안 벤더 데이터 기반 데모 · 제품 발표",
      "body": "여러 보안 벤더의 보안 이벤트 데이터로 탐지 → AI 분석 → 대응 → 리포트 생성으로 이어지는 데모를 구성했습니다. 고객사·협력사 대상 제품 발표를 국·영문으로 6회 진행하며 발표 자료 제작과 시연, 질의응답을 맡았습니다."
    }
  ]
}

export const en: ProjectText = {
  stats: [
    { value: "8", label: "Role-specific agents" },
    { value: "6", label: "LLM providers" },
    { value: "4", label: "XDR vendors integrated" },
  ],
  statsNote: "Measured from the code as of Jul 2026 \u00b7 structural counts",
  "team": "Team under 10 · sole design & build",
  "status": "PoC · demo (in progress)",
  "title": "SIEM AI Analysis Server · Automated Incident Analysis",
  "description": "A Fastify AI server for SIEM security incident analysis. I built the analysis pipeline on data from a separately developed ingestion and normalization layer, independently developing the orchestrator, LiteLLM gateway, and tenant model management.",
  "mediaNote": "Screens are withheld for this pre-release product.",
  "presentationNote": "Slides from presentations introducing the SIEM solution to enterprise clients. Structured around the product overview, core capabilities, and business value, I delivered the presentations, demos, and Q&A myself in Korean and English. I designed an end-to-end demo scenario — threat detection → automated AI analysis → host isolation response → multilingual report generation — to show the product’s real operational flow.",
  "overview": [
    "The AI server of a SIEM platform developed by a team of no more than ten people. I independently designed and developed the multi-agent orchestrator, LiteLLM gateway, and multi-tenant model management.",
    "Input consists of security event data collected from multiple vendors such as CrowdStrike, SentinelOne, and Cortex. Other team members developed OCSF normalization, Kafka ingestion, and OpenSearch indexing. I built the consumer that moves those events from Kafka into a Redis queue and the analysis pipeline downstream of it, and conducted client demonstrations using that data.",
    "Incidents pulled off the queue are processed by eight role-specific agents in a fixed order. Triage sets the execution scope, IOC/MITRE/Network analysis runs in parallel, and Correlation synthesizes the result as a kill-chain graph, threat score (0–100), and confidence. Compliance analysis (ISMS-P, ISO 27001, GDPR) runs in the background.",
    "I consolidated scattered per-provider LLM calls onto a single LiteLLM (OpenAI-compatible) gateway path, with per-tenant model management and BYOK isolation on top. Analysis results stream in real time over SSE, and reports are generated via async BullMQ/Redis jobs."
  ],
  "highlights": [
    "Designed the multi-agent incident-analysis orchestrator — 8 role-specific agents",
    "Built the automated analysis pipeline downstream of the Redis queue, on the OCSF ingestion layer",
    "Correlation structured output — kill-chain graph, threat score, confidence",
    "LiteLLM gateway consolidation — unified multi-provider calls, shared retry, concurrency caps, token limits",
    "Per-tenant model management and BYOK virtual-key isolation"
  ],
  "techNotes": [
    {
      "title": "Collected data integration → automated analysis pipeline",
      "body": "A separately developed layer normalizes multi-vendor security telemetry into OCSF, ingests it over Kafka, and indexes it in OpenSearch. I built the consumer that reads these events from Kafka into a Redis queue and the downstream pipeline that runs the queued jobs through multi-agent analysis, separating analysis workers from ingestion."
    },
    {
      "title": "Multi-agent analysis pipeline (8 role-specific agents)",
      "body": "The pipeline is split across role-specific agents to spend LLM calls only where they matter. Triage classifies each incident and assigns a priority that gates what runs next; stage 1 runs code-based agents (IOC, MITRE, Network) in parallel (Promise.allSettled) to gather grounding evidence at zero LLM cost. The LLM-backed SecurityIntel agent runs conditionally only when the verdict is still open (skipped on an IOC match, a trusted allow-list hit, or low priority), and Correlation synthesis runs once at the end. Triage itself settles a threat-intel match in code with no LLM call; otherwise the LLM picks from five lookup tools (threat intel, endpoint context, file reputation, signatures, similar incidents) over up to five steps, and its verdict comes back as zod-enforced structured output that falls back to a pending verdict if it fails to parse. SecurityIntel searches security advisories, extracts IOCs from the page text, and upserts them into the threat-intel DB. Structured output via generateObject (zod) is likewise a deliberate choice — downstream screens and reports consume results without parsing."
    },
    {
      "title": "SSE streaming & manual re-analysis",
      "body": "So the screen is not left waiting on a long analysis, the pipeline is exposed over SSE, delivering progress, partial results, complete, and error events in real time and tracking completed-agent counts per run. A manual re-analysis path re-runs a specific incident with prior analysis context, sharing the same code as the automatic (queue) path."
    },
    {
      "title": "LiteLLM gateway consolidation",
      "body": "Provider SDK calls were scattered across the code, so adding retries or call-volume control meant changing the same code once per provider. I consolidated them behind an OpenAI-compatible client so every call goes through the LiteLLM gateway, and moved 429/5xx retries (exponential backoff, Retry-After first), per-provider concurrency caps, and per-request token limits into one shared layer. Provider status is health-checked with a 10s TTL cache. Chat Completions API is used for multi-step tool calls."
    },
    {
      "title": "Multi-tenant AI models & BYOK",
      "body": "Per-tenant model deployments are created, verified, and deleted via the LiteLLM Admin API. Tenant isolation uses a virtual key + team-level allow-list to block cross-tenant access, and the admin key lives only on the AI server, so the web app has no direct path to the LLM proxy. Right after a model is registered it is verified with one real call using the virtual key and alias; if verification or the allow-list update fails, the new deployment is rolled back so that no registered-but-uncallable model is left behind. Translation is delegated to a separate endpoint, and health endpoints are split into live/readiness."
    },
    {
      "title": "Operational observability",
      "body": "I customized dashboards on the company's existing Grafana to watch errors and traffic across the AI server and the web platform. Because the pipeline runs unattended, there had to be a separate path for a human to notice \"did an analysis fail?\" — and comparing error-rate and traffic shifts after a deploy is how outages and performance regressions get caught."
    },
    {
      "title": "Demos and product presentations on multi-vendor data",
      "body": "Designed a demonstration from threat detection through AI analysis and response to report generation using security event data from multiple vendors. Gave six product presentations to customers and partners in Korean and English, preparing the decks and handling the demos and Q&A."
    }
  ]
}
