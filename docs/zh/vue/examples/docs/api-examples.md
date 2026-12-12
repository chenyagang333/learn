---
outline: deep
---

# VitePress 运行时 API 示例

本页面展示如何在 Markdown 与 Vue 中使用 VitePress 提供的 `useData()` 运行时 API。

<script setup>
import { useData } from 'vitepress'

const { theme, page, frontmatter } = useData()
</script>

## 运行结果

### 主题数据 (Theme Data)
<pre>{{ theme }}</pre>

### 页面数据 (Page Data)
<pre>{{ page }}</pre>

### 页面 Frontmatter
<pre>{{ frontmatter }}</pre>
