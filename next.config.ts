import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [
          {
            type: "host",
            value: "btechbmwservice.com",
          },
        ],
        destination: "https://www.btechbmwservice.com/:path*",
        permanent: true,
      },
      {
        source: "/:path*",
        has: [
          {
            type: "header",
            key: "x-forwarded-proto",
            value: "http",
          },
          {
            type: "host",
            value: "www.btechbmwservice.com",
          },
        ],
        destination: "https://www.btechbmwservice.com/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
