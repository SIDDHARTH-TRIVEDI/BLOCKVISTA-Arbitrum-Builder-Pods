/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // CoinGecko coin logos are served from these hosts
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "assets.coingecko.com" },
      { protocol: "https", hostname: "coin-images.coingecko.com" },
    ],
  },
};

export default nextConfig;
