import HeroBand from '@/components/HeroBand';
import ServicesSection from '@/components/ServicesSection';
import PortfolioSection from '@/components/PortfolioSection';
import AudienceSection from '@/components/AudienceSection';
import RealProblemsSection from '@/components/RealProblemsSection';
import WhyChooseNoxasSection from '@/components/WhyChooseNoxasSection';
import ProcessSection from '@/components/ProcessSection';
import TestimonialsSection from '@/components/TestimonialsSection';
import BlogSection from '@/components/BlogSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';
import { getLatestPosts } from '@/lib/blog/service';
import { siteConfig } from '@/lib/site-config';

export const metadata = {
  title: siteConfig.title,
  description: siteConfig.description,
  alternates: {
    canonical: `${siteConfig.url}/`,
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    alternateLocale: ['en_US'],
    url: `${siteConfig.url}/`,
    siteName: siteConfig.name,
    title: siteConfig.title,
    description: siteConfig.description,
    images: [
      {
        url: '/icon-512.png',
        width: 512,
        height: 512,
        alt: 'Noxas — Web Development & Website Design Agency',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: siteConfig.title,
    description: siteConfig.description,
    images: ['/icon-512.png'],
  },
};

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${siteConfig.url}/#organization`,
      name: siteConfig.name,
      url: `${siteConfig.url}/`,
      logo: {
        '@type': 'ImageObject',
        url: `${siteConfig.url}/icon-512.png`,
        width: 512,
        height: 512,
      },
      slogan: siteConfig.tagline,
      description: siteConfig.description,
      sameAs: [
        'https://www.linkedin.com/in/noxas-agency',
        'https://www.instagram.com/its.noxas/',
      ],
      areaServed: [
        { '@type': 'Country', name: 'India' },
        { '@type': 'Place', name: 'Worldwide' },
      ],
    },
    {
      '@type': 'WebSite',
      '@id': `${siteConfig.url}/#website`,
      url: `${siteConfig.url}/`,
      name: siteConfig.name,
      description: siteConfig.description,
      inLanguage: 'en',
      publisher: { '@id': `${siteConfig.url}/#organization` },
    },
    {
      '@type': 'WebPage',
      '@id': `${siteConfig.url}/#webpage`,
      url: `${siteConfig.url}/`,
      name: siteConfig.title,
      description: siteConfig.description,
      inLanguage: 'en',
      isPartOf: { '@id': `${siteConfig.url}/#website` },
      about: { '@id': `${siteConfig.url}/#organization` },
    },
    {
      '@type': 'OfferCatalog',
      '@id': `${siteConfig.url}/#services`,
      name: 'Noxas Web Development & Website Design Services',
      itemListElement: [
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Website Development',
            serviceType: 'Business & E-Commerce Website Development',
            description:
              'Fast, responsive, SEO-friendly business and e-commerce websites engineered for modern brands and growing startups.',
            provider: { '@id': `${siteConfig.url}/#organization` },
            areaServed: [
              { '@type': 'Country', name: 'India' },
              { '@type': 'Place', name: 'Worldwide' },
            ],
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Web Application Development',
            serviceType: 'Custom React & Next.js Web Application Development',
            description:
              'Scalable custom web applications and React software tailored to your workflow, product goals, and growth.',
            provider: { '@id': `${siteConfig.url}/#organization` },
            areaServed: [
              { '@type': 'Country', name: 'India' },
              { '@type': 'Place', name: 'Worldwide' },
            ],
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'UI/UX Design',
            serviceType: 'Website Design & UI/UX Design Services',
            description:
              'Professional website design and intuitive user interfaces built to engage visitors and drive conversions.',
            provider: { '@id': `${siteConfig.url}/#organization` },
            areaServed: [
              { '@type': 'Country', name: 'India' },
              { '@type': 'Place', name: 'Worldwide' },
            ],
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Website Maintenance',
            serviceType: 'Website Maintenance & Technical Support',
            description:
              'Reliable ongoing updates, security hardening, performance monitoring, and technical website support.',
            provider: { '@id': `${siteConfig.url}/#organization` },
            areaServed: [
              { '@type': 'Country', name: 'India' },
              { '@type': 'Place', name: 'Worldwide' },
            ],
          },
        },
      ],
    },
  ],
};

export const revalidate = 60;

export default async function HomePage() {
  const latestPosts = await getLatestPosts(3);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2.5 focus:rounded-full focus:bg-white focus:text-[#053D94] focus:font-hero-sans focus:text-sm focus:font-bold focus:shadow-xl"
      >
        Skip to main content
      </a>
      <main id="main-content">
        <HeroBand />
        <ServicesSection />
        <PortfolioSection />
        <AudienceSection />
        <RealProblemsSection />
        <WhyChooseNoxasSection />
        <ProcessSection />
        <TestimonialsSection />
        <BlogSection posts={latestPosts} />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
