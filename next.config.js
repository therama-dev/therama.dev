/** @type {import('next').NextConfig} */
const nextConfig = {
  // The site is fully static, so it is exported to `out/` on every build.
  output: 'export',
  reactStrictMode: true,
  images: {
    unoptimized: true,
  },
}

module.exports = nextConfig
