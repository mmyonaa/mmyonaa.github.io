<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import type { ComponentPublicInstance } from 'vue'
import { flows } from '../content/flows'
import { systemMaps } from '../content/shared'
import { featuredProjects, projects } from '../data'
import { locale } from '../i18n'
import { tints } from '../tints'
import { splitTitle } from '../title'
import FlowDiagram from './FlowDiagram.vue'
import ImageSlider from './ImageSlider.vue'
import SystemGraph from './SystemGraph.vue'

// 카드에 펼쳐 보이는 스택 수 — 나머지는 '+N' 으로 접고 상세에서 전부 본다
const MAX_TAGS = 5

const active = ref(0)
const panels = ref<HTMLElement[]>([])
let observer: IntersectionObserver | null = null

function setPanel(el: Element | ComponentPublicInstance | null, i: number) {
  if (el) panels.value[i] = el as HTMLElement
}

onMounted(() => {
  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          active.value = Number((e.target as HTMLElement).dataset.index)
        }
      })
    },
    // 화면 중앙의 얇은 밴드에 들어온 패널을 active 로 판정
    { rootMargin: '-45% 0px -45% 0px', threshold: 0 },
  )
  panels.value.forEach((el) => el && observer!.observe(el))
})
onBeforeUnmount(() => observer?.disconnect())

const total = computed(() => featuredProjects.value.length)
const allCount = computed(() => projects.value.length)

// 왼쪽 목록의 줄을 누르면 그 프로젝트의 패널로 간다
function goPanel(i: number) {
  const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  panels.value[i]?.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto', block: 'center' })
}
// 마지막 패널 뒤에 남은 수를 보여 줘, 랜딩의 몇 개가 전부로 읽히지 않게 한다
const moreCount = computed(() => allCount.value - total.value)
const t = computed(() =>
  locale.value === 'ko'
    ? { all: `전체 ${allCount.value}개 프로젝트 보기`, more: `나머지 ${moreCount.value}개 프로젝트 더 보기`, live: '운영 중' }
    : { all: `See all ${allCount.value} projects`, more: `See ${moreCount.value} more projects`, live: 'Live' },
)
</script>

<template>
  <section id="works" class="works">
    <div class="works__head reveal">
      <span class="eyebrow">( Selected )</span>
      <h2 class="works__title display">Works</h2>
      <a class="works__all" href="#/archive">{{ t.all }} <span aria-hidden="true">→</span></a>
    </div>

    <div class="works__body">
      <!-- 왼쪽 목록: 보고 있는 프로젝트만 펼치고 나머지는 흐리게 둔다 -->
      <aside class="rail">
        <div class="rail__sticky">
          <span class="eyebrow">Works — {{ String(total).padStart(2, '0') }}</span>
          <ol class="rail__list">
            <li v-for="(p, i) in featuredProjects" :key="p.slug" :class="['rail__item', { 'is-active': i === active }]">
              <button type="button" class="rail__head" :aria-current="i === active ? 'true' : undefined" @click="goPanel(i)">
                <small>{{ String(i + 1).padStart(2, '0') }}</small>
                <span>{{ splitTitle(p.title).main }}</span>
              </button>
              <div class="rail__body">
                <div :inert="i !== active">
                  <p v-if="splitTitle(p.title).sub" class="rail__sub">{{ splitTitle(p.title).sub }}</p>
                  <span class="rail__period">{{ p.period }}</span>
                  <a class="rail__link" :href="`#/project/${p.slug}`">View project <span aria-hidden="true">→</span></a>
                </div>
              </div>
            </li>
          </ol>
        </div>
      </aside>

      <div class="panels">
        <article
          v-for="(p, i) in featuredProjects"
          :key="p.slug"
          :ref="(el) => setPanel(el, i)"
          :data-index="i"
          :class="['panel', { 'is-active': i === active }]"
        >
          <!-- 좁은 화면에서는 왼쪽 고정 열이 없어 패널마다 제목을 단다 -->
          <a class="panel__title" :href="`#/project/${p.slug}`">
            <span class="panel__num">{{ String(i + 1).padStart(2, '0') }}</span>
            <span class="panel__title-main">{{ splitTitle(p.title).main }}</span>
            <span v-if="splitTitle(p.title).sub" class="panel__title-sub">{{ splitTitle(p.title).sub }}</span>
          </a>
          <!-- 구성도가 있는 프로젝트는 구성도가 대표 그림이다. 공개할 수 있는 화면은 그 안의 창틀에 한 장 넣는다 -->
          <a v-if="flows[p.slug]" class="panel__flow" :href="`#/project/${p.slug}`" :aria-label="p.title">
            <FlowDiagram :spec="flows[p.slug]" :active="i === active" :image="p.images?.[0]" :locked="!!p.mediaNote" />
          </a>
          <ImageSlider
            v-else-if="p.images?.length"
            class="panel__slider"
            :images="p.images.slice(0, 1)"
            :alt="p.title"
            :href="`#/project/${p.slug}`"
            :autoplay="i === active"
            :frame="p.imageFrame"
            :themed="p.themedImages"
          />
          <a
            v-else
            class="panel__mock"
            :class="{ 'has-graph': p.systemId }"
            :style="{ background: tints[i % tints.length] }"
            :href="`#/project/${p.slug}`"
            :aria-label="p.title"
          >
            <span class="panel__dots" aria-hidden="true"><i /><i /><i /></span>
            <span v-if="p.mediaNote" class="panel__lock" title="Confidential">
              <span aria-hidden="true">🔒</span> Confidential
            </span>
            <!-- 화면을 공개할 수 없는 프로젝트는 상세에 이미 공개된 시스템 구성도로 자리를 채운다 -->
            <span v-if="p.systemId" class="panel__graph" aria-hidden="true">
              <SystemGraph :map="systemMaps[p.systemId]" :current-slug="p.slug" preview />
            </span>
            <span v-else class="panel__ghost" aria-hidden="true">{{ p.title }}</span>
            <span class="panel__cta">View project ↗</span>
          </a>

          <p class="panel__period">
            {{ p.period }}
            <span v-if="p.live" class="panel__live"><i aria-hidden="true" />{{ t.live }}</span>
            <span v-if="p.team" class="panel__team">· {{ p.team }}</span>
          </p>
          <p class="panel__desc">{{ p.description }}</p>
          <p v-if="p.stats?.length" class="panel__stat">
            <strong>{{ p.stats[0].value }}</strong>
            <span>{{ p.stats[0].label }}</span>
          </p>
          <div class="panel__role">
            <span class="panel__role-label">Stack</span>
            <ul>
              <li v-for="tag in p.tags.slice(0, MAX_TAGS)" :key="tag">{{ tag }}</li>
              <li v-if="p.tags.length > MAX_TAGS" class="is-more">+{{ p.tags.length - MAX_TAGS }}</li>
            </ul>
          </div>
        </article>

        <a v-if="moreCount > 0" class="works__more" href="#/archive">
          {{ t.more }} <span aria-hidden="true">→</span>
        </a>
      </div>
    </div>
  </section>
</template>

<style scoped src="../styles/Works.css"></style>
