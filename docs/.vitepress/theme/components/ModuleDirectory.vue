<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useData } from 'vitepress'
import { categories, type CategoryKey } from '../../../_data/categories'
import InfoCard from './InfoCard.vue'
import LazyIcon from './LazyIcon.vue'

const props = defineProps<{
  category: CategoryKey
}>()

const { lang } = useData()

const activeCategory = computed(() => {
  const list = lang.value.startsWith('zh') ? categories.zh : categories.en
  return list.find((c) => c.id === props.category) ?? list[0]
})

const bgLoaded = ref(false)
const bgFailed = ref(false)

watch(
  () => activeCategory.value.iconUrl,
  () => {
    bgLoaded.value = false
    bgFailed.value = false
  },
)
</script>

<template>
  <div class="learn-directory">
    <header class="learn-directory-header">
      <div
        v-if="activeCategory.iconUrl && !bgFailed"
        class="learn-header-ambient"
        :class="{ 'is-ready': bgLoaded }"
        aria-hidden="true"
      >
        <img
          :src="activeCategory.iconUrl"
          alt=""
          loading="lazy"
          decoding="async"
          class="learn-header-ambient-img"
          @load="bgLoaded = true"
          @error="bgFailed = true"
        />
        <div class="learn-header-ambient-scrim" />
      </div>

      <div class="learn-directory-header-inner">
        <div class="learn-directory-title-row">
          <LazyIcon
            :icon-url="activeCategory.iconUrl"
            :fallback="activeCategory.title.slice(0, 1).toUpperCase()"
            :size="42"
            :radius="10"
          />
          <h1 class="learn-directory-title">{{ activeCategory.title }}</h1>
        </div>
        <p class="learn-directory-desc">{{ activeCategory.description }}</p>
      </div>
    </header>

    <div class="learn-directory-body">
      <div v-if="activeCategory.products.length" class="learn-directory-grid">
        <InfoCard
          v-for="item in activeCategory.products"
          :key="item.link"
          :card="item"
        />
      </div>
      <p v-else class="learn-directory-empty">{{ activeCategory.emptyText }}</p>
    </div>
  </div>
</template>

<style scoped>
.learn-directory {
  width: 100%;
}

.learn-directory-header {
  position: relative;
  width: 100%;
  overflow: hidden;
  background: var(--learn-hero-bg);
  padding: 52px 24px;
}

@media (min-width: 768px) {
  .learn-directory-header {
    padding: 64px 24px;
  }
}

.learn-header-ambient {
  position: absolute;
  inset: -40px;
  z-index: 0;
  opacity: 0;
  transition: opacity 0.45s ease;
  pointer-events: none;
}

.learn-header-ambient.is-ready {
  opacity: 1;
}

.learn-header-ambient-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  filter: blur(56px) saturate(1.9) contrast(1.08);
  transform: scale(1.35);
  opacity: 0.42;
}

:global(.dark) .learn-header-ambient-img {
  opacity: 0.25;
}

.learn-header-ambient-scrim {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    180deg,
    rgba(255, 255, 255, 0.56) 0%,
    rgba(255, 255, 255, 0.72) 72%,
    var(--vp-c-bg) 100%
  );
  backdrop-filter: blur(22px);
  -webkit-backdrop-filter: blur(22px);
}

:global(.dark) .learn-header-ambient-scrim {
  background: linear-gradient(
    180deg,
    transparent 0%,
    var(--vp-c-bg) 100%
  );
}

.learn-directory-header-inner {
  position: relative;
  z-index: 1;
}

.learn-directory-title-row {
  display: flex;
  align-items: center;
  gap: 14px;
  margin-bottom: 12px;
}

.learn-directory-title {
  margin: 0;
  font-size: clamp(2rem, 3.2vw, 2.5rem);
  font-weight: 700;
  line-height: 1.2;
  color: var(--vp-c-text-1);
}

.learn-directory-desc {
  margin: 0;
  font-size: 1.05rem;
  line-height: 1.6;
  color: var(--vp-c-text-2);
  max-width: 680px;
}

.learn-directory-body {
  width: 100%;
  padding: 40px 24px 64px;
}

.learn-directory-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 24px;
}

@media (max-width: 960px) {
  .learn-directory-grid {
    grid-template-columns: 1fr;
  }
}

.learn-directory-empty {
  margin: 0;
  color: var(--vp-c-text-3);
  font-size: 0.95rem;
}
</style>
