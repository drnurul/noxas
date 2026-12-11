// Replace NEXT_PUBLIC_SITE_URL in deployment with your verified production domain.
const rawSiteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://noxas.com';
const siteUrl = rawSiteUrl.replace(/\/+$/, '');

export const siteConfig = {
  name: 'Noxas',
  legalName: 'Noxas',
  tagline: 'Code. Create. Grow.',
  title: 'Noxas | Web Development & Website Design Agency',
  description:
    'Noxas is a creative web development agency building modern, responsive, high-performance websites and custom digital experiences that help businesses grow.',
  contactEmail: 'hello@noxas.com',
  url: siteUrl,
  primaryMarket: 'India',
  areaServed: ['India', 'Worldwide'],
};
