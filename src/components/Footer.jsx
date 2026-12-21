import { ChevronRight, ExternalLink, Mail, Zap } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { FOOTER_POPULAR_PANELS, SITE_CONFIG } from '../data/siteData.js'
import { BrandLogo, TelegramIcon } from './BrandLogo.jsx'

export default function Footer({ onOpenContact, onSelectCategory }) {
  const navigate = useNavigate()

  const goToSection = (selector, filter) => {
    if (filter && onSelectCategory) {
      onSelectCategory(filter)
    }
    navigate('/')
    setTimeout(() => {
      const el = document.querySelector(selector)
      if (el) el.scrollIntoView({ behavior: 'smooth' })
    }, 80)
  }

  return (
    <footer
      id="contact"
      className="relative bg-[#04060a] pt-14 sm:pt-20 pb-24 sm:pb-10 border-t border-white/[0.06] starfield-bg"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-14 border-b border-white/[0.08]">
          {/* Col 1: Brand Info */}
          <div className="lg:col-span-4 space-y-4">
            <BrandLogo />
            <p className="text-[13.5px] leading-relaxed text-slate-400 max-w-xs">
              B2B &amp; B2C, Rental Sites &amp; Whitelabel Development on your domain.{' '}
              <strong className="text-amber-300 font-semibold">Live DNS with Tirupatipanel.com</strong>{' '}
              — super fast service &amp; 24/7 dedicated support.
            </p>
            <div className="flex flex-col gap-2 text-sm">
              <a
                href={SITE_CONFIG.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 font-semibold text-emerald-400 hover:text-emerald-300 transition-colors"
              >
                <span>WhatsApp Support: {SITE_CONFIG.whatsappDisplay}</span>
              </a>
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="inline-flex items-center gap-2 font-semibold text-amber-400 hover:text-amber-300 transition-colors"
              >
                <Mail className="w-4 h-4" />
                <span>{SITE_CONFIG.email}</span>
              </a>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div className="lg:col-span-2">
            <h4 className="text-xs font-extrabold tracking-[0.16em] text-white uppercase pb-2 border-b-2 border-amber-400/70 inline-block">
              QUICK LINKS
            </h4>
            <ul className="mt-5 space-y-3 text-[13.5px] text-slate-400">
              {[
                { label: 'Home', action: () => goToSection('#home') },
                { label: 'B2B Platforms', action: () => goToSection('#panels', 'all') },
                { label: 'B2C Platforms', action: () => goToSection('#panels', 'b2c') },
                { label: 'Key Advantages', action: () => goToSection('#advantages') },
                { label: 'White Label Solutions', action: () => goToSection('#about') },
              ].map((item) => (
                <li key={item.label}>
                  <button
                    type="button"
                    onClick={item.action}
                    className="inline-flex items-center gap-1.5 hover:text-amber-300 transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-3.5 h-3.5 text-amber-400/70" />
                    <span>{item.label}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Popular Panels */}
          <div className="lg:col-span-2">
            <h4 className="text-xs font-extrabold tracking-[0.16em] text-white uppercase pb-2 border-b-2 border-amber-400/70 inline-block">
              POPULAR PANELS
            </h4>
            <ul className="mt-5 space-y-3 text-[13.5px] text-slate-400">
              {FOOTER_POPULAR_PANELS.map((panelName) => (
                <li key={panelName}>
                  <button
                    type="button"
                    onClick={() => onOpenContact(panelName)}
                    className="inline-flex items-center gap-1.5 hover:text-amber-300 transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-3.5 h-3.5 text-amber-400/70" />
                    <span>{panelName}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Website & Landing Page Promo Card */}
          <div className="lg:col-span-4">
            <div className="relative rounded-2xl border border-amber-400/30 bg-gradient-to-b from-[#0e121b] to-[#080a10] p-6 overflow-hidden">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-amber-400/35 bg-amber-500/10 text-amber-300 text-[10px] font-bold tracking-[0.14em] uppercase">
                <Zap className="w-3 h-3 fill-amber-400" />
                <span>WEB &amp; LANDING PAGE</span>
              </div>

              <h4 className="mt-4 text-base font-extrabold tracking-tight text-white uppercase leading-snug">
                RENTAL SITES &amp; WHITELABEL DEVELOPMENT
              </h4>
              <p className="mt-2 text-xs leading-relaxed text-slate-400">
                Launch on your own domain with Live DNS via{' '}
                <strong className="text-amber-300">Tirupatipanel.com</strong>. Contact us directly on
                Telegram or WhatsApp!
              </p>

              <button
                type="button"
                onClick={() => onOpenContact('Website & Landing Page Inquiry')}
                className="mt-5 w-full py-3 rounded-full bg-gold-gradient text-slate-950 font-extrabold text-xs tracking-[0.1em] uppercase inline-flex items-center justify-center gap-2 glow-gold-sm transition-transform active:scale-95 cursor-pointer"
              >
                <span className="w-5 h-5 rounded-full bg-slate-950 text-amber-400 flex items-center justify-center">
                  <TelegramIcon className="w-3 h-3" />
                </span>
                <span>CONTACT NOW</span>
              </button>

              {/* Subtle bottom gold bar accent */}
              <div className="mt-4 mx-auto w-24 h-1 rounded-full bg-gradient-to-r from-transparent via-amber-400 to-transparent" />
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 text-center space-y-4">
          <p className="text-xs sm:text-[13px] text-slate-400">
            &copy; 2026 <strong className="text-white">{SITE_CONFIG.fullName}</strong>. All Rights
            Reserved.
          </p>

          <div className="inline-flex flex-wrap items-center justify-center gap-2 px-4 py-3 sm:py-2 rounded-2xl sm:rounded-full border border-white/[0.08] bg-[#0a0e16] text-[11px] max-w-full">
            <span className="text-slate-400">Design &amp; Developed By</span>
            <button
              type="button"
              onClick={() => onOpenContact('Website Development')}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-amber-400/40 bg-amber-500/10 text-amber-300 font-bold hover:bg-amber-500/20 transition-colors cursor-pointer"
            >
              <TelegramIcon className="w-3 h-3" />
              <span>TIRUPATI TECH</span>
            </button>
            <button
              type="button"
              onClick={() => onOpenContact('Website & Landing Page')}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-sky-400/35 bg-sky-500/10 text-sky-300 font-semibold hover:bg-sky-500/20 transition-colors cursor-pointer"
            >
              <ExternalLink className="w-3 h-3" />
              <span>(Contact For Website &amp; Landing Page)</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}
