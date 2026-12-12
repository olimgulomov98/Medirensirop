/** @type {import('next').NextConfig} */
// Static export, served by nginx from /opt/medirensirop on the own server.
const nextConfig = {
  output: 'export',
  images: { unoptimized: true },
};

module.exports = nextConfig;
