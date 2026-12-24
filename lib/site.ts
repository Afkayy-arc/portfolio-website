// NEXT_PUBLIC_SITE_URL wins; otherwise Vercel tells us the project's own production domain at build time.
const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? (vercel ? `https://${vercel}` : "http://localhost:3000");
