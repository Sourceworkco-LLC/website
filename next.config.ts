import type { NextConfig } from "next";

/**
 * Paths that moved when government contracting became its own section.
 * Every old URL answers with a permanent redirect, so links in emails,
 * capability statements, and search results keep working.
 */
const moved: [string, string][] = [
  ["/solutions", "/government/capabilities"],
  ["/rfq", "/government/rfq"],
  ["/suppliers", "/government/suppliers"],
  ["/teaming", "/government/teaming"],
  // The AI services page was folded into the home page services.
  ["/ai-services", "/#services"],
];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  async redirects() {
    return moved.flatMap(([source, destination]) => [
      { source, destination, permanent: true },
      { source: `${source}/`, destination, permanent: true },
    ]);
  },
};

export default nextConfig;
