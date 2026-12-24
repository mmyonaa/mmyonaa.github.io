// 콘텐츠 타입 정의 (언어 공통)

export interface Profile {
  name: string
  fullName: string // 히어로·About 상세에 쓰는 전체 이름 (언어별)
  role: string
  tagline: string
  taglineLines: string[] // 첫 화면에 쓰는 tagline 의 줄 나눔 — 이어 붙이면 tagline 과 같은 문장이다
  location: string
  email: string
  resumeUrl: string
}

export interface ContactItem {
  icon: string
  label: string
  value: string
  href: string
}

export interface AboutContent {
  paragraphs: string[]
}

export interface AboutPrinciple {
  title: string
  body: string
}

export interface AboutTimelineItem {
  period: string
  title: string
  body: string
  shortLabel?: string // 레인 차트 막대 이름 — 생략하면 title 을 쓴다
}

export interface AboutEducationItem {
  period: string
  school: string
  degree: string
  notes: string[]
  shortLabel?: string // 레인 차트 막대 이름 — 생략하면 school 을 쓴다
}

export interface AboutLanguageItem {
  name: string
  level: string
}

export interface AboutCertificationItem {
  name: string
  detail: string // 발급 기관 · 취득 시기
}

export interface AboutDetail {
  intro: string
  timelineNote: string // 레인 차트 캡션
  paragraphs: string[]
  principles: AboutPrinciple[]
  timeline: AboutTimelineItem[]
  activities: AboutTimelineItem[]
  education: AboutEducationItem[]
  certifications: AboutCertificationItem[]
  languages: AboutLanguageItem[]
}

export interface SkillGroup {
  category: string
  items: string[]
}

export interface ProjectTechNote {
  title: string
  body: string
}

// 'Part of the same system' 레이어 다이어그램 (시스템 단위로 shared.ts systemMaps 에 정의)
export interface SystemNode {
  id: string
  label: string
  sub?: string // 부제 (기술 스택 등)
  slug?: string // 포트폴리오 프로젝트 slug — 있으면 해당 상세 페이지로 링크
  layer: number // 층 인덱스 (SystemMap.layers 기준, 위 → 아래)
  x?: number // 가로 위치(%) 수동 지정 — 생략 시 층 내 균등 배치
}

export interface SystemEdge {
  from: string // SystemNode.id
  to: string // SystemNode.id
  label?: string // 엣지 중앙 라벨 (REST · SSE 등 프로토콜)
}

export interface SystemMap {
  layers: string[] // 층 라벨 (위 → 아래 순서)
  nodes: SystemNode[]
  edges: SystemEdge[]
}

// 랜딩 Works 패널의 움직이는 구성도 (프로젝트 slug 단위로 flows.ts 에 정의).
// 좌표는 size 로 정한 설계 칸 기준이고, 시각은 한 바퀴 5초를 기준으로 한 초다(재생 속도는 컴포넌트가 정한다).
export type FlowText = string | { ko: string; en: string }

export interface FlowNode {
  id: string
  label: FlowText
  sub?: string // 부제 (기술 스택 등)
  x: number // 중심
  y: number
  w: number
  h?: number // 생략하면 FlowSpec.nodeH
  current?: boolean // 이 프로젝트 자신
  dashed?: boolean // 조건부·백그라운드 단계
  lit?: [number, number][] // 켜지는 구간들
}

export interface FlowEdge {
  id: string
  from: string // FlowNode.id 또는 'screen'
  to: string
  dir: 'h' | 'v' // h: 오른쪽 변 → 왼쪽 변, v: 아랫변 → 윗변
  a?: number // 출발점을 변을 따라 옮기는 양
  b?: number // 도착점을 변을 따라 옮기는 양
  flow?: boolean // 늘 흐르는 점선을 겹쳐 그린다
}

export interface FlowPacket {
  edge: string // FlowEdge.id
  t: [number, number]
  reverse?: boolean
}

export interface FlowStep {
  t: [number, number]
  label: string
  caption: { ko: string; en: string }
}

export interface FlowTag {
  x: number
  y: number
  text: string
  align?: 'start' | 'middle' | 'end'
  gold?: boolean
}

export interface FlowSpec {
  size: [number, number]
  nodeH: number
  head: string // 왼쪽 위 한 줄
  note: FlowText // 오른쪽 위 한 줄
  screen?: { x: number; y: number; w: number; h: number; label: string } // 프로젝트 화면 한 장을 넣는 창틀 (중심 기준)
  tags?: FlowTag[]
  nodes: FlowNode[]
  edges: FlowEdge[]
  packets: FlowPacket[]
  steps: FlowStep[]
}

export interface Project {
  slug: string
  title: string
  period: string
  description: string
  tags: string[]
  highlights: string[]
  stats?: { value: string; label: string }[] // 확인된 운영 규모·개발 범위·개선 결과
  statsNote?: string // 수치의 출처·집계 기간·범위
  link: string
  company: string
  team?: string // '팀 · 내 역할' 한 줄 — 상세 헤드 meta. 확인된 사실만 쓴다
  status?: string // 운영/참여 상태 한 줄 — 모르면 비운다(추측 금지)
  live?: boolean // status 가 '현재 돌아가는 서비스' 를 뜻할 때만 true — 상태 점 색
  repo?: string
  apiDocs?: string // API 문서(Swagger 등) 링크 — 상세 페이지 Links 블록에 표시
  board?: string // GitHub Project 보드 링크 — 상세 페이지 Links 블록에 표시
  releases?: string // GitHub Releases 링크 — 상세 페이지 Links 블록에 표시. 버전은 여기서 늘 최신으로 보인다
  related?: { label: string; url: string }[] // 그 밖의 관련 링크 — 저장소가 비공개일 때 같은 방식을 쓴 공개 저장소 등. Links 블록에 표시
  images?: string[] // 상세 페이지 히어로에 슬라이드로 표시되는 스크린샷 경로
  themedImages?: boolean // images 가 다크 기본 + '-light' 변형 쌍으로 존재 — 사이트 테마에 맞춰 스왑
  localizedImages?: boolean // images 가 글자가 든 그림이라 영문 '-en' 변형이 함께 존재 — 로케일에 맞춰 스왑
  imageFrame?: 'kiosk' | 'tablet' | 'phone' // 스크린샷을 기기 목업 프레임으로 표시 (kiosk: 세로 9:16, tablet: 가로 16:9, phone: 세로 3:5)
  imageNote?: string // 슬라이더 아래 한 줄 캡션 — 화면 속 콘텐츠의 저작·기여 범위 명시용
  overview?: string[] // 상세 페이지 Overview 문단 (포트폴리오용 상세 설명)
  techNotes?: ProjectTechNote[] // 상세 페이지 Technical notes (기술 포인트/문제 해결)
  qa?: {
    stats: { value: string; label: string }[] // 요약 지표 (기기 수·케이스 수 등)
    findings?: { title: string; body: string; media?: string }[] // 대표 개선 사항 (media: 개선 동작 애니메이션 webp)
    note?: string // 원본 문서 비공개 등 부가 설명
  } // 'QA & Testing' 섹션 — 테스트 시트에서 추출한 지표·대표 이슈
  mediaNote?: string // 이미지 비공개 사유 (값이 있으면 이미지 자리에 '비공개' 플레이스홀더 표시)
  presentationImages?: string[] // 상세 하단 'Presentation' 갤러리 슬라이드 (16:9)
  presentationNote?: string // Presentation 섹션 설명 문구
  photos?: string[] // 'On-site' 현장 사진 갤러리 (기기 프레임 없이 원본 비율, 라이트박스)
  photosNote?: string[] // On-site 섹션 설명 문단(들)
  architectureImages?: string[] // 'Architecture' 섹션 다이어그램 이미지 경로 (다크 기본, '-light' 변형 지원)
  architectureCaptions?: string[] // 각 다이어그램 캡션 (images 와 같은 순서)
  architectureNotes?: string[] // 각 다이어그램 아래 설명 문단 (images 와 같은 순서)
  systemId?: string // 소속 시스템 (shared.ts systemMaps 키) — 'Part of the same system' 레이어 다이어그램 표시
  analysisPipeline?: boolean // 'Analysis pipeline' 라이브 다이어그램 섹션 표시 (siem-ai 전용)
  paymentFlow?: boolean // 'Subscription flow' 업/다운그레이드 플로우 다이어그램 표시 (apoc-payment 전용)
}

export interface Social {
  label: string
  url: string
}

export interface SiteContent {
  profile: Profile
  contacts: ContactItem[]
  about: AboutContent
  aboutDetail: AboutDetail
  skills: SkillGroup[]
  projects: Project[]
  socials: Social[]
}
