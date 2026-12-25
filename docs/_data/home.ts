import { categories, ICONS, type CategoryDefinition } from './categories.ts'

export interface HomeFooterResource {
  text: string
  iconUrl: string
  link: string
}

export interface HomeLocaleContent {
  heroTitle: string
  heroSubtitle: string
  searchPlaceholder: string
  searchButton: string
  sectionHeading: string
  categories: CategoryDefinition[]
  footer: {
    resourcesTitle: string
    resources: HomeFooterResource[]
    socialTitle: string
    copyright: string
  }
}

export const homeContent: Record<'en-us' | 'zh-cn', HomeLocaleContent> = {
  'en-us': {
    heroTitle: 'Build with answers in reach',
    heroSubtitle:
      'Dive into product documentation, hands-on deployment notes, structured training, and practical Q&A.',
    searchPlaceholder: 'Search Learn documentation...',
    searchButton: 'Search',
    sectionHeading: 'Explore by category',
    categories: categories['en-us'],
    footer: {
      resourcesTitle: 'Resources',
      resources: [
        ...categories['en-us'].map((cat) => ({
          text: cat.title,
          iconUrl: cat.iconUrl,
          link: cat.officialUrl,
        })),
        {
          text: 'Docker Docs',
          iconUrl: ICONS.docker,
          link: 'https://docs.docker.com/',
        },
        {
          text: 'sing-box',
          iconUrl: ICONS.singBox,
          link: 'https://sing-box.sagernet.org/',
        },
      ],
      socialTitle: 'Social',
      copyright: '© 2026-present Learn. Product Documentation & Knowledge Base.',
    },
  },
  'zh-cn': {
    heroTitle: '构建触手可及的技术知识库',
    heroSubtitle:
      '汇集产品介绍文档、实战部署与学习记录、产品培训课程以及常见问题解答。',
    searchPlaceholder: '搜索文档、培训与 Q&A...',
    searchButton: 'Search',
    sectionHeading: '按技术分类浏览',
    categories: categories['zh-cn'],
    footer: {
      resourcesTitle: '相关资源',
      resources: [
        ...categories['zh-cn'].map((cat) => ({
          text: cat.title,
          iconUrl: cat.iconUrl,
          link: cat.officialUrl,
        })),
        {
          text: 'Docker Docs',
          iconUrl: ICONS.docker,
          link: 'https://docs.docker.com/',
        },
        {
          text: 'sing-box',
          iconUrl: ICONS.singBox,
          link: 'https://sing-box.sagernet.org/',
        },
      ],
      socialTitle: '社交链接',
      copyright: '© 2026-present Learn. 产品文档与技术知识库。',
    },
  },
}
