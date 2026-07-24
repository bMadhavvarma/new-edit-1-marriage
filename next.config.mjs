/** @type {import('next').NextConfig} */
const nextConfig = {
  allowedDevOrigins: ['newedit17009.builtwithrocket.new'],

  typescript: {
    ignoreBuildErrors: true,
  },

  turbopack: {},

  images: {
    unoptimized: true,
  },

  webpack(config, { dev }) {
if (dev) {
    config.module.rules.push({
      test: /\.(jsx|tsx)$/,
      exclude: [/node_modules/],
      use: [{
        loader: '@dhiwise/component-tagger/nextLoader',
      }],
    });
  }

    return config;
  }
}

export default nextConfig
