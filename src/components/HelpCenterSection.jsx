import { useState } from 'react'
import { ChevronDown, Lock } from 'lucide-react'
import { BANKING_PARTNERS, FAQS, SITE_CONFIG } from '../data/siteData.js'
import { BankLogo, TelegramIcon, WhatsAppIcon } from './BrandLogo.jsx'

function InstagramIcon({ className = 'w-5 h-5' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  )
}

function SocialGlyph({ id }) {
  switch (id) {
    case 'whatsapp-support':
    case 'whatsapp-channel':
      return <WhatsAppIcon className="w-5 h-5" />
    case 'telegram':
      return <TelegramIcon className="w-5 h-5" />
    case 'instagram':
      return <InstagramIcon className="w-5 h-5" />
    default:
      return null
  }
}

const SOCIAL_COLORS = {
  'whatsapp-support': 'bg-[#25d366] hover:bg-[#1fb85a]',
  'whatsapp-channel': 'bg-gradient-to-br from-[#25d366] to-[#128c7e] hover:brightness-110',
  telegram: 'bg-[#229ed9] hover:bg-[#1c8ec4]',
  instagram: 'bg-gradient-to-br from-[#f58529] via-[#dd2a7b] to-[#8134af] hover:brightness-110',
}

export default function HelpCenterSection() {
  const [faqOpen, setFaqOpen] = useState(false)
  const [openIdx, setOpenIdx] = useState(0)
  const repeatedBanks = [...BANKING_PARTNERS, ...BANKING_PARTNERS]

  return (
    <section className="relative pt-20 sm:pt-24 starfield-bg overflow-hidden">
      <div className="max-w-[900px] mx-auto px-4 sm:px-6 text-center pb-16 sm:pb-20">
        <h2
          className="font-display font-black uppercase tracking-tight text-[34px] sm:text-[46px] text-white"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          HELP CENTER
        </h2>
        <p className="mt-2 text-xs sm:text-sm font-semibold tracking-[0.2em] text-slate-400 uppercase">
          IF YOU HAVE ANY QUESTIONS?
        </p>

        {/* Toggle Button */}
        <button
          type="button"
          onClick={() => setFaqOpen((v) => !v)}
          className="mt-7 inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-gold-gradient text-slate-950 font-extrabold text-xs sm:text-[13px] tracking-[0.12em] uppercase glow-gold transition-transform active:scale-95 cursor-pointer"
        >
          <span>{faqOpen ? 'HIDE ANSWERS' : 'GET ANSWERS'}</span>
          <ChevronDown
            className={`w-4 h-4 transition-transform duration-300 ${faqOpen ? 'rotate-180' : ''}`}
          />
        </button>

        {/* Expandable FAQ Accordion */}
        {faqOpen && (
          <div className="mt-8 text-left space-y-3 max-w-[740px] mx-auto">
            {FAQS.map((faq, idx) => {
              const active = openIdx === idx
              return (
                <div
                  key={faq.q}
                  className={`rounded-2xl border bg-[#0b0f18] transition-colors overflow-hidden ${
                    active ? 'border-amber-400/50' : 'border-white/[0.09]'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenIdx(active ? -1 : idx)}
                    className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left cursor-pointer"
                  >
                    <span className="text-sm sm:text-[15px] font-semibold text-white">
                      {faq.q}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 shrink-0 text-amber-400 transition-transform ${
                        active ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {active && (
                    <div className="px-5 pb-4 text-sm text-slate-400 leading-relaxed border-t border-white/[0.06] pt-3">
                      {faq.a}
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        )}

        {/* Official Social Media & Support Channels */}
        <div className="mt-12">
          <p className="text-[11px] sm:text-xs font-bold tracking-[0.18em] text-slate-200 uppercase">
            CONNECT WITH US • OFFICIAL CHANNELS
          </p>
          <div className="mt-6 flex items-center justify-center gap-5 sm:gap-7 flex-wrap">
            {SITE_CONFIG.socials.map((soc) => (
              <a
                key={soc.id}
                href={soc.url}
                target="_blank"
                rel="noreferrer"
                aria-label={soc.label}
                className="group flex flex-col items-center gap-2 transition-transform hover:-translate-y-1 active:scale-95"
              >
                <span
                  className={`w-13 h-13 rounded-full text-white flex items-center justify-center shadow-lg ${SOCIAL_COLORS[soc.id]}`}
                >
                  <SocialGlyph id={soc.id} />
                </span>
                <span className="text-[10px] font-bold tracking-wider text-slate-400 group-hover:text-amber-300 uppercase transition-colors">
                  {soc.shortLabel}
                </span>
              </a>
            ))}
          </div>
          <p className="mt-5 text-xs sm:text-sm font-semibold text-amber-300">
            WhatsApp Support:{' '}
            <a
              href={SITE_CONFIG.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="underline decoration-amber-400/50 hover:text-amber-200"
            >
              {SITE_CONFIG.whatsappDisplay}
            </a>
          </p>
        </div>

        {/* Secure Payment Badge */}
        <div className="mt-8 inline-flex items-center gap-2 px-6 py-2.5 rounded-full border border-emerald-500/35 bg-emerald-500/[0.08] text-emerald-300 text-[11px] font-bold tracking-[0.16em] uppercase">
          <Lock className="w-3.5 h-3.5" />
          <span>SECURE PAYMENT GUARANTEED</span>
        </div>
      </div>

      {/* Banking Partners Marquee */}
      <div className="border-y border-white/[0.08] bg-[#06080d] py-10">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 flex flex-wrap items-center justify-center gap-3 mb-7 text-center">
          <span className="inline-flex items-center px-3.5 py-1 rounded-full border border-amber-400/35 bg-amber-500/[0.08] text-amber-300 text-[10px] font-bold tracking-[0.14em] uppercase">
            100% SECURE &amp; VERIFIED
          </span>
          <span className="text-[11px] sm:text-xs font-bold tracking-[0.16em] text-slate-300 uppercase">
            INSTANT DEPOSIT &amp; WITHDRAWAL BANKING PARTNERS
          </span>
        </div>

        <div className="relative overflow-hidden marquee-wrapper">
          <div className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 bg-gradient-to-r from-[#06080d] to-transparent z-10" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 bg-gradient-to-l from-[#06080d] to-transparent z-10" />

          <div className="animate-marquee-medium gap-4 px-2">
            {repeatedBanks.map((bank, idx) => (
              <div
                key={`${bank.id}-${idx}`}
                className="shrink-0 w-[160px] sm:w-[178px] h-[58px] rounded-xl border border-white/[0.08] bg-[#0b0f18] flex items-center justify-center px-4 hover:border-amber-400/40 transition-colors"
              >
                <BankLogo id={bank.id} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
