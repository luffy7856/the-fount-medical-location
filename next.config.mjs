/** @type {import('next').NextConfig} */
const nextConfig = {
  basePath: "/location",
  async rewrites() {
    return [{
      source: '/_vercel/insights/:path*',
      destination: `https://${(process.env.VERCEL_ENV === 'production' ? 'the-fount-medical-location.vercel.app' : process.env.VERCEL_URL) || 'the-fount-medical-location.vercel.app'}/_vercel/insights/:path*`,
    }];
  },
  distDir: process.env.LOCATION_BUILD_DIR || ".next",
  reactStrictMode: true,
};

export default nextConfig;
