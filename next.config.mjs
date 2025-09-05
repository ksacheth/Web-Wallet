import NodePolyfillPlugin from "node-polyfill-webpack-plugin";

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Add Node core polyfills for browser builds (Webpack only)
  webpack: (config, { isServer }) => {
    // Ensure some noisy server-only modules don't get bundled for the client
    if (!isServer) {
      config.resolve = config.resolve || {};
      config.resolve.fallback = {
        ...(config.resolve.fallback || {}),
        fs: false,
      };
    }

    config.plugins.push(new NodePolyfillPlugin());
    return config;
  },
};

export default nextConfig;
