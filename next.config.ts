import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  async redirects() {
    return [
      // Old addresses from the previous site, so their search traffic isn't lost
      {
        source: "/blog/how-to-budget-home-renovation-kzn",
        destination: "/blog/house-renovation-costs-what-affects-the-price",
        permanent: true,
      },
      // The QR code on printed cards. Change "destination" to repoint it.
      // Keep permanent: false, or browsers may remember the old target.
      {
        source: "/scan",
        destination: "/card",
        permanent: false,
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
