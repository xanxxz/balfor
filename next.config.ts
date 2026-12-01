import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || "",
  allowedDevOrigins: ["aviation-hybrid-cache.ngrok-free.dev"],
  images: {
    unoptimized: true,
  },
  agentRules: false,
};

export default nextConfig;
