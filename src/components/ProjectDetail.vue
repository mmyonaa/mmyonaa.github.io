<script setup lang="ts">
import { computed } from 'vue'
import { projects, type Project } from '../data'
import { systemMaps } from '../content/shared'
import { imageDims } from '../content/image-dims'
import ImageSlider from './ImageSlider.vue'
import SystemGraph from './SystemGraph.vue'
import AnalysisPipeline from './AnalysisPipeline.vue'
import PaymentFlow from './PaymentFlow.vue'
import { tints } from '../tints'
import { theme } from '../theme'
import { splitTitle } from '../title'
import { locale } from '../i18n'
import { openLightbox } from '../lightbox'

// back: 돌아갈 목록의 해시 (랜딩 '#/' · 전체 프로젝트 '#/archive')
const props = defineProps<{ project: Project; back: string }>()

// 글자가 든 그림(localizedImages)은 영문 로케일에서 '-en' 변형을 쓴다 — 테마 변형은 슬라이더가 그 뒤에 붙인다
const images = computed(() => {
  const list = props.project.images ?? []
  return props.project.localizedImages && locale.value === 'en'
    ? list.map((src) => src.replace(/(\.\w+)$/, '-en$1'))
    : list
})

// 다이어그램: base = 한국어·다크. 영어면 '-en', 라이트 테마면 '-light' 변형 사용
function archSrc(src: string) {
  const m = src.match(/^(.*)(\.\w+)$/)
  if (!m) return src
  let s = m[1]
  if (locale.value === 'en') s += '-en'
  if (theme.value === 'light') s += '-light'
  return s + m[2]
}

// 라이트박스는 다크 변형으로 열되 언어는 현재 로케일에 맞춤
function archLightboxSrc(src: string) {
  return locale.value === 'en' ? src.replace(/(\.\w+)$/, '-en$1') : src
}

// 고유 크기 — 로딩 중 자리를 미리 잡아 레이아웃이 밀리지 않게 한다 (변형 파일은 원본과 같은 크기)
function dims(src: string) {
  const d = imageDims[src] ?? imageDims[src.replace(/-(en|light|en-light)(\.\w+)$/, '$2')]
  return d ? { width: d[0], height: d[1] } : {}
}

const idx = computed(() => projects.value.findIndex((p) => p.slug === props.project.slug))
const next = computed(() => projects.value[(idx.value + 1) % projects.value.length])
const tint = computed(() => tints.value[idx.value % tints.value.length])
const num = computed(() => String(idx.value + 1).padStart(2, '0'))
const totalLabel = computed(() => String(projects.value.length).padStart(2, '0'))
const hasLinks = computed(
  () =>
    !!(
      props.project.link ||
      props.project.repo ||
      props.project.apiDocs ||
      props.project.board ||
      props.project.releases ||
      props.project.related?.length
    ),
)

// 세로로 긴 기기 목업(키오스크·폰)은 좌측 미디어만으로도 우측 본문만큼 길다.
// 이 경우 Stack·Links 를 좌측에 더하면 반대로 좌측이 넘치므로 우측 본문 아래로 되돌린다.
const title = computed(() => splitTitle(props.project.title))

const tallFrame = computed(() => props.project.imageFrame === 'kiosk' || props.project.imageFrame === 'phone')

// 함께 이루는 시스템의 레이어 다이어그램 (systemMaps 에 시스템 단위로 정의)
const systemMap = computed(() =>
  props.project.systemId ? systemMaps[props.project.systemId] : undefined,
)
</script>

<template>
  <article class="detail">
    <div class="detail__wrap">
      <header class="detail__head">
        <a class="detail__back" :href="back">← {{ back === '#/archive' ? 'All projects' : 'Back to index' }}</a>
        <p class="eyebrow reveal">( Project {{ num }} / {{ totalLabel }} )</p>
        <h1 class="detail__title reveal">
          <span class="detail__title-main">{{ title.main }}</span>
          <span v-if="title.sub" class="detail__title-sub">{{ title.sub }}</span>
        </h1>
        <dl class="detail__facts reveal">
          <div class="fact">
            <dt class="fact__key">Period</dt>
            <dd class="fact__val fact__val--period">{{ project.period }}</dd>
          </div>
          <div v-if="project.team" class="fact">
            <dt class="fact__key">Team</dt>
            <dd class="fact__val">{{ project.team }}</dd>
          </div>
          <div v-if="project.status" class="fact">
            <dt class="fact__key">Status</dt>
            <dd class="fact__val">
              <span class="fact__dot" :class="{ 'fact__dot--live': project.live }" aria-hidden="true" />
              {{ project.status }}
            </dd>
          </div>
        </dl>
      </header>

      <div class="detail__layout" :class="{ 'detail__layout--tall': tallFrame }">
        <div class="detail__rail">
          <div class="detail__media reveal">
            <ImageSlider
              v-if="images.length"
              :images="images"
              :alt="project.title"
              :frame="project.imageFrame"
              :tall="!!project.imageFrame"
              :themed="project.themedImages"
              zoomable
              eager
            />
            <p v-if="images.length && project.imageNote" class="detail__media-note reveal">
              {{ project.imageNote }}
            </p>
            <div
              v-if="!images.length"
              class="detail__hero"
              :class="{ 'detail__hero--locked': project.mediaNote }"
              :style="{ background: tint }"
            >
              <span class="panel__dots" aria-hidden="true"><i /><i /><i /></span>
              <template v-if="project.mediaNote">
                <span class="lockcard__icon" aria-hidden="true">🔒</span>
                <span class="lockcard__label">Confidential</span>
                <p class="lockcard__note">{{ project.mediaNote }}</p>
              </template>
              <span v-else class="detail__hero-ghost">{{ project.title }}</span>
            </div>
          </div>

          <div class="detail__meta reveal">
            <div class="meta__block">
              <span class="meta__label">Stack</span>
              <ul class="meta__stack">
                <li v-for="t in project.tags" :key="t">{{ t }}</li>
              </ul>
            </div>
            <div v-if="hasLinks" class="meta__block">
              <span class="meta__label">Links</span>
              <div class="meta__links">
                <a v-if="project.link" :href="project.link" target="_blank" rel="noreferrer">Live demo ↗</a>
                <a v-if="project.repo" :href="project.repo" target="_blank" rel="noreferrer">GitHub ↗</a>
                <a v-if="project.apiDocs" :href="project.apiDocs" target="_blank" rel="noreferrer">API Docs ↗</a>
                <a v-if="project.board" :href="project.board" target="_blank" rel="noreferrer">Project board ↗</a>
                <a v-if="project.releases" :href="project.releases" target="_blank" rel="noreferrer">Releases ↗</a>
                <a v-for="r in project.related" :key="r.url" :href="r.url" target="_blank" rel="noreferrer">
                  {{ r.label }} ↗
                </a>
              </div>
            </div>
          </div>
        </div>

        <div class="detail__info">
          <p class="detail__desc reveal">{{ project.description }}</p>

          <ul class="detail__points reveal">
            <li v-for="(h, i) in project.highlights" :key="i">
              <span class="detail__points-num">{{ String(i + 1).padStart(2, '0') }}</span>
              {{ h }}
            </li>
          </ul>

        </div>
      </div>

      <section v-if="project.overview?.length" class="detail__section">
        <h2 class="detail__section-title reveal">Overview</h2>
        <div class="detail__overview">
          <p v-for="(p, i) in project.overview" :key="i" class="reveal">{{ p }}</p>
        </div>
      </section>

      <section v-if="project.stats?.length" class="detail__section">
        <h2 class="detail__section-title reveal">{{ locale === 'ko' ? '주요 지표' : 'Key metrics' }}</h2>
        <div class="detail__qa-stats reveal">
          <div v-for="s in project.stats" :key="s.label" class="qa-stat">
            <span class="qa-stat__value">{{ s.value }}</span>
            <span class="qa-stat__label">{{ s.label }}</span>
          </div>
        </div>
        <p v-if="project.statsNote" class="detail__qa-note reveal">{{ project.statsNote }}</p>
      </section>

      <section v-if="project.techNotes?.length" class="detail__section">
        <h2 class="detail__section-title reveal">Technical notes</h2>
        <ul class="detail__notes">
          <li v-for="(n, i) in project.techNotes" :key="i" class="note reveal">
            <span class="note__num">{{ String(i + 1).padStart(2, '0') }}</span>
            <div class="note__body">
              <h3 class="note__title">{{ n.title }}</h3>
              <p class="note__text">{{ n.body }}</p>
            </div>
          </li>
        </ul>
      </section>

      <section v-if="project.qa" class="detail__section">
        <h2 class="detail__section-title reveal">QA & Testing</h2>
        <div class="detail__qa-stats reveal">
          <div v-for="s in project.qa.stats" :key="s.label" class="qa-stat">
            <span class="qa-stat__value">{{ s.value }}</span>
            <span class="qa-stat__label">{{ s.label }}</span>
          </div>
        </div>
        <ul v-if="project.qa.findings?.length" class="detail__notes reveal">
          <li v-for="(n, i) in project.qa.findings" :key="i" class="note">
            <span class="note__num">{{ String(i + 1).padStart(2, '0') }}</span>
            <div class="note__body">
              <h3 class="note__title">{{ n.title }}</h3>
              <p class="note__text">{{ n.body }}</p>
              <button
                v-if="n.media"
                type="button"
                class="zoom"
                :aria-label="`${n.title} — 확대 보기`"
                @click="openLightbox(n.media, n.title)"
              >
                <img
                  class="note__media"
                  :src="n.media"
                  :alt="`${n.title} — 개선 후 동작`"
                  v-bind="dims(n.media)"
                  loading="lazy"
                  decoding="async"
                />
              </button>
            </div>
          </li>
        </ul>
        <p v-if="project.qa.note" class="detail__qa-note reveal">{{ project.qa.note }}</p>
      </section>

      <section v-if="project.analysisPipeline" class="detail__section">
        <h2 class="detail__section-title reveal">Analysis pipeline</h2>
        <div class="detail__pipeline reveal">
          <AnalysisPipeline />
        </div>
      </section>

      <section v-if="project.paymentFlow" class="detail__section">
        <h2 class="detail__section-title reveal">Subscription flow</h2>
        <div class="detail__pipeline reveal">
          <PaymentFlow />
        </div>
      </section>

      <section v-if="project.architectureImages?.length" class="detail__section">
        <h2 class="detail__section-title reveal">Architecture</h2>
        <div class="detail__arch">
          <figure v-for="(src, i) in project.architectureImages" :key="src" class="arch reveal">
            <button
              type="button"
              class="zoom"
              :aria-label="`${project.architectureCaptions?.[i] || project.title} — 확대 보기`"
              @click="openLightbox(archLightboxSrc(src), project.architectureCaptions?.[i] || '')"
            >
              <img
                :src="archSrc(src)"
                :alt="project.architectureCaptions?.[i] || `${project.title} 아키텍처 ${i + 1}`"
                v-bind="dims(src)"
                loading="lazy"
                decoding="async"
              />
            </button>
            <figcaption v-if="project.architectureCaptions?.[i]">
              {{ project.architectureCaptions[i] }}
            </figcaption>
            <p v-if="project.architectureNotes?.[i]" class="arch__note">
              {{ project.architectureNotes[i] }}
            </p>
          </figure>
        </div>
      </section>

      <section v-if="project.photos?.length" class="detail__section">
        <h2 class="detail__section-title reveal">On-site</h2>
        <div class="detail__photos reveal">
          <figure v-for="(src, i) in project.photos" :key="src" class="photo">
            <button
              type="button"
              class="zoom"
              :aria-label="`${project.title} 현장 ${i + 1} — 확대 보기`"
              @click="openLightbox(src, project.photosNote?.[0] || '')"
            >
              <img
                :src="src"
                :alt="`${project.title} 현장 ${i + 1}`"
                v-bind="dims(src)"
                loading="lazy"
                decoding="async"
              />
            </button>
          </figure>
          <div v-if="project.photosNote?.length" class="detail__photos-info">
            <p v-for="(p, i) in project.photosNote" :key="i" class="detail__photos-note">{{ p }}</p>
          </div>
        </div>
      </section>

      <section v-if="project.presentationImages?.length" class="detail__section">
        <h2 class="detail__section-title reveal">Presentation</h2>
        <div class="detail__pres">
          <ImageSlider
            class="detail__deck reveal"
            :images="project.presentationImages"
            :alt="`${project.title} 발표 자료`"
            :autoplay="false"
            wide
            zoomable
          />
          <p v-if="project.presentationNote" class="detail__pres-note reveal">
            {{ project.presentationNote }}
          </p>
        </div>
      </section>

      <section v-if="systemMap" class="detail__section">
        <h2 class="detail__section-title reveal">Part of the same system</h2>
        <div class="detail__sysgraph reveal">
          <SystemGraph :map="systemMap" :current-slug="project.slug" />
        </div>
      </section>

      <a class="detail__next reveal" :href="`#/project/${next.slug}`">
        <span class="eyebrow">Next project →</span>
        <span class="detail__next-title">{{ next.title }}</span>
      </a>
    </div>
  </article>
</template>

<style scoped src="../styles/ProjectDetail.css"></style>
