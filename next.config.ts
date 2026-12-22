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
        source: "/events/shanghai-2027/:path*",
        destination: "/events/shanghai-2026/:path*",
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
