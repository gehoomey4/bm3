/** @type {import('next').NextConfig} */
const nextConfig = {
  webpack: (config) => {
    // Aliasing to prevent attempting to resolve unnecessary packages.
    config.resolve.alias = {
      ...config.resolve.alias,
      'react-native-async-storage': false,
      'pino-pretty': false,
    };

    // Marking specific packages as external to prevent them from being bundled.
    config.externals.push('@coinbase/onchainkit', 'wagmi', 'viem');

    return config;
  },
};

export default nextConfig;
