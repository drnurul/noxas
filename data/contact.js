/**
 * Editable contact configuration for Noxas.
 * Update email/location placeholders and configure `endpointUrl`
 * (e.g. '/api/contact' or a form service URL) before going live.
 */
const WHATSAPP_NUMBER = '+91 8637874951';
const WHATSAPP_DIGITS = WHATSAPP_NUMBER.replace(/\D/g, '');
const WHATSAPP_PREFILL = encodeURIComponent(
  "Hi Noxas! I'd like to get started on a web project."
);

export const whatsappUrl = `https://wa.me/${WHATSAPP_DIGITS}?text=${WHATSAPP_PREFILL}`;

export function buildWhatsappInquiryUrl({
  name,
  email,
  company,
  service,
  budget,
  message,
}) {
  const lines = [
    'Hi Noxas! New Project Inquiry:',
    `Name: ${name.trim()}`,
    `Email: ${email.trim()}`,
    company?.trim() ? `Company: ${company.trim()}` : null,
    `Service: ${service}`,
    `Budget: ${budget}`,
    `Project Details: ${message.trim()}`,
  ].filter(Boolean);

  return `https://wa.me/${WHATSAPP_DIGITS}?text=${encodeURIComponent(lines.join('\n'))}`;
}

export const contactConfig = {
  availability: 'Available for new projects and collaborations.',
  endpointUrl: null,
  whatsappNumber: WHATSAPP_NUMBER,
  whatsappUrl,
  channels: [
    {
      id: 'email',
      label: 'EMAIL US',
      value: 'hello@noxas.com',
      note: 'Editable placeholder email',
    },
    {
      id: 'phone',
      label: 'WHATSAPP',
      value: WHATSAPP_NUMBER,
      note: 'Chat directly on WhatsApp',
      href: whatsappUrl,
    },
    {
      id: 'location',
      label: 'OUR LOCATION',
      value: 'Bengaluru, India',
      note: 'Editable studio location',
    },
  ],
  serviceOptions: [
    'Website Development',
    'Website Redesign',
    'Web Application Development',
    'UI/UX Design',
    'Website Maintenance',
    'Other',
  ],
  budgetRanges: [
    'Under ₹25,000',
    '₹25,000 – ₹50,000',
    '₹50,000 – ₹1,00,000',
    '₹1,00,000+',
    'Not sure yet',
  ],
};
