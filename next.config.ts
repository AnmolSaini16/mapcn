import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
  async rewrites() {
    return [
      { source: "/docs.md", destination: "/llm/docs" },
      { source: "/docs/:slug.md", destination: "/llm/docs/:slug" },
    ];
  },
};

export default process.env.NODE_ENV === "development" ? async (phase: string, context: { defaultConfig: unknown }) => (await import("vibegarden/next/config")).withVibegarden(nextConfig)(phase, context) : nextConfig;
