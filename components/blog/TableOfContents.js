'use client';

import { useEffect, useState } from 'react';
import { ListTree } from 'lucide-react';

/**
 * Interactive Table of Contents synced to article headings via IntersectionObserver.
 */
export default function TableOfContents({ headings = [] }) {
  const [activeId, setActiveId] = useState(headings[0]?.id || '');

  useEffect(() => {
    if (headings.length === 0 || typeof IntersectionObserver === 'undefined') {
      return undefined;
    }

    const elements = headings
      .map((item) => document.getElementById(item.id))
      .filter(Boolean);

    if (elements.length === 0) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-18% 0px -68% 0px',
        threshold: [0, 1],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [headings]);

  if (!headings || headings.length === 0) {
    return null;
  }

  return (
    <nav
      aria-label="Table of contents"
      className="rounded-3xl bg-white border border-[#E5DEC9] p-5 sm:p-6 shadow-[0_14px_30px_-14px_rgba(16,28,56,0.08)]"
    >
      <div className="flex items-center gap-2 pb-3.5 border-b border-[#EFEAD9]">
        <span className="inline-flex items-center justify-center w-8 h-8 rounded-xl bg-[#DCEEFF] text-[#176BFF]">
          <ListTree className="w-4 h-4" aria-hidden="true" />
        </span>
        <h2 className="font-inter text-xs font-bold tracking-[0.16em] uppercase text-[#101C38]">
          In This Article
        </h2>
      </div>

      <ul className="mt-4 space-y-1.5">
        {headings.map((heading) => {
          const isActive = activeId === heading.id;
          const isSub = heading.level === 3;

          return (
            <li key={heading.id}>
              <a
                href={`#${heading.id}`}
                onClick={() => setActiveId(heading.id)}
                className={`block rounded-xl py-2 pr-3 font-inter text-[13px] leading-snug transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#176BFF] ${
                  isSub ? 'pl-6' : 'pl-3'
                } ${
                  isActive
                    ? 'bg-[#DCEEFF]/75 text-[#176BFF] font-semibold border-l-2 border-[#176BFF]'
                    : 'text-[#465773] hover:text-[#101C38] hover:bg-[#F7F3E9]'
                }`}
              >
                {heading.text}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
