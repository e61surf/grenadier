import type { NextConfig } from "next";
import { GUIDE_DESTINATIONS } from "./lib/portal/sections";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/studio", destination: "/", permanent: false },
      { source: "/studio/:path*", destination: "/", permanent: false },
      { source: "/tow-isolate-pro.html", destination: "/", permanent: false },
      { source: "/guides", destination: "/", permanent: false },
      ...Object.entries(GUIDE_DESTINATIONS).map(([slug, destination]) => ({
        source: `/guides/${slug}`,
        destination,
        permanent: false,
      })),
      { source: "/index.html", destination: "/", permanent: false },
    ];
  },
  turbopack: {
    rules: {
      "*.md": {
        loaders: ["raw-loader"],
        as: "*.js",
      },
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
