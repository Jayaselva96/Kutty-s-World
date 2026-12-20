/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  transpilePackages: [
    '@kutty-world/shared-types',
    '@kutty-world/shared-content',
    '@kutty-world/api-client',
  ],
};

module.exports = nextConfig;
