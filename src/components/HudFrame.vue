<script setup lang="ts">
// 계기판 틀 — 화면 가장자리의 괘선·십자선과 아래 판독값(서울 시각 · 커서 좌표 · 스크롤 진행률).
// 장식이라 보조 기술에는 숨기고 클릭도 받지 않는다. 넓은 화면에서만, 첫 화면을 지난 뒤에 보인다.
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { pastLanding } from '../landing'

const clock = ref('')
const cursor = ref('0000 X 0000 Y')
const scrolled = ref('000')
const pad = (n: number, len: number) => String(Math.max(0, Math.round(n))).padStart(len, '0')

const seoul = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Seoul', hour: '2-digit', minute: '2-digit', second: '2-digit' })
function tickClock() {
  clock.value = seoul.format(new Date())
}

let raf = 0
let mouse: MouseEvent | null = null
function flush() {
  raf = 0
  if (mouse) cursor.value = `${pad(mouse.clientX, 4)} X ${pad(mouse.clientY, 4)} Y`
  const max = document.documentElement.scrollHeight - window.innerHeight
  scrolled.value = pad(max > 0 ? (window.scrollY / max) * 100 : 0, 3)
}
function queue() {
  if (!raf) raf = requestAnimationFrame(flush)
}
function onMove(e: MouseEvent) {
  mouse = e
  queue()
}

let timer = 0
onMounted(() => {
  tickClock()
  flush()
  timer = window.setInterval(tickClock, 1000)
  window.addEventListener('mousemove', onMove, { passive: true })
  window.addEventListener('scroll', queue, { passive: true })
})
onBeforeUnmount(() => {
  window.clearInterval(timer)
  cancelAnimationFrame(raf)
  window.removeEventListener('mousemove', onMove)
  window.removeEventListener('scroll', queue)
})
</script>

<template>
  <div :class="['hud', { 'hud--on': pastLanding }]" aria-hidden="true">
    <i class="hud__v hud__v--l" />
    <i class="hud__v hud__v--r" />
    <i class="hud__h" />
    <i class="hud__x hud__x--l" />
    <i class="hud__x hud__x--r" />
    <div class="hud__read">
      <span>GMT+9 Seoul {{ clock }}</span>
      <span>{{ cursor }}</span>
      <span>Scroll {{ scrolled }}%</span>
    </div>
  </div>
</template>

<style scoped src="../styles/HudFrame.css"></style>
