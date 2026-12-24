<script setup lang="ts">
// 첫 화면. 넓은 화면에서는 스크롤하는 동안 화면에 붙어 있고, 원이 커져 화면을 덮은 뒤
// 가운데부터 뚫리며 아래 섹션이 드러난다. 좁은 화면이거나 움직임을 줄이는 설정이면 평범한 한 장이다.
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { BLOG_URL } from '../content/shared'
import { featuredProjects, profile } from '../data'
import { LOCALES, locale, toggleLocale } from '../i18n'
import { bootDone, pastLanding } from '../landing'
import { splitTitle } from '../title'

const LETTERS = 'PORTFOLIO'.split('')

const rows = computed(() =>
  featuredProjects.value.map((p) => ({ slug: p.slug, name: splitTitle(p.title).main, period: p.period })),
)
const otherLocale = computed(() => LOCALES.find((l) => l.value !== locale.value)!)

const root = ref<HTMLElement | null>(null)
const pin = ref<HTMLElement | null>(null)
const disc = ref<HTMLElement | null>(null)
const scrub = ref(false) // 스크롤에 묶인 전환을 쓰는지
const leaving = ref(false) // 글자와 목록이 빠진 뒤 — 클릭과 포커스를 받지 않는다
const open = ref(false) // 구멍이 화면을 다 열었다
const go = ref(false) // 등장 움직임 재생

const wide = window.matchMedia('(min-width: 900px)')
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')
const clamp = (v: number) => Math.min(1, Math.max(0, v))
const inOutCubic = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2)

let run = 1 // 붙어 있는 동안의 스크롤 거리(px)
let reach = 0 // 원의 중심에서 가장 먼 화면 모서리까지(px)
let radius = 1 // 원의 반지름(px)
let raf = 0

function measure() {
  scrub.value = wide.matches && !reduce.matches
  const el = pin.value
  const d = disc.value
  if (!root.value || !el || !d) return
  run = Math.max(1, root.value.offsetHeight - el.offsetHeight)
  // 원은 중심을 기준으로 커지므로 배율이 걸려 있어도 중심은 그대로다
  const pr = el.getBoundingClientRect()
  const dr = d.getBoundingClientRect()
  const cx = dr.left + dr.width / 2 - pr.left
  const cy = dr.top + dr.height / 2 - pr.top
  radius = d.offsetWidth / 2
  reach = Math.hypot(Math.max(cx, pr.width - cx), Math.max(cy, pr.height - cy))
  el.style.setProperty('--cx', `${cx.toFixed(1)}px`)
  el.style.setProperty('--cy', `${cy.toFixed(1)}px`)
  update()
}

function update() {
  raf = 0
  const el = pin.value
  if (!root.value || !el) return
  const top = -root.value.getBoundingClientRect().top
  if (!scrub.value) {
    el.style.removeProperty('--p')
    el.style.removeProperty('--disc')
    el.style.removeProperty('--hole')
    leaving.value = false
    open.value = false
    pastLanding.value = top > root.value.offsetHeight * 0.6
    return
  }
  const p = clamp(top / run)
  const grow = inOutCubic(clamp((p - 0.05) / 0.5))
  const hole = inOutCubic(clamp((p - 0.14) / 0.52))
  el.style.setProperty('--p', p.toFixed(4))
  el.style.setProperty('--disc', (1 + ((reach * 1.03) / radius - 1) * grow).toFixed(4))
  el.style.setProperty('--hole', `${(reach * 1.03 * hole).toFixed(1)}px`)
  leaving.value = p > 0.18
  open.value = hole >= 1
  pastLanding.value = p > 0.6
}

function onScroll() {
  if (!raf) raf = requestAnimationFrame(update)
}

watch(
  bootDone,
  (done) => {
    if (done) go.value = true
  },
  { immediate: true },
)

onMounted(() => {
  measure()
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', measure)
  wide.addEventListener('change', measure)
  reduce.addEventListener('change', measure)
  // 서체가 늦게 도착하면 글자 폭이 달라져 원의 자리가 바뀔 수 있다
  document.fonts?.ready.then(measure)
})
onBeforeUnmount(() => {
  cancelAnimationFrame(raf)
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('resize', measure)
  wide.removeEventListener('change', measure)
  reduce.removeEventListener('change', measure)
  pastLanding.value = true
})
</script>

<template>
  <section id="top" ref="root" :class="['hero', { 'is-scrub': scrub, 'is-go': go }]">
    <div ref="pin" class="hero__pin">
      <div :class="['hero__sheet', { 'is-open': open }]" :inert="leaving">
        <span ref="disc" class="hero__disc" aria-hidden="true" />

        <h1 class="hero__title" aria-label="PORTFOLIO">
          <span v-for="(c, k) in LETTERS" :key="k" class="hero__ch" aria-hidden="true">
            <i :style="{ animationDelay: `${k * 50}ms` }"><b :style="{ '--k': k }">{{ c }}</b></i>
          </span>
        </h1>

        <p class="hero__tag">
          <span v-for="(line, k) in profile.taglineLines" :key="k">
            <i :style="{ animationDelay: `${350 + k * 90}ms` }">{{ line }}</i>
          </span>
        </p>

        <nav class="hero__list" aria-label="Selected works">
          <a v-for="(r, k) in rows" :key="r.slug" class="hero__row" :href="`#/project/${r.slug}`" :style="{ '--k': k }">
            <small>{{ String(k + 1).padStart(2, '0') }}</small>
            <span>{{ r.name }}</span>
            <small>{{ r.period }}</small>
          </a>
        </nav>

        <div class="hero__foot">
          <span class="hero__who">{{ profile.name.toLowerCase() }} — {{ profile.role }} · {{ profile.location }}</span>
          <a class="hero__scroll" href="#works">Scroll <span aria-hidden="true">↓</span></a>
          <nav class="hero__nav" aria-label="Site">
            <a href="#/about">About</a>
            <a href="#works">Works</a>
            <a :href="BLOG_URL" target="_blank" rel="noreferrer">Blog <span aria-hidden="true">↗</span></a>
            <a href="#contact">Contact</a>
            <a v-if="profile.resumeUrl" :href="profile.resumeUrl" target="_blank" rel="noreferrer" download>
              Resume <span aria-hidden="true">↓</span>
            </a>
            <button type="button" :lang="otherLocale.value" :aria-label="otherLocale.label" @click="toggleLocale">
              {{ otherLocale.short }}
            </button>
          </nav>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped src="../styles/Hero.css"></style>
