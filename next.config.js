/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    serverActions: true,
  },
  output: 'export', // ESSENCIAL para gerar site estático
};

module.exports = nextConfig;