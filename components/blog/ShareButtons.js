'use client';

import { useState } from 'react';
import { Check, Copy, Linkedin, Share2 } from 'lucide-react';

/**
 * Social sharing actions for individual blog articles.
 */
export default function ShareButtons({ url, title }) {
  const [copied, setCopied] = useState(false);

  const encodedUrl = encodeURIComponent(url);
  const encodedTitle = encodeURIComponent(title);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-2.5">
      <span className="inline-flex items-center gap-1.5 font-inter text-xs font-bold uppercase tracking-[0.14em] text-[#4C5C75] mr-1">
        <Share2 className="w-3.5 h-3.5 text-[#176BFF]" aria-hidden="true" />
        Share
      </span>

      <a
        href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Share this article on LinkedIn"
        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white border border-[#DCE2EC] text-[#101C38] font-inter text-xs font-semibold hover:border-[#176BFF] hover:text-[#176BFF] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#176BFF]"
      >
        <Linkedin className="w-3.5 h-3.5" aria-hidden="true" />
        <span>LinkedIn</span>
      </a>

      <a
        href={`https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Share this article on X"
        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white border border-[#DCE2EC] text-[#101C38] font-inter text-xs font-semibold hover:border-[#176BFF] hover:text-[#176BFF] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#176BFF]"
      >
        <span>X / Twitter</span>
      </a>

      <a
        href={`https://wa.me/?text=${encodedTitle}%20${encodedUrl}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Share this article on WhatsApp"
        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white border border-[#DCE2EC] text-[#101C38] font-inter text-xs font-semibold hover:border-[#176BFF] hover:text-[#176BFF] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#176BFF]"
      >
        <span>WhatsApp</span>
      </a>

      <button
        type="button"
        onClick={handleCopy}
        aria-label="Copy article link"
        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#DCEEFF]/70 border border-[#65C5FF]/40 text-[#101C38] font-inter text-xs font-semibold hover:bg-[#176BFF] hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#176BFF]"
      >
        {copied ? (
          <>
            <Check className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Copied</span>
          </>
        ) : (
          <>
            <Copy className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Copy Link</span>
          </>
        )}
      </button>
    </div>
  );
}
