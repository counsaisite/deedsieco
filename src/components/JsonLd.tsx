import { SITE_URL, siteConfig } from '@/lib/site';

const organization = {
  '@type': 'Organization',
  '@id': `${SITE_URL}/#organization`,
  name: siteConfig.name,
  url: SITE_URL,
  logo: {
    '@type': 'ImageObject',
    url: `${SITE_URL}/logo.png`,
  },
  description: siteConfig.summary,
};

const website = {
  '@type': 'WebSite',
  '@id': `${SITE_URL}/#website`,
  name: siteConfig.name,
  url: SITE_URL,
  description: siteConfig.description,
  publisher: { '@id': `${SITE_URL}/#organization` },
  inLanguage: ['en', 'es', 'hi', 'zh', 'pt', 'ar', 'fr', 'de'],
};

const softwareApplication = {
  '@type': 'SoftwareApplication',
  '@id': `${SITE_URL}/#application`,
  name: siteConfig.name,
  url: SITE_URL,
  applicationCategory: 'SocialNetworkingApplication',
  operatingSystem: 'Web',
  browserRequirements: 'Requires a modern web browser and JavaScript.',
  description: siteConfig.summary,
  offers: {
    '@type': 'Offer',
    price: '0',
    priceCurrency: 'USD',
  },
  publisher: { '@id': `${SITE_URL}/#organization` },
};

const graph = {
  '@context': 'https://schema.org',
  '@graph': [organization, website, softwareApplication],
};

export default function JsonLd() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }}
    />
  );
}