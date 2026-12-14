import { blogRoots, portfolioRoutes } from "./locales";

export type SiteConfig = typeof siteConfig;

export const englishNavigation = [
  { href: portfolioRoutes.projects.en, label: "Projects" },
  { href: portfolioRoutes.about.en, label: "About" },
  { href: blogRoots.en, label: "Blog" },
  { href: portfolioRoutes.sports.en, label: "Sports" },
  { href: "/vehrt", label: "VEHRT" },
];

export const siteConfig = {
  name: "Alessandro Guelpa",
  description:
    "Sviluppo web, e-commerce Shopify e integrazioni API. Progetti personali con React, Node.js e Rails.",
  navItems: [
    {
      label: "Blog",
      href: "/blog",
    },
    {
      label: "Progetti",
      href: "/project",
    },
    {
      label: "Chi sono",
      href: "/about",
    },
    {
      label: "Sport e Passioni",
      href: "/sports",
    },
    {
      label: "VEHRT",
      href: "/vehrt",
    },
  ],
  navMenuItems: [
    {
      label: "Blog",
      href: "/blog",
    },
    {
      label: "Progetti",
      href: "/project",
    },
    {
      label: "Contatti",
      href: "/contact",
    },
    {
      label: "Chi sono",
      href: "/about",
    },
    {
      label: "Sport e Passioni",
      href: "/sports",
    },
    {
      label: "VEHRT",
      href: "/vehrt",
    },
  ],
  links: {
    buyMeACoffee: "https://buymeacoffee.com/alessandroguelpa",
    github: "https://github.com/AlessandroGuelpa",
    linkedin: "https://www.linkedin.com/in/alessandro-guelpa-6434551b4",
    instagram: "https://www.instagram.com/ale.guelpa/",
    email: "mailto:alessandroguelpa@icloud.com",
  },
};
