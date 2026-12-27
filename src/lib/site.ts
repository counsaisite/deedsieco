/** Public marketing copy and URLs for SEO, OG, and llms.txt */
export const SITE_URL = 'https://deedsie.com';

export const siteConfig = {
  name: 'Deedsie',
  /** ~52 characters */
  title: 'Deedsie – Community Platform for Sharing Kind Deeds',
  /** ~153 characters */
  description:
    'Join your town on Deedsie. Share deeds of kindness, explore local good news, climb leaderboards, and brighten your community—one small deed at a time.',
  tagline: 'See the kindness happening around you.',
  summary:
    'Deedsie is a community social platform where people join their town, post deeds of kindness, verify and celebrate local good news, and compete on kindness leaderboards.',
  canonicalHome: `${SITE_URL}/`,
  ogImage: {
    url: '/og-image.png',
    width: 1200,
    height: 630,
    alt: 'Deedsie – share kindness deeds in your community',
  },
  twitterHandle: undefined as string | undefined,
  contactEmail: undefined as string | undefined,
} as const;

/** Public app paths (without locale prefix) included in sitemap and llms.txt */
export const publicPaths = [
  '',
  'join',
  'signin',
  'feed',
  'leaderboard',
  'about',
  'help',
  'privacy',
  'terms',
  'cookies',
  'community-guidelines',
  'accessibility',
  'brand',
  'copyright',
  'guest-controls',
] as const;

export type PublicPath = (typeof publicPaths)[number];