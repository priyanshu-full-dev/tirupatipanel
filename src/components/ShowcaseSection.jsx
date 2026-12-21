import { useEffect, useState } from 'react'
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Rocket,
  Sparkles,
  TrendingUp,
} from 'lucide-react'
import { SHOWCASE_HIGHLIGHTS, SHOWCASE_SLIDES } from '../data/siteData.js'

export default function ShowcaseSection({ onOpenContact }) {
  const [slideIdx, setSlideIdx] = useState(0)

  useEffect(() => {
    const t = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % SHOWCASE_SLIDES.length)
    }, 5000)
    return () => clearInterval(t)
  }, [])

  const slide = SHOWCASE_SLIDES[slideIdx]

  const scrollToAdvantages = () => {
    const el = document.querySelector('#advantages')
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="about"
      className="relative py-20 sm:py-24 border-t border-white/[0.06] bg-[#06080d] overflow-hidden scroll-mt-24"
    >
      {/* Subtle amber ambient glow */}
      <div
        className="pointer-events-none absolute top-0 left-1/4 w-[500px] h-[360px] blur-[140px] opacity-15"
        style={{ background: 'radial-gradient(circle, #f59e0b 0%, transparent 70%)' }}
      />

      <div className="relative z-10 max-w-[1280px] mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left Column */}
        <div className="lg:col-span-6 space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-amber-400/35 bg-amber-500/[0.08] text-amber-300 text-[10px] sm:text-[11px] font-bold tracking-[0.16em] uppercase">
            <Sparkles className="w-3.5 h-3.5" />
            <span>B2B &amp; B2C PANEL PROVIDER</span>
          </div>

          <h2
            className="font-display font-black uppercase tracking-tight leading-[1.08] text-[28px] sm:text-[38px] lg:text-[42px]"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            <span className="block text-white">TIRUPATI PANEL</span>
            <span className="block text-gold-gradient mt-1">
              SUPER FAST B2B &amp; B2C SOLUTIONS
            </span>
          </h2>

          <p className="text-sm sm:text-[15px] text-slate-300/90 leading-relaxed">
            <strong className="text-white font-semibold">Tirupati Panel</strong> offers B2B &amp;
            B2C panels, rental sites, and custom whitelabel development on your own domain with{' '}
            <strong className="text-amber-400 font-semibold">Live DNS via Tirupatipanel.com</strong>
            . Launch with instant activation and 24/7 WhatsApp support (
            <strong className="text-amber-300 font-semibold">+1 581 900 1966</strong>).
          </p>

          {/* 2x2 Feature Chips */}
          <div className="grid sm:grid-cols-2 gap-3.5 pt-1">
            {SHOWCASE_HIGHLIGHTS.map((item) => (
              <div
                key={item}
                className="flex items-center gap-3 px-4 py-3.5 rounded-xl border border-white/[0.09] bg-[#0b0f18] hover:border-amber-400/35 transition-colors"
              >
                <span className="shrink-0 w-6 h-6 rounded-full border border-amber-400/40 bg-amber-500/10 flex items-center justify-center text-amber-400">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                </span>
                <span className="text-[13px] font-semibold text-slate-100">{item}</span>
              </div>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 sm:gap-3.5 pt-2">
            <button
              type="button"
              onClick={() => onOpenContact('White Label Brand Launch')}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-gold-gradient text-slate-950 font-extrabold text-xs tracking-[0.1em] uppercase glow-gold transition-transform active:scale-95 cursor-pointer"
            >
              <Rocket className="w-4 h-4" />
              <span>LAUNCH YOUR BRAND NOW</span>
            </button>

            <button
              type="button"
              onClick={scrollToAdvantages}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full border border-white/15 bg-white/[0.04] hover:border-amber-400/50 hover:text-amber-300 text-slate-100 font-semibold text-xs tracking-wide transition-colors cursor-pointer"
            >
              <CheckCircle2 className="w-4 h-4 text-amber-400" />
              <span>View Key Advantages</span>
            </button>
          </div>
        </div>

        {/* Right Column: Live Platform Showcase Carousel */}
        <div className="lg:col-span-6">
          <div className="relative rounded-3xl border border-amber-400/25 bg-[#0a0d15] p-2.5 sm:p-3 shadow-[0_24px_70px_rgba(0,0,0,0.75)] overflow-hidden">
            <div
              className={`relative min-h-[360px] sm:min-h-[420px] rounded-2xl bg-gradient-to-br ${slide.accent} border border-white/10 px-5 pt-6 pb-16 sm:px-14 sm:py-8 flex flex-col justify-between overflow-hidden`}
            >
              {/* Decorative radial rings */}
              <div className="pointer-events-none absolute -right-20 -bottom-20 w-72 h-72 rounded-full border border-amber-400/15" />
              <div className="pointer-events-none absolute -right-8 -bottom-8 w-52 h-52 rounded-full border border-amber-400/20" />
              <div
                className="pointer-events-none absolute inset-0 opacity-20"
                style={{
                  backgroundImage:
                    'radial-gradient(circle at 80% 25%, rgba(251,191,36,0.45), transparent 45%)',
                }}
              />

              {/* Top Tag */}
              <div className="relative z-10 flex flex-wrap items-center justify-between gap-2">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-emerald-400/35 bg-black/50 backdrop-blur-md text-[9.5px] sm:text-[10px] font-bold tracking-[0.14em] sm:tracking-[0.16em] text-emerald-300 uppercase">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
                  <span>{slide.tag}</span>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-black/40 border border-white/10 text-[9.5px] sm:text-[10px] font-bold text-amber-300 tracking-wider">
                  TIRUPATI PANEL
                </span>
              </div>

              {/* Center Visual Headline */}
              <div className="relative z-10 my-5 sm:my-6">
                <p className="text-amber-300/95 font-semibold italic text-base sm:text-xl">
                  {slide.eyebrow}
                </p>
                <h3
                  className="mt-1 font-display font-black uppercase text-[26px] sm:text-[42px] leading-[1.04] tracking-tight text-white drop-shadow-lg"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {slide.title}
                </h3>
                <p className="mt-2.5 sm:mt-3 text-xs sm:text-sm text-slate-300 max-w-md leading-relaxed">
                  {slide.subtitle}
                </p>

                <div className="mt-4 sm:mt-5 inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-amber-500/15 border border-amber-400/35 text-amber-300 text-[10px] sm:text-[11px] font-bold tracking-wider">
                  <TrendingUp className="w-3.5 h-3.5 shrink-0" />
                  <span>{slide.pillText}</span>
                </div>
              </div>

              {/* Bottom Mini Metrics Grid */}
              <div className="relative z-10 grid grid-cols-3 gap-2 sm:gap-2.5">
                {slide.metrics.map((m) => (
                  <div
                    key={m.label}
                    className="rounded-xl bg-black/45 border border-white/10 backdrop-blur-md p-2.5 sm:p-3 text-center"
                  >
                    <div className="text-sm sm:text-lg font-black text-gold-gradient leading-none">
                      {m.val}
                    </div>
                    <div className="mt-1 text-[9px] sm:text-[10px] text-slate-300/80 uppercase tracking-wider leading-tight">
                      {m.label}
                    </div>
                  </div>
                ))}
              </div>

              {/* Prev / Next Overlay Arrows (bottom corners on mobile, centered sides on sm+) */}
              <button
                type="button"
                aria-label="Previous showcase slide"
                onClick={() =>
                  setSlideIdx((i) => (i - 1 + SHOWCASE_SLIDES.length) % SHOWCASE_SLIDES.length)
                }
                className="absolute left-4 bottom-3.5 sm:left-2.5 sm:bottom-auto sm:top-1/2 sm:-translate-y-1/2 z-20 w-9 h-9 sm:w-8 sm:h-8 rounded-full bg-black/65 border border-white/20 hover:border-amber-400 text-white hover:text-amber-300 flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                aria-label="Next showcase slide"
                onClick={() => setSlideIdx((i) => (i + 1) % SHOWCASE_SLIDES.length)}
                className="absolute right-4 bottom-3.5 sm:right-2.5 sm:bottom-auto sm:top-1/2 sm:-translate-y-1/2 z-20 w-9 h-9 sm:w-8 sm:h-8 rounded-full bg-black/65 border border-white/20 hover:border-amber-400 text-white hover:text-amber-300 flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {/* Bottom Dots */}
            <div className="flex items-center justify-center gap-2 pt-3 pb-1">
              {SHOWCASE_SLIDES.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  aria-label={`Showcase slide ${idx + 1}`}
                  onClick={() => setSlideIdx(idx)}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    idx === slideIdx ? 'w-7 bg-gold-gradient' : 'w-2 bg-white/25 hover:bg-white/45'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
