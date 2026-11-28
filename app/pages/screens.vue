<script setup lang="ts">
import { screenGroups, type Screen } from '~/data/screens'

const open = ref<Screen | null>(null)
onKeyStroke('Escape', () => { open.value = null })
</script>

<template>
  <article class="legal">
    <h1>Screens</h1>
    <p>Every view of StepDeq as it appears on the Stream Deck. Click a screenshot to enlarge it.</p>

    <section v-for="g in screenGroups" :key="g.name">
      <h2>{{ g.name }}</h2>
      <div class="grid">
        <figure v-for="s in g.screens" :key="s.file">
          <button type="button" :aria-label="`Enlarge: ${s.title}`" @click="open = s">
            <img :src="`/screens/${s.file}.webp`" :alt="s.title" loading="lazy">
          </button>
          <figcaption>
            <strong>{{ s.title }}</strong>
            <p v-if="s.how"><span>How to get there:</span> {{ s.how }}</p>
            <p v-if="s.what"><span>What it does:</span> {{ s.what }}</p>
          </figcaption>
        </figure>
      </div>
    </section>

    <div v-if="open" class="lightbox" role="dialog" aria-modal="true" :aria-label="open.title" @click="open = null">
      <img :src="`/screens/${open.file}.webp`" :alt="open.title">
    </div>
  </article>
</template>

<style scoped>
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 1.5rem;
}
figure { margin: 0; }
figure button {
  display: block;
  width: 100%;
  padding: 0;
  border: 1px solid #222;
  border-radius: 8px;
  background: none;
  cursor: zoom-in;
  overflow: hidden;
}
figure img { display: block; width: 100%; height: auto; }
figcaption { margin-top: 0.6rem; }
figcaption strong { color: #fff; font-size: 0.9rem; }
figcaption p { margin: 0.35rem 0 0; font-size: 0.8rem; line-height: 1.5; }
figcaption span { color: #ccc; }
.lightbox {
  position: fixed;
  inset: 0;
  z-index: 100;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1.5rem;
  background: rgba(0, 0, 0, 0.88);
  cursor: zoom-out;
}
.lightbox img { max-width: 100%; max-height: 100%; border-radius: 8px; }
</style>
