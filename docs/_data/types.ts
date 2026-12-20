export interface InfoCardData {
  icon?: string
  iconUrl?: string
  title: string
  subtitle: string
  link: string
  external?: boolean
}

export interface ProductPage {
  title: string
  link: string
}

export interface ProductDefinition {
  iconUrl?: string
  title: string
  subtitle: string
  link: string
  pages: ProductPage[]
  external?: boolean
}
