/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    formats: ["image/webp"],
    // Each width is a separate download from Cloudinary.
    // Keeping small number of widths reduces bandwidth.
    // The largest matches the w_1600 cap in utils/funcs.
    deviceSizes: [640, 1080, 1600],
    remotePatterns: [new URL("https://res.cloudinary.com/**")],
  },
}

module.exports = nextConfig
