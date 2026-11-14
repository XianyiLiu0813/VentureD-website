import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    root: __dirname,
  },
  async redirects() {
    return [
      {
        source: "/services",
        destination: "/events/hangzhou-2026",
        permanent: false,
      },
      {
        source: "/community",
        destination: "/",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
