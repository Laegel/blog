/** @type {import('next').NextConfig} */

// The site lives at laegel.github.io/blog. Set to "" when it has its own domain again.
const basePath = "/blog";

const nextConfig = {
  basePath,
  env: { BASE_PATH: basePath },
  reactStrictMode: true,
};

module.exports = nextConfig;
