import Link from 'next/link';
import { Info, Lightbulb, Sparkles } from 'lucide-react';
import { createHeadingIdGenerator } from '@/lib/blog/utils';

function extractTextFromChildren(children) {
  if (typeof children === 'string' || typeof children === 'number') {
    return String(children);
  }
  if (Array.isArray(children)) {
    return children.map(extractTextFromChildren).join('');
  }
  if (children && typeof children === 'object' && children.props?.children) {
    return extractTextFromChildren(children.props.children);
  }
  return '';
}

function Callout({ type = 'tip', title, children }) {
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

  const active = styles[type] || styles.tip;
  const Icon = active.Icon;

  return (
    <aside
      className={`my-8 rounded-2xl border p-5 sm:p-6 ${active.container}`}
      role="note"
    >
      <div className="flex items-start gap-3.5">
        <span
          className={`inline-flex items-center justify-center w-8 h-8 rounded-xl shrink-0 mt-0.5 ${active.iconBg}`}
        >
          <Icon className="w-4 h-4" aria-hidden="true" />
        </span>
        <div className="min-w-0 flex-1">
          {title && (
            <div className="font-inter text-sm sm:text-base font-bold mb-1.5">
              {title}
            </div>
          )}
          <div className="font-inter text-sm sm:text-[15px] leading-relaxed opacity-90 [&>p]:my-0">
            {children}
          </div>
        </div>
      </div>
    </aside>
  );
}

/**
 * Factory creating per-render MDX component mappings so heading IDs stay deterministic
 * and synchronized with `extractHeadings()` in the Table of Contents.
 */
export function createMdxComponents() {
  const nextHeadingId = createHeadingIdGenerator();

  return {
    Callout,
    h2: ({ children, ...props }) => {
      const id = nextHeadingId(extractTextFromChildren(children));
      return (
        <h2
          id={id}
          className="scroll-mt-28 mt-12 mb-4 font-bebas uppercase text-3xl sm:text-[36px] leading-[1.02] tracking-[0.02em] text-[#101C38] border-b border-[#E5DEC9] pb-2.5"
          {...props}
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
    h3: ({ children, ...props }) => {
      const id = nextHeadingId(extractTextFromChildren(children));
      return (
        <h3
          id={id}
          className="scroll-mt-28 mt-8 mb-3 font-inter text-xl sm:text-[22px] font-bold leading-snug text-[#101C38]"
          {...props}
        >
          {children}
        </h3>
      );
    },
    p: ({ children, ...props }) => (
      <p
        className="my-5 font-inter text-[16px] sm:text-[17px] leading-[1.8] text-[#283854]"
        {...props}
      >
        {children}
      </p>
    ),
    ul: ({ children, ...props }) => (
      <ul
        className="my-5 space-y-2.5 pl-6 list-disc marker:text-[#176BFF] font-inter text-[16px] sm:text-[17px] leading-[1.75] text-[#283854]"
        {...props}
      >
        {children}
      </ul>
    ),
    ol: ({ children, ...props }) => (
      <ol
        className="my-5 space-y-2.5 pl-6 list-decimal marker:font-bold marker:text-[#176BFF] font-inter text-[16px] sm:text-[17px] leading-[1.75] text-[#283854]"
        {...props}
      >
        {children}
      </ol>
    ),
    li: ({ children, ...props }) => (
      <li className="pl-1" {...props}>
        {children}
      </li>
    ),
    blockquote: ({ children, ...props }) => (
      <blockquote
        className="my-7 pl-5 pr-4 py-4 border-l-4 border-[#176BFF] bg-[#DCEEFF]/40 rounded-r-2xl font-inter text-base sm:text-[17px] italic text-[#101C38] [&>p]:my-0"
        {...props}
      >
        {children}
      </blockquote>
    ),
    strong: ({ children, ...props }) => (
      <strong className="font-bold text-[#101C38]" {...props}>
        {children}
      </strong>
    ),
    a: ({ href = '', children, ...props }) => {
      const isInternal = href.startsWith('/') || href.startsWith('#');
      if (isInternal) {
        return (
          <Link
            href={href}
            className="font-semibold text-[#176BFF] underline decoration-[#65C5FF] decoration-2 underline-offset-4 hover:text-[#101C38] transition-colors"
            {...props}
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
          {...props}
        >
          {children}
        </a>
      );
    },
    code: ({ children, ...props }) => (
      <code
        className="px-1.5 py-0.5 rounded-md bg-[#DCEEFF]/70 text-[#101C38] font-mono text-[0.88em] font-semibold"
        {...props}
      >
        {children}
      </code>
    ),
    pre: ({ children, ...props }) => (
      <pre
        className="my-6 p-4 sm:p-5 rounded-2xl bg-[#101C38] text-[#DCEEFF] overflow-x-auto text-sm leading-relaxed border border-white/10 shadow-lg"
        {...props}
      >
        {children}
      </pre>
    ),
    hr: (props) => <hr className="my-10 border-[#E5DEC9]" {...props} />,
    table: ({ children, ...props }) => (
      <div className="my-8 overflow-x-auto rounded-2xl border border-[#DCEEFF] bg-white shadow-sm">
        <table className="w-full text-left border-collapse font-inter text-sm" {...props}>
          {children}
        </table>
      </div>
    ),
    thead: ({ children, ...props }) => (
      <thead className="bg-[#101C38] text-white" {...props}>
        {children}
      </thead>
    ),
    th: ({ children, ...props }) => (
      <th className="px-4 py-3.5 font-semibold tracking-wide text-xs uppercase" {...props}>
        {children}
      </th>
    ),
    td: ({ children, ...props }) => (
      <td className="px-4 py-3.5 border-t border-[#EAE5D8] text-[#283854]" {...props}>
        {children}
      </td>
    ),
  };
}
