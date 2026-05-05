export const siteName = "Rapyder GenAI";
export const siteDescription =
  "Build production-ready GenAI with Rapyder. AWS GenAI consulting, chatbots, IDP, analytics, voice search and AI integration for secure Indian enterprises.";

function normalizeSiteUrl(value?: string) {
  if (!value) return undefined;

  const withProtocol = value.startsWith("http") ? value : `https://${value}`;
  return withProtocol.replace(/\/$/, "");
}

export const siteUrl =
  normalizeSiteUrl(process.env.NEXT_PUBLIC_SITE_URL) ??
  normalizeSiteUrl(process.env.VERCEL_PROJECT_PRODUCTION_URL) ??
  "https://www.rapyder.com";

export const siteHost = new URL(siteUrl).host;
