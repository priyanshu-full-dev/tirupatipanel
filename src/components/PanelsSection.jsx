import { Zap } from 'lucide-react'
import { PANELS } from '../data/siteData.js'
import { PanelLogo } from './BrandLogo.jsx'

export default function PanelsSection({ selectedCategory = 'all', onSelectCategory, onGetPanel }) {
  const filteredPanels =
    selectedCategory === 'all'
      ? PANELS
      : PANELS.filter(
          (panel) =>
            panel.category.includes(selectedCategory) || panel.segment === selectedCategory,
        )

  return (
    <section
      id="panels"
      className="relative py-20 sm:py-24 starfield-bg overflow-hidden scroll-mt-28"
    >
      {/* Ambient gold glow */}
      <div
        className="pointer-events-none absolute top-40 right-[-120px] w-[420px] h-[420px] rounded-full blur-[120px] opacity-20"
        style={{ background: 'radial-gradient(circle, #f59e0b 0%, transparent 70%)' }}
      />
      <div
        className="pointer-events-none absolute bottom-10 left-[-140px] w-[380px] h-[380px] rounded-full blur-[120px] opacity-15"
        style={{ background: 'radial-gradient(circle, #f59e0b 0%, transparent 70%)' }}
      />

      <div className="relative z-10 max-w-[1280px] mx-auto px-4 sm:px-6">
        {/* Heading */}
        <div className="text-center max-w-2xl mx-auto">
          <span className="inline-flex items-center px-4 py-1.5 rounded-full border border-amber-400/35 bg-amber-500/[0.08] text-amber-300 text-[10px] sm:text-[11px] font-bold tracking-[0.16em] uppercase">
            SELECT YOUR EXCHANGE ENGINE
          </span>

          <h2
            className="mt-5 font-display font-black uppercase leading-[1.08] tracking-tight text-[32px] sm:text-[44px] lg:text-[48px]"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            <span className="block text-white">AVAILABLE</span>
            <span className="block text-gold-gradient mt-0.5">PANEL COPIES &amp; ENGINES</span>
          </h2>

          <p className="mt-4 text-sm sm:text-[15px] text-slate-400 leading-relaxed">
            Choose from our 6 battle-tested exchange and casino architectures with custom branding,
            instant coin refill, and seamless user management.
          </p>

          {selectedCategory !== 'all' && onSelectCategory && (
            <button
              type="button"
              onClick={() => onSelectCategory('all')}
              className="mt-5 inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-amber-400/40 bg-amber-500/10 text-amber-300 text-[11px] font-bold tracking-wider uppercase hover:bg-amber-500/20 transition-colors cursor-pointer"
            >
              <span>Showing {selectedCategory.toUpperCase()} — Show All</span>
            </button>
          )}
        </div>

        {/* 3-Column Balanced Grid (6 Panels = 2 Clean Rows) */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-[1060px] mx-auto">
          {filteredPanels.map((panel) => (
            <div
              key={panel.id}
              className={`group relative rounded-2xl bg-gradient-to-b from-[#0d111b] to-[#080a10] border p-6 sm:p-7 flex flex-col items-center text-center glow-card-hover ${
                panel.featured
                  ? 'border-amber-400/65 shadow-[0_0_32px_rgba(245,176,20,0.16)]'
                  : 'border-white/[0.09]'
              }`}
            >
              {/* Sharing Pill */}
              <div className="inline-flex items-center px-3.5 py-1 rounded-full border border-white/10 bg-white/[0.04] text-[10px] font-bold tracking-[0.12em] uppercase">
                <span className="text-slate-300">MINIMUM SHARING:</span>
                <span className="ml-1.5 text-amber-400">{panel.sharing}</span>
              </div>

              {/* Official Panel Logo Artwork */}
              <div className="h-[116px] w-full flex items-center justify-center my-4 transition-transform duration-300 group-hover:scale-105">
                <PanelLogo
                  src={panel.logoSrc}
                  alt={panel.name}
                  heightClass={panel.logoHeight}
                />
              </div>

              {/* Primary CTA */}
              <button
                type="button"
                onClick={() => onGetPanel(`${panel.name} (${panel.sharing} sharing)`)}
                className="w-full py-3 rounded-full bg-gold-gradient text-slate-950 font-extrabold text-[12px] tracking-[0.1em] uppercase inline-flex items-center justify-center gap-1.5 glow-gold-sm transition-transform active:scale-95 cursor-pointer"
              >
                <Zap className="w-3.5 h-3.5 fill-slate-950" />
                <span>GET PANEL</span>
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
