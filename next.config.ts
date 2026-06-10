import type { NextConfig } from "next";

// Static export per findings.md: SEO-first marketing site, cheap to host.
// trailingSlash matches the URL rule in research/seo-playbook.md §2.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
