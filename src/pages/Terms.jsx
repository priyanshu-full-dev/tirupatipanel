import { ArrowLeft, ShieldCheck } from 'lucide-react'
import { Link } from 'react-router-dom'
import { SITE_CONFIG } from '../data/siteData.js'

const TERMS_SECTIONS = [
  {
    title: '1. Informational & B2B Software Scope',
    body: `${SITE_CONFIG.fullName} (${SITE_CONFIG.domain}) provides informational resources and B2B/B2C white-label software architecture details only. We do not operate, promote, or facilitate online gambling for restricted jurisdictions.`,
  },
  {
    title: '2. Authorized Usage & Compliance',
    body: 'All platform demos, API integrations, and panel configurations are strictly intended for licensed operators and authorized enterprise partners operating in permitted regions in full compliance with local regulations.',
  },
  {
    title: '3. White Label & Master ID Onboarding',
    body: 'Custom branding, coin allocations, and Master ID activation timelines are confirmed directly through our official support desk after verification of partner details.',
  },
  {
    title: '4. Data Security & Intellectual Property',
    body: 'All visual assets, layouts, documentation, and technical architecture descriptions displayed on this site belong to Tirupati Master Panel or their respective owners. Unauthorized duplication is prohibited.',
  },
  {
    title: '5. Contact & Support Desk',
    body: `For legal, compliance, or partnership inquiries, please reach out directly to ${SITE_CONFIG.email} or connect with our 24/7 support desk.`,
  },
]

export default function Terms() {
  return (
    <main className="pt-[150px] pb-20 px-4 sm:px-6 starfield-bg min-h-screen">
      <div className="max-w-3xl mx-auto">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-xs font-bold tracking-wider uppercase text-amber-300 hover:text-amber-200 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Home</span>
        </Link>

        <div className="mt-6 rounded-3xl border border-amber-400/25 bg-gradient-to-b from-[#0d111b] to-[#080a10] p-7 sm:p-10 shadow-2xl">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-amber-400/35 bg-amber-500/10 text-amber-300 text-[10px] font-bold tracking-[0.16em] uppercase">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>LEGAL &amp; COMPLIANCE</span>
          </div>

          <h1
            className="mt-5 font-display font-black uppercase tracking-tight text-3xl sm:text-4xl text-white"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            TERMS &amp; <span className="text-gold-gradient">CONDITIONS</span>
          </h1>
          <p className="mt-2 text-xs text-slate-400">Last updated: December 2026</p>

          <div className="mt-8 space-y-6">
            {TERMS_SECTIONS.map((sec) => (
              <div
                key={sec.title}
                className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-5"
              >
                <h2 className="text-base font-bold text-amber-300">{sec.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-300/90">{sec.body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  )
}
