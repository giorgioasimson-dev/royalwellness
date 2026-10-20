import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Volledig statische site (geen serverlogica, zie AGENTS.md): de build faalt bij server-only functies.
  output: "export",
  trailingSlash: true,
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
