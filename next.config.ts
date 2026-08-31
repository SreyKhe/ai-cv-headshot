import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Fully static site: `next build` emits plain HTML/CSS/JS into `out/`,
  // with no Node.js server, API routes, or server-side rendering at
  // request time. Deploy the `out/` directory as static files.
  output: "export",
  reactStrictMode: true,
  // next/image's built-in optimizer requires a running server, which a
  // static export doesn't have — this disables optimization (images are
  // served as-is) instead of relying only on the per-<Image> `unoptimized`
  // prop already set throughout the app.
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
