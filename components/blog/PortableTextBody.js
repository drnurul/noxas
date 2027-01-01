import Image from 'next/image';
import Link from 'next/link';
import { PortableText } from '@portabletext/react';
import { Info, Lightbulb, Sparkles } from 'lucide-react';
import { createHeadingIdGenerator } from '@/lib/blog/utils';
import { urlForImage } from '@/sanity/lib/image';

function extractBlockPlainText(children) {
  if (typeof children === 'string') return children;
  if (Array.isArray(children)) return children.map(extractBlockPlainText).join('');
  if (children && typeof children === 'object' && children.props?.children) {
    return extractBlockPlainText(children.props.children);
  }
  return '';
}

function CalloutBlock({ value }) {
  const styles = {
    tip: {
      container: 'bg-[#DCEEFF]/55 border-[#176BFF]/30 text-[#101C38]',
      iconBg: 'bg-[#176BFF] text-white',
      Icon: Lightbulb,
    },
    info: {
      container: 'bg-[#F7F3E9] border-[#D9CFAF] text-[#101C38]',
      iconBg: 'bg-[#101C38] text-[#65C5FF]',
      Icon: Info,
    },
    highlight: {
      container: 'bg-gradient-to-br from-[#101C38] to-[#152A54] border-[#65C5FF]/30 text-white',
      iconBg: 'bg-[#176BFF] text-white',
      Icon: Sparkles,
    },
  };

  const active = styles[value?.type] || styles.tip;
  const Icon = active.Icon;

  return (
    <aside className={`my-8 rounded-2xl border p-5 sm:p-6 ${active.container}`} role="note">
      <div className="flex items-start gap-3.5">
        <span
          className={`inline-flex items-center justify-center w-8 h-8 rounded-xl shrink-0 mt-0.5 ${active.iconBg}`}
        >
          <Icon className="w-4 h-4" aria-hidden="true" />
        </span>
        <div className="min-w-0 flex-1">
          {value?.title && (
            <div className="font-inter text-sm sm:text-base font-bold mb-1.5">
              {value.title}
            </div>
          )}
          <p className="font-inter text-sm sm:text-[15px] leading-relaxed opacity-90 my-0">
            {value?.body}
          </p>
        </div>
      </div>
    </aside>
  );
}

/**
 * Render Sanity Portable Text content using NOXAS's exact editorial typography and TOC IDs.
 */
export default function PortableTextBody({ value = [] }) {
  const nextHeadingId = createHeadingIdGenerator();

  const components = {
    block: {
      h2: ({ children }) => {
        const id = nextHeadingId(extractBlockPlainText(children));
        return (
          <h2
            id={id}
            className="scroll-mt-28 mt-12 mb-4 font-bebas uppercase text-3xl sm:text-[36px] leading-[1.02] tracking-[0.02em] text-[#101C38] border-b border-[#E5DEC9] pb-2.5"
          >
            <a
              href={`#${id}`}
              className="hover:text-[#176BFF] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#176BFF] rounded-sm"
            >
              {children}
            </a>
          </h2>
        );
      },
      h3: ({ children }) => {
        const id = nextHeadingId(extractBlockPlainText(children));
        return (
          <h3
            id={id}
            className="scroll-mt-28 mt-8 mb-3 font-inter text-xl sm:text-[22px] font-bold leading-snug text-[#101C38]"
          >
            {children}
          </h3>
        );
      },
      normal: ({ children }) => (
        <p className="my-5 font-inter text-[16px] sm:text-[17px] leading-[1.8] text-[#283854]">
          {children}
        </p>
      ),
      blockquote: ({ children }) => (
        <blockquote className="my-7 pl-5 pr-4 py-4 border-l-4 border-[#176BFF] bg-[#DCEEFF]/40 rounded-r-2xl font-inter text-base sm:text-[17px] italic text-[#101C38]">
          {children}
        </blockquote>
      ),
    },
    list: {
      bullet: ({ children }) => (
        <ul className="my-5 space-y-2.5 pl-6 list-disc marker:text-[#176BFF] font-inter text-[16px] sm:text-[17px] leading-[1.75] text-[#283854]">
          {children}
        </ul>
      ),
      number: ({ children }) => (
        <ol className="my-5 space-y-2.5 pl-6 list-decimal marker:font-bold marker:text-[#176BFF] font-inter text-[16px] sm:text-[17px] leading-[1.75] text-[#283854]">
          {children}
        </ol>
      ),
    },
    listItem: {
      bullet: ({ children }) => <li className="pl-1">{children}</li>,
      number: ({ children }) => <li className="pl-1">{children}</li>,
    },
    marks: {
      strong: ({ children }) => (
        <strong className="font-bold text-[#101C38]">{children}</strong>
      ),
      code: ({ children }) => (
        <code className="px-1.5 py-0.5 rounded-md bg-[#DCEEFF]/70 text-[#101C38] font-mono text-[0.88em] font-semibold">
          {children}
        </code>
      ),
      link: ({ value: linkValue, children }) => {
        const href = linkValue?.href || '#';
        const isInternal = href.startsWith('/') || href.startsWith('#');
        if (isInternal) {
          return (
            <Link
              href={href}
              className="font-semibold text-[#176BFF] underline decoration-[#65C5FF] decoration-2 underline-offset-4 hover:text-[#101C38] transition-colors"
            >
              {children}
            </Link>
          );
        }
        return (
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-[#176BFF] underline decoration-[#65C5FF] decoration-2 underline-offset-4 hover:text-[#101C38] transition-colors"
          >
            {children}
          </a>
        );
      },
    },
    types: {
      image: ({ value: imgValue }) => {
        const builder = urlForImage(imgValue);
        const imageUrl = builder ? builder.width(1200).url() : null;
        if (!imageUrl) return null;

        return (
          <figure className="my-8 overflow-hidden rounded-2xl border border-[#E5DEC9] bg-[#F7F3E9]">
            <div className="relative aspect-[16/9] w-full">
              <Image
                src={imageUrl}
                alt={imgValue?.alt || 'NOXAS Blog illustration'}
                fill
                sizes="(max-width: 1024px) 100vw, 760px"
                className="object-cover"
              />
            </div>
            {imgValue?.caption && (
              <figcaption className="px-4 py-2.5 text-xs font-inter text-[#4C5C75] text-center border-t border-[#E5DEC9]">
                {imgValue.caption}
              </figcaption>
            )}
          </figure>
        );
      },
      callout: CalloutBlock,
      codeBlock: ({ value: codeValue }) => (
        <pre className="my-6 p-4 sm:p-5 rounded-2xl bg-[#101C38] text-[#DCEEFF] overflow-x-auto text-sm leading-relaxed border border-white/10 shadow-lg">
          <code>{codeValue?.code}</code>
        </pre>
      ),
    },
  };

  return <PortableText value={value} components={components} />;
}
