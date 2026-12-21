import { useEffect, useState } from 'react'
import { Check, Copy, Mail, X } from 'lucide-react'
import { SITE_CONFIG } from '../data/siteData.js'
import { BrandLogo, TelegramIcon, WhatsAppIcon } from './BrandLogo.jsx'

export function ScrollProgressGlow() {
  const [pct, setPct] = useState(0)

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement
      const max = doc.scrollHeight - doc.clientHeight
      setPct(max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed right-0 top-0 bottom-0 w-[3px] z-50 bg-transparent"
    >
      <div
        className="w-full rounded-full bg-gradient-to-b from-amber-200 via-amber-400 to-orange-500 shadow-[0_0_12px_rgba(251,191,36,0.9)] transition-[height] duration-100"
        style={{ height: `${pct}%` }}
      />
    </div>
  )
}

export function FloatingActionButtons() {
  return (
    <div className="fixed right-3 sm:right-5 bottom-[max(1rem,env(safe-area-inset-bottom))] z-40 flex flex-col gap-2.5 sm:gap-3">
      <a
        href={SITE_CONFIG.telegramUrl}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on Telegram"
        className="w-11 h-11 sm:w-13 sm:h-13 rounded-full bg-[#229ed9] text-white flex items-center justify-center shadow-[0_8px_24px_rgba(34,158,217,0.45)] hover:scale-110 active:scale-95 transition-transform"
      >
        <TelegramIcon className="w-5 h-5 sm:w-6 sm:h-6" />
      </a>
      <a
        href={`https://wa.me/${SITE_CONFIG.whatsappNumber}`}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
        className="w-11 h-11 sm:w-13 sm:h-13 rounded-full bg-[#25d366] text-white flex items-center justify-center shadow-[0_8px_24px_rgba(37,211,102,0.45)] hover:scale-110 active:scale-95 transition-transform"
      >
        <WhatsAppIcon className="w-5 h-5 sm:w-6 sm:h-6" />
      </a>
    </div>
  )
}

export function ContactModal({ subject, onClose }) {
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!subject) return
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [subject, onClose])

  if (!subject) return null

  const message = `Hi Tirupati Master Panel team, I'm interested in: ${subject}. Please share details.`
  const waHref = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`

  const copyMessage = () => {
    navigator.clipboard?.writeText(message)
    setCopied(true)
    setTimeout(() => setCopied(false), 1800)
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-modal-title"
    >
      <div
        className="relative w-full max-w-md rounded-3xl border border-amber-400/35 bg-gradient-to-b from-[#111521] to-[#080a10] p-6 sm:p-7 shadow-[0_30px_90px_rgba(0,0,0,0.85)]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute right-4 top-4 w-8 h-8 rounded-full border border-white/10 text-slate-400 hover:text-white hover:border-amber-400/50 flex items-center justify-center cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="mb-3 flex justify-start">
          <BrandLogo variant="modal" />
        </div>

        <span className="inline-flex items-center px-3 py-1 rounded-full border border-amber-400/35 bg-amber-500/10 text-amber-300 text-[10px] font-bold tracking-[0.16em] uppercase">
          24x7 VIP DESK
        </span>

        <h3 id="contact-modal-title" className="mt-4 text-xl font-extrabold text-white">
          Connect With <span className="text-gold-gradient">Tirupati Panel</span>
        </h3>
        <p className="mt-1.5 text-xs sm:text-sm text-slate-400">
          Selected inquiry: <strong className="text-amber-300">{subject}</strong>
        </p>

        <div className="mt-5 rounded-xl border border-white/[0.08] bg-[#06080d] p-3.5 text-xs text-slate-300 leading-relaxed flex items-start justify-between gap-2">
          <span>{message}</span>
          <button
            type="button"
            onClick={copyMessage}
            aria-label="Copy inquiry message"
            className="shrink-0 p-1.5 rounded-lg border border-white/10 hover:border-amber-400/50 text-amber-300 cursor-pointer"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
          </button>
        </div>

        <div className="mt-5 space-y-2.5">
          <a
            href={waHref}
            target="_blank"
            rel="noreferrer"
            className="w-full py-3 rounded-full bg-[#25d366] hover:bg-[#1fb85a] text-slate-950 font-extrabold text-xs tracking-wider uppercase flex items-center justify-center gap-2 transition-colors"
          >
            <WhatsAppIcon className="w-4 h-4" />
            <span>WhatsApp ({SITE_CONFIG.whatsappDisplay})</span>
          </a>

          <a
            href={SITE_CONFIG.telegramUrl}
            target="_blank"
            rel="noreferrer"
            className="w-full py-3 rounded-full bg-[#229ed9] hover:bg-[#1c8ec4] text-white font-extrabold text-xs tracking-wider uppercase flex items-center justify-center gap-2 transition-colors"
          >
            <TelegramIcon className="w-4 h-4" />
            <span>Join Telegram Channel</span>
          </a>

          <div className="grid grid-cols-2 gap-2">
            <a
              href={SITE_CONFIG.whatsappChannelUrl}
              target="_blank"
              rel="noreferrer"
              className="py-2.5 rounded-full border border-emerald-400/35 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-300 font-bold text-[11px] tracking-wider uppercase flex items-center justify-center gap-1.5 transition-colors"
            >
              <WhatsAppIcon className="w-3.5 h-3.5" />
              <span>WA Channel</span>
            </a>
            <a
              href={SITE_CONFIG.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="py-2.5 rounded-full border border-pink-400/35 bg-pink-500/10 hover:bg-pink-500/20 text-pink-300 font-bold text-[11px] tracking-wider uppercase flex items-center justify-center gap-1.5 transition-colors"
            >
              <span>Instagram</span>
            </a>
          </div>

          <a
            href={`mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`}
            className="w-full py-2.5 rounded-full border border-white/15 bg-white/[0.04] hover:border-amber-400/50 text-slate-200 font-semibold text-xs flex items-center justify-center gap-2 transition-colors"
          >
            <Mail className="w-4 h-4 text-amber-400" />
            <span>{SITE_CONFIG.email}</span>
          </a>
        </div>
      </div>
    </div>
  )
}
