import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Certificate images are drawn server-side with next/og and read Manrope and
  // the Zeni logos from disk; make sure those files ship with every route.
  outputFileTracingIncludes: {
    "/**": ["./src/fonts/Manrope-*.ttf", "./public/brand/zeni-logo*.svg"],
  },
  experimental: {
    serverActions: {
      // Raised from the 1MB default so admins can upload module video files
      // directly (see src/lib/uploads.ts's MAX_VIDEO_FILE_SIZE).
      bodySizeLimit: "500mb",
    },
    // proxy.ts (our auth gate) runs on this route too and separately buffers
    // the request body, capped at 10MB by default — without raising this,
    // proxy truncates large uploads before the server action ever sees them,
    // which surfaces as "Unexpected end of form".
    proxyClientMaxBodySize: "500mb",
  },
};

export default nextConfig;
