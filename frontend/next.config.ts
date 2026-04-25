import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Standalone output for Docker — bundles everything into .next/standalone
  output: "standalone",

  // Disable x-powered-by header  
  poweredByHeader: false,

  ...(process.env.ALLOWED_DEV_ORIGINS 
    ? { allowedDevOrigins: process.env.ALLOWED_DEV_ORIGINS.split(",") } 
    : {}),

  // Production security headers
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
};

export default nextConfig;
