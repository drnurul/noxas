import { whatsappUrl } from '@/data/contact';

/**
 * Editable footer configuration for Noxas.
 * Update placeholder contact details, social profile URLs, newsletter endpoint,
 * and legal route paths when live destinations are configured.
 */
export const footerConfig = {
  brand: {
    name: 'NOXAS',
    tagline: 'CODE. CREATE. GROW.',
    description:
      'We build modern, responsive websites, custom web applications, and e-commerce experiences that help businesses in India and worldwide stand out and grow online.',
    cta: {
      label: "LET'S BUILD SOMETHING",
      href: '#contact',
    },
    closingStatementPrefix: 'BUILD',
    closingStatementHighlight: "WHAT'S NEXT.",
    copyright: '© 2026 NOXAS. ALL RIGHTS RESERVED.',
  },
  exploreLinks: [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#why-noxas' },
    { label: 'Services', href: '#services' },
    { label: 'Portfolio', href: '#portfolio' },
    { label: 'Our Process', href: '#process' },
    { label: 'Testimonials', href: '#testimonials' },
    { label: 'Contact', href: '#contact' },
  ],
  serviceLinks: [
    { label: 'Website Development', href: '#services' },
    { label: 'Web Application Development', href: '#services' },
    { label: 'UI/UX Design', href: '#services' },
    { label: 'Website Redesign', href: '#services' },
    { label: 'Website Maintenance', href: '#services' },
  ],
  contactInfo: {
    email: 'hello@noxas.com',
    location: 'Bengaluru, India',
    availability: 'Available for new projects',
    placeholderNote: 'Editable placeholder details',
  },
  socialLinks: [
    {
      id: 'instagram',
      label: 'Instagram',
      url: 'https://www.instagram.com/its.noxas/',
      ariaLabel: 'Follow Noxas on Instagram',
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      url: 'https://www.linkedin.com/in/noxas-agency',
      ariaLabel: 'Follow Noxas on LinkedIn',
    },
    {
      id: 'whatsapp',
      label: 'WhatsApp',
      url: whatsappUrl,
      ariaLabel: 'Chat with Noxas on WhatsApp',
    },
  ],
  newsletter: {
    heading: 'STAY IN THE LOOP.',
    description: 'Get updates on web design, technology, and digital growth.',
    endpointUrl: null,
  },
  legalLinks: [
    { label: 'Privacy Policy', href: null },
    { label: 'Terms & Conditions', href: null },
  ],
};
