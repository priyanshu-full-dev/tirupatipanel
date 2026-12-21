import { Zap } from 'lucide-react'
import { LIVE_FEEDS } from '../data/siteData.js'
import { FeedBadge } from './BrandLogo.jsx'

export default function LiveFeedsMarquee() {
  const repeated = [...LIVE_FEEDS, ...LIVE_FEEDS]

  return (
    <section className="relative py-12 sm:py-14 border-b border-white/[0.06] bg-[#06080d]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 text-center mb-8">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-amber-400/35 bg-amber-500/[0.08] text-amber-300 text-[11px] font-bold tracking-[0.16em] uppercase">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
          <Zap className="w-3 h-3 fill-amber-400 text-amber-400" />
          <span>LIVE FEEDS</span>
        </div>
        <p className="mt-3 text-[11px] sm:text-xs font-bold tracking-[0.18em] text-slate-300/90 uppercase">
          OFFICIAL REAL-TIME LIVE SPORTS COVERAGE &amp; ODDS DATA
        </p>
      </div>

      {/* Marquee Track */}
      <div className="relative overflow-hidden marquee-wrapper">
        {/* Fade Edges */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 bg-gradient-to-r from-[#06080d] to-transparent z-10" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 bg-gradient-to-l from-[#06080d] to-transparent z-10" />

        <div className="animate-marquee-slow gap-5 px-2">
          {repeated.map((feed, idx) => (
            <div
              key={`${feed.id}-${idx}`}
              className="shrink-0 w-[168px] sm:w-[190px] h-[68px] rounded-xl border border-white/[0.08] bg-[#0b0f18] flex items-center justify-center px-4 hover:border-amber-400/40 transition-colors"
            >
              <FeedBadge style={feed.style} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
