import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  // Old addresses from the previous site, so their search traffic isn't lost
  async redirects() {
    return [
      {
        source: "/blog/how-to-budget-home-renovation-kzn",
        destination: "/blog/house-renovation-costs-what-affects-the-price",
        permanent: true,
      },
    ];
  },
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
