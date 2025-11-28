export interface FooterIcon {
  link: string;
  icon_url: string;
}

export interface FooterSubmenu {
  label: string;
  link: string;
}

export interface FooterMenu {
  title: string;
  submenus: FooterSubmenu[];
}