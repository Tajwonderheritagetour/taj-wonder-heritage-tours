import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    qualities: [65, 70, 75],
  },
  async redirects() {
    return [
      {
        source: "/tours/golden-triangle-tour",
        destination: "/tours/golden-triangle-5-day-tour",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;