import type { NextConfig } from "next";

const isPreview = process.env.PREVIEW_EXPORT === "1";

// Addresses used by the previous fiduciarycapital.in, so old links and search results keep working.
const moved: [string, string][] = [
  ["/home", "/"],
  ["/AboutPage", "/about"],
  ["/image-gallery", "/gallery"],
  ["/contact-us", "/contact"],
  ["/calculator", "/calculators"],
  ["/investment-portfolio", "/services/portfolio-guidance"],
  ["/insurance-planning", "/services/insurance-services"],
  ["/tax-planning", "/services/tax-optimization"],
  ["/Digital-Investment", "/services/digital-investment"],
  ["/goalbased_investment", "/services/goal-based-investment"],
  ["/Investor-Education", "/services/investor-education"],
  ["/mutual-fund", "/products/mutual-funds"],
  ["/Insurance", "/products/insurance"],
  ["/pms", "/products/pms-aif"],
  ["/direct-equity", "/products/direct-equity"],
  ["/fixed-deposit", "/products/fixed-deposit"],
  ["/bonds", "/products/bonds"],
  ["/smallcase", "/products/smallcase"],
  ["/sif", "/products/sif"],
  ["/privacypolicy", "/privacy-policy"],
  ["/termsconditions", "/terms"],
];

const nextConfig: NextConfig = {
  // The production build runs as a normal Next.js server (needed for the contact form API).
  // `npm run build:preview` produces a static copy without the form API or redirects.
  ...(isPreview
    ? { output: "export" as const, distDir: ".next-preview", trailingSlash: true, images: { unoptimized: true } }
    : {
        async redirects() {
          return [
            ...moved.map(([source, destination]) => ({ source, destination, permanent: true })),
            { source: "/loginpage", destination: "https://www.fundzbazar.com/", permanent: false },
          ];
        },
      }),
  poweredByHeader: false,
};

export default nextConfig;
