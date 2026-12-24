// 첫 화면(밝은 랜딩)과 나머지 화면 사이의 공유 상태.
import { ref } from 'vue'

// 첫 화면을 지났는지 — 헤더와 계기판 틀은 이 값이 참일 때만 보인다.
// 첫 화면이 없는 페이지(상세·About·전체 목록)에서는 늘 참이다.
export const pastLanding = ref(true)

// 부팅 인트로가 걷혔는지 — 첫 화면의 등장 움직임은 그 뒤에 시작한다.
export const bootDone = ref(false)
