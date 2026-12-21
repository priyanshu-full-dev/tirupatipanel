import {
  BarChart3,
  CheckCircle2,
  Clock,
  Headphones,
  Lock,
  Rocket,
  Shield,
  ShieldCheck,
  Smartphone,
  Trophy,
} from 'lucide-react'
import { ENTERPRISE_SOLUTIONS, UNIQUE_SELLING_POINTS } from '../data/siteData.js'

const CARD_META = {
  rapid: { num: '01', tag: 'SPEED', metric: 'Avg. 15 Min Setup' },
  compliance: { num: '02', tag: 'TRUST', metric: '99.99% Uptime SLA' },
  analytics: { num: '03', tag: 'INSIGHTS', metric: 'Real-Time Reports' },
  mobile: { num: '04', tag: 'MOBILE', metric: 'All Devices Ready' },
  security: { num: '05', tag: 'SECURITY', metric: 'SSL + DDoS Shield' },
  support: { num: '06', tag: '24/7 DESK', metric: 'WhatsApp & Telegram' },
}

function SolutionIcon({ name }) {
  const cls = 'w-5 h-5 text-slate-950 stroke-[2.2]'
  switch (name) {
    case 'rocket':
      return <Rocket className={cls} />
    case 'shield':
      return <ShieldCheck className={cls} />
    case 'chart':
      return <BarChart3 className={cls} />
    case 'smartphone':
      return <Smartphone className={cls} />
    case 'lock':
      return <Lock className={cls} />
    case 'headphones':
      return <Headphones className={cls} />
    default:
      return <Shield className={cls} />
  }
}

function UspIcon({ name }) {
  const cls = 'w-5 h-5 text-amber-400 shrink-0'
  switch (name) {
    case 'clock':
      return <Clock className={cls} />
    case 'trophy':
      return <Trophy className={cls} />
    default:
      return <Shield className={cls} />
  }
}

export default function FeaturesSection() {
  return (
    <section className="relative py-20 sm:py-24 starfield-bg border-t border-white/[0.06] overflow-hidden">
      {/* Subtle architectural background glows */}
      <div
        className="pointer-events-none absolute top-24 left-1/2 -translate-x-1/2 w-[780px] h-[340px] blur-[150px] opacity-[0.13]"
        style={{ background: 'radial-gradient(circle, #fbbf24 0%, transparent 70%)' }}
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.4) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.4) 1px, transparent 1px)',
          backgroundSize: '72px 72px',
          maskImage: 'radial-gradient(ellipse 75% 55% at 50% 42%, black, transparent)',
          WebkitMaskImage: 'radial-gradient(ellipse 75% 55% at 50% 42%, black, transparent)',
        }}
      />

      <div className="relative z-10 max-w-[1280px] mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-amber-400/35 bg-amber-500/[0.08] text-amber-300 text-[10px] sm:text-[11px] font-bold tracking-[0.18em] uppercase">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400 shadow-[0_0_8px_#fbbf24]" />
            <span>ENGINEERED FOR SUCCESS</span>
          </span>

          <h2
            className="mt-5 font-display font-black uppercase tracking-tight text-[32px] sm:text-[42px] lg:text-[48px] leading-[1.06]"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            <span className="text-white">ENTERPRISE-GRADE </span>
            <span className="text-gold-gradient">SOLUTIONS</span>
          </h2>

          <p className="mt-3.5 text-sm sm:text-[15.5px] text-slate-400 leading-relaxed">
            Everything you need to run a fast, secure, and reliable{' '}
            <span className="text-amber-300/95 font-medium">Tirupati Panel</span> setup on Live DNS.
          </p>
        </div>

        {/* Modern Left-Aligned Bento Cards Grid */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {ENTERPRISE_SOLUTIONS.map((item) => {
            const meta = CARD_META[item.id] ?? { num: '00', tag: 'CORE', metric: '24/7 Ready' }
            return (
              <div
                key={item.id}
                className="group relative rounded-2xl border border-white/[0.08] bg-gradient-to-b from-[#0e121c]/95 via-[#090c13]/95 to-[#07090f] p-6 sm:p-7 flex flex-col overflow-hidden transition-all duration-300 hover:-translate-y-1.5 hover:border-amber-400/50 hover:shadow-[0_18px_48px_rgba(0,0,0,0.65),0_0_32px_rgba(245,176,20,0.12)]"
              >
                {/* Animated Top Hairline Gold Edge */}
                <div className="pointer-events-none absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-amber-400/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                {/* Corner ambient glow on hover */}
                <div
                  className="pointer-events-none absolute -top-16 -right-16 w-40 h-40 rounded-full opacity-0 group-hover:opacity-25 blur-3xl transition-opacity duration-500"
                  style={{ background: 'radial-gradient(circle, #fbbf24 0%, transparent 70%)' }}
                />

                {/* Card Top Row: Gold Icon Badge + Tag & Ghost Number */}
                <div className="relative z-10 flex items-start justify-between gap-4">
                  <div className="relative w-12 h-12 rounded-xl bg-gold-gradient flex items-center justify-center shadow-[0_6px_20px_rgba(245,176,20,0.3)] group-hover:scale-105 group-hover:shadow-[0_8px_28px_rgba(245,176,20,0.45)] transition-all">
                    <SolutionIcon name={item.icon} />
                  </div>

                  <div className="flex flex-col items-end leading-none">
                    <span
                      className="text-[26px] font-black tracking-tight text-white/[0.08] group-hover:text-amber-400/25 transition-colors select-none"
                      style={{ fontFamily: 'var(--font-display)' }}
                    >
                      {meta.num}
                    </span>
                    <span className="mt-1 px-2.5 py-0.5 rounded-full border border-amber-400/25 bg-amber-500/[0.07] text-[9px] font-bold tracking-[0.16em] text-amber-300/90 uppercase">
                      {meta.tag}
                    </span>
                  </div>
                </div>

                {/* Card Content */}
                <h3 className="relative z-10 mt-6 text-[18px] font-bold tracking-tight text-white group-hover:text-amber-100 transition-colors">
                  {item.title}
                </h3>
                <p className="relative z-10 mt-2.5 text-[13.5px] leading-relaxed text-slate-400 flex-1">
                  {item.description}
                </p>

                {/* Bottom Metric Footer Strip */}
                <div className="relative z-10 mt-6 pt-4 border-t border-white/[0.07] flex items-center justify-between text-[11px]">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-300/95">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                    <span>{meta.metric}</span>
                  </span>
                  <span className="h-1.5 w-8 rounded-full bg-white/10 overflow-hidden">
                    <span className="block h-full w-1/3 group-hover:w-full rounded-full bg-gold-gradient transition-all duration-500" />
                  </span>
                </div>
              </div>
            )
          })}
        </div>

        {/* Redesigned Unified USP Bar */}
        <div className="mt-20 sm:mt-24">
          <div className="text-center mb-10">
            <span className="text-[10px] sm:text-[11px] font-bold tracking-[0.2em] text-amber-300/90 uppercase">
              WHY PARTNERS CHOOSE US
            </span>
            <h2
              className="mt-2 font-display font-black uppercase tracking-tight text-[28px] sm:text-[36px] text-gold-gradient"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              OUR UNIQUE SELLING POINTS
            </h2>
          </div>

          <div className="rounded-3xl border border-amber-400/20 bg-gradient-to-b from-[#0d111b]/95 to-[#07090f] overflow-hidden shadow-[0_24px_70px_rgba(0,0,0,0.65)]">
            <div className="h-px w-full bg-gradient-to-r from-transparent via-amber-400/60 to-transparent" />
            <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-white/[0.08]">
              {UNIQUE_SELLING_POINTS.map((usp, idx) => (
                <div
                  key={usp.id}
                  className="group p-7 sm:p-8 hover:bg-amber-500/[0.03] transition-colors flex flex-col"
                >
                  <div className="flex items-center justify-between">
                    <div className="w-11 h-11 rounded-xl border border-amber-400/30 bg-amber-500/10 flex items-center justify-center group-hover:border-amber-400/60 group-hover:bg-amber-500/15 transition-colors">
                      <UspIcon name={usp.icon} />
                    </div>
                    <span className="text-xs font-extrabold tracking-[0.18em] text-amber-400/60">
                      0{idx + 1}
                    </span>
                  </div>
                  <h3 className="mt-5 text-[17px] font-bold text-white group-hover:text-amber-200 transition-colors">
                    {usp.title}
                  </h3>
                  <p className="mt-2.5 text-[13.5px] leading-relaxed text-slate-400">
                    {usp.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
