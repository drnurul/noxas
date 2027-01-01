import Link from 'next/link';
import { ArrowLeft, ArrowRight, FileQuestion } from 'lucide-react';
import HeroNavbar from '@/components/HeroNavbar';
import Footer from '@/components/Footer';

export default function BlogArticleNotFound() {
  return (
    <>
      <HeroNavbar alwaysSolid />

      <main
        id="main-content"
        className="min-h-[75vh] bg-[#F7F3E9] text-[#101C38] font-inter pt-36 pb-20 flex items-center"
      >
        <div className="max-w-2xl mx-auto px-6 text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-[#DCEEFF] text-[#176BFF] mb-6">
            <FileQuestion className="w-8 h-8" aria-hidden="true" />
          </div>

          <span className="block font-inter text-xs font-bold uppercase tracking-[0.2em] text-[#176BFF]">
            404 · Article Not Found
          </span>

          <h1 className="mt-3 font-bebas uppercase text-5xl sm:text-6xl leading-[0.96] text-[#101C38]">
            This Article Has Moved or Doesn&apos;t Exist
          </h1>

          <p className="mt-4 font-inter text-base text-[#465773] leading-relaxed">
            The blog post you&apos;re looking for isn&apos;t available at this URL. Explore
            our latest guides on web development, UI/UX design, and SEO instead.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#176BFF] text-white font-inter text-sm font-bold shadow-lg shadow-[#176BFF]/25 hover:bg-[#101C38] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#176BFF]"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Back to All Articles</span>
            </Link>

            <Link
              href="/#contact"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white border border-[#DCE2EC] text-[#101C38] font-inter text-sm font-semibold hover:border-[#176BFF] hover:text-[#176BFF] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#176BFF]"
            >
              <span>Contact NOXAS</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
