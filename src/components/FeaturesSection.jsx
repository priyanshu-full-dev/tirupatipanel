import {
  BarChart3,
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

function SolutionIcon({ name }) {
  const cls = 'w-6 h-6 text-amber-400'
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
  const cls = 'w-4 h-4 text-amber-400 shrink-0'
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
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
        {/* Enterprise-Grade Solutions */}
        <div className="text-center max-w-2xl mx-auto">
          <span className="inline-flex items-center px-4 py-1.5 rounded-full border border-amber-400/35 bg-amber-500/[0.08] text-amber-300 text-[10px] sm:text-[11px] font-bold tracking-[0.16em] uppercase">
            ENGINEERED FOR SUCCESS
          </span>

          <h2
            className="mt-5 font-display font-black uppercase tracking-tight text-[32px] sm:text-[42px] lg:text-[46px] leading-[1.08]"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            <span className="text-white">ENTERPRISE-GRADE </span>
            <span className="text-gold-gradient">SOLUTIONS</span>
          </h2>

          <p className="mt-3 text-sm sm:text-[15px] text-slate-400">
            Everything you need to run a fast, secure, and reliable Tirupati Panel setup.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {ENTERPRISE_SOLUTIONS.map((item) => (
            <div
              key={item.id}
              className="group relative rounded-2xl border border-white/[0.09] bg-gradient-to-br from-[#14120c] via-[#0b0d14] to-[#080a0f] p-8 text-center overflow-hidden glow-card-hover"
            >
              {/* Soft top-left gold sheen */}
              <div
                className="pointer-events-none absolute -top-12 -left-12 w-36 h-36 rounded-full opacity-20 blur-2xl group-hover:opacity-35 transition-opacity"
                style={{ background: 'radial-gradient(circle, #fbbf24 0%, transparent 70%)' }}
              />

              <div className="relative z-10 mx-auto w-14 h-14 rounded-2xl border border-amber-400/35 bg-amber-500/10 flex items-center justify-center shadow-[0_0_24px_rgba(245,176,20,0.12)] group-hover:scale-105 transition-transform">
                <SolutionIcon name={item.icon} />
              </div>

              <h3 className="relative z-10 mt-6 text-lg font-bold text-white">{item.title}</h3>
              <p className="relative z-10 mt-3 text-[13.5px] leading-relaxed text-slate-400">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        {/* Our Unique Selling Points */}
        <div className="mt-24">
          <h2
            className="text-center font-display font-black uppercase tracking-tight text-[28px] sm:text-[36px] text-gold-gradient"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            OUR UNIQUE SELLING POINTS
          </h2>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-5">
            {UNIQUE_SELLING_POINTS.map((usp) => (
              <div
                key={usp.id}
                className="rounded-2xl border border-white/[0.09] bg-[#0a0d15]/95 p-6 sm:p-7 glow-card-hover"
              >
                <div className="flex items-center gap-2.5">
                  <UspIcon name={usp.icon} />
                  <h3 className="text-base font-bold text-white">{usp.title}</h3>
                </div>
                <p className="mt-3 text-[13.5px] leading-relaxed text-slate-400">
                  {usp.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
