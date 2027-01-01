import Link from 'next/link';
import { ArrowLeft, KeyRound, Lock, Terminal } from 'lucide-react';
import AdminStudioClient from '@/app/admin/[[...tool]]/AdminStudioClient';
import { isSanityConfigured } from '@/sanity/env';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Blog Admin Studio',
  robots: {
    index: false,
    follow: false,
  },
};

function SanitySetupChecklist() {
  return (
    <main className="min-h-screen bg-[#101C38] text-white font-inter flex items-center justify-center p-6">
      <div className="w-full max-w-2xl rounded-3xl bg-[#162547] border border-white/15 p-8 sm:p-10 shadow-2xl">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#176BFF]/25 border border-[#65C5FF]/40 text-xs font-bold uppercase tracking-[0.16em] text-[#65C5FF]">
          <Lock className="w-3.5 h-3.5" aria-hidden="true" />
          NOXAS Admin Studio
        </div>

        <h1 className="mt-4 font-bebas uppercase text-4xl sm:text-5xl tracking-[0.02em] text-white">
          Connect Your Sanity Project to Unlock /admin
        </h1>

        <p className="mt-3 text-sm sm:text-base text-[#DCEEFF]/85 leading-relaxed">
          Your public blog is currently running on the 5 built-in MDX articles. To enable
          the visual Sanity admin dashboard with login authentication and image uploads,
          complete these 3 quick steps:
        </p>

        <ol className="mt-6 space-y-4 text-sm text-[#DCEEFF]/90">
          <li className="rounded-2xl bg-[#101C38]/80 border border-white/10 p-4">
            <div className="font-bold text-white flex items-center gap-2">
              <KeyRound className="w-4 h-4 text-[#65C5FF]" aria-hidden="true" />
              1. Create a free Sanity project
            </div>
            <p className="mt-1 text-xs sm:text-sm text-[#DCEEFF]/75">
              Sign in at <span className="font-semibold text-white">sanity.io/manage</span>,
              create a project (Dataset: <code className="text-[#65C5FF]">production</code>),
              and add <code className="text-[#65C5FF]">http://localhost:3000</code> and{' '}
              <code className="text-[#65C5FF]">https://noxas.in</code> under API → CORS
              origins (with Credentials enabled).
            </p>
          </li>

          <li className="rounded-2xl bg-[#101C38]/80 border border-white/10 p-4">
            <div className="font-bold text-white flex items-center gap-2">
              <Terminal className="w-4 h-4 text-[#65C5FF]" aria-hidden="true" />
              2. Add your Project ID to .env.local (and Vercel)
            </div>
            <pre className="mt-2 p-3 rounded-xl bg-black/40 text-xs text-[#65C5FF] overflow-x-auto">
{`NEXT_PUBLIC_SANITY_PROJECT_ID=your_project_id
NEXT_PUBLIC_SANITY_DATASET=production`}
            </pre>
          </li>

          <li className="rounded-2xl bg-[#101C38]/80 border border-white/10 p-4">
            <div className="font-bold text-white">
              3. Import the 5 starter NOXAS articles (optional)
            </div>
            <p className="mt-1 text-xs sm:text-sm text-[#DCEEFF]/75">
              Create an Editor API token in Sanity, add{' '}
              <code className="text-[#65C5FF]">SANITY_API_WRITE_TOKEN</code> to{' '}
              <code className="text-[#65C5FF]">.env.local</code>, and run{' '}
              <code className="text-[#65C5FF]">npm run seed:sanity</code>.
            </p>
          </li>
        </ol>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-[#101C38] font-bold text-sm hover:bg-[#DCEEFF] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>View Blog</span>
          </Link>
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-white/25 text-white font-semibold text-sm hover:bg-white/10 transition-colors"
          >
            Back to Homepage
          </Link>
        </div>
      </div>
    </main>
  );
}

export default function AdminPage() {
  if (!isSanityConfigured) {
    return <SanitySetupChecklist />;
  }

  return <AdminStudioClient />;
}
