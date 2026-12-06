'use client'
import { useState, useRef, useEffect } from 'react'
import TypewriterTitle from './TypewriterTitle'
import { useLanguage } from '@/contexts/LanguageContext'

export function ExcelLogo({ className = 'w-7 h-7' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="excel-grad" x1="4.494" y1="7.914" x2="13.832" y2="24.086" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#18884f" />
          <stop offset="0.5" stopColor="#117e43" />
          <stop offset="1" stopColor="#0b6631" />
        </linearGradient>
      </defs>
      <path d="M19.581 15.35L8.512 13.4V27.809A1.192 1.192 0 009.705 29h19.1A1.192 1.192 0 0030 27.809V22.5h-10.419z" fill="#185c37" />
      <path d="M19.581 3H9.705A1.192 1.192 0 008.512 4.191V9.5l11.069 6.5 5.861 1.95L30 16V9.5L19.581 3z" fill="#21a366" />
      <path d="M8.512 9.5h11.069V16H8.512z" fill="#107c41" />
      <path d="M28.806 3h-9.225v6.5H30V4.191A1.192 1.192 0 0028.806 3z" fill="#33c481" />
      <path d="M19.581 16H30v6.5H19.581z" fill="#107c41" />
      <path d="M3.194 8.85h11.938a1.193 1.193 0 011.194 1.191v11.918a1.193 1.193 0 01-1.194 1.191H3.194A1.192 1.192 0 012 21.959V10.041A1.192 1.192 0 013.194 8.85z" fill="url(#excel-grad)" />
      <path d="M5.7 19.873l2.511-3.884-2.3-3.862h1.847l1.255 2.473c.116.234.2.408.238.524h.017c.082-.188.169-.369.26-.546l1.342-2.447h1.7l-2.359 3.84 2.419 3.905h-1.709l-1.45-2.711a2.355 2.355 0 01-.17-.28h-.024a1.688 1.688 0 01-.168.351L7.515 19.873H5.7z" fill="#ffffff" />
    </svg>
  )
}

function LineIcon({ children, className = 'w-7 h-7' }: { children: React.ReactNode; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={`${className} text-blue-500`}>
      {children}
    </svg>
  )
}

const techIcons = [
  {
    id: 'gsuite',
    name: 'Google Suites',
    icon: (
      <LineIcon>
        <rect x="3" y="3" width="7" height="7" rx="1.5" />
        <rect x="14" y="3" width="7" height="7" rx="1.5" />
        <rect x="3" y="14" width="7" height="7" rx="1.5" />
        <rect x="14" y="14" width="7" height="7" rx="1.5" />
      </LineIcon>
    ),
  },
  {
    id: 'data',
    name: 'Data Management',
    icon: (
      <LineIcon>
        <ellipse cx="12" cy="5" rx="8" ry="3" />
        <path d="M4 5v6c0 1.66 3.58 3 8 3s8-1.34 8-3V5" />
        <path d="M4 11v6c0 1.66 3.58 3 8 3s8-1.34 8-3v-6" />
      </LineIcon>
    ),
  },
  { id: 'excel', name: 'Microsoft Excel', icon: <ExcelLogo className="w-7 h-7" /> },
  {
    id: 'coretax',
    name: 'Coretax (input & validasi data)',
    icon: (
      <LineIcon>
        <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" />
        <path d="M14 3v5h5" />
        <path d="m9 14 2 2 4-4" />
      </LineIcon>
    ),
  },
  {
    id: 'recon',
    name: 'Verifikasi & Rekonsiliasi Data Keuangan',
    icon: (
      <LineIcon>
        <path d="M7 4 3 8l4 4" />
        <path d="M3 8h14" />
        <path d="m17 20 4-4-4-4" />
        <path d="M21 16H7" />
      </LineIcon>
    ),
  },
  {
    id: 'event',
    name: 'Event Planning',
    icon: (
      <LineIcon>
        <rect x="3" y="4" width="18" height="18" rx="2" />
        <path d="M16 2v4M8 2v4M3 10h18" />
      </LineIcon>
    ),
  },
]

export function SkillsSection() {
  const { t } = useLanguage()
  return (
    <section id="skills" className="relative py-24 px-4 md:px-8 overflow-hidden">
      {/* Background Waves */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.03] dark:opacity-[0.1] z-0">
        <svg className="w-full h-full" viewBox="0 0 1440 800" preserveAspectRatio="none" fill="none" stroke="currentColor">
          <path d="M0 200C300 100 400 300 720 200C1040 100 1140 300 1440 200" strokeWidth="2" />
          <path d="M0 400C300 300 400 500 720 400C1040 300 1140 500 1440 400" strokeWidth="2" />
          <path d="M0 600C300 500 400 700 720 600C1040 500 1140 700 1440 600" strokeWidth="2" />
        </svg>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8">
        
        {/* Left Side: Title & Icons */}
        <div className="lg:col-span-4 flex flex-col justify-center">
          <p className="text-[10px] tracking-[0.3em] uppercase text-[var(--muted)] mb-4 font-semibold">{t('skills.label')}</p>
          <h2 className="text-5xl md:text-6xl font-bold mb-6 tracking-tight">
            <TypewriterTitle text={t('skills.title')} />
          </h2>
          <p className="text-[var(--muted)] text-sm leading-relaxed mb-10 max-w-sm">
            <span className="text-blue-500 font-medium">{t('skills.desc').split(' ')[0]}</span>{' '}
            {t('skills.desc').split(' ').slice(1).join(' ')}
          </p>
          
          <div className="grid grid-cols-4 gap-3 max-w-[240px]">
            {techIcons.map((tech) => (
              <div
                key={tech.id}
                title={tech.name}
                className="w-12 h-12 rounded-2xl flex items-center justify-center bg-[var(--card-bg)] border border-[var(--card-border)] shadow-sm hover:scale-110 hover:border-blue-500/50 hover:shadow-md transition-all duration-200 cursor-pointer p-1.5"
              >
                {tech.icon}
              </div>
            ))}
          </div>
        </div>

        {/* Right Side: 2 Cards */}
        <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* Card 1 */}
          <div className="bg-[var(--card-bg)] border border-[var(--card-border)] rounded-3xl p-8 md:p-10 flex flex-col hover:border-[var(--muted)] transition-colors">
            <div className="flex justify-between items-start mb-10">
              <span className="text-5xl md:text-6xl font-light text-[var(--muted)]">01</span>
              <span className="text-right text-[10px] tracking-[0.2em] uppercase max-w-[140px] text-[var(--muted)] font-semibold leading-relaxed">{t('skills.card1.tag')}</span>
            </div>
            <div className="w-14 h-14 rounded-2xl bg-[var(--background)] border border-[var(--card-border)] flex items-center justify-center mb-8 shrink-0">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-[var(--foreground)]">
                <path d="M22 12h-4l-3 9L9 3l-3 9H2"></path>
              </svg>
            </div>
            <p className="text-[var(--muted)] text-sm leading-loose mb-10 grow">
              {t('skills.card1.desc')}
            </p>
            <div className="flex flex-wrap gap-2">
              {t('skills.card1.badges').split('|').map(badge => (
                <span key={badge} className="px-3 py-1.5 rounded-lg bg-[var(--background)] border border-[var(--card-border)] text-[10px] font-medium text-[var(--muted)] max-w-full leading-snug">
                  {badge}
                </span>
              ))}
            </div>
          </div>

          {/* Card 2 */}
          <div className="bg-[var(--card-bg)] border border-[var(--card-border)] rounded-3xl p-8 md:p-10 flex flex-col hover:border-[var(--muted)] transition-colors">
            <div className="flex justify-between items-start mb-10">
              <span className="text-5xl md:text-6xl font-light text-[var(--muted)]">02</span>
              <span className="text-right text-[10px] tracking-[0.2em] uppercase max-w-[140px] text-[var(--muted)] font-semibold leading-relaxed">{t('skills.card2.tag')}</span>
            </div>
            <div className="w-14 h-14 rounded-2xl bg-[var(--background)] border border-[var(--card-border)] flex items-center justify-center mb-8 shrink-0">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-[var(--foreground)]">
                <rect x="2" y="6" width="20" height="12" rx="2"></rect><circle cx="12" cy="12" r="2.5"></circle><path d="M6 12h.01M18 12h.01"></path>
              </svg>
            </div>
            <p className="text-[var(--muted)] text-sm leading-loose mb-10 grow">
              {t('skills.card2.desc')}
            </p>
            <div className="flex flex-wrap gap-2">
              {t('skills.card2.badges').split('|').map(badge => (
                <span key={badge} className="px-3 py-1.5 rounded-lg bg-[var(--background)] border border-[var(--card-border)] text-[10px] font-medium text-[var(--muted)] max-w-full leading-snug">
                  {badge}
                </span>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}

function AnimatedCounter({
  end,
  decimals = 0,
  suffix = '',
  duration = 1800,
}: {
  end: number
  decimals?: number
  suffix?: string
  duration?: number
}) {
  const [count, setCount] = useState(0)
  const [hasStarted, setHasStarted] = useState(false)
  const elementRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasStarted) {
          setHasStarted(true)
        }
      },
      { threshold: 0.2 }
    )

    if (elementRef.current) {
      observer.observe(elementRef.current)
    }

    return () => observer.disconnect()
  }, [hasStarted])

  useEffect(() => {
    if (!hasStarted) return

    let startTime: number | null = null
    let animationFrameId: number

    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp
      const progress = Math.min((timestamp - startTime) / duration, 1)
      const easeOut = 1 - Math.pow(1 - progress, 3)
      setCount(easeOut * end)

      if (progress < 1) {
        animationFrameId = requestAnimationFrame(step)
      } else {
        setCount(end)
      }
    }

    animationFrameId = requestAnimationFrame(step)
    return () => cancelAnimationFrame(animationFrameId)
  }, [hasStarted, end, duration])

  return (
    <span ref={elementRef} className="tabular-nums">
      {count.toFixed(decimals)}
      <span className="text-blue-500 font-bold ml-0.5">{suffix}</span>
    </span>
  )
}

export function AboutSection() {
  const { t } = useLanguage()

  const traitsData = [
    {
      id: '01',
      title: t('trait.1.title'),
      subtitle: t('trait.1.sub'),
      tag: t('trait.1.tag'),
      desc: t('trait.1.desc'),
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <line x1="18" y1="20" x2="18" y2="10" />
          <line x1="12" y1="20" x2="12" y2="4" />
          <line x1="6" y1="20" x2="6" y2="14" />
        </svg>
      ),
      glow: 'rgba(59, 130, 246, 0.28)',
    },
    {
      id: '02',
      title: t('trait.2.title'),
      subtitle: t('trait.2.sub'),
      tag: t('trait.2.tag'),
      desc: t('trait.2.desc'),
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          <path d="m9 12 2 2 4-4" />
        </svg>
      ),
      glow: 'rgba(6, 182, 212, 0.28)',
    },
    {
      id: '03',
      title: t('trait.3.title'),
      subtitle: t('trait.3.sub'),
      tag: t('trait.3.tag'),
      desc: t('trait.3.desc'),
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21.5 2v6h-6M21.34 15.57a10 10 0 1 1-.57-8.38l5.67-5.67" />
        </svg>
      ),
      glow: 'rgba(245, 158, 11, 0.28)',
    },
    {
      id: '04',
      title: t('trait.4.title'),
      subtitle: t('trait.4.sub'),
      tag: t('trait.4.tag'),
      desc: t('trait.4.desc'),
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          <path d="M12 6v6l4 2" />
        </svg>
      ),
      glow: 'rgba(168, 85, 247, 0.28)',
    },
  ];

  const [activeTraitIndex, setActiveTraitIndex] = useState(0);
  // kartu depan dibuang (terlempar + memudar) sebagai lapisan sendiri, sementara kartu berikutnya naik ke depan
  const [leavingTrait, setLeavingTrait] = useState<number | null>(null);

  const handleCardClick = () => {
    if (leavingTrait !== null) return;
    setLeavingTrait(activeTraitIndex);
    setActiveTraitIndex((prev) => (prev + 1) % traitsData.length);
    setTimeout(() => setLeavingTrait(null), 460);
  };

  const currentTrait = traitsData[activeTraitIndex];
  const renderTraitCard = (trait: (typeof traitsData)[number], dotIdx: number, animation?: string) => (
              <div 
                className="relative w-full min-h-[350px] bg-gradient-to-b from-zinc-800 via-zinc-900 to-zinc-950 dark:from-[#22242B] dark:via-[#1B1D23] dark:to-[#14151A] rounded-3xl border border-white/15 shadow-2xl p-6 sm:p-7 flex flex-col justify-between overflow-hidden will-change-transform transition-colors duration-300 group-hover:border-blue-500/40"
                style={{
                  boxShadow: `0 20px 40px -10px ${trait.glow}, 0 10px 20px -5px rgba(0,0,0,0.5)`,
                  animation,
                }}
              >
                {/* Header: ID + Badge + Icon */}
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/10 border border-white/10 text-[10px] font-mono tracking-widest text-white/70">
                      <span>{trait.id}</span>
                      <span>/</span>
                      <span>04</span>
                    </span>
                    <div className="w-10 h-10 rounded-2xl bg-white/10 border border-white/10 flex items-center justify-center text-white shrink-0 group-hover:scale-110 group-hover:bg-white/15 transition-all">
                      {trait.icon}
                    </div>
                  </div>

                  <p className="text-[9px] tracking-[0.25em] uppercase text-white/50 mb-1.5 font-semibold">
                    {t('trait.card.label')}
                  </p>
                  <h3 className="text-3xl font-extrabold text-white tracking-tight mb-1">
                    {trait.title}
                  </h3>
                  <p className="text-xs font-semibold text-blue-400 mb-4 tracking-wide">
                    {trait.subtitle}
                  </p>

                  <p className="text-xs text-white/70 leading-relaxed">
                    {trait.desc}
                  </p>
                </div>

                {/* Footer: Pagination dots & Click hint */}
                <div className="pt-4 border-t border-white/10 mt-5 flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    {traitsData.map((_, idx) => (
                      <span
                        key={idx}
                        className={`h-1.5 rounded-full transition-all duration-300 ${
                          idx === dotIdx
                            ? 'w-5 bg-blue-400'
                            : 'w-1.5 bg-white/20'
                        }`}
                      />
                    ))}
                  </div>

                  <div className="flex items-center gap-1 text-[10px] tracking-wider uppercase font-semibold text-white/50 group-hover:text-blue-400 transition-colors">
                    <span>{t('trait.change')}</span>
                    <span className="text-xs">↻</span>
                  </div>
                </div>
              </div>
  );
  const nextTrait = traitsData[(activeTraitIndex + 1) % traitsData.length];

  return (
    <section id="about" className="relative py-24 px-4 md:px-8 overflow-hidden">
      {/* Background Waves */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.03] dark:opacity-[0.1] z-0">
        <svg className="w-full h-full" viewBox="0 0 1440 800" preserveAspectRatio="none" fill="none" stroke="currentColor">
          <path d="M0 200C300 100 400 300 720 200C1040 100 1140 300 1440 200" strokeWidth="2" />
          <path d="M0 400C300 300 400 500 720 400C1040 300 1140 500 1440 400" strokeWidth="2" />
          <path d="M0 600C300 500 400 700 720 600C1040 500 1140 700 1440 600" strokeWidth="2" />
        </svg>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        <p className="text-[10px] tracking-[0.3em] uppercase text-[var(--muted)] mb-4 font-semibold">{t('about.label')}</p>
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-16 tracking-tight">
          <TypewriterTitle text={t('about.title')} />
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 relative">
          
          {/* Main Info Column */}
          <div className="lg:col-span-8 flex flex-col">
            
            {/* Header: Photo + Name + Stats */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 mb-10">
              <img src="/profile.png" alt="Allena Jasmine Putri Huda" className="w-24 h-24 rounded-full object-cover object-top border-[3px] border-[var(--card-border)] bg-[var(--card-bg)] shrink-0 shadow-lg" />
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <h3 className="text-xl md:text-2xl font-bold tracking-wide">ALLENA JASMINE PUTRI HUDA</h3>
                  <svg width="20" height="20" viewBox="0 0 24 24" className="text-blue-500 fill-current">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"></path>
                  </svg>
                </div>
                <div className="flex flex-wrap gap-x-8 gap-y-4">
                  <div>
                    <p className="text-[10px] tracking-widest text-[var(--muted)] uppercase mb-1 font-semibold">{t('about.ipk')}</p>
                    <p className="text-sm font-bold">3.95/4.00</p>
                  </div>
                  <div>
                    <p className="text-[10px] tracking-widest text-[var(--muted)] uppercase mb-1 font-semibold">{t('about.toefl')}</p>
                    <p className="text-sm font-bold">7</p>
                  </div>
                  <div>
                    <p className="text-[10px] tracking-widest text-[var(--muted)] uppercase mb-1 font-semibold">{t('about.year')}</p>
                    <p className="text-sm font-bold">2023</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Bio */}
            <p className="text-[var(--muted)] text-sm md:text-base leading-loose mb-6 text-justify">
              {t('about.bio1')}
            </p>
            <p className="text-[var(--muted)] text-sm md:text-base leading-loose mb-12">
              {t('about.cv.prompt')}{' '}
              <a href="/CV_Allena_Jasmine_Putri_Huda.pdf" target="_blank" rel="noopener noreferrer" className="text-[var(--foreground)] font-semibold underline underline-offset-4 hover:opacity-80 transition-opacity">
                {t('about.cv.link')}
              </a>.
            </p>

            {/* Currently */}
            <div>
              <p className="text-[10px] tracking-[0.3em] uppercase text-[var(--muted)] mb-6 font-semibold">{t('about.current.label')}</p>
              <div className="flex flex-col sm:flex-row flex-wrap gap-8">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[var(--card-bg)] border border-[var(--card-border)] flex items-center justify-center shrink-0 text-[var(--muted)] shadow-sm">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2"></path></svg>
                  </div>
                  <div>
                    <p className="text-sm font-bold">{t('about.current.1.title')}</p>
                    <p className="text-xs text-[var(--muted)]">{t('about.current.1.sub')}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[var(--card-bg)] border border-[var(--card-border)] flex items-center justify-center shrink-0 text-[var(--muted)] shadow-sm">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="6" width="20" height="12" rx="2"></rect><circle cx="12" cy="12" r="2.5"></circle><path d="M6 12h.01M18 12h.01"></path></svg>
                  </div>
                  <div>
                    <p className="text-sm font-bold">{t('about.current.2.title')}</p>
                    <p className="text-xs text-[var(--muted)]">{t('about.current.2.sub')}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[var(--card-bg)] border border-[var(--card-border)] flex items-center justify-center shrink-0 text-[var(--muted)] shadow-sm">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"></path><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"></path><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"></path><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"></path></svg>
                  </div>
                  <div>
                    <p className="text-sm font-bold">{t('about.current.3.title')}</p>
                    <p className="text-xs text-[var(--muted)]">{t('about.current.3.sub')}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: 3D Interactive Trait Deck */}
          <div 
            className="flex lg:col-span-4 justify-center lg:justify-end items-center relative pr-0 lg:pr-6 select-none mt-10 lg:mt-0"
          >
            <div 
              className="relative w-64 sm:w-72 min-h-[350px] cursor-pointer group"
              onClick={handleCardClick}
              title={t('trait.hint')}
            >
              {/* Back Card 2 (Layer 3) */}
              <div 
                className="absolute inset-0 bg-zinc-900/90 dark:bg-[#121316] rounded-3xl border border-white/5 shadow-xl pointer-events-none"
                style={{
                  transform: 'translate(20px, 16px) rotate(10deg) scale(0.92)',
                  opacity: 0.35,
                }}
              />

              {/* Middle Card (Layer 2) */}
              <div 
                className="absolute inset-0 bg-zinc-800/95 dark:bg-[#1A1C22] rounded-3xl border border-white/10 shadow-2xl pointer-events-none p-6 flex flex-col justify-between"
                style={{
                  transform: 'translate(10px, 8px) rotate(5deg) scale(0.96)',
                  opacity: 0.7,
                  animation: leavingTrait !== null ? 'deckFade 0.5s ease both' : undefined,
                }}
              >
                <div className="flex items-center justify-between opacity-50">
                  <span className="text-[9px] tracking-widest uppercase font-mono text-white/70">{nextTrait.id}</span>
                  <span className="text-[10px] tracking-wider uppercase text-white/70">{nextTrait.title}</span>
                </div>
                <div className="opacity-25 text-center font-bold text-base text-white">
                  {nextTrait.subtitle}
                </div>
              </div>

              {/* Front Card (Active Card): kartu baru naik ke depan dari posisi kartu tengah */}
              <div key={`front-${activeTraitIndex}`}>
                {renderTraitCard(currentTrait, activeTraitIndex, leavingTrait !== null ? 'deckRise 0.5s cubic-bezier(0.25, 1, 0.5, 1) both' : undefined)}
              </div>
              {/* Kartu yang dibuang: terlempar ke kanan-atas sambil memudar */}
              {leavingTrait !== null && (
                <div className="absolute inset-0 pointer-events-none z-30" aria-hidden="true">
                  {renderTraitCard(traitsData[leavingTrait], leavingTrait, 'deckThrow 0.46s cubic-bezier(0.25, 0.8, 0.3, 1) both')}
                </div>
              )}
            </div>
          </div>

        </div>

        {/* Moto Hidup - Interactive Quote with Shimmer & Emblem */}
        <div className="mt-16 sm:mt-24 text-center max-w-4xl mx-auto px-4 relative group cursor-default">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-blue-500/10 text-blue-500 mb-6 group-hover:scale-110 group-hover:bg-blue-500/20 group-hover:shadow-lg group-hover:shadow-blue-500/10 transition-all duration-300 border border-blue-500/20">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
              <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
            </svg>
          </div>
          <blockquote className="text-xl sm:text-2xl md:text-3xl font-serif italic tracking-wide text-[var(--foreground)] leading-relaxed group-hover:text-blue-400 transition-colors duration-300">
            {t('about.quote')}
          </blockquote>
          <div className="w-16 h-1 bg-gradient-to-r from-blue-500 to-sky-400 mx-auto mt-6 rounded-full group-hover:w-36 transition-all duration-500"></div>
        </div>

        {/* Angka Kunci / Key Metrics with Animated Count-Up Counters */}
        <div className="mt-14 sm:mt-20 pt-10 border-t border-[var(--card-border)]/60 grid grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 md:gap-8 font-sans">
          {/* Item 1: IPK Profesi */}
          <div className="group p-5 sm:p-6 rounded-3xl bg-[var(--card-bg)]/40 hover:bg-[var(--card-bg)] border border-[var(--card-border)]/50 hover:border-blue-500/40 hover:-translate-y-2 hover:shadow-xl transition-all duration-300 flex flex-col justify-between cursor-pointer">
            <div>
              <div className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-[var(--foreground)] mb-2 font-sans group-hover:text-blue-500 transition-colors duration-300">
                <AnimatedCounter end={3.95} decimals={2} suffix="" duration={1600} />
              </div>
              <span className="text-xs sm:text-sm font-bold tracking-wider uppercase text-[var(--muted)] group-hover:text-[var(--foreground)] transition-colors block">
                {t('metric.ipk')}
              </span>
            </div>
            <p className="text-[11px] text-[var(--muted)] mt-3 pt-3 border-t border-[var(--card-border)]/40 opacity-80 group-hover:opacity-100 transition-opacity">
              {t('metric.ipk.sub')}
            </p>
          </div>

          {/* Item 2: IPK S1 */}
          <div className="group p-5 sm:p-6 rounded-3xl bg-[var(--card-bg)]/40 hover:bg-[var(--card-bg)] border border-[var(--card-border)]/50 hover:border-blue-500/40 hover:-translate-y-2 hover:shadow-xl transition-all duration-300 flex flex-col justify-between cursor-pointer">
            <div>
              <div className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-[var(--foreground)] mb-2 font-sans group-hover:text-blue-500 transition-colors duration-300">
                <AnimatedCounter end={2} decimals={0} suffix="" duration={1400} />
              </div>
              <span className="text-xs sm:text-sm font-bold tracking-wider uppercase text-[var(--muted)] group-hover:text-[var(--foreground)] transition-colors block">
                {t('metric.medal')}
              </span>
            </div>
            <p className="text-[11px] text-[var(--muted)] mt-3 pt-3 border-t border-[var(--card-border)]/40 opacity-80 group-hover:opacity-100 transition-opacity">
              {t('metric.medal.sub')}
            </p>
          </div>

          {/* Item 3: Rotasi Praktik */}
          <div className="group p-5 sm:p-6 rounded-3xl bg-[var(--card-bg)]/40 hover:bg-[var(--card-bg)] border border-[var(--card-border)]/50 hover:border-blue-500/40 hover:-translate-y-2 hover:shadow-xl transition-all duration-300 flex flex-col justify-between cursor-pointer">
            <div>
              <div className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-[var(--foreground)] mb-2 font-sans group-hover:text-blue-500 transition-colors duration-300">
                <AnimatedCounter end={4} decimals={0} suffix="" duration={1500} />
              </div>
              <span className="text-xs sm:text-sm font-bold tracking-wider uppercase text-[var(--muted)] group-hover:text-[var(--foreground)] transition-colors block">
                {t('metric.org')}
              </span>
            </div>
            <p className="text-[11px] text-[var(--muted)] mt-3 pt-3 border-t border-[var(--card-border)]/40 opacity-80 group-hover:opacity-100 transition-opacity">
              {t('metric.org.sub')}
            </p>
          </div>

          {/* Item 4: Lisensi Resmi */}
          <div className="group p-5 sm:p-6 rounded-3xl bg-[var(--card-bg)]/40 hover:bg-[var(--card-bg)] border border-[var(--card-border)]/50 hover:border-blue-500/40 hover:-translate-y-2 hover:shadow-xl transition-all duration-300 flex flex-col justify-between cursor-pointer">
            <div>
              <div className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-[var(--foreground)] mb-2 font-sans group-hover:text-blue-500 transition-colors duration-300">
                <AnimatedCounter end={5} decimals={0} suffix="" duration={1800} />
              </div>
              <span className="text-xs sm:text-sm font-bold tracking-wider uppercase text-[var(--muted)] group-hover:text-[var(--foreground)] transition-colors block">
                {t('metric.toefl')}
              </span>
            </div>
            <p className="text-[11px] text-[var(--muted)] mt-3 pt-3 border-t border-[var(--card-border)]/40 opacity-80 group-hover:opacity-100 transition-opacity">
              {t('metric.toefl.sub')}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
export function EducationSection() {
  const { t } = useLanguage()

  const edu = {
    institution: t('education.1.institution'),
    program: t('education.1.program'),
    degree: t('education.1.degree'),
    period: t('education.1.period'),
    gpa: t('education.1.gpa'),
    status: t('education.1.status'),
    description: t('education.1.desc'),
    highlights: [t('education.1.h1'), t('education.1.h2'), t('education.1.h3'), t('education.1.h4')].filter(Boolean),
  }

  return (
    <section id="education" className="relative py-24 px-4 md:px-8 overflow-hidden font-sans">
      {/* Background Waves */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.03] dark:opacity-[0.1] z-0">
        <svg className="w-full h-full" viewBox="0 0 1440 800" preserveAspectRatio="none" fill="none" stroke="currentColor">
          <path d="M0 200C300 100 400 300 720 200C1040 100 1140 300 1440 200" strokeWidth="2" />
          <path d="M0 400C300 300 400 500 720 400C1040 300 1140 500 1440 400" strokeWidth="2" />
          <path d="M0 600C300 500 400 700 720 600C1040 500 1140 700 1440 600" strokeWidth="2" />
        </svg>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="mb-12 md:mb-16">
          <p className="text-[10px] tracking-[0.3em] uppercase text-[var(--muted)] mb-4 font-semibold font-sans">{t('education.label')}</p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight font-sans">
            <TypewriterTitle text={t('education.title')} />
          </h2>
        </div>

        <div className="bg-[var(--card-bg)] border border-[var(--card-border)] hover:border-[var(--muted)] rounded-3xl p-6 sm:p-8 md:p-10 transition-all duration-300 shadow-sm hover:shadow-xl font-sans">
          <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-stretch">
            {/* Teks */}
            <div className="w-full lg:w-7/12 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3.5 mb-6">
                  <img src="/galeri/uht-logo.png" alt={edu.institution} className="w-11 h-11 object-contain shrink-0" />
                  <div>
                    <span className="text-[10px] font-sans tracking-widest uppercase text-blue-500 font-semibold block">{edu.period}</span>
                    <h4 className="text-sm font-bold text-[var(--foreground)] font-sans">{edu.institution}</h4>
                  </div>
                </div>

                <div className="mb-4">
                  <h3 className="text-2xl md:text-3xl font-bold font-sans text-[var(--foreground)] tracking-tight">{edu.program}</h3>
                  <p className="text-xs md:text-sm font-semibold font-sans text-[var(--muted)] mt-1">
                    {t('education.degreeLabel')}: <span className="text-[var(--foreground)] font-bold">{edu.degree}</span>
                  </p>
                </div>

                <p className="text-sm font-sans text-[var(--muted)] leading-relaxed mb-6 text-justify">{edu.description}</p>

                <div className="space-y-2.5 pt-5 border-t border-[var(--card-border)]">
                  <p className="text-[10px] font-sans tracking-widest uppercase font-semibold text-[var(--muted)] mb-3">
                    {t('education.highlights.label')}
                  </p>
                  {edu.highlights.map((item, hIdx) => (
                    <div key={hIdx} className="flex items-start gap-2.5 text-xs md:text-sm font-sans text-[var(--foreground)] opacity-90">
                      <svg className="w-4 h-4 text-blue-500 shrink-0 mt-0.5" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-8 pt-5 border-t border-[var(--card-border)]/60 flex items-center justify-between">
                <span className="text-[10px] font-sans tracking-widest uppercase text-[var(--muted)] font-semibold">{t('education.footer')}</span>
                <span className="text-xs font-semibold font-sans text-blue-500">{edu.status}</span>
              </div>
            </div>

            {/* Panel IPK (tanpa foto kampus karena klien tidak mengirim) */}
            <div className="w-full lg:w-5/12 flex">
              <div className="relative w-full min-h-[300px] rounded-2xl overflow-hidden border border-[var(--card-border)] bg-gradient-to-br from-blue-600 via-blue-800 to-blue-950 text-white p-8 flex flex-col justify-between">
                <svg className="absolute inset-0 w-full h-full opacity-20 pointer-events-none" viewBox="0 0 400 400" preserveAspectRatio="none" fill="none" stroke="#fff">
                  <path d="M-20 120C100 60 160 220 420 150" strokeWidth="2" />
                  <path d="M-20 260C100 200 160 360 420 290" strokeWidth="2" />
                </svg>
                <div className="relative flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/30 border border-white/15 text-xs font-semibold">
                    <img src="/galeri/uht-logo.png" alt="" className="w-5 h-5 object-contain" />
                    <span>UHT</span>
                  </span>
                  <span className="inline-flex items-center px-3 py-1.5 rounded-full bg-white/15 text-[11px] font-bold">{edu.period}</span>
                </div>
                <div className="relative">
                  <p className="text-[10px] uppercase tracking-[0.25em] font-semibold text-white/70 mb-2">{t('about.ipk')}</p>
                  <p className="text-7xl sm:text-8xl font-black tracking-tight leading-none">{edu.gpa.split(' / ')[0]}<span className="text-2xl sm:text-3xl font-bold text-white/70"> / {edu.gpa.split(' / ')[1]}</span></p>
                  <p className="mt-4 text-sm font-semibold text-white/85">{t('about.toefl')} 7</p>
                </div>
                <p className="relative text-base sm:text-lg font-bold leading-snug">{edu.program}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export function PrestasiSection() {
  const { t } = useLanguage()
  const items = [1, 2, 3, 4, 5].map((n) => ({
    n,
    badge: t(`achv.${n}.badge`),
    title: t(`achv.${n}.title`),
    inst: t(`achv.${n}.inst`),
    period: t(`achv.${n}.period`),
  }))
  const main = items[0]

  return (
    <section id="achievements" className="relative py-24 px-4 md:px-8 overflow-hidden font-sans">
      {/* Background Waves */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.03] dark:opacity-[0.1] z-0">
        <svg className="w-full h-full" viewBox="0 0 1440 800" preserveAspectRatio="none" fill="none" stroke="currentColor">
          <path d="M0 200C300 100 400 300 720 200C1040 100 1140 300 1440 200" strokeWidth="2" />
          <path d="M0 400C300 300 400 500 720 400C1040 300 1140 500 1440 400" strokeWidth="2" />
          <path d="M0 600C300 500 400 700 720 600C1040 500 1140 700 1440 600" strokeWidth="2" />
        </svg>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="mb-12 md:mb-16">
          <p className="text-[10px] tracking-[0.3em] uppercase text-[var(--muted)] mb-4 font-semibold">{t('achv.label')}</p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight">
            <TypewriterTitle text={t('achv.title')} />
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Prestasi utama */}
          <article className="lg:col-span-7 bg-[var(--card-bg)] border border-[var(--card-border)] hover:border-[var(--muted)] rounded-3xl p-6 sm:p-8 transition-all duration-300 shadow-sm hover:shadow-xl flex flex-col sm:flex-row gap-6 sm:gap-8">
            <div className="flex-1 flex flex-col justify-center">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 rounded-2xl bg-blue-500 text-white flex items-center justify-center shadow-lg shadow-blue-500/30 text-2xl font-black shrink-0">1</div>
                <span className="text-[10px] tracking-[0.3em] uppercase text-blue-500 font-semibold">{main.badge}</span>
              </div>
              <h3 className="text-2xl md:text-3xl font-bold tracking-tight mb-5">{main.title}</h3>
              <div className="flex flex-wrap gap-2">
                {[main.inst, main.period].map((c) => (
                  <span key={c} className="px-3 py-1.5 rounded-full bg-[var(--background)] border border-[var(--card-border)] text-xs font-semibold text-[var(--foreground)]">{c}</span>
                ))}
              </div>
            </div>
            <div className="w-full sm:w-[44%] shrink-0">
              <div className="relative w-full aspect-[4/5] max-w-xs mx-auto sm:max-w-none rounded-2xl overflow-hidden border border-[var(--card-border)] shadow-md bg-[var(--background)] group">
                <img src="/galeri/prestasi-1.jpg" alt={t('achv.1.caption')} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent pointer-events-none" />
                <p className="absolute bottom-3 left-4 right-4 text-[11px] font-semibold text-white drop-shadow-md">{t('achv.1.caption')}</p>
              </div>
            </div>
          </article>

          {/* Prestasi dan beasiswa lain */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            {[items[1], items[2]].map((it) => (
              <article key={it.n} className="bg-[var(--card-bg)] border border-[var(--card-border)] hover:border-[var(--muted)] rounded-3xl p-5 transition-all duration-300 shadow-sm flex gap-4 items-center">
                <img src={`/galeri/prestasi-${it.n}.jpg`} alt={it.title} className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl object-cover object-top shrink-0 border border-[var(--card-border)]" />
                <div className="min-w-0">
                  <span className="text-[10px] tracking-[0.25em] uppercase text-emerald-500 font-semibold">{it.badge} · {it.period}</span>
                  <h3 className="text-lg font-bold leading-snug mt-1">{it.title}</h3>
                  <p className="text-xs text-[var(--muted)] font-semibold mt-1">{it.inst}</p>
                </div>
              </article>
            ))}
            {[items[3], items[4]].map((it) => (
              <article key={it.n} className="bg-[var(--card-bg)] border border-[var(--card-border)] hover:border-[var(--muted)] rounded-3xl p-5 transition-all duration-300 shadow-sm flex gap-4 items-center">
                <div className="w-14 h-14 rounded-2xl bg-blue-500/10 border border-blue-500/25 text-blue-500 flex items-center justify-center shrink-0">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 10 12 5 2 10l10 5 10-5z" />
                    <path d="M6 12v5c3 2.5 9 2.5 12 0v-5" />
                  </svg>
                </div>
                <div className="min-w-0">
                  <span className="text-[10px] tracking-[0.25em] uppercase text-blue-500 font-semibold">{it.badge} · {it.period}</span>
                  <h3 className="text-base font-bold leading-snug mt-1">{it.title}</h3>
                  <p className="text-xs text-[var(--muted)] font-semibold mt-1">{it.inst}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export function AwardsSection() {
  const { t } = useLanguage()
  const [activeAwardIndex, setActiveAwardIndex] = useState(0)

  const certificationsList = [1, 2, 3].map((n) => ({
    id: n,
    title: t(`award.${n}.title`),
    issuer: t(`award.${n}.issuer`),
    year: t(`award.${n}.year`),
    category: t(`award.${n}.cat`),
    description: t(`award.${n}.desc`),
    image: `/galeri/cert-${n}.jpg`,
    fit: 'contain' as 'cover' | 'contain',
  }))

  const getCardStyle = (offset: number) => {
    if (offset === 0) {
      return {
        transform: 'translate(-50%, -50%) scale(1)',
        zIndex: 30,
        opacity: 1,
        filter: 'brightness(1)',
        cursor: 'default',
      }
    }
    if (offset === 1) {
      return {
        transform: 'translate(calc(-50% + 42%), -50%) scale(0.85)',
        zIndex: 20,
        opacity: 0.75,
        filter: 'brightness(0.72)',
        cursor: 'pointer',
      }
    }
    if (offset === -1) {
      return {
        transform: 'translate(calc(-50% - 42%), -50%) scale(0.85)',
        zIndex: 20,
        opacity: 0.75,
        filter: 'brightness(0.72)',
        cursor: 'pointer',
      }
    }
    if (offset === 2) {
      return {
        transform: 'translate(calc(-50% + 76%), -50%) scale(0.72)',
        zIndex: 10,
        opacity: 0.45,
        filter: 'brightness(0.52)',
        cursor: 'pointer',
      }
    }
    if (offset === -2) {
      return {
        transform: 'translate(calc(-50% - 76%), -50%) scale(0.72)',
        zIndex: 10,
        opacity: 0.45,
        filter: 'brightness(0.52)',
        cursor: 'pointer',
      }
    }
    return {
      transform: 'translate(-50%, -50%) scale(0.5)',
      zIndex: 0,
      opacity: 0,
      filter: 'brightness(0.3)',
      cursor: 'pointer',
    }
  }

  return (
    <section id="awards" className="relative py-20 px-4 md:px-8 overflow-hidden font-sans">
      {/* Background Waves */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.03] dark:opacity-[0.1] z-0">
        <svg className="w-full h-full" viewBox="0 0 1440 800" preserveAspectRatio="none" fill="none" stroke="currentColor">
          <path d="M0 200C300 100 400 300 720 200C1040 100 1140 300 1440 200" strokeWidth="2" />
          <path d="M0 400C300 300 400 500 720 400C1040 300 1140 500 1440 400" strokeWidth="2" />
          <path d="M0 600C300 500 400 700 720 600C1040 500 1140 700 1440 600" strokeWidth="2" />
        </svg>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Header - Identik dengan susunan Work Gallery */}
        <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-8 gap-4">
          <div>
            <p className="text-xs tracking-[0.3em] uppercase text-[var(--muted)] mb-3 font-semibold font-sans">
              {t('awards.label')}
            </p>
            <h2 className="text-4xl md:text-5xl font-bold mb-3 font-sans">
              <TypewriterTitle text={t('awards.title')} />
            </h2>
            <p className="text-[var(--muted)] text-sm max-w-md font-sans">
              {t('awards.sub')}
            </p>
          </div>
          <a
            href={certificationsList[activeAwardIndex].image}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[var(--foreground)] text-[var(--background)] text-sm font-medium hover:opacity-90 transition-colors shrink-0"
          >
            {t('awards.openDoc')}
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
              <polyline points="15 3 21 3 21 9" />
              <line x1="10" y1="14" x2="21" y2="3" />
            </svg>
          </a>
        </div>

        {/* 3D Cover Flow Carousel - Lurus Sempurna Tanpa Miring, Jarak Rapat */}
        <div className="relative w-full h-[200px] sm:h-[250px] md:h-[290px] lg:h-[325px] flex items-center justify-center overflow-visible mt-4 mb-2 select-none">
          {certificationsList.map((item, index) => {
            let offset = index - activeAwardIndex
            const total = certificationsList.length
            while (offset > total / 2) offset -= total
            while (offset < -total / 2) offset += total

            const isActive = offset === 0
            const style = getCardStyle(offset)

            return (
              <div
                key={item.id}
                onClick={() => setActiveAwardIndex(index)}
                className="absolute top-1/2 left-1/2 w-[70%] sm:w-[56%] md:w-[48%] lg:w-[42%] max-w-[490px] transition-all duration-500 ease-out select-none"
                style={style}
              >
                <div
                  className={`rounded-2xl sm:rounded-3xl overflow-hidden border transition-all duration-300 ${
                    isActive
                      ? 'border-[var(--card-border)] ring-1 ring-[var(--card-border)] shadow-[0_20px_50px_-12px_rgba(0,0,0,0.6)]'
                      : 'border-white/10 hover:brightness-125 shadow-xl'
                  }`}
                >
                  <div className={`aspect-[16/10] flex items-center justify-center overflow-hidden ${item.fit === 'contain' ? 'bg-blue-50 dark:bg-blue-950' : 'bg-[var(--card-bg)]'}`}>
                    <img
                      src={item.image}
                      alt={item.title}
                      draggable={false}
                      className={`w-full h-full select-none object-center ${item.fit === 'contain' ? 'object-contain' : 'object-cover'}`}
                    />
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Active certificate info - Berjarak Pas & Rapat di Bawah Foto */}
        <div className="text-center mt-3 sm:mt-4 max-w-3xl mx-auto px-4 font-sans">
          <p className="text-[11px] font-sans tracking-widest uppercase text-blue-500 font-semibold mb-1.5">
            {certificationsList[activeAwardIndex].category}{certificationsList[activeAwardIndex].year ? ` • ${certificationsList[activeAwardIndex].year}` : ''}
          </p>
          <h3 className="text-xl sm:text-2xl md:text-3xl font-bold mb-2 font-sans text-[var(--foreground)]">
            {certificationsList[activeAwardIndex].title}
          </h3>
          <p className="text-xs md:text-sm font-semibold text-[var(--muted)] mb-2 font-sans">
            {t('awards.issuer')}: {certificationsList[activeAwardIndex].issuer}
          </p>
          <p className="text-[var(--muted)] text-sm md:text-base leading-relaxed mb-4 max-w-2xl mx-auto font-sans">
            {certificationsList[activeAwardIndex].description}
          </p>
          <a
            href={certificationsList[activeAwardIndex].image}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-semibold underline underline-offset-4 hover:opacity-75 transition-opacity font-sans text-[var(--foreground)]"
          >
            {t('awards.viewOriginal')}
          </a>
        </div>
      </div>
    </section>
  )
}

export function PersonalSkillsSection() {
  const { t } = useLanguage()

  const softSkills = [
    { title: t('personal.soft.1.t'), desc: t('personal.soft.1.d') },
    { title: t('personal.soft.2.t'), desc: t('personal.soft.2.d') },
    { title: t('personal.soft.3.t'), desc: t('personal.soft.3.d') },
    { title: t('personal.soft.4.t'), desc: t('personal.soft.4.d') },
    { title: t('personal.soft.5.t'), desc: t('personal.soft.5.d') },
  ]

  const GsuiteIcon = ({ className }: { className?: string }) => (
    <LineIcon className={className}>
      <rect x="3" y="3" width="7" height="7" rx="1.5" />
      <rect x="14" y="3" width="7" height="7" rx="1.5" />
      <rect x="3" y="14" width="7" height="7" rx="1.5" />
      <rect x="14" y="14" width="7" height="7" rx="1.5" />
    </LineIcon>
  )
  const DataIcon = ({ className }: { className?: string }) => (
    <LineIcon className={className}>
      <ellipse cx="12" cy="5" rx="8" ry="3" />
      <path d="M4 5v6c0 1.66 3.58 3 8 3s8-1.34 8-3V5" />
      <path d="M4 11v6c0 1.66 3.58 3 8 3s8-1.34 8-3v-6" />
    </LineIcon>
  )
  const EventIcon = ({ className }: { className?: string }) => (
    <LineIcon className={className}>
      <rect x="3" y="4" width="18" height="18" rx="2" />
      <path d="M16 2v4M8 2v4M3 10h18" />
    </LineIcon>
  )

  const softwareSkills = [
    { name: t('personal.sw0.name'), Icon: GsuiteIcon, color: 'border-blue-500/20 bg-blue-500/10', description: t('personal.sw0.desc') },
    { name: t('personal.sw2.name'), Icon: DataIcon, color: 'border-blue-500/20 bg-blue-500/10', description: t('personal.sw2.desc') },
    { name: t('personal.sw3.name'), Icon: EventIcon, color: 'border-blue-500/20 bg-blue-500/10', description: t('personal.sw3.desc') },
    {
      name: t('personal.sw.name'),
      Icon: ExcelLogo,
      color: 'border-blue-500/20 bg-blue-500/10',
      description: t('personal.sw.desc'),
    },
  ]

  return (
    <section id="personal-skills" className="relative py-24 px-4 md:px-8 overflow-hidden">
      {/* Background Waves */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.03] dark:opacity-[0.1] z-0">
        <svg className="w-full h-full" viewBox="0 0 1440 800" preserveAspectRatio="none" fill="none" stroke="currentColor">
          <path d="M0 200C300 100 400 300 720 200C1040 100 1140 300 1440 200" strokeWidth="2" />
          <path d="M0 400C300 300 400 500 720 400C1040 300 1140 500 1440 400" strokeWidth="2" />
          <path d="M0 600C300 500 400 700 720 600C1040 500 1140 700 1440 600" strokeWidth="2" />
        </svg>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="mb-16">
          <p className="text-[10px] tracking-[0.3em] uppercase text-[var(--muted)] mb-4 font-semibold">{t('personal.label')}</p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 tracking-tight">
            <TypewriterTitle text={t('personal.title')} />
          </h2>
          <p className="text-[var(--muted)] text-sm md:text-base max-w-xl">
            {t('personal.sub')}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Column: Soft Skills */}
          <div className="lg:col-span-6 bg-[var(--card-bg)] border border-[var(--card-border)] rounded-3xl p-8 md:p-10 shadow-sm flex flex-col justify-between">
            <div>
              <div className="mb-8 pb-4 border-b border-[var(--card-border)]">
                <div>
                  <span className="text-[10px] font-sans tracking-widest uppercase text-blue-500 font-semibold block mb-1">
                    {t('personal.soft.label')}
                  </span>
                  <h3 className="text-2xl font-bold">{t('personal.soft.title')}</h3>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {softSkills.map((skill, idx) => (
                  <div key={idx} className="p-4 rounded-2xl bg-[var(--background)] border border-[var(--card-border)] hover:border-[var(--muted)] transition-colors">
                    <div className="flex items-center gap-2 mb-1.5">
                      <span className="w-2 h-2 rounded-full bg-blue-500 shrink-0"></span>
                      <h4 className="font-bold text-sm text-[var(--foreground)]">{skill.title}</h4>
                    </div>
                    <p className="text-xs text-[var(--muted)] leading-relaxed">{skill.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-[var(--card-border)] flex items-center justify-between text-xs text-[var(--muted)]">
              <span>{t('personal.orientation')}</span>
              <span className="font-sans text-blue-500 font-semibold">{t('personal.quality')}</span>
            </div>
          </div>

          {/* Right Column: Software & Tools */}
          <div className="lg:col-span-6 bg-[var(--card-bg)] border border-[var(--card-border)] rounded-3xl p-8 md:p-10 shadow-sm flex flex-col justify-between">
            <div>
              <div className="mb-8 pb-4 border-b border-[var(--card-border)]">
                <div>
                  <span className="text-[10px] font-sans tracking-widest uppercase text-blue-500 font-semibold block mb-1">
                    {t('personal.hard.label')}
                  </span>
                  <h3 className="text-2xl font-bold">{t('personal.hard.title')}</h3>
                </div>
              </div>

              <div className="space-y-4">
                {softwareSkills.map((sw, idx) => (
                  <div key={idx} className="p-4 rounded-2xl bg-[var(--background)] border border-[var(--card-border)] hover:border-[var(--muted)] transition-colors flex items-start gap-4">
                    <div className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 border border-[var(--card-border)] bg-[var(--card-bg)] shadow-sm p-2">
                      <sw.Icon className="w-7 h-7 shrink-0" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="mb-1">
                        <h4 className="font-bold text-sm md:text-base text-[var(--foreground)]">{sw.name}</h4>
                      </div>
                      <p className="text-xs text-[var(--muted)] leading-relaxed">{sw.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-[var(--card-border)] flex items-center justify-between text-xs text-[var(--muted)]">
              <span>{t('personal.app')}</span>
              <span className="font-sans text-blue-500 font-semibold">{t('personal.ready')}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
