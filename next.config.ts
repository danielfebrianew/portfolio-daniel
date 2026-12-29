import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  outputFileTracingIncludes: {
    "/components": ["./components/component-library/examples/*.tsx"],
    "/components/*": ["./components/component-library/examples/*.tsx"],
  },
  async rewrites() {
    return {
      beforeFiles: [
        {
          source: "/",
          has: [{ type: "host", value: "component\\.danielfebrian\\.dev" }],
          destination: "/components",
        },
      ],
    };
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.sanity.io",
        pathname: "/images/mje4xcs4/production/**",
      },
    ],
  },
};

export default nextConfig;
