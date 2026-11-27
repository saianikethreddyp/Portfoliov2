// Public address of the site, used for the sitemap and social previews.
// Set NEXT_PUBLIC_SITE_URL for a custom domain; otherwise Vercel's production domain is used.
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, '') ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : 'http://localhost:3000');
