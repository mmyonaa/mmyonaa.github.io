<script setup lang="ts">
// 전체 프로젝트 표 — 랜딩은 앞의 몇 개만 보여주고, 나머지는 여기서 한눈에 훑는다.
import { computed } from 'vue'
import { systemMaps } from '../content/shared'
import { projects } from '../data'
import { locale } from '../i18n'
import { theme } from '../theme'
import { splitTitle } from '../title'
import SystemGraph from './SystemGraph.vue'

const MAX_TAGS = 6

const t = computed(() =>
  locale.value === 'ko'
    ? { title: '전체 프로젝트', year: '연도', project: '프로젝트', team: '팀 · 역할', built: '기술', link: '링크', live: '운영 중', more: '개 더' }
    : { title: 'All projects', year: 'Year', project: 'Project', team: 'Team · Role', built: 'Built with', link: 'Link', live: 'Live', more: 'more' },
)

// 썸네일은 상세 슬라이더의 첫 장 — 테마별 캡처가 있으면 '-light' 변형으로 바꾼다 (ImageSlider 와 같은 규칙)
function thumbOf(src: string | undefined, themed?: boolean) {
  if (!src) return ''
  return themed && theme.value === 'light' ? src.replace(/(\.\w+)$/, '-light$1') : src
}

const rows = computed(() =>
  projects.value.map((p) => ({
    ...p,
    year: p.period.slice(0, 4),
    name: splitTitle(p.title),
    tags: p.tags.slice(0, MAX_TAGS),
    moreTags: Math.max(0, p.tags.length - MAX_TAGS),
    thumb: thumbOf(p.images?.[0], p.themedImages),
  })),
)
</script>

<template>
  <article class="archive">
    <div class="archive__wrap">
      <p class="eyebrow reveal">( Archive )</p>
      <h1 class="archive__title reveal">{{ t.title }}</h1>
      <p class="archive__count reveal">{{ String(rows.length).padStart(2, '0') }}</p>

      <div class="archive__scroll reveal">
        <table class="archive__table">
          <thead>
            <tr>
              <th scope="col">{{ t.year }}</th>
              <th scope="col">{{ t.project }}</th>
              <th scope="col">{{ t.team }}</th>
              <th scope="col">{{ t.built }}</th>
              <th scope="col">{{ t.link }}</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="r in rows" :key="r.slug">
              <td class="archive__year">{{ r.year }}</td>
              <td class="archive__name">
                <a class="archive__project" :href="`#/project/${r.slug}`">
                  <span class="archive__thumb" aria-hidden="true">
                    <img v-if="r.thumb" :src="r.thumb" alt="" width="112" height="70" loading="lazy" decoding="async" />
                    <!-- 화면을 공개할 수 없는 프로젝트는 글자 없는 구성도로 -->
                    <SystemGraph
                      v-else-if="r.systemId"
                      :map="systemMaps[r.systemId]"
                      :current-slug="r.slug"
                      preview
                      mini
                    />
                  </span>
                  <span class="archive__label">
                    <span class="archive__main">
                      <span v-if="r.live" class="archive__live" :title="t.live" />
                      {{ r.name.main }}
                    </span>
                    <span v-if="r.name.sub" class="archive__sub">{{ r.name.sub }}</span>
                  </span>
                </a>
              </td>
              <td class="archive__team">{{ r.team || '—' }}</td>
              <td class="archive__tags">
                <ul>
                  <li v-for="tag in r.tags" :key="tag">{{ tag }}</li>
                  <li v-if="r.moreTags" class="is-more">+{{ r.moreTags }} {{ t.more }}</li>
                </ul>
              </td>
              <td class="archive__links">
                <a v-if="r.link" :href="r.link" target="_blank" rel="noreferrer">Live ↗</a>
                <a v-if="r.repo" :href="r.repo" target="_blank" rel="noreferrer">GitHub ↗</a>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </article>
</template>

<style scoped src="../styles/Archive.css"></style>
