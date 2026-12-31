/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  basePath: '/ai-edge-lab',
  trailingSlash: true,
  images: { unoptimized: true },
};
export default nextConfig;
