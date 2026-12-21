import { useEffect, useState } from 'react'
import {
  ArrowDownRight,
  ChevronLeft,
  ChevronRight,
  Headphones,
  Layers,
  ShieldCheck,
  Zap,
} from 'lucide-react'
import { HERO_SLIDES, STATS } from '../data/siteData.js'
import { BrandLogo } from './BrandLogo.jsx'

const LEFT_ORBS = [
  {
    src: '/images/panels/skyexch.png',
    alt: 'SKYEXCH',
    pos: 'top-[14%] left-[5%] xl:left-[7%]',
    delay: '0s',
    size: 'w-[116px] h-[68px]',
  },
  {
    src: '/images/panels/king.png',
    alt: 'King',
    pos: 'top-[46%] left-[2%] xl:left-[4%]',
    delay: '1.1s',
    size: 'w-[128px] h-[66px]',
  },
  {
    src: '/images/panels/radheexchange.png',
    alt: 'Radhe Exchange',
    pos: 'bottom-[15%] left-[6%] xl:left-[9%]',
    delay: '2.1s',
    size: 'w-[136px] h-[64px]',
  },
]

const RIGHT_ORBS = [
  {
    src: '/images/panels/rolexcasino.png',
    alt: 'Rolex Casino',
    pos: 'top-[14%] right-[5%] xl:right-[7%]',
    delay: '0.6s',
    size: 'w-[136px] h-[68px]',
  },
  {
    src: '/images/panels/raftaarclub.png',
    alt: 'Raftaar Club',
    pos: 'top-[46%] right-[2%] xl:right-[4%]',
    delay: '1.7s',
    size: 'w-[128px] h-[66px]',
  },
  {
    src: '/images/panels/d247.png',
    alt: 'D247',
    pos: 'bottom-[15%] right-[6%] xl:right-[9%]',
    delay: '2.5s',
    size: 'w-[122px] h-[64px]',
  },
]

const TRUST_CHIPS = [
  { icon: ShieldCheck, label: '100% Secure & Trusted' },
  { icon: Layers, label: 'Rental & Whitelabel' },
  { icon: Headphones, label: 'WhatsApp: +1 581 900 1966' },
]

export default function HeroSection({ onOpenContact }) {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (paused) return
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % HERO_SLIDES.length)
    }, 5500)
    return () => clearInterval(timer)
  }, [paused])

  const slide = HERO_SLIDES[active]

  const prev = () => setActive((i) => (i - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)
  const next = () => setActive((i) => (i + 1) % HERO_SLIDES.length)

  const handleCta = () => {
    if (slide.target === '#contact-modal') {
      onOpenContact('Hero Partnership Inquiry')
      return
    }
    const el = document.querySelector(slide.target)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  const scrollToPanels = () => {
    const el = document.querySelector('#panels')
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="home" className="relative pt-[100px] sm:pt-[118px] overflow-hidden">
      {/* Main Hero Canvas */}
      <div
        className="relative min-h-[520px] sm:min-h-[650px] flex flex-col items-center justify-center px-4 pt-5 pb-10 sm:pt-8 sm:pb-14 starfield-bg"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        {/* Layered Divine Gold & Deep Obsidian Radial Atmosphere */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse 62% 52% at 50% 24%, rgba(251, 191, 36, 0.22) 0%, rgba(180, 95, 10, 0.12) 38%, rgba(4, 5, 8, 0.96) 76%, rgba(4, 5, 8, 1) 100%)',
          }}
        />

        {/* Subtle Conic Temple Light Rays Behind Crest */}
        <div
          className="pointer-events-none absolute top-[-60px] left-1/2 -translate-x-1/2 w-[780px] h-[520px] opacity-[0.12] blur-[2px]"
          style={{
            background:
              'conic-gradient(from 180deg at 50% 42%, transparent 0deg, rgba(251,191,36,0.75) 12deg, transparent 26deg, rgba(251,191,36,0.45) 48deg, transparent 62deg, transparent 118deg, rgba(251,191,36,0.45) 132deg, transparent 148deg, rgba(251,191,36,0.75) 168deg, transparent 180deg, transparent 360deg)',
            maskImage: 'radial-gradient(ellipse 60% 60% at 50% 42%, black 15%, transparent 72%)',
            WebkitMaskImage:
              'radial-gradient(ellipse 60% 60% at 50% 42%, black 15%, transparent 72%)',
          }}
        />

        {/* Subtle Architectural Horizon Grid Fade */}
        <div
          className="pointer-events-none absolute bottom-0 inset-x-0 h-[180px] opacity-[0.16]"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(251,191,36,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(251,191,36,0.18) 1px, transparent 1px)',
            backgroundSize: '56px 56px',
            maskImage: 'linear-gradient(to top, black, transparent)',
            WebkitMaskImage: 'linear-gradient(to top, black, transparent)',
          }}
        />

        {/* Floating Real Panel Glass Medallions (Cleanly Framed Left & Right — Zero Overlap!) */}
        <div className="hidden lg:block absolute inset-0 overflow-hidden pointer-events-none">
          {[...LEFT_ORBS, ...RIGHT_ORBS].map((orb) => (
            <button
              key={orb.alt}
              type="button"
              onClick={scrollToPanels}
              aria-label={`View ${orb.alt} panel`}
              style={{ animationDelay: orb.delay }}
              className={`pointer-events-auto absolute ${orb.pos} ${orb.size} rounded-2xl border border-amber-400/20 bg-gradient-to-b from-[#121622]/85 to-[#080b12]/80 backdrop-blur-md px-3 flex items-center justify-center shadow-[0_14px_38px_rgba(0,0,0,0.6),0_0_24px_rgba(245,176,20,0.08)] opacity-75 hover:opacity-100 hover:border-amber-400/60 hover:scale-105 transition-all animate-float-slow cursor-pointer`}
            >
              <img
                src={orb.src}
                alt={orb.alt}
                loading="eager"
                decoding="async"
                className="max-h-10 max-w-full w-auto object-contain select-none"
                draggable={false}
              />
            </button>
          ))}
        </div>

        {/* Left & Right Carousel Arrows */}
        <button
          type="button"
          onClick={prev}
          aria-label="Previous slide"
          className="hidden sm:flex absolute left-4 xl:left-6 bottom-12 lg:top-1/2 lg:bottom-auto lg:-translate-y-1/2 z-20 w-10 h-10 rounded-full border border-amber-400/35 bg-[#080a0f]/80 text-amber-300 items-center justify-center hover:border-amber-400 hover:bg-amber-500/15 hover:shadow-[0_0_18px_rgba(245,176,20,0.28)] transition-all cursor-pointer"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <button
          type="button"
          onClick={next}
          aria-label="Next slide"
          className="hidden sm:flex absolute right-4 xl:right-6 bottom-12 lg:top-1/2 lg:bottom-auto lg:-translate-y-1/2 z-20 w-10 h-10 rounded-full border border-amber-400/35 bg-[#080a0f]/80 text-amber-300 items-center justify-center hover:border-amber-400 hover:bg-amber-500/15 hover:shadow-[0_0_18px_rgba(245,176,20,0.28)] transition-all cursor-pointer"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        {/* Center Hero Composition */}
        <div className="relative z-10 max-w-[780px] mx-auto text-center flex flex-col items-center">
          {/* Crest Logo with Rotating Golden Halo */}
          <div className="relative flex items-center justify-center mb-3 sm:mb-4">
            <div
              className="pointer-events-none absolute w-[260px] h-[260px] sm:w-[310px] sm:h-[310px] rounded-full blur-[54px] opacity-35"
              style={{ background: 'radial-gradient(circle, #fbbf24 0%, transparent 68%)' }}
            />
            <div className="pointer-events-none absolute w-[240px] h-[140px] sm:w-[320px] sm:h-[175px] rounded-full border border-amber-400/20" />
            <div className="pointer-events-none absolute w-[270px] h-[270px] sm:w-[330px] sm:h-[330px] rounded-full border border-dashed border-amber-400/15 animate-spin-very-slow hidden sm:block" />

            <BrandLogo
              variant="hero"
              className="relative z-10 drop-shadow-[0_0_38px_rgba(251,191,36,0.42)]"
            />
          </div>

          {/* Animated Slide Text Content */}
          <div key={slide.id} className="animate-hero-fade-up flex flex-col items-center">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-amber-400/40 bg-[#141008]/85 backdrop-blur-md text-[10px] sm:text-[11px] font-bold tracking-[0.16em] text-amber-300 uppercase shadow-[0_0_24px_rgba(245,176,20,0.12)]">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shadow-[0_0_10px_#34d399] animate-pulse" />
              <span>{slide.badge}</span>
            </div>

            <h1
              className="mt-4 font-display font-black tracking-tight uppercase leading-[1.06] sm:leading-[1.03] text-[30px] min-[400px]:text-[35px] sm:text-[54px] lg:text-[64px] drop-shadow-[0_12px_34px_rgba(0,0,0,0.75)]"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              <span className="block text-white">{slide.line1}</span>
              <span className="block mt-1">
                <span className="text-white">{slide.line2Prefix} </span>
                <span className="text-gold-gradient drop-shadow-[0_0_26px_rgba(245,176,20,0.28)]">
                  {slide.line2Highlight}
                </span>
              </span>
            </h1>

            {slide.serviceLine && (
              <p
                className="mt-3 px-3.5 sm:px-4 py-1.5 rounded-2xl sm:rounded-full border border-amber-400/25 bg-amber-500/[0.06] text-[10.5px] sm:text-[13.5px] font-semibold tracking-[0.06em] sm:tracking-[0.08em] text-amber-200 uppercase leading-snug max-w-full"
                style={{ fontFamily: 'var(--font-serif-brand)' }}
              >
                {slide.serviceLine}
              </p>
            )}

            <p className="mt-3.5 max-w-[600px] mx-auto text-[13px] sm:text-[15.5px] text-slate-300/95 leading-relaxed px-1">
              {slide.subtitle}
            </p>
          </div>

          {/* Dual CTA Row */}
          <div className="mt-6 sm:mt-7 w-full sm:w-auto flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-3.5 max-w-[340px] sm:max-w-none">
            <button
              type="button"
              onClick={handleCta}
              className="btn-shimmer w-full sm:w-auto px-7 sm:px-9 py-3.5 rounded-full bg-gold-gradient text-slate-950 font-extrabold text-xs sm:text-[13px] tracking-[0.12em] uppercase inline-flex items-center justify-center gap-2 glow-gold transition-transform hover:scale-[1.03] active:scale-95 cursor-pointer"
            >
              <Zap className="w-4 h-4 fill-slate-950" />
              <span>{slide.cta}</span>
            </button>

            <button
              type="button"
              onClick={() => onOpenContact('Instant Panel ID Inquiry')}
              className="w-full sm:w-auto px-7 py-3.5 rounded-full border border-amber-400/35 bg-white/[0.04] hover:bg-amber-500/10 hover:border-amber-400/65 text-amber-200 font-bold text-xs sm:text-[13px] tracking-[0.1em] uppercase inline-flex items-center justify-center gap-1.5 backdrop-blur-md transition-all active:scale-95 cursor-pointer"
            >
              <span>GET INSTANT ID</span>
              <ArrowDownRight className="w-4 h-4" />
            </button>
          </div>

          {/* Subtle Trust Strip */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[11px] font-semibold tracking-wider text-slate-400">
            {TRUST_CHIPS.map(({ icon: Icon, label }) => (
              <span key={label} className="inline-flex items-center gap-1.5">
                <Icon className="w-3.5 h-3.5 text-amber-400/90" />
                <span>{label}</span>
              </span>
            ))}
          </div>

          {/* Bottom Pagination Controls */}
          <div className="mt-8 flex items-center gap-3">
            <div className="flex items-center gap-2">
              {HERO_SLIDES.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  aria-label={`Go to slide ${idx + 1}`}
                  onClick={() => setActive(idx)}
                  className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                    idx === active
                      ? 'w-9 bg-gold-gradient shadow-[0_0_12px_rgba(245,176,20,0.65)]'
                      : 'w-2 bg-white/25 hover:bg-white/50'
                  }`}
                />
              ))}
            </div>
            <span className="px-3 py-1 rounded-full border border-amber-400/35 bg-[#0b0d13]/90 text-[11px] font-bold tracking-widest text-amber-300">
              0{active + 1} / 0{HERO_SLIDES.length}
            </span>
          </div>
        </div>
      </div>

      {/* Golden Hairline Top Divider + 4-Column Stats Bar */}
      <div className="relative border-y border-white/[0.08] bg-gradient-to-b from-[#0b0d14] to-[#06080d]">
        <div className="pointer-events-none absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-amber-400/55 to-transparent" />
        <div className="max-w-[1280px] mx-auto px-2 sm:px-6 grid grid-cols-2 lg:grid-cols-4">
          {STATS.map((stat, idx) => (
            <div
              key={stat.label}
              className={`py-6 sm:py-8 px-3 sm:px-4 text-center hover:bg-amber-500/[0.03] transition-colors border-white/[0.07] ${
                idx < 2 ? 'border-b lg:border-b-0' : ''
              } ${idx % 2 === 0 ? 'border-r' : ''} ${idx < 3 ? 'lg:border-r' : ''}`}
            >
              <div
                className="text-2xl sm:text-[38px] font-black text-gold-gradient leading-none tracking-tight drop-shadow-[0_0_18px_rgba(245,176,20,0.2)]"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {stat.value}
              </div>
              <div className="mt-2 text-[9.5px] sm:text-[11px] font-semibold tracking-[0.12em] sm:tracking-[0.16em] text-slate-400 uppercase leading-snug">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
