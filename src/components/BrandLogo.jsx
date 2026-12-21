export function BrandLogo({ variant = 'footer', compact = false, className = '' }) {
  const resolvedVariant = compact ? 'navbar' : variant

  const config = {
    navbar: {
      src: '/images/tirupati-logo-sm.png',
      width: 240,
      height: 118,
      size: 'h-10 sm:h-[52px] w-auto',
      loading: 'eager',
      fetchPriority: 'high',
    },
    hero: {
      src: '/images/tirupati-logo.png',
      width: 600,
      height: 296,
      size: 'h-[110px] sm:h-[140px] lg:h-[156px] w-auto',
      loading: 'eager',
      fetchPriority: 'high',
    },
    modal: {
      src: '/images/tirupati-logo-sm.png',
      width: 240,
      height: 118,
      size: 'h-16 sm:h-20 w-auto',
      loading: 'eager',
      fetchPriority: 'auto',
    },
    footer: {
      src: '/images/tirupati-logo.png',
      width: 600,
      height: 296,
      size: 'h-24 sm:h-28 w-auto',
      loading: 'lazy',
      fetchPriority: 'auto',
    },
  }[resolvedVariant]

  return (
    <img
      src={config.src}
      width={config.width}
      height={config.height}
      alt="Tirupati Panel — B2B & B2C Panel Provider"
      loading={config.loading}
      decoding="async"
      fetchPriority={config.fetchPriority}
      className={`${config.size} object-contain select-none drop-shadow-[0_0_16px_rgba(245,176,20,0.25)] ${className}`}
      draggable={false}
    />
  )
}

export function WhatsAppIcon({ className = 'w-4 h-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2zm5.79 14.07c-.24.68-1.41 1.3-1.95 1.38-.5.07-1.12.11-1.81-.11-.42-.13-.95-.31-1.63-.61-2.87-1.24-4.74-4.13-4.88-4.32-.14-.19-1.16-1.55-1.16-2.95 0-1.4.73-2.09.99-2.37.26-.28.57-.35.76-.35.19 0 .38 0 .54.01.17.01.41-.07.64.49.24.57.81 1.97.88 2.11.07.14.12.31.02.5-.09.19-.14.31-.28.47-.14.17-.3.37-.43.5-.14.14-.29.29-.12.57.17.28.74 1.22 1.59 1.98 1.09.97 2.01 1.27 2.3 1.42.28.14.45.12.61-.07.17-.19.71-.83.9-1.12.19-.28.38-.24.64-.14.26.09 1.66.78 1.94.92.28.14.47.21.54.33.07.12.07.68-.17 1.36z" />
    </svg>
  )
}

export function TelegramIcon({ className = 'w-4 h-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M9.78 18.65l.28-4.23 7.68-6.92c.34-.31-.07-.46-.52-.19L7.74 13.3 3.64 12c-.88-.25-.89-.86.2-1.3l15.97-6.16c.73-.33 1.43.18 1.15 1.3l-2.72 12.81c-.19.91-.74 1.13-1.5.71L12.6 16.3l-1.99 1.93c-.23.23-.42.42-.83.42z" />
    </svg>
  )
}

export function PanelLogo({ src, alt, heightClass = 'h-16 sm:h-[74px]' }) {
  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      className={`${heightClass} max-w-[215px] w-auto object-contain select-none drop-shadow-[0_4px_18px_rgba(0,0,0,0.45)]`}
      draggable={false}
    />
  )
}

export function FeedBadge({ style }) {
  switch (style) {
    case 'vitality':
      return (
        <div className="flex flex-col items-center leading-none">
          <span className="text-[11px] italic font-bold text-slate-200 tracking-wide">
            Vitality
          </span>
          <span className="text-[17px] italic font-black tracking-tighter text-white">
            BLAST<span className="text-amber-400">!</span>
          </span>
        </div>
      )
    case 'bpl':
      return (
        <div className="flex items-center gap-1.5">
          <span className="w-7 h-7 rounded-lg bg-gradient-to-br from-emerald-500 to-green-700 flex items-center justify-center text-[10px] font-black text-amber-300 border border-emerald-400/50">
            BPL
          </span>
          <span className="text-xs font-extrabold tracking-wide text-emerald-300">T20</span>
        </div>
      )
    case 'hundred':
      return (
        <div className="flex items-center gap-1 tracking-tight text-white">
          <span className="text-[9px] font-bold -rotate-90 text-slate-300 leading-none">THE</span>
          <span className="text-[19px] font-black tracking-tight">HUNDRED</span>
        </div>
      )
    case 't20wc':
      return (
        <div className="flex flex-col items-center leading-tight">
          <span className="text-[10px] font-black tracking-widest text-white">ICC MEN&apos;S</span>
          <span className="text-[13px] font-black text-sky-300 tracking-tight">T20 WORLD CUP</span>
        </div>
      )
    case 'ipl':
      return (
        <div className="flex items-center gap-2">
          <span className="w-7 h-7 rounded-full border border-white/25 bg-white/10 flex items-center justify-center text-[9px] font-black text-white">
            IPL
          </span>
          <div className="flex flex-col leading-none text-left">
            <span className="text-[10px] font-bold tracking-wider text-white">INDIAN</span>
            <span className="text-[10px] font-bold tracking-wider text-slate-300">PREMIER</span>
            <span className="text-[10px] font-bold tracking-wider text-white">LEAGUE</span>
          </div>
        </div>
      )
    case 'psl':
      return (
        <div className="flex items-center gap-1.5">
          <span className="text-[20px] font-black tracking-tight text-white">PSL</span>
          <span className="w-2.5 h-6 rounded-full bg-gradient-to-b from-emerald-400 to-green-700" />
        </div>
      )
    default:
      return (
        <div className="flex items-center gap-1.5">
          <span className="text-[16px] font-black italic text-amber-400">BBL</span>
          <span className="text-[11px] font-bold text-white tracking-widest">T20</span>
        </div>
      )
  }
}

export function BankLogo({ id }) {
  switch (id) {
    case 'sbi':
      return (
        <div className="flex items-center gap-2">
          <span className="w-5 h-5 rounded-full bg-sky-500 flex items-center justify-center">
            <span className="w-2 h-2 rounded-full bg-[#0a0d14]" />
          </span>
          <span className="text-[20px] font-black tracking-wide text-white">SBI</span>
        </div>
      )
    case 'gpay':
      return (
        <div className="flex items-center gap-1.5">
          <span className="text-[20px] font-black bg-gradient-to-r from-blue-500 via-red-400 to-emerald-400 bg-clip-text text-transparent">
            G
          </span>
          <span className="text-[19px] font-bold text-white tracking-tight">Pay</span>
        </div>
      )
    case 'paytm':
      return (
        <span className="text-[20px] font-black tracking-tight text-white">
          Pay<span className="text-sky-400">tm</span>
        </span>
      )
    case 'phonepe':
      return (
        <div className="flex items-center gap-2">
          <span className="w-5 h-5 rounded-full bg-white text-[#0a0d14] flex items-center justify-center text-[11px] font-black">
            पे
          </span>
          <span className="text-[16px] font-bold text-white">PhonePe</span>
        </div>
      )
    case 'hdfc':
      return (
        <div className="flex items-center gap-1.5 border border-white/20 px-2.5 py-1 rounded">
          <span className="w-3.5 h-3.5 bg-red-600 border-2 border-white inline-block" />
          <span className="text-[12px] font-black tracking-wider text-white">HDFC BANK</span>
        </div>
      )
    case 'yes':
      return (
        <div className="flex items-center gap-1.5">
          <span className="text-red-500 font-black text-base">✓</span>
          <span className="text-[15px] font-black tracking-wide text-white">YES BANK</span>
        </div>
      )
    case 'neft':
      return (
        <span className="text-[19px] font-black tracking-[0.14em] text-white">NEFT</span>
      )
    case 'axis':
      return (
        <div className="flex items-center gap-1.5">
          <span className="text-rose-700 font-black text-xl leading-none">▲</span>
          <span className="text-[14px] font-extrabold tracking-wide text-white">AXIS BANK</span>
        </div>
      )
    default:
      return <span className="text-white font-bold">{id}</span>
  }
}
