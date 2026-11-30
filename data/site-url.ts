const configuredOrigin =
  process.env.NEXT_PUBLIC_SITE_URL ||
  process.env.VERCEL_PROJECT_PRODUCTION_URL ||
  process.env.VERCEL_URL ||
  'atelier-estates.example'

export const siteUrl = new URL(
  configuredOrigin.startsWith('http') ? configuredOrigin : `https://${configuredOrigin}`,
)

export function absoluteUrl(pathname: string) {
  return new URL(pathname, siteUrl).toString()
}
