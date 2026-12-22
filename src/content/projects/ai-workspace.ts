import type { ProjectText } from '../shared'

export const ko: ProjectText = {
  stats: [
    { value: '120+', label: '커밋 · 3개월간 개선' },
    { value: '약 1/3', label: '쓰지 않는 도구를 끄면 줄어드는 세션 시작 토큰' },
    { value: '약 1/4', label: 'AI 세션 여러 개를 동시에 돌린 시간 · 이 저장소 기준' },
  ],
  statsNote: '커밋은 2026.11 기준 · 세션 시작 토큰은 항목별 추정치 · 병행 시간은 2026.10 측정',
  team: '1인 · 개인 작업 환경',
  status: '매일 사용 중',
  title: 'AI 작업 환경 · 반복 지시를 스킬과 규칙으로',
  description:
    'AI 코딩 도구(Claude Code)를 기본 설정으로 쓰지 않고, 반복해서 지시하던 절차와 규칙을 스킬과 공통 규칙으로 정리해 적은 지시와 적은 토큰으로 일하도록 맞춘 작업 환경입니다. 설계와 판단은 제가 맡고, AI가 만든 변경은 검토·검증한 뒤 반영합니다. 2026년 8월부터 매일 쓰면서 고치고 있습니다.',
  imageNote: '첫 장은 작업 기록 대시보드에서 이 작업 환경 저장소의 최근 30일 기록을 캡처한 것으로, 세션 제목과 실시간 명령은 흐리게 가렸습니다. 저장소가 비공개라 작업 흐름과 토큰 구성은 그림으로 옮겼습니다.',
  overview: [
    '업무와 개인 프로젝트에서 AI 코딩 도구를 매일 씁니다. 쓰다 보니 세 가지 비용이 보였습니다. 세션마다 같은 지시를 반복하고, 세션이 바뀌면 맥락을 다시 설명하고, 쓰지 않는 도구의 설명이 매번 컨텍스트를 차지했습니다. 이 셋을 줄이려고 작업 방식을 스킬과 규칙으로 옮기고, 세션이 시작할 때 드는 토큰을 재서 관리합니다.',
    '개인 설정과 업무 맥락이 섞여 있어 저장소는 비공개입니다. 같은 방식을 적용한 공개 저장소의 설정은 링크에서 볼 수 있습니다.',
  ],
  highlights: [
    '반복하던 절차를 스킬 10여 개로 정리하고, 반복된 교정은 모든 세션에 실리는 공통 규칙으로 올림',
    '세션 시작에 드는 토큰을 항목별로 재고, 한 파일에서 켜고 끄며 관리',
    '외부 사례 조사와 사용 기록을 근거로 3개월간 120회 이상 고치거나 걷어냄',
  ],
  techNotes: [
    {
      title: '반복 지시를 스킬로',
      body: '작업 사이클(계획 승인 → 구현 → 검증 → 커밋 확인), 릴리스, 세션 인계, 기획 같은 절차 10여 개를 스킬로 묶었습니다. 한 번 부르면 절차 전체가 적용됩니다. 긴 체크리스트는 참조 파일로 분리해 그 스킬이 쓰일 때만 읽힙니다.',
    },
    {
      title: 'AI에게 맡기는 범위',
      body: '구현은 AI에게 맡기되, 되돌리기 어려운 일은 제가 정합니다. 브랜치 생성·커밋·푸시·머지·배포는 승인을 받은 뒤에만 하고, 구현 뒤에는 타입 검사·빌드 같은 검증을 건너뛰지 않습니다. 릴리스 때 버전·변경 기록·태그가 서로 어긋나면 훅이 그 단계에서 멈춰 세웁니다.',
    },
    {
      title: '한 번 교정하면 다음 세션에도',
      body: '한 저장소에서 나온 교정은 그 저장소의 메모에 둡니다. 같은 교정이 두 저장소 이상에서 나오면 모든 세션 시작에 실리는 공통 규칙으로 올립니다. 세션을 마칠 때 인계 문서를 남겨 다음 세션이 맥락 설명 없이 이어받습니다.',
    },
    {
      title: '세션 시작 토큰 관리',
      body: '세션이 시작할 때 도구와 스킬 설명이 차지하는 토큰을 항목별로 쟀습니다. 약 7천 토큰 중 절반 이상이 MCP 도구 설명이었습니다. 그날 쓰지 않는 세 가지만 꺼도 약 3분의 1이 줄어, 모든 항목을 한 파일에서 켜고 끄게 했습니다. 대량 검색은 보조 에이전트에 맡겨 본 대화의 컨텍스트를 아낍니다.',
    },
    {
      title: '여러 AI 세션을 동시에',
      body: '한 저장소에서 AI 세션 여러 개를 동시에 돌릴 때가 많습니다. 서로의 작업을 덮어쓰지 않도록 세션끼리 맡을 파일과 범위를 먼저 주고받고, 다른 세션이 보낸 보고는 그대로 믿지 않고 저장소 상태로 다시 확인한 뒤 진행합니다.',
    },
    {
      title: '기록을 보고 판단한다',
      body: '모든 세션의 기록을 읽어 프로젝트·세션별 도구 호출, 토큰, 시간을 한 화면에 모으는 로컬 대시보드를 만들었습니다. 한 세션에서 같은 파일을 여러 번 다시 읽은 호출도 따로 세어 컨텍스트를 낭비하는 습관을 찾습니다. 두 달간 쓴 기록이 한 건도 없던 메모리 MCP를 끈 것처럼, 무엇을 끄고 남길지는 감이 아니라 사용 기록으로 정합니다.',
    },
    {
      title: '조사하고, 쓰면서 고친다',
      body: '외부 방법론과 다른 에이전트 도구를 조사해 반영할 것을 골랐습니다. 두 번 모두 새 스킬을 만들지 않고 기존 스킬을 보강하는 쪽으로 정했습니다. 쓰면서 예상과 달랐던 일은 기록해 두고 다음 수정의 근거로 씁니다.',
    },
  ],
}

export const en: ProjectText = {
  stats: [
    { value: '120+', label: 'Commits · three months of refinement' },
    { value: '~1/3', label: 'Session-start tokens saved by switching off unused tools' },
    { value: '~1/4', label: 'Time spent running parallel AI sessions' },
  ],
  statsNote: 'Commits as of Nov 2026 · session-start tokens are per-item estimates · parallel time measured Oct 2026 in this environment’s own repository',
  team: 'Solo · personal working environment',
  status: 'In daily use',
  title: 'AI Working Environment · Repeated Instructions as Skills and Rules',
  description:
    'Rather than using an AI coding tool (Claude Code) with its defaults, I turned the procedures and rules I kept repeating into skills and shared rules, so the work takes fewer instructions and fewer tokens. I own the design and the decisions; changes the AI makes are reviewed and verified before they go in. In daily use and under revision since August 2026.',
  imageNote: 'The first image is a screenshot of the activity dashboard showing this environment’s own repository over the last 30 days, with session titles and live commands blurred. The repository is private, so the work cycle and token breakdown are shown as diagrams.',
  overview: [
    'I use an AI coding tool every day, at work and on personal projects. Three costs became visible along the way: repeating the same instructions in every session, re-explaining context whenever a session changed, and descriptions of tools I was not using taking up context every time. To cut all three, I moved my working method into skills and rules, and I measure and manage the tokens a session spends at startup.',
    'The repository mixes personal settings with work context, so it stays private. The links show the settings of public repositories that follow the same approach.',
  ],
  highlights: [
    'Packaged a dozen recurring procedures as skills, and promoted repeated corrections into shared rules loaded in every session',
    'Measured session-start tokens item by item and manage them from one on/off file',
    'Revised or removed things 120+ times over three months, based on outside research and usage records',
  ],
  techNotes: [
    {
      title: 'Repeated instructions become skills',
      body: 'A dozen procedures — the work cycle (plan approval → implementation → verification → commit confirmation), releases, session handoff, planning — are packaged as skills. Calling one applies the whole procedure. Long checklists live in reference files that are read only when that skill is used.',
    },
    {
      title: 'What the AI is trusted with',
      body: 'Implementation goes to the AI; anything hard to undo stays my call. Creating branches, committing, pushing, merging and deploying happen only after approval, and verification such as type checks and builds is never skipped after implementation. At release time, a hook stops the step if the version, changelog and tag disagree.',
    },
    {
      title: 'Correct once, keep it across sessions',
      body: 'A correction that comes up in one repository stays in that repository’s notes. When the same correction shows up in two or more repositories, it is promoted to a shared rule loaded at the start of every session. At the end of a session I leave a handoff document, so the next session picks up without the context being explained again.',
    },
    {
      title: 'Managing session-start tokens',
      body: 'I measured, item by item, the tokens that tool and skill descriptions take when a session starts. Of roughly 7,000 tokens, more than half were MCP tool descriptions. Switching off just three tools I do not need on a given day removes about a third, so every item can be toggled from a single file. Large searches go to a helper agent, which keeps the main conversation’s context free.',
    },
    {
      title: 'Several AI sessions at once',
      body: 'I often run several AI sessions in the same repository at the same time. So that none overwrites another’s work, the sessions first exchange which files and scope each will take, and a report from another session is checked against the repository’s actual state before work continues.',
    },
    {
      title: 'Deciding from the record',
      body: 'I built a local dashboard that reads the records of every session and gathers tool calls, tokens and time per project and per session on one screen. It also counts calls that reread the same file several times within one session, to find habits that waste context. What to switch off and what to keep is decided from usage records, not hunches — a memory MCP with no recorded use in two months was turned off that way.',
    },
    {
      title: 'Research, then revise through use',
      body: 'I studied outside methods and another agent tool and picked what to adopt. Both times the decision was to strengthen existing skills rather than add new ones. Whatever turned out differently from what I expected gets recorded and becomes the basis for the next revision.',
    },
  ],
}
