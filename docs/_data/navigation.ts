import type { DefaultTheme } from 'vitepress'
import { categories, type CategoryDefinition } from './categories.ts'

function buildNav(locale: 'en' | 'zh'): DefaultTheme.NavItem[] {
  return categories[locale].map((cat) => ({
    text: cat.title,
    link: cat.link,
    activeMatch: cat.link,
  }))
}

function buildCategorySidebar(
  cat: CategoryDefinition,
): DefaultTheme.SidebarItem[] {
  const sidebar: DefaultTheme.SidebarItem[] = []

  for (const key of ['docs', 'training', 'qa'] as const) {
    const sec = cat.sections[key]
    if (sec.items.length) {
      sidebar.push({
        text: sec.title,
        collapsed: false,
        items: sec.items.map((item) => ({
          text: item.title,
          link: item.link,
        })),
      })
    }
  }

  return sidebar
}

function buildSidebar(locale: 'en' | 'zh'): DefaultTheme.Sidebar {
  const result: DefaultTheme.Sidebar = {}
  for (const cat of categories[locale]) {
    const sidebarItems = buildCategorySidebar(cat)
    if (!sidebarItems.length) continue

    for (const key of ['docs', 'training', 'qa'] as const) {
      for (const item of cat.sections[key].items) {
        // Match by item prefix /{group}/{item}/ (or /{lang}/{group}/{item}/)
        const match = item.link.match(/^(\/(?:zh\/)?[^/]+\/[^/]+\/)/)
        const prefix = match ? match[1] : item.link
        result[prefix] = sidebarItems
      }
    }
  }
  return result
}

export const enNav: DefaultTheme.NavItem[] = buildNav('en')
export const zhNav: DefaultTheme.NavItem[] = buildNav('zh')

export const enSidebar: DefaultTheme.Sidebar = buildSidebar('en')
export const zhSidebar: DefaultTheme.Sidebar = buildSidebar('zh')
