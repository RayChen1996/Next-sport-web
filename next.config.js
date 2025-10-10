/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // 將需要載入的外部圖床加入這裡
    domains: [
      "daisyui.com",
      "images.unsplash.com",
      "res.cloudinary.com",
      "via.placeholder.com",
    ],
    // 或若你需要更細的規則可以改用 remotePatterns
    remotePatterns: [],
  },
};

module.exports = nextConfig;
