import { Check } from 'lucide-react'
import { KEY_ADVANTAGES } from '../data/siteData.js'

export default function AudioGuideSection() {
  return (
    <section
      id="advantages"
      className="relative py-16 sm:py-20 starfield-bg overflow-hidden scroll-mt-24"
    >
      {/* Ambient gold glow */}
      <div
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[300px] blur-[140px] opacity-15"
        style={{ background: 'radial-gradient(circle, #f59e0b 0%, transparent 70%)' }}
      />

      <div className="relative z-10 max-w-[1040px] mx-auto px-4 sm:px-6">
        {/* Key Platform Advantages Card */}
        <div className="max-w-[780px] mx-auto rounded-3xl border border-amber-400/20 bg-gradient-to-b from-[#0c1018] to-[#080a10] p-5 sm:p-9 shadow-[0_20px_60px_rgba(0,0,0,0.65)]">
          <div className="flex items-center justify-center gap-3 sm:gap-4 mb-6 sm:mb-7">
            <span className="h-px w-6 sm:w-16 bg-gradient-to-r from-transparent to-amber-400/70" />
            <h3 className="text-center text-xs sm:text-base font-black tracking-[0.12em] sm:tracking-[0.18em] text-gold-gradient uppercase">
              KEY PLATFORM ADVANTAGES
            </h3>
            <span className="h-px w-6 sm:w-16 bg-gradient-to-l from-transparent to-amber-400/70" />
          </div>

          <div className="space-y-2.5 sm:space-y-3">
            {KEY_ADVANTAGES.map((adv) => (
              <div
                key={adv.id}
                className="flex items-center justify-between gap-3 sm:gap-4 px-3.5 sm:px-5 py-3 sm:py-3.5 rounded-xl border border-white/[0.08] bg-[#0e131e]/90 hover:border-amber-400/40 transition-colors"
              >
                <div className="flex items-center gap-3 sm:gap-3.5 min-w-0">
                  <span className="shrink-0 w-7 h-7 sm:w-8 sm:h-8 rounded-full border border-amber-400/40 bg-amber-500/10 flex items-center justify-center text-[11px] sm:text-xs font-extrabold text-amber-300">
                    {adv.id}
                  </span>
                  <span className="text-[13px] sm:text-[15px] font-semibold text-slate-100 leading-snug">
                    {adv.text}
                  </span>
                </div>
                <span className="shrink-0 w-6 h-6 rounded-full bg-emerald-500/15 border border-emerald-400/40 flex items-center justify-center text-emerald-400">
                  <Check className="w-3.5 h-3.5 stroke-[3]" />
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
