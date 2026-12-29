/** @type {import('next').NextConfig} */

const nextConfig = {
  // Static export for GitHub Pages
  output: 'export',

  // Fix trailing slash URLs
  trailingSlash: true,

  // Image configuration
  images: {
    unoptimized: true,
  },

  // Disable development indicators
  devIndicators: false,

  // ESLint configuration
  eslint: {
    ignoreDuringBuilds: true,
  },

  // Webpack configuration
  webpack: (config) => {
    config.cache = false;
    return config;
  },
};

module.exports = nextConfig;
