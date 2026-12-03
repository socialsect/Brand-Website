import type { NextConfig } from "next";

// The GitHub Pages workflow sets this to "/<repository>". Everywhere else it stays empty.
const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const pages = process.env.GITHUB_PAGES === "true";

const nextConfig: NextConfig = {
  // GitHub Pages serves plain files, so that build is a static export without the server-side caching features
  ...(pages ? { output: "export", basePath: base, trailingSlash: true } : { cacheComponents: true, partialPrefetching: true }),
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
