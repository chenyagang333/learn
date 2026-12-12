<script setup lang="ts">
import { computed } from 'vue'
import { useData, useRoute, withBase } from 'vitepress'
import { categories } from '../../../_data/categories'
import LazyIcon from './LazyIcon.vue'

const { lang } = useData()
const route = useRoute()

const activeCategory = computed(() => {
  const isZh = lang.value.startsWith('zh')
  const list = isZh ? categories.zh : categories.en
  const currentPath = route.path

  return (
    list.find((cat) => {
      const catBase = withBase(cat.link)
      return currentPath.startsWith(catBase) && currentPath !== catBase
    }) ?? null
  )
})
</script>

<template>
  <div v-if="activeCategory" class="learn-sidebar-category">
    <a :href="withBase(activeCategory.link)" class="learn-sidebar-category-link">
      <LazyIcon
        :icon-url="activeCategory.iconUrl"
        :fallback="activeCategory.title.slice(0, 1).toUpperCase()"
        :size="24"
        :radius="6"
      />
      <span class="learn-sidebar-category-text">{{ activeCategory.title }}</span>
    </a>
  </div>
</template>

<style scoped>
.learn-sidebar-category {
  padding-bottom: 14px;
  margin-bottom: 14px;
  border-bottom: 1px solid var(--vp-c-divider);
}

.learn-sidebar-category-link {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 6px 8px;
  margin: 0 -8px;
  border-radius: 8px;
  text-decoration: none;
  color: var(--vp-c-text-1);
  transition: background-color 0.15s ease, color 0.15s ease;
}

.learn-sidebar-category-link:hover {
  background-color: var(--vp-c-default-soft);
  color: var(--vp-c-brand-1);
}

.learn-sidebar-category-text {
  font-size: 1.08rem;
  font-weight: 700;
  line-height: 1.3;
}
</style>
