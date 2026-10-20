/** Productie = Vercel-productie of expliciet SITE_ENV=production. Al het andere is een preview. */
export const isProduction =
  process.env.SITE_ENV === "production" || process.env.VERCEL_ENV === "production";
