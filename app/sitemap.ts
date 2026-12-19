import type { MetadataRoute } from "next";
import { insights, products, services, testimonialsAreSamples } from "@/lib/content";
import { site } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "", "/plan", "/products", "/services", "/calculators", "/about", "/achievements", "/gallery", "/blog", "/contact", "/privacy-policy", "/terms",
    ...(testimonialsAreSamples ? [] : ["/testimonials"]),
    ...products.map((p) => `/products/${p.slug}`),
    ...services.map((s) => `/services/${s.slug}`),
    ...insights.map((p) => `/blog/${p.slug}`),
  ];
  return paths.map((p) => ({ url: `${site.url}${p}`, changeFrequency: "monthly", priority: p === "" ? 1 : p === "/plan" ? 0.9 : 0.7 }));
}
