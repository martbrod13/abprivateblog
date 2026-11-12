/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  env: {
    // Wersja wdrożenia – service worker po każdym wdrożeniu zapisuje świeże pliki i sprząta stare.
    NEXT_PUBLIC_BUILD_ID: (process.env.VERCEL_GIT_COMMIT_SHA || Date.now().toString(36)).slice(0, 12),
  },
  async headers() {
    return [
      {
        source: '/sw.js',
        headers: [
          { key: 'Cache-Control', value: 'no-cache, no-store, must-revalidate' },
          { key: 'Content-Type', value: 'application/javascript; charset=utf-8' },
        ],
      },
    ];
  },
  eslint: {
    // Projekt nie używa ESLinta – build nie powinien się o niego wywracać.
    ignoreDuringBuilds: true,
  },
};

export default nextConfig;
