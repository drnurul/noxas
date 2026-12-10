// Replace NEXT_PUBLIC_SITE_URL in deployment with your verified production domain.
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://noxas.dev';

export const siteConfig = {
  name: 'Noxas',
  legalName: 'Noxas',
  title: 'Noxas | Web Development Agency — Code. Create. Grow.',
  description:
    'Noxas builds modern, responsive websites and custom web applications that help businesses create better digital experiences and grow online.',
  contactEmail: 'hello@noxas.com',
  url: siteUrl,
};
