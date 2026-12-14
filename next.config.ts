import type { NextConfig } from "next";

const staticExport = process.env.BALFOR_STATIC_EXPORT === "1";

const nextConfig: NextConfig = {
  output: staticExport ? "export" : undefined,
  trailingSlash: true,
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || "",
  env: {
    NEXT_PUBLIC_CONTACT_FORM_ENABLED: staticExport
      ? "false"
      : (process.env.NEXT_PUBLIC_CONTACT_FORM_ENABLED ?? "true"),
  },
  ...(staticExport ? {} : {
    async redirects() {
      return [{
        source: "/production/",
        destination: "/about/#production-process",
        permanent: true,
      }];
    },
  }),
  allowedDevOrigins: ["aviation-hybrid-cache.ngrok-free.dev"],
  images: {
    unoptimized: true,
  },
  agentRules: false,
};

export default nextConfig;
