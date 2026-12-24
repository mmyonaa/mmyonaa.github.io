<script setup lang="ts">
import { about, skills } from '../data'
</script>

<template>
  <section id="about" class="about">
    <div class="about__head reveal">
      <span class="eyebrow">( About me )</span>
      <h2 class="display">About</h2>
      <a class="about__more" href="#/about">More about me <span aria-hidden="true">→</span></a>
    </div>
    <div class="about__body">
      <p class="about__lead reveal">{{ about.paragraphs[0] }}</p>
      <div class="about__side">
        <p class="about__sub reveal">{{ about.paragraphs[1] }}</p>
        <!-- 기술은 분류별 한 줄씩 — 한 덩어리 칩으로 늘어놓으면 핵심이 묻힌다 -->
        <dl class="about__skills reveal">
          <div v-for="g in skills" :key="g.category" class="about__skill-row">
            <dt>{{ g.category }}</dt>
            <dd>
              <ul>
                <li v-for="s in g.items" :key="s">{{ s }}</li>
              </ul>
            </dd>
          </div>
        </dl>
      </div>
    </div>
  </section>
</template>

<style scoped src="../styles/About.css"></style>
