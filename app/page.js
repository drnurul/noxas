import HeroBand from '@/components/HeroBand';
import ServicesSection from '@/components/ServicesSection';
import PortfolioSection from '@/components/PortfolioSection';
import AudienceSection from '@/components/AudienceSection';
import RealProblemsSection from '@/components/RealProblemsSection';
import WhyChooseNoxasSection from '@/components/WhyChooseNoxasSection';
import ProcessSection from '@/components/ProcessSection';
import TestimonialsSection from '@/components/TestimonialsSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';

export default function HomePage() {
  return (
    <>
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
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
