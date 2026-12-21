import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { AlertTriangle, Menu, X } from 'lucide-react'
import { SITE_CONFIG } from '../data/siteData.js'
import { BrandLogo, WhatsAppIcon } from './BrandLogo.jsx'

const NAV_ITEMS = [
  { id: 'home', label: 'HOME', href: '#home' },
  { id: 'b2b', label: 'B2B PLATFORMS', href: '#panels', filter: 'all' },
  { id: 'b2c', label: 'B2C PLATFORMS', href: '#panels', filter: 'b2c' },
  { id: 'about', label: 'ABOUT US', href: '#about' },
  { id: 'terms', label: 'TERMS & CONDITIONS', to: '/terms' },
  { id: 'contact', label: 'CONTACT US', href: '#contact' },
]

export default function Navbar({ onOpenContact, onSelectCategory }) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeId, setActiveId] = useState('home')
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const currentActiveId =
    location.pathname === '/terms' ? 'terms' : activeId === 'terms' ? 'home' : activeId

  const handleNavClick = (item) => {
    setMobileOpen(false)
    setActiveId(item.id)

    if (item.to) {
      navigate(item.to)
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }

    if (item.filter && onSelectCategory) {
      onSelectCategory(item.filter)
    }

    const scrollToTarget = () => {
      const targetEl = document.querySelector(item.href)
      if (targetEl) {
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }
    }

    if (location.pathname !== '/') {
      navigate('/')
      setTimeout(scrollToTarget, 80)
    } else {
      scrollToTarget()
    }
  }

  return (
    <header className="fixed top-0 inset-x-0 z-50">
      {/* Top Disclaimer Ticker */}
      <div className="bg-[#050609]/95 border-b border-white/[0.08] backdrop-blur-md">
        <div className="flex items-center h-8 sm:h-9 px-2.5 sm:px-6 overflow-hidden">
          <div className="shrink-0 inline-flex items-center gap-1 px-2 sm:px-2.5 py-0.5 rounded-full border border-amber-500/40 bg-amber-500/10 text-amber-400 text-[9px] sm:text-[10px] font-bold tracking-wider sm:tracking-widest mr-2 sm:mr-3">
            <AlertTriangle className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
            <span>DISCLAIMER</span>
          </div>
          <div className="overflow-hidden flex-1 marquee-wrapper">
            <div className="animate-marquee-ticker text-[11px] sm:text-xs text-slate-300/90 whitespace-nowrap">
              <span className="pr-14">
                <strong className="text-white font-semibold">Important Notice:</strong>{' '}
                {SITE_CONFIG.disclaimer.replace(/^Important Notice:\s*/i, '')}
              </span>
              <span className="pr-14">
                <strong className="text-white font-semibold">Important Notice:</strong>{' '}
                {SITE_CONFIG.disclaimer.replace(/^Important Notice:\s*/i, '')}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Pill Navbar */}
      <div className="px-2.5 sm:px-6 pt-2.5 sm:pt-4">
        <nav
          className={`max-w-[1280px] mx-auto rounded-full border px-3 sm:px-5 h-14 sm:h-[68px] flex items-center justify-between gap-2 sm:gap-3 transition-all duration-300 ${
            scrolled
              ? 'bg-[#080b12]/92 border-amber-400/20 shadow-[0_14px_40px_rgba(0,0,0,0.7)] backdrop-blur-xl'
              : 'bg-[#0a0c12]/80 border-white/10 backdrop-blur-md'
          }`}
        >
          {/* Left: Brand Logo */}
          <Link
            to="/"
            onClick={() => handleNavClick(NAV_ITEMS[0])}
            className="flex items-center shrink-0 py-1"
            aria-label="Tirupati Panel Home"
          >
            <BrandLogo variant="navbar" />
          </Link>

          {/* Center: Desktop Nav Links */}
          <div className="hidden xl:flex items-center gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = currentActiveId === item.id
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item)}
                  className={`px-3.5 py-2 rounded-full text-[11px] font-bold tracking-wider transition-all cursor-pointer whitespace-nowrap ${
                    isActive
                      ? 'bg-amber-500/15 border border-amber-400/35 text-amber-300'
                      : 'text-slate-200/90 hover:text-amber-300 hover:bg-white/[0.05] border border-transparent'
                  }`}
                >
                  {item.label}
                </button>
              )
            })}
          </div>

          {/* Right: Contact Now Pill + Mobile Toggle */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onOpenContact('General Inquiry')}
              className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gold-gradient text-slate-950 text-[11px] font-extrabold tracking-wider glow-gold transition-transform active:scale-95 cursor-pointer"
            >
              <span className="w-5 h-5 rounded-full bg-white text-emerald-600 flex items-center justify-center shadow-sm">
                <WhatsAppIcon className="w-3.5 h-3.5" />
              </span>
              CONTACT NOW
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              className="xl:hidden p-2 rounded-full border border-white/10 text-slate-200 hover:text-amber-300 hover:border-amber-400/40 cursor-pointer"
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </nav>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <>
            <div
              className="xl:hidden fixed inset-0 top-[100px] bg-black/55 backdrop-blur-[2px] -z-10"
              onClick={() => setMobileOpen(false)}
              aria-hidden="true"
            />
            <div className="xl:hidden max-w-[1280px] mx-auto mt-2 max-h-[75vh] overflow-y-auto rounded-2xl border border-amber-400/25 bg-[#090c14]/98 backdrop-blur-xl p-4 shadow-2xl space-y-1.5">
            {NAV_ITEMS.map((item) => {
              const isActive = currentActiveId === item.id
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item)}
                  className={`w-full text-left px-4 py-2.5 rounded-xl text-xs font-bold tracking-wider transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-amber-500/15 text-amber-300 border border-amber-400/30'
                      : 'text-slate-200 hover:bg-white/[0.06]'
                  }`}
                >
                  {item.label}
                </button>
              )
            })}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false)
                onOpenContact('General Inquiry')
              }}
              className="w-full mt-2 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-gold-gradient text-slate-950 text-xs font-extrabold tracking-wider glow-gold cursor-pointer"
            >
              <WhatsAppIcon className="w-4 h-4" />
              CONTACT NOW
            </button>
          </div>
          </>
        )}
      </div>
    </header>
  )
}
