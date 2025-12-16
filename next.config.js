/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // 允许局域网访问
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'Access-Control-Allow-Origin',
            value: '*',
          },
        ],
      },
    ];
  },
};

module.exports = nextConfig;

