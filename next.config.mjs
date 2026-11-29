/** @type {import('next').NextConfig} */
const nextConfig = {
  basePath: "/location",
  async rewrites() {
    return [{
      source: '/_vercel/insights/:path*',
      destination: `https://${(process.env.VERCEL_ENV === 'production' ? process.env.VERCEL_PROJECT_PRODUCTION_URL : process.env.VERCEL_URL) || 'location.thefount.co.kr'}/_vercel/insights/:path*`,
    }];
  },
  distDir: process.env.LOCATION_BUILD_DIR || ".next",
  reactStrictMode: true,
};

export default nextConfig;
