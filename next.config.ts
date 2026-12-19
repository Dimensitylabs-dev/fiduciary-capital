import type { NextConfig } from "next";

const isPreview = process.env.PREVIEW_EXPORT === "1";

const nextConfig: NextConfig = {
  // The production build runs as a normal Next.js server (needed for the contact form API).
  // `npm run build:preview` produces a static copy for client previews.
  ...(isPreview
    ? { output: "export", distDir: ".next-preview", trailingSlash: true, images: { unoptimized: true } }
    : {
        async redirects() {
          return [
            { source: "/insights", destination: "/blog", permanent: true },
            { source: "/insights/:slug", destination: "/blog/:slug", permanent: true },
          ];
        },
      }),
  poweredByHeader: false,
};

export default nextConfig;
