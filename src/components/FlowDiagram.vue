<script setup lang="ts">
// 움직이는 구성도 — 노드 사이로 점이 흐르고, 지나간 노드가 켜지고, 아래 설명이 단계에 맞춰 바뀐다.
// active 인 동안에만 돈다. 움직임을 줄이는 설정이면 첫 단계에서 멈춘 그림으로 둔다.
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import type { FlowSpec, FlowText } from '../content/types'
import { locale } from '../i18n'

// locked: 화면을 공개할 수 없는 프로젝트 — 머리줄에 표시한다
const props = defineProps<{ spec: FlowSpec; active: boolean; image?: string; locked?: boolean }>()

const CYCLE = 5 // 데이터의 시각 기준(초)
const LOOP_MS = 14000 // 실제로 한 바퀴 도는 시간 — 설명을 읽을 수 있는 속도

type Pt = [number, number]
type Box = { x: number; y: number; w: number; h: number }

const text = (t: FlowText) => (typeof t === 'string' ? t : t[locale.value])
const pct = (v: number, of: number) => `${((v / of) * 100).toFixed(3)}%`

const W = computed(() => props.spec.size[0])
const H = computed(() => props.spec.size[1])

const boxes = computed(() => {
  const m = new Map<string, Box>()
  props.spec.nodes.forEach((n) => m.set(n.id, { x: n.x, y: n.y, w: n.w, h: n.h ?? props.spec.nodeH }))
  if (props.spec.screen) m.set('screen', props.spec.screen)
  return m
})

const place = (b: Box) => ({
  left: pct(b.x - b.w / 2, W.value),
  top: pct(b.y - b.h / 2, H.value),
  width: pct(b.w, W.value),
  height: pct(b.h, H.value),
})

// 연결선은 3차 곡선 하나다. 점의 위치도 같은 네 점으로 계산한다.
const curves = computed(() => {
  const m = new Map<string, [Pt, Pt, Pt, Pt]>()
  for (const e of props.spec.edges) {
    const a = boxes.value.get(e.from)
    const b = boxes.value.get(e.to)
    if (!a || !b) continue
    if (e.dir === 'h') {
      const x1 = a.x + a.w / 2
      const y1 = a.y + (e.a ?? 0)
      const x2 = b.x - b.w / 2
      const y2 = b.y + (e.b ?? 0)
      const mx = (x1 + x2) / 2
      m.set(e.id, [[x1, y1], [mx, y1], [mx, y2], [x2, y2]])
    } else {
      const x1 = a.x + (e.a ?? 0)
      const y1 = a.y + a.h / 2
      const x2 = b.x + (e.b ?? 0)
      const y2 = b.y - b.h / 2
      const my = (y1 + y2) / 2
      m.set(e.id, [[x1, y1], [x1, my], [x2, my], [x2, y2]])
    }
  }
  return m
})

const paths = computed(() =>
  props.spec.edges.flatMap((e) => {
    const c = curves.value.get(e.id)
    if (!c) return []
    const [p0, p1, p2, p3] = c
    return [{ id: e.id, flow: !!e.flow, d: `M${p0[0]} ${p0[1]}C${p1[0]} ${p1[1]} ${p2[0]} ${p2[1]} ${p3[0]} ${p3[1]}` }]
  }),
)

function along(c: [Pt, Pt, Pt, Pt], u: number): Pt {
  const v = 1 - u
  const k0 = v * v * v
  const k1 = 3 * v * v * u
  const k2 = 3 * v * u * u
  const k3 = u * u * u
  return [k0 * c[0][0] + k1 * c[1][0] + k2 * c[2][0] + k3 * c[3][0], k0 * c[0][1] + k1 * c[1][1] + k2 * c[2][1] + k3 * c[3][1]]
}

const step = ref(0)
const lit = ref<boolean[]>([])
const dots = ref<HTMLElement[]>([])
const inRange = (t: number, [a, b]: [number, number]) => t >= a && t < b

function draw(t: number) {
  props.spec.packets.forEach((p, i) => {
    const el = dots.value[i]
    const c = curves.value.get(p.edge)
    if (!el || !c) return
    if (!inRange(t, p.t)) {
      el.style.opacity = '0'
      return
    }
    const u = (t - p.t[0]) / (p.t[1] - p.t[0])
    const [x, y] = along(c, p.reverse ? 1 - u : u)
    el.style.opacity = '1'
    el.style.left = pct(x, W.value)
    el.style.top = pct(y, H.value)
  })
  const next = props.spec.nodes.map((n) => !!n.lit?.some((r) => inRange(t, r)))
  if (next.some((v, i) => v !== lit.value[i])) lit.value = next
  const s = props.spec.steps.findIndex((x) => inRange(t, x.t))
  if (s >= 0 && s !== step.value) step.value = s
}

const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')
const still = ref(reduce.matches)
const playing = computed(() => props.active && !still.value)
let raf = 0
let last = 0
let elapsed = 0 // 멈췄다 다시 돌 때 이어서 가도록 흐른 시간을 따로 센다

function tick(now: number) {
  elapsed += Math.min(now - last, 100) // 탭이 가려졌다 돌아왔을 때 건너뛰지 않게
  last = now
  draw(((elapsed % LOOP_MS) / LOOP_MS) * CYCLE)
  raf = requestAnimationFrame(tick)
}

function sync() {
  cancelAnimationFrame(raf)
  raf = 0
  if (playing.value && document.visibilityState === 'visible') {
    last = performance.now()
    raf = requestAnimationFrame(tick)
  } else if (still.value) {
    elapsed = 0
    draw(-1) // 점은 감추고 노드는 꺼 둔 그림
    step.value = 0
  }
}

function onReduce() {
  still.value = reduce.matches
}

watch(playing, sync)
onMounted(() => {
  sync()
  document.addEventListener('visibilitychange', sync)
  reduce.addEventListener('change', onReduce)
})
onBeforeUnmount(() => {
  cancelAnimationFrame(raf)
  document.removeEventListener('visibilitychange', sync)
  reduce.removeEventListener('change', onReduce)
})

const current = computed(() => props.spec.steps[step.value])
// 그림 전체를 한 장의 이미지로 읽어 준다 — 단계 설명을 순서대로 잇는다
const summary = computed(() => props.spec.steps.map((s) => `${s.label}: ${s.caption[locale.value]}`).join(' / '))
</script>

<template>
  <figure :class="['flow', { 'is-playing': playing }]" role="img" :aria-label="summary">
    <div class="flow__head" aria-hidden="true">
      <span class="flow__live"><i />{{ spec.head }}</span>
      <span><template v-if="locked"><b class="flow__lock">Confidential</b> · </template>{{ text(spec.note) }}</span>
    </div>

    <div class="flow__scroll" aria-hidden="true">
      <div class="flow__canvas" :style="{ aspectRatio: `${W} / ${H}` }">
        <svg class="flow__edges" :viewBox="`0 0 ${W} ${H}`" preserveAspectRatio="none">
          <template v-for="p in paths" :key="p.id">
            <path class="flow__edge" :d="p.d" />
            <path v-if="p.flow" class="flow__stream" :d="p.d" />
          </template>
        </svg>

        <span
          v-for="(t, i) in spec.tags"
          :key="`t${i}`"
          :class="['flow__tag', `flow__tag--${t.align ?? 'start'}`, { 'is-gold': t.gold }]"
          :style="{ left: pct(t.x, W), top: pct(t.y, H) }"
        >{{ t.text }}</span>

        <div v-if="spec.screen" class="flow__screen" :style="place(spec.screen)">
          <span class="flow__screen-label">{{ spec.screen.label }}</span>
          <span class="flow__screen-bar"><i /><i /><i /></span>
          <img v-if="image" :src="image" alt="" loading="lazy" decoding="async" />
        </div>

        <div
          v-for="(n, i) in spec.nodes"
          :key="n.id"
          :class="['flow__node', { 'is-current': n.current, 'is-dashed': n.dashed, 'is-lit': lit[i] }]"
          :style="place(boxes.get(n.id)!)"
        >
          <span v-if="n.current" class="flow__this">THIS PROJECT</span>
          <b>{{ text(n.label) }}</b>
          <small v-if="n.sub">{{ n.sub }}</small>
        </div>

        <i v-for="(_, i) in spec.packets" :key="`p${i}`" :ref="(el) => { if (el) dots[i] = el as HTMLElement }" class="flow__dot" />
      </div>
    </div>

    <figcaption class="flow__cap" aria-hidden="true">
      <span class="flow__steps">
        <i v-for="(s, i) in spec.steps" :key="i" :class="{ 'is-on': i === step }" :style="{ flexGrow: s.t[1] - s.t[0] }" />
      </span>
      <span class="flow__step">{{ current.label }}</span>
      <span class="flow__text">{{ current.caption[locale] }}</span>
    </figcaption>
  </figure>
</template>

<style scoped src="../styles/FlowDiagram.css"></style>
