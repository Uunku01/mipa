// The site's public address, for absolute links (social previews, sitemap, Google's organisation data).
// NEXT_PUBLIC_SITE_URL overrides it, e.g. for a preview deployment.
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.mipa.mn").replace(/\/$/, "");
