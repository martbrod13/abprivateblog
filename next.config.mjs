/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  eslint: {
    // Projekt nie używa ESLinta – build nie powinien się o niego wywracać.
    ignoreDuringBuilds: true,
  },
};

export default nextConfig;
