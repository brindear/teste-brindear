export interface SiteContent {
  id: string;
  version: number;
  title?: string;
  description?: string;
  heroImage?: string;
  footerText?: string;
  banners?: Banner[];
  banners_mobile?: Banner[];
  mini_banners?: Banner[];
  clients?: string[];
  logo_url?: string;
  footer_text?: string[];
  footer_icons?: FooterIcon[];
  footer_menus?: FooterMenu[];
  contact_info?: ContactInfo;
  company_info?: CompanyInfo;
  shelfs?: Shelf[];
  menus?: Menu[];
  topbar?: string[];
  [key: `Price${number}` | `MinQt${number}`]: number;
  categories?: Category[];
}

export type Category = {
    categoryName: string;
    image: string;
    link: string;
};

export interface Menu {
  name: string;
  slug: string;
}

export interface Shelf {
  id: string;
  title: string;
  image_url?: string;
  variant?: "Carrossel" | "Listagem";
  collection: {
    id: string;
  };
}

export interface Banner {
  url: string;
  link: string;
  alt?: string;
}

export interface FooterIcon {
  icon_url: string;
  link: string;
}

export interface FooterSubmenu {
  label: string;
  link: string;
}

export interface FooterMenu {
  title: string;
  submenus: FooterSubmenu[];
}

export interface ContactInfo {
  hours: string;
  whatsapp: string;
  phone: string;
  email: string;
}

export interface CompanyInfo {
  copyright: string;
  address: string;
}