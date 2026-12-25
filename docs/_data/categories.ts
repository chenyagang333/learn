import type { ProductDefinition } from './types'

export type CategoryKey = 'cloud-native' | 'dotnet' | 'vue'

export interface CategoryDefinition {
  id: CategoryKey
  title: string
  description: string
  iconUrl: string
  officialUrl: string
  link: string
  emptyText: string
  products: ProductDefinition[]
}

export const ICONS = {
  cloudNative: '/icons/cloud-native.svg',
  dotnet: '/icons/dotnet.ico',
  vue: '/icons/vue.svg',
  singBox: '/icons/sing-box.svg',
  docker: '/icons/docker.webp',
} as const

export const categories: Record<'en-us' | 'zh-cn', CategoryDefinition[]> = {
  'en-us': [
    {
      id: 'cloud-native',
      title: 'Cloud Native',
      description:
        'Containers, proxy networking, infrastructure setup, and cloud-native operations.',
      iconUrl: ICONS.cloudNative,
      officialUrl: 'https://www.cncf.io/',
      link: '/en-us/cloud-native/',
      emptyText: 'No items in Cloud Native yet.',
      products: [
        {
          title: 'Cloud Native Deploy Templates',
          subtitle:
            'Reusable .NET WebAPI and React SPA deployment templates for Docker and Linux VMs.',
          link: 'https://cloud-native-deploy-templates.zzxwzj.com/en-us/',
          external: true,
          pages: [],
        },
        {
          iconUrl: ICONS.docker,
          title: 'Docker',
          subtitle:
            'Install Docker Engine on Ubuntu and prepare the host for containerized workloads.',
          link: '/en-us/cloud-native/docker/engine/install/ubuntu',
          pages: [
            {
              title: 'Docker Engine on Ubuntu',
              link: '/en-us/cloud-native/docker/engine/install/ubuntu',
            },
            {
              title: 'Linux Post-Installation Steps',
              link: '/en-us/cloud-native/docker/engine/install/linux-postinstall',
            },
          ],
        },
        {
          iconUrl: ICONS.singBox,
          title: 'sing-box',
          subtitle:
            'Universal proxy platform: Docker server setup, Reality keypair generation, TUN client configuration, and troubleshooting.',
          link: '/en-us/cloud-native/sing-box/server',
          pages: [
            {
              title: 'Server Installation & Configuration',
              link: '/en-us/cloud-native/sing-box/server',
            },
            {
              title: 'Client Installation & Configuration',
              link: '/en-us/cloud-native/sing-box/client',
            },
          ],
        },
      ],
    },
    {
      id: 'dotnet',
      title: '.NET',
      description:
        'ASP.NET Core, C#, runtime architecture, and backend engineering notes.',
      iconUrl: ICONS.dotnet,
      officialUrl: 'https://dotnet.microsoft.com/',
      link: '/en-us/dotnet/',
      emptyText: '.NET items coming soon.',
      products: [],
    },
    {
      id: 'vue',
      title: 'Vue',
      description:
        'Vue, VitePress, frontend engineering, and documentation authoring guides.',
      iconUrl: ICONS.vue,
      officialUrl: 'https://vuejs.org/',
      link: '/en-us/vue/',
      emptyText: 'No items in Vue yet.',
      products: [],
    },
  ],
  'zh-cn': [
    {
      id: 'cloud-native',
      title: '云原生',
      description: '涵盖容器化部署、网络代理、基础设施搭建与云原生运维实践。',
      iconUrl: ICONS.cloudNative,
      officialUrl: 'https://www.cncf.io/',
      link: '/zh-cn/cloud-native/',
      emptyText: '云原生专区暂无内容。',
      products: [
        {
          title: '云原生部署模板',
          subtitle:
            '面向 Docker 与 Linux 虚拟机的 .NET WebAPI 和 React SPA 可复用部署模板。',
          link: 'https://cloud-native-deploy-templates.zzxwzj.com/zh-cn/',
          external: true,
          pages: [],
        },
        {
          iconUrl: ICONS.docker,
          title: 'Docker',
          subtitle:
            '在 Ubuntu 上安装 Docker Engine，并为容器化工作负载准备运行环境。',
          link: '/zh-cn/cloud-native/docker/engine/install/ubuntu',
          pages: [
            {
              title: 'Ubuntu 上安装 Docker Engine',
              link: '/zh-cn/cloud-native/docker/engine/install/ubuntu',
            },
            {
              title: 'Linux 安装后配置步骤',
              link: '/zh-cn/cloud-native/docker/engine/install/linux-postinstall',
            },
          ],
        },
        {
          iconUrl: ICONS.singBox,
          title: 'sing-box',
          subtitle:
            '通用网络代理平台：涵盖 Docker 服务端部署、Reality 密钥生成、TUN 客户端配置与排障指南。',
          link: '/zh-cn/cloud-native/sing-box/server',
          pages: [
            {
              title: '服务端安装与配置',
              link: '/zh-cn/cloud-native/sing-box/server',
            },
            {
              title: '客户端安装与配置',
              link: '/zh-cn/cloud-native/sing-box/client',
            },
          ],
        },
      ],
    },
    {
      id: 'dotnet',
      title: '.NET',
      description: '涵盖 ASP.NET Core、C# 运行时架构与后端工程化实践。',
      iconUrl: ICONS.dotnet,
      officialUrl: 'https://dotnet.microsoft.com/',
      link: '/zh-cn/dotnet/',
      emptyText: '.NET 专区内容即将上线。',
      products: [],
    },
    {
      id: 'vue',
      title: 'Vue',
      description: '涵盖 Vue、VitePress、前端工程化与文档站点写作规范。',
      iconUrl: ICONS.vue,
      officialUrl: 'https://vuejs.org/',
      link: '/zh-cn/vue/',
      emptyText: 'Vue 专区暂无内容。',
      products: [],
    },
  ],
}
