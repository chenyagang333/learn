import type { InfoCardData } from '../.vitepress/theme/components/InfoCard.vue'

export type CategoryKey = 'cloud-native' | 'dotnet' | 'vue'
export type SectionKey = 'docs' | 'training' | 'qa'

export interface SectionLinkItem {
  title: string
  link: string
}

export interface CategorySection {
  title: string
  emptyText: string
  items: SectionLinkItem[]
}

export interface CategoryDefinition {
  id: CategoryKey
  title: string
  description: string
  iconUrl: string
  officialUrl: string
  link: string
  emptyText: string
  products: InfoCardData[]
  sections: Record<SectionKey, CategorySection>
}

export const CATEGORY_ICONS: Record<CategoryKey | 'singBox', string> = {
  'cloud-native':
    'https://www.cncf.io/wp-content/themes/cncf-twenty-two/images/favicon.svg',
  dotnet: 'https://dotnet.microsoft.com/favicon.ico',
  vue: 'https://vuejs.org/logo.svg',
  singBox: 'https://sing-box.sagernet.org/assets/icon.svg',
}

export const categories: Record<'en' | 'zh', CategoryDefinition[]> = {
  en: [
    {
      id: 'cloud-native',
      title: 'Cloud Native',
      description:
        'Containers, proxy networking, infrastructure setup, and cloud-native operations.',
      iconUrl: CATEGORY_ICONS['cloud-native'],
      officialUrl: 'https://www.cncf.io/',
      link: '/cloud-native/',
      emptyText: 'No items in Cloud Native yet.',
      products: [
        {
          iconUrl: CATEGORY_ICONS.singBox,
          title: 'sing-box',
          subtitle:
            'Universal proxy platform: Docker server setup, Reality keypair generation, TUN client configuration, and troubleshooting.',
          link: '/cloud-native/sing-box/server',
        },
      ],
      sections: {
        docs: {
          title: 'Documentation',
          emptyText: 'No documentation items yet.',
          items: [
            {
              title: 'Server Installation & Configuration',
              link: '/cloud-native/sing-box/server',
            },
            {
              title: 'Client Installation & Configuration',
              link: '/cloud-native/sing-box/client',
            },
          ],
        },
        training: {
          title: 'Training',
          emptyText: 'No training items yet.',
          items: [],
        },
        qa: {
          title: 'Q&A',
          emptyText: 'No Q&A items yet.',
          items: [],
        },
      },
    },
    {
      id: 'dotnet',
      title: '.NET',
      description:
        'ASP.NET Core, C#, runtime architecture, and backend engineering notes.',
      iconUrl: CATEGORY_ICONS.dotnet,
      officialUrl: 'https://dotnet.microsoft.com/',
      link: '/dotnet/',
      emptyText: '.NET items coming soon.',
      products: [],
      sections: {
        docs: {
          title: 'Documentation',
          emptyText: '.NET documentation items coming soon.',
          items: [],
        },
        training: {
          title: 'Training',
          emptyText: '.NET training modules coming soon.',
          items: [],
        },
        qa: {
          title: 'Q&A',
          emptyText: '.NET Q&A entries coming soon.',
          items: [],
        },
      },
    },
    {
      id: 'vue',
      title: 'Vue',
      description:
        'Vue, VitePress, frontend engineering, and documentation authoring guides.',
      iconUrl: CATEGORY_ICONS.vue,
      officialUrl: 'https://vuejs.org/',
      link: '/vue/',
      emptyText: 'No items in Vue yet.',
      products: [],
      sections: {
        docs: {
          title: 'Documentation',
          emptyText: 'No documentation items yet.',
          items: [],
        },
        training: {
          title: 'Training',
          emptyText: 'Vue training modules coming soon.',
          items: [],
        },
        qa: {
          title: 'Q&A',
          emptyText: 'Vue Q&A entries coming soon.',
          items: [],
        },
      },
    },
  ],
  zh: [
    {
      id: 'cloud-native',
      title: '云原生',
      description: '涵盖容器化部署、网络代理、基础设施搭建与云原生运维实践。',
      iconUrl: CATEGORY_ICONS['cloud-native'],
      officialUrl: 'https://www.cncf.io/',
      link: '/zh/cloud-native/',
      emptyText: '云原生专区暂无内容。',
      products: [
        {
          iconUrl: CATEGORY_ICONS.singBox,
          title: 'sing-box',
          subtitle:
            '通用网络代理平台：涵盖 Docker 服务端部署、Reality 密钥生成、TUN 客户端配置与排障指南。',
          link: '/zh/cloud-native/sing-box/server',
        },
      ],
      sections: {
        docs: {
          title: '文档',
          emptyText: '暂无文档。',
          items: [
            {
              title: '服务端安装与配置',
              link: '/zh/cloud-native/sing-box/server',
            },
            {
              title: '客户端安装与配置',
              link: '/zh/cloud-native/sing-box/client',
            },
          ],
        },
        training: {
          title: '培训',
          emptyText: '暂无培训课程。',
          items: [],
        },
        qa: {
          title: 'Q&A',
          emptyText: '暂无常见问题。',
          items: [],
        },
      },
    },
    {
      id: 'dotnet',
      title: '.NET',
      description: '涵盖 ASP.NET Core、C# 运行时架构与后端工程化实践。',
      iconUrl: CATEGORY_ICONS.dotnet,
      officialUrl: 'https://dotnet.microsoft.com/',
      link: '/zh/dotnet/',
      emptyText: '.NET 专区内容即将上线。',
      products: [],
      sections: {
        docs: {
          title: '文档',
          emptyText: '.NET 相关文档即将上线。',
          items: [],
        },
        training: {
          title: '培训',
          emptyText: '.NET 培训课程即将上线。',
          items: [],
        },
        qa: {
          title: 'Q&A',
          emptyText: '.NET 常见问题即将上线。',
          items: [],
        },
      },
    },
    {
      id: 'vue',
      title: 'Vue',
      description: '涵盖 Vue、VitePress、前端工程化与文档站点写作规范。',
      iconUrl: CATEGORY_ICONS.vue,
      officialUrl: 'https://vuejs.org/',
      link: '/zh/vue/',
      emptyText: 'Vue 专区暂无内容。',
      products: [],
      sections: {
        docs: {
          title: '文档',
          emptyText: '暂无文档。',
          items: [],
        },
        training: {
          title: '培训',
          emptyText: 'Vue 培训课程即将上线。',
          items: [],
        },
        qa: {
          title: 'Q&A',
          emptyText: 'Vue 常见问题即将上线。',
          items: [],
        },
      },
    },
  ],
}
