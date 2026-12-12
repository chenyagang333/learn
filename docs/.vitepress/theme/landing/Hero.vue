<script setup lang="ts">
import { ref } from 'vue'
import { withBase } from 'vitepress'
import type { HomeLocaleContent } from '../../../_data/home'

defineProps<{
  content: HomeLocaleContent
}>()

const searchQuery = ref('')
const bgLoaded = ref(false)

function openSearch() {
  const btn = document.querySelector<HTMLButtonElement>('.VPNavBarSearch button')
  if (!btn) return
  btn.click()

  const query = searchQuery.value.trim()
  if (!query) return

  let attempts = 0
  const fillInput = () => {
    const input = document.querySelector<HTMLInputElement>('#localsearch-input')
    if (input) {
      input.value = query
      input.dispatchEvent(new Event('input', { bubbles: true }))
      input.focus()
    } else if (attempts < 15) {
      attempts += 1
      requestAnimationFrame(fillInput)
    }
  }
  requestAnimationFrame(fillInput)
}
</script>

<template>
  <section class="learn-hero">
    <div class="learn-hero-ambient" :class="{ 'is-ready': bgLoaded }" aria-hidden="true">
      <img
        :src="withBase('/logo.webp')"
        alt=""
        loading="lazy"
        decoding="async"
        class="learn-hero-ambient-img"
        @load="bgLoaded = true"
      />
      <div class="learn-hero-ambient-scrim" />
    </div>

    <div class="learn-hero-inner">
      <h1 class="learn-hero-title">{{ content.heroTitle }}</h1>
      <p class="learn-hero-subtitle">{{ content.heroSubtitle }}</p>
      <form class="learn-search-form" @submit.prevent="openSearch">
        <div class="learn-search-input-wrap">
          <input
            v-model="searchQuery"
            type="search"
            class="learn-search-input"
            :placeholder="content.searchPlaceholder"
            :aria-label="content.searchPlaceholder"
          />
        </div>
        <button type="submit" class="learn-primary-btn">
          <span class="vpi-search" aria-hidden="true" />
          <span>{{ content.searchButton }}</span>
        </button>
      </form>
    </div>
  </section>
</template>

<style scoped>
.learn-hero {
  position: relative;
  overflow: hidden;
  background: var(--learn-hero-bg);
  border-bottom: 1px solid var(--learn-card-border);
  padding: 48px 24px;
}

@media (min-width: 768px) {
  .learn-hero {
    padding: 56px 24px;
  }
}

.learn-hero-ambient {
  position: absolute;
  inset: -40px;
  z-index: 0;
  opacity: 0;
  transition: opacity 0.45s ease;
  pointer-events: none;
}

.learn-hero-ambient.is-ready {
  opacity: 1;
}

.learn-hero-ambient-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  filter: blur(60px) saturate(1.8);
  transform: scale(1.3);
  opacity: 0.34;
}

:global(.dark) .learn-hero-ambient-img {
  opacity: 0.22;
}

.learn-hero-ambient-scrim {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    180deg,
    rgba(255, 255, 255, 0.52) 0%,
    rgba(255, 255, 255, 0.7) 75%,
    var(--vp-c-bg) 100%
  );
  backdrop-filter: blur(22px);
  -webkit-backdrop-filter: blur(22px);
}

:global(.dark) .learn-hero-ambient-scrim {
  background: linear-gradient(
    180deg,
    transparent 0%,
    var(--vp-c-bg) 100%
  );
}

.learn-hero-inner {
  position: relative;
  z-index: 1;
  width: 100%;
  max-width: 100%;
  margin: 0 auto;
}

.learn-hero-title {
  margin: 0 0 14px;
  font-size: clamp(2rem, 3.6vw, 2.75rem);
  line-height: 1.15;
  font-weight: 700;
  background: var(--learn-hero-gradient);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.learn-hero-subtitle {
  margin: 0 0 24px;
  font-size: 1.05rem;
  line-height: 1.6;
  color: var(--vp-c-text-2);
  max-width: 680px;
}

.learn-search-form {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  align-items: center;
  max-width: 780px;
}

.learn-search-input-wrap {
  flex: 1 1 520px;
  display: flex;
  align-items: center;
  padding: 0 14px;
  height: 44px;
  border-radius: 4px;
  border: 1px solid var(--learn-card-border);
  background: var(--vp-c-bg);
}

.learn-search-input-wrap:focus-within {
  box-shadow: inset 0 -2px 0 0 var(--learn-accent);
}

.learn-search-input {
  width: 100%;
  height: 100%;
  border: none;
  outline: none;
  background: transparent;
  color: var(--vp-c-text-1);
  font-size: 0.95rem;
}

.learn-primary-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  height: 44px;
  padding: 0 22px;
  border: none;
  border-radius: 4px;
  background: var(--learn-accent);
  color: #ffffff;
  font-weight: 600;
  font-size: 0.95rem;
  cursor: pointer;
  text-decoration: none;
  transition: background-color 0.2s;
}

.learn-primary-btn:hover {
  background: var(--learn-accent-hover);
  color: #ffffff;
}
</style>
