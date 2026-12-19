import { products, services } from "@/lib/content";

export type NavItem = { label: string; href: string; children?: { label: string; href: string; text: string }[] };

export const nav: NavItem[] = [
  { label: "Products", href: "/products", children: products.map((p) => ({ label: p.title, href: `/products/${p.slug}`, text: p.short })) },
  { label: "Services", href: "/services", children: services.map((s) => ({ label: s.title, href: `/services/${s.slug}`, text: s.short })) },
  { label: "Calculators", href: "/calculators" },
  {
    label: "About",
    href: "/about",
    children: [
      { label: "About us", href: "/about", text: "Who we are and how we work." },
      { label: "Achievements", href: "/achievements", text: "Registrations and milestones since 2020." },
      { label: "Testimonials", href: "/testimonials", text: "What investors say about working with us." },
      { label: "Gallery", href: "/gallery", text: "Photos from seminars and meetings." },
    ],
  },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];
