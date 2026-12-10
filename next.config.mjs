/** @type {import('next').NextConfig} */
const remote = [];
if (process.env.STORAGE_PUBLIC_URL) {
  try {
    const u = new URL(process.env.STORAGE_PUBLIC_URL);
    remote.push({ protocol: u.protocol.replace(':', ''), hostname: u.hostname });
  } catch {}
}
const nextConfig = {
  images: { remotePatterns: remote },
  // Static demo: in-memory PGlite database seeded from drizzle/*.sql at cold start.
  serverExternalPackages: ['@electric-sql/pglite'],
  outputFileTracingIncludes: { '/**': ['./drizzle/**/*.sql'] },
  experimental: { serverActions: { bodySizeLimit: '8mb' } },
  poweredByHeader: false,
  async headers() {
    const imageCache = [{ key: 'Cache-Control', value: 'public, max-age=604800, stale-while-revalidate=86400' }];
    return [
      { source: '/products/:file*', headers: imageCache },
      { source: '/assets/:file*', headers: imageCache },
      {
      source: '/(.*)',
      headers: [
        { key: 'X-Content-Type-Options', value: 'nosniff' },
        { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
        { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
      ],
      },
    ];
  },
};
export default nextConfig;
