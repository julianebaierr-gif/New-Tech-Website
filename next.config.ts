import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false, // Security: Removes X-Powered-By header
  compress: true,
  async redirects() {
    return [
      // Author profile pages were removed; the site is written by the TechOps Wire team.
      { source: "/authors/:id", destination: "/about", permanent: true },
      // Articles removed in the December 2026 content review.
      { source: "/articles/bvostfus-python-issue-fix", destination: "/category/ai-developer-tools", permanent: true },
      { source: "/articles/ai-chips-news-today", destination: "/category/ai-developer-tools", permanent: true },
      { source: "/articles/ai-writing-tools-updates-2026", destination: "/category/ai-developer-tools", permanent: true },
      { source: "/articles/ai-essay-writer-free", destination: "/category/ai-developer-tools", permanent: true },
      { source: "/articles/how-to-clean-keyboard-keys", destination: "/category/os-systems", permanent: true },
      { source: "/articles/cloud-accounting-for-small-business", destination: "/category/cloud-infrastructure", permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "X-Frame-Options",
            value: "SAMEORIGIN",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
          {
            key: "Content-Security-Policy",
            value: "default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval' https:; style-src 'self' 'unsafe-inline' https:; img-src 'self' data: blob: https:; font-src 'self' data: https:; connect-src 'self' https:; frame-ancestors 'self';",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
