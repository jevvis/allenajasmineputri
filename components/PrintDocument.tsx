'use client'

import type { CSSProperties, ReactNode } from 'react'
import { useLanguage } from '@/contexts/LanguageContext'
import { siteData } from '@/lib/data'

/**
 * Versi cetak / PDF (tombol "PDF" di header). Hanya tampil saat mencetak (@media print di globals.css);
 * di layar disembunyikan sehingga tampilan situs tidak berubah.
 * 10 halaman A4 lanskap dengan irama visual: halaman gelap, hijau penuh, foto penuh, pita miring, motif gelombang
 * dari situs, dan huruf Oswald raksasa. Isi dari kamus yang sama dengan situs.
 */
const INK = '#0a0a0a'
const PAPER = '#f0f0f0'
const EM = '#3b82f6'
const EMB = '#60a5fa'
const EMD = '#1d4ed8'
const EMX = '#0b1d3a'
const G = '#2563eb'
const MUTED = '#5c5c5c'
const OSW = 'var(--font-oswald), Impact, sans-serif'

const CERT_IMG = ['/galeri/cert-1.jpg', '/galeri/cert-2.jpg', '/galeri/cert-3.jpg']

const TOTAL = 10
const PH = '209.6mm' // tinggi halaman

// motif gelombang dari situs
function Waves({ c, o }: { c: string; o: number }) {
  return (
    <svg viewBox="0 0 1440 800" preserveAspectRatio="none" style={{ position: 'absolute', left: '-14mm', top: '-13mm', width: '297mm', height: PH, opacity: o }} fill="none" stroke={c} role="presentation">
      <path d="M0 200C300 100 400 300 720 200C1040 100 1140 300 1440 200" strokeWidth="2.4" />
      <path d="M0 400C300 300 400 500 720 400C1040 300 1140 500 1440 400" strokeWidth="2.4" />
      <path d="M0 600C300 500 400 700 720 600C1040 500 1140 700 1440 600" strokeWidth="2.4" />
    </svg>
  )
}

function Page({ n, bg, color = INK, waves, footer = MUTED, bleed = false, children }: { n: number; bg: string; color?: string; waves?: { c: string; o: number }; footer?: string; bleed?: boolean; children: ReactNode }) {
  return (
    <section className={`pd-page${bleed ? ' pd-bleed' : ''}`} style={{ background: bg, color }}>
      <div className="pd-body">
        {waves ? <Waves c={waves.c} o={waves.o} /> : null}
        {children}
      </div>
      <footer className="pd-foot" style={{ color: footer, borderColor: footer, zIndex: 5 }}>
        <span>ALLENA JASMINE PUTRI HUDA</span>
        <span>{String(n).padStart(2, '0')} / {TOTAL}</span>
      </footer>
    </section>
  )
}

// area yang menembus margin halaman (untuk panel/foto penuh)
const Bleed = ({ x, w, children, style }: { x: string; w: string; children?: ReactNode; style?: CSSProperties }) => (
  <div style={{ position: 'absolute', left: x, top: '-13mm', width: w, height: PH, overflow: 'hidden', ...style }}>{children}</div>
)

// judul raksasa ala hero situs: SVG supaya gradien memudar tercetak bersih dan lebarnya pas
function Giant({ text, id, em, fade = 0.92, c1 = '#2563eb' }: { text: string; id: string; em: number; fade?: number; c1?: string }) {
  const W = 1000
  const cap = em * 0.76
  const H = Math.round(cap + em * 0.1)
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" style={{ display: 'block', overflow: 'visible' }} role="presentation">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={c1} />
          <stop offset="0.38" stopColor={c1} />
          <stop offset={fade} stopColor={c1} stopOpacity="0" />
        </linearGradient>
      </defs>
      <text x="0" y={cap + em * 0.04} textLength={W} lengthAdjust="spacingAndGlyphs" fill={`url(#${id})`} style={{ fontFamily: OSW, fontWeight: 700, fontSize: em }}>{text}</text>
    </svg>
  )
}

const Outline = ({ children, size, color = '#fff', style }: { children: ReactNode; size: string; color?: string; style?: CSSProperties }) => (
  <span style={{ fontFamily: OSW, fontWeight: 700, fontSize: size, lineHeight: 1, color: 'transparent', WebkitTextStroke: `0.35mm ${color}`, ...style }}>{children}</span>
)

const Photo = ({ src, h, w, pos = 'center', fit = 'cover', style }: { src: string; h: string | number; w?: string | number; pos?: string; fit?: 'cover' | 'contain'; style?: CSSProperties }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img src={src} alt="" style={{ width: w ?? '100%', height: h, objectFit: fit, objectPosition: pos, display: 'block', ...style }} />
)

const Label = ({ children, c = G }: { children: ReactNode; c?: string }) => (
  <p style={{ fontSize: 7.5, letterSpacing: '0.26em', fontWeight: 700, color: c, textTransform: 'uppercase' }}>{children}</p>
)

export default function PrintDocument() {
  const { t } = useLanguage()
  const dash = (s: string) => s.replace(/\s—\s/g, ' – ')
  const list = (key: string) => t(key).split('|')

  return (
    <div className="print-doc" aria-hidden="true">
      {/* 1. Sampul (gelap, cahaya hijau) */}
      <Page n={1} bg={INK} color="#fff" waves={{ c: EM, o: 0.18 }} footer="#8a8a8a">
        <div style={{ position: 'absolute', left: '50%', bottom: '-30mm', width: '170mm', height: '170mm', transform: 'translateX(-50%)', borderRadius: '50%', background: 'radial-gradient(circle, rgba(59, 130, 246,.62) 0%, rgba(59, 130, 246,.18) 48%, rgba(59, 130, 246,0) 70%)' }} />
        <div style={{ position: 'relative', height: '100%' }}>
          <p style={{ position: 'absolute', top: 0, left: 0, fontSize: 8, letterSpacing: '0.3em', fontWeight: 700, color: EMB }}>{t('hero.based1')} · {t('hero.based2')}</p>
          <p style={{ position: 'absolute', top: 0, right: 0, fontSize: 8, letterSpacing: '0.3em', fontWeight: 700, color: '#bdbdbd' }}>2026</p>
          <div style={{ position: 'absolute', top: '9mm', left: 0, right: 0 }}><Giant text="PORTFOLIO" id="gpf" em={222} c1={EMB} /></div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/profile.png" alt="" style={{ position: 'absolute', left: '50%', bottom: '3mm', transform: 'translateX(-50%)', height: '134mm', width: 'auto' }} />
          <div style={{ position: 'absolute', left: 0, bottom: '9mm', width: '84mm' }}>
            <p style={{ fontSize: '11pt', color: '#bdbdbd' }}>{t('hero.hey')}</p>
            <p style={{ fontFamily: OSW, fontSize: '29pt', fontWeight: 700, lineHeight: 1.02, textTransform: 'uppercase', marginTop: 2 }}>Allena Jasmine<br />Putri Huda</p>
            <p style={{ fontSize: '9.8pt', lineHeight: 1.5, marginTop: 8, maxWidth: '78mm', color: '#e5e5e5' }}>{t('hero.tagline')}</p>
          </div>
          <div style={{ position: 'absolute', right: 0, bottom: '9mm', width: '74mm', textAlign: 'right' }}>
            <p style={{ fontFamily: OSW, fontSize: '20pt', fontWeight: 600, lineHeight: 1, textTransform: 'uppercase', color: EMB }}>{t('hero.role1')}</p>
            <p style={{ fontSize: '9.4pt', color: '#e5e5e5', marginTop: 5 }}>{t('hero.role2')}</p>
            <p style={{ fontSize: '8.8pt', color: '#a3a3a3', marginTop: 9, lineHeight: 1.6 }}>{t('hero.badge.major')}<br />{t('hero.badge.medal')}<br />{t('hero.badge.event')}</p>
          </div>
        </div>
      </Page>

      {/* 2. Tentang (panel hijau + kartu hitam) */}
      <Page n={2} bg={PAPER} waves={{ c: '#0a0a0a', o: 0.05 }} footer="#3a3a3a">
        <Bleed x="-14mm" w="126mm" style={{ background: `linear-gradient(165deg, ${EM} 0%, ${EMD} 100%)` }}>
          <svg viewBox="0 0 400 700" preserveAspectRatio="none" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0.18 }} fill="none" stroke="#fff"><path d="M-20 120C120 60 180 220 420 150" strokeWidth="2" /><path d="M-20 300C120 240 180 400 420 330" strokeWidth="2" /><path d="M-20 480C120 420 180 580 420 510" strokeWidth="2" /></svg>
        </Bleed>
        <div style={{ position: 'relative', display: 'grid', gridTemplateColumns: '98mm 1fr', gap: '22mm', height: '100%' }}>
          <div style={{ color: '#fff' }}>
            <Label c={INK}>{t('about.label')}</Label>
            <h2 style={{ fontFamily: OSW, fontSize: '31pt', fontWeight: 700, lineHeight: 1.02, textTransform: 'uppercase', marginTop: 4 }}>{t('about.title')}</h2>
            <p style={{ fontSize: '10pt', lineHeight: 1.64, marginTop: 14, textAlign: 'justify', color: '#f0fdf4' }}>{t('about.bio1')}</p>
            <p style={{ fontSize: '11.5pt', fontStyle: 'italic', lineHeight: 1.45, marginTop: 14, padding: '3mm 0 0', borderTop: '1px solid rgba(255,255,255,.55)', color: '#fff' }}>{t('about.quote')}</p>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '5mm' }}>
              {[['ipk', '3.95'], ['medal', '2'], ['org', '4'], ['toefl', '5']].map(([k, v]) => (
                <div key={k} style={{ background: INK, color: '#fff', borderRadius: '5mm', padding: '5mm 6mm' }}>
                  <p style={{ fontFamily: OSW, fontSize: '40pt', fontWeight: 700, lineHeight: 1, color: EMB }}>{v}</p>
                  <p style={{ fontSize: 7.6, letterSpacing: '0.14em', fontWeight: 800, marginTop: 6 }}>{t(`metric.${k}`)}</p>
                  <p style={{ fontSize: '8pt', color: '#a3a3a3', marginTop: 2, lineHeight: 1.35 }}>{t(`metric.${k}.sub`)}</p>
                </div>
              ))}
            </div>
            <div>
              <Label>{t('trait.card.label')}</Label>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', columnGap: '7mm', rowGap: '4mm', marginTop: 6 }}>
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} style={{ display: 'grid', gridTemplateColumns: '8mm 1fr', gap: '2mm' }}>
                    <span style={{ width: '8mm', height: '8mm', borderRadius: '50%', background: EM, color: INK, fontFamily: OSW, fontWeight: 700, fontSize: '11pt', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{i}</span>
                    <div>
                      <p style={{ fontSize: '11pt', fontWeight: 800, lineHeight: 1.1 }}>{t(`trait.${i}.title`)}</p>
                      <p style={{ fontSize: '8.4pt', lineHeight: 1.45, color: '#333', marginTop: 2 }}>{t(`trait.${i}.desc`)}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div style={{ background: INK, color: '#fff', borderRadius: 99, padding: '3mm 6mm', display: 'flex', gap: '6mm', alignItems: 'center' }}>
              <p style={{ fontSize: 7, letterSpacing: '0.2em', fontWeight: 800, color: EMB, width: '22mm' }}>{t('about.current.label')}</p>
              {[1, 2, 3].map((i) => <p key={i} style={{ fontSize: '8.4pt', lineHeight: 1.3, flex: 1 }}><b>{t(`about.current.${i}.title`)}</b></p>)}
            </div>
          </div>
        </div>
      </Page>

      {/* 3. Pendidikan (tanpa foto kampus: dua panel tipografi) */}
      <Page n={3} bg={INK} color="#fff" footer="#d4d4d4" bleed>
        <Bleed x="-14mm" w="148.5mm" style={{ background: `linear-gradient(170deg, #111 0%, ${INK} 100%)` }}>
          <div style={{ position: 'absolute', left: '14mm', top: '30mm', right: '10mm' }}>
            <Outline size="62pt">{dash(t('education.1.period'))}</Outline>
          </div>
          <div style={{ position: 'absolute', left: '14mm', right: '12mm', bottom: '17mm' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '5mm' }}>
              <div style={{ width: '29mm', height: '29mm', borderRadius: '50%', background: EM, color: INK, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', flex: 'none', transform: 'rotate(-8deg)' }}>
                <span style={{ fontFamily: OSW, fontWeight: 700, fontSize: '22pt', lineHeight: 1 }}>{t('education.1.gpa').split(' / ')[0]}</span>
                <span style={{ fontSize: 6, letterSpacing: '0.14em', fontWeight: 800, marginTop: 2 }}>{t('about.ipk').toUpperCase()}</span>
              </div>
              <div>
                <h3 style={{ fontFamily: OSW, fontSize: '24pt', fontWeight: 700, lineHeight: 1.02, textTransform: 'uppercase' }}>{t('education.1.institution')}</h3>
                <p style={{ fontSize: '11.5pt', fontWeight: 700, color: EMB, marginTop: 4 }}>{t('education.1.program')} · {t('education.1.degree')}</p>
              </div>
            </div>
            <p style={{ fontSize: '9.4pt', lineHeight: 1.55, marginTop: 10, color: '#e5e5e5', textAlign: 'justify' }}>{t('education.1.desc')}</p>
          </div>
        </Bleed>
        <Bleed x="134.5mm" w="148.5mm" style={{ background: `linear-gradient(160deg, ${EMD} 0%, ${EMX} 100%)` }}>
          <svg viewBox="0 0 400 700" preserveAspectRatio="none" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0.16 }} fill="none" stroke="#fff"><path d="M-20 120C120 60 180 220 420 150" strokeWidth="2" /><path d="M-20 300C120 240 180 400 420 330" strokeWidth="2" /><path d="M-20 480C120 420 180 580 420 510" strokeWidth="2" /></svg>
          <div style={{ position: 'absolute', left: '14mm', right: '14mm', top: '40mm' }}>
            <Label c={EMB}>{t('education.highlights.label')}</Label>
            <div style={{ marginTop: '8mm', display: 'grid', gap: '7mm' }}>
              {[1, 2, 3, 4].map((h) => (
                <div key={h} style={{ display: 'grid', gridTemplateColumns: '13mm 1fr', gap: '3mm', alignItems: 'start' }}>
                  <span style={{ fontFamily: OSW, fontWeight: 700, fontSize: '26pt', lineHeight: 1, color: 'transparent', WebkitTextStroke: `0.3mm ${EMB}` }}>{String(h).padStart(2, '0')}</span>
                  <p style={{ fontSize: '11pt', lineHeight: 1.45, color: '#f0fdf4', fontWeight: 600 }}>{t(`education.1.h${h}`)}</p>
                </div>
              ))}
            </div>
          </div>
          <div style={{ position: 'absolute', left: '14mm', right: '14mm', bottom: '17mm', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid rgba(255,255,255,.35)', paddingTop: '4mm' }}>
            <span style={{ fontSize: 7.5, letterSpacing: '0.22em', fontWeight: 800, color: '#bfdbfe' }}>{t('education.footer')}</span>
            <span style={{ fontSize: '9.5pt', fontWeight: 700, color: EMB }}>{t('education.1.status')}</span>
          </div>
        </Bleed>
        <div style={{ position: 'absolute', left: '50%', top: '4mm', transform: 'translateX(-50%) rotate(-2deg)', background: EM, color: INK, borderRadius: 99, padding: '2mm 9mm', fontFamily: OSW, fontWeight: 700, fontSize: '16pt', letterSpacing: '0.1em', textTransform: 'uppercase', zIndex: 3, whiteSpace: 'nowrap' }}>{t('education.title')}</div>
      </Page>

      {/* 4. Magang PT KAI (terang, dua foto + butir tugas) */}
      <Page n={4} bg={PAPER} waves={{ c: '#0a0a0a', o: 0.07 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
          <div>
            <Label>{t('work.label')}</Label>
            <h2 style={{ fontFamily: OSW, fontSize: '30pt', fontWeight: 700, lineHeight: 1.02, textTransform: 'uppercase', marginTop: 3 }}>{t('work.title')}</h2>
          </div>
          <Outline size="46pt" color={EM}>01</Outline>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '118mm 1fr', gap: '12mm', marginTop: '8mm' }}>
          <div style={{ display: 'grid', gap: '6mm' }}>
            {[1, 2].map((n) => (
              <div key={n} style={{ position: 'relative' }}>
                <div style={{ position: 'absolute', left: '3mm', top: '3mm', right: '-3mm', bottom: '-3mm', background: EM, borderRadius: '5mm' }} />
                <Photo src={`/galeri/work-1-${n}.jpg`} h="58mm" style={{ position: 'relative', borderRadius: '5mm' }} />
              </div>
            ))}
          </div>
          <div>
            <p style={{ fontFamily: OSW, fontSize: '21pt', fontWeight: 600, color: G, lineHeight: 1 }}>{dash(t('work.1.period'))}</p>
            <h3 style={{ fontSize: '14pt', fontWeight: 800, marginTop: 6, lineHeight: 1.15 }}>{t('work.1.role')}</h3>
            <p style={{ fontSize: '9pt', fontWeight: 700, color: MUTED, marginTop: 3 }}>{t('work.1.inst')}</p>
            <ul style={{ marginTop: '6mm', paddingLeft: 14, listStyle: 'square', fontSize: '9.6pt', lineHeight: 1.55, color: '#222' }}>
              {list('work.1.desc').map((b) => <li key={b} style={{ marginBottom: 6, textAlign: 'justify' }}>{b}</li>)}
            </ul>
          </div>
        </div>
      </Page>

      {/* 5. Pengalaman kerja (hijau tua, tiga kolom) */}
      <Page n={5} bg={`linear-gradient(160deg, ${EMD} 0%, ${EMX} 100%)`} color="#fff" waves={{ c: '#93c5fd', o: 0.14 }} footer="#93c5fd">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
          <div>
            <Label c={EMB}>{t('work.label')}</Label>
            <h2 style={{ fontFamily: OSW, fontSize: '25pt', fontWeight: 700, lineHeight: 1.02, textTransform: 'uppercase', marginTop: 3, whiteSpace: 'nowrap' }}>{t('work.title')}</h2>
          </div>
          <p style={{ fontSize: '8.6pt', lineHeight: 1.5, maxWidth: '60mm', color: '#dbeafe', marginBottom: 2 }}>{t('work.subtitle')}</p>
          <Outline size="46pt" color={EMB} style={{ whiteSpace: 'nowrap', flex: 'none' }}>02–04</Outline>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '9mm', marginTop: '8mm' }}>
          {[2, 3, 4].map((i) => (
            <div key={i}>
              {i === 2 ? (
                <div style={{ position: 'relative', marginBottom: '6mm' }}>
                  <div style={{ position: 'absolute', left: '3mm', top: '3mm', right: '-3mm', bottom: '-3mm', background: EM, borderRadius: '5mm', opacity: 0.9 }} />
                  <Photo src="/galeri/work-2-pdf.jpg" h="78mm" style={{ position: 'relative', borderRadius: '5mm' }} />
                </div>
              ) : (
                <div style={{ height: '78mm', marginBottom: '6mm', borderRadius: '5mm', border: `1px solid rgba(110,231,183,.4)`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Outline size="64pt" color={EMB}>{String(i).padStart(2, '0')}</Outline>
                </div>
              )}
              <p style={{ fontFamily: OSW, fontSize: '15pt', fontWeight: 600, color: EMB, lineHeight: 1.05 }}>{dash(t(`work.${i}.period`))}</p>
              <h3 style={{ fontSize: '12.5pt', fontWeight: 800, marginTop: 5, lineHeight: 1.15 }}>{t(`work.${i}.role`)}</h3>
              <p style={{ fontSize: '8.4pt', fontWeight: 700, color: '#bfdbfe', marginTop: 3 }}>{t(`work.${i}.inst`)}{t(`work.${i}.loc`) ? ` · ${t(`work.${i}.loc`)}` : ''}</p>
              <ul style={{ marginTop: 6, paddingLeft: 12, listStyle: 'square', fontSize: '8.8pt', lineHeight: 1.5, color: '#eff6ff' }}>
                {list(`work.${i}.desc`).map((b) => <li key={b} style={{ marginBottom: 3 }}>{b}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </Page>

      {/* 6. Organisasi dan kepanitiaan (garis waktu + mosaik foto) */}
      <Page n={6} bg={INK} color="#fff" waves={{ c: EM, o: 0.14 }} footer="#8a8a8a">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 104mm', gap: '11mm', height: '100%' }}>
          <div>
            <Label c={EMB}>{t('org.label')}</Label>
            <h2 style={{ fontFamily: OSW, fontSize: '28pt', fontWeight: 700, lineHeight: 1.02, textTransform: 'uppercase', marginTop: 3 }}>{t('org.title')}</h2>
            <div style={{ position: 'relative', marginTop: '5mm', paddingLeft: '11mm' }}>
              <div style={{ position: 'absolute', left: '2.2mm', top: '2mm', bottom: '4mm', width: '1mm', background: EM, borderRadius: 2 }} />
              {[1, 2].map((i) => (
                <div key={i} style={{ position: 'relative', marginBottom: '6mm' }}>
                  <span style={{ position: 'absolute', left: '-11mm', top: '1.5mm', width: '5.4mm', height: '5.4mm', borderRadius: '50%', background: INK, border: `1.2mm solid ${EM}` }} />
                  <p style={{ fontFamily: OSW, fontSize: '20pt', fontWeight: 700, color: EMB, lineHeight: 1 }}>{dash(t(`org.${i}.period`))}</p>
                  <h3 style={{ fontSize: '12pt', fontWeight: 800, marginTop: 4 }}>{t(`org.${i}.role`)}</h3>
                  <p style={{ fontSize: '9pt', fontWeight: 700, color: '#a3a3a3', marginTop: 2 }}>{t(`org.${i}.inst`)}</p>
                  <ul style={{ marginTop: 5, paddingLeft: 12, listStyle: 'square', fontSize: '8.1pt', lineHeight: 1.45, color: '#e5e5e5' }}>
                    {list(`org.${i}.desc`).map((b) => <li key={b} style={{ marginBottom: 2.5 }}>{b}</li>)}
                  </ul>
                </div>
              ))}
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gridTemplateRows: '1fr 1fr', gap: '4mm', height: '168mm', alignSelf: 'center' }}>
            {[['/galeri/org-1-1.jpg', 'center 30%'], ['/galeri/org-2-1.jpg', 'center 35%'], ['/galeri/org-2-4.jpg', 'center'], ['/galeri/org-1-2.jpg', 'center']].map(([src, pos], idx) => (
              <div key={src} style={{ borderRadius: '5mm', overflow: 'hidden', border: `1px solid rgba(59, 130, 246,.5)`, transform: `rotate(${[-1.2, 1, 0.8, -0.8][idx]}deg)` }}>
                <Photo src={src} h="100%" pos={pos} />
              </div>
            ))}
          </div>
        </div>
      </Page>

      {/* 7. Prestasi dan beasiswa */}
      <Page n={7} bg={PAPER} waves={{ c: '#0a0a0a', o: 0.06 }}>
        <div style={{ display: 'grid', gridTemplateColumns: '104mm 1fr', gap: '12mm', height: '100%' }}>
          <div style={{ position: 'relative', borderRadius: '6mm', overflow: 'hidden', color: '#fff', background: INK }}>
            <Photo src="/galeri/prestasi-1.jpg" h="100%" pos="center 28%" style={{ position: 'absolute', inset: 0, opacity: 0.88 }} />
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(10,10,10,0) 28%, rgba(10,10,10,.86) 62%, rgba(10,10,10,.97) 100%)' }} />
            <div style={{ position: 'absolute', right: '8mm', top: '8mm', width: '30mm', height: '30mm', borderRadius: '50%', background: EM, color: INK, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', transform: 'rotate(10deg)' }}>
              <span style={{ fontFamily: OSW, fontWeight: 700, fontSize: '17pt', lineHeight: 1 }}>{t('achv.1.badge')}</span>
              <span style={{ fontSize: 6.5, letterSpacing: '0.14em', fontWeight: 800, marginTop: 2 }}>{t('achv.1.period')}</span>
            </div>
            <div style={{ position: 'absolute', left: '9mm', right: '9mm', bottom: '10mm' }}>
              <p style={{ fontFamily: OSW, fontSize: '24pt', fontWeight: 700, lineHeight: 1.02, textTransform: 'uppercase' }}>{t('achv.1.title')}</p>
              <p style={{ fontSize: '8.8pt', color: '#d4d4d4', marginTop: 5 }}>{t('achv.1.inst')} · {t('achv.1.caption')}</p>
            </div>
          </div>
          <div>
            <Label>{t('achv.label')}</Label>
            <h2 style={{ fontFamily: OSW, fontSize: '28pt', fontWeight: 700, lineHeight: 1.02, textTransform: 'uppercase', marginTop: 3 }}>{t('achv.title')}</h2>
            <div style={{ marginTop: '7mm', display: 'grid', gap: '4.5mm' }}>
              {[1, 2, 3, 4, 5].map((n) => (
                <div key={n} style={{ display: 'grid', gridTemplateColumns: '20mm 1fr', gap: '5mm', alignItems: 'center', paddingBottom: '4mm', borderBottom: n < 5 ? `1px solid rgba(0,0,0,.18)` : 'none' }}>
                  <Outline size="34pt" color={EM}>{String(n).padStart(2, '0')}</Outline>
                  <div>
                    <p style={{ fontSize: 7.2, letterSpacing: '0.22em', fontWeight: 800, color: G }}>{t(`achv.${n}.badge`)} · {t(`achv.${n}.period`)}</p>
                    <p style={{ fontSize: '13pt', fontWeight: 800, lineHeight: 1.2, marginTop: 3 }}>{t(`achv.${n}.title`)}</p>
                    <p style={{ fontSize: '9pt', color: MUTED, fontWeight: 700, marginTop: 2 }}>{t(`achv.${n}.inst`)}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Page>

      {/* 8. Sertifikat (hijau tua, bingkai putih miring) */}
      <Page n={8} bg={`linear-gradient(160deg, ${EMD} 0%, ${EMX} 100%)`} color="#fff" waves={{ c: '#93c5fd', o: 0.14 }} footer="#93c5fd">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
          <div>
            <Label c={EMB}>{t('awards.label')}</Label>
            <h2 style={{ fontFamily: OSW, fontSize: '27pt', fontWeight: 700, lineHeight: 1.02, textTransform: 'uppercase', marginTop: 3 }}>{t('awards.title')}</h2>
          </div>
          <p style={{ fontSize: '8.6pt', color: '#dbeafe', maxWidth: '86mm', lineHeight: 1.5, textAlign: 'right' }}>{t('awards.sub')}</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', columnGap: '10mm', marginTop: '7mm' }}>
          {[1, 2, 3].map((i) => (
            <div key={i}>
              <div style={{ background: '#fff', padding: '2mm', transform: `rotate(${[-1.4, 1, -0.8][i - 1]}deg)`, boxShadow: '0 4mm 8mm rgba(0,0,0,.35)' }}>
                <Photo src={CERT_IMG[i - 1]} h="76mm" fit="contain" style={{ background: '#fff' }} />
              </div>
              <p style={{ fontSize: 7, letterSpacing: '0.2em', fontWeight: 800, color: EMB, marginTop: 9 }}>{t(`award.${i}.cat`)} · {t(`award.${i}.year`)}</p>
              <h3 style={{ fontFamily: OSW, fontSize: '13pt', fontWeight: 600, lineHeight: 1.1, marginTop: 4, textTransform: 'uppercase' }}>{t(`award.${i}.title`)}</h3>
              <p style={{ fontSize: '8pt', fontWeight: 700, color: '#bfdbfe', marginTop: 3 }}>{t(`award.${i}.issuer`)}</p>
              <p style={{ fontSize: '8pt', lineHeight: 1.5, color: '#eff6ff', marginTop: 3 }}>{t(`award.${i}.desc`)}</p>
            </div>
          ))}
        </div>
      </Page>

      {/* 9. Kemampuan */}
      <Page n={9} bg={PAPER} waves={{ c: '#0a0a0a', o: 0.05 }}>
        <div style={{ display: 'grid', gridTemplateColumns: '124mm 1fr', gap: '12mm', height: '100%' }}>
          <div style={{ background: INK, color: '#fff', borderRadius: '6mm', padding: '9mm 9mm 9mm', position: 'relative', alignSelf: 'start', paddingBottom: '9mm' }}>
            <Label c={EMB}>{t('skills.label')}</Label>
            <h2 style={{ fontFamily: OSW, fontSize: '27pt', fontWeight: 700, lineHeight: 1.02, textTransform: 'uppercase', marginTop: 3 }}>{t('skills.title')}</h2>
            <p style={{ fontSize: '12pt', lineHeight: 1.55, marginTop: 11, color: '#f0f0f0', fontWeight: 600 }}>{t('skills.desc')}</p>
            {[1, 2].map((i) => (
              <div key={i} style={{ marginTop: '10mm' }}>
                <p style={{ fontSize: 8.4, letterSpacing: '0.18em', fontWeight: 800, color: EMB }}>{t(`skills.card${i}.tag`)}</p>
                <p style={{ fontSize: '10.6pt', lineHeight: 1.6, marginTop: 6, textAlign: 'justify', color: '#d4d4d4' }}>{t(`skills.card${i}.desc`)}</p>
              </div>
            ))}
          </div>
          <div>
            <Label>{t('personal.label')}</Label>
            <h2 style={{ fontFamily: OSW, fontSize: '27pt', fontWeight: 700, lineHeight: 1.02, textTransform: 'uppercase', marginTop: 3 }}>{t('personal.title')}</h2>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8mm 7mm', marginTop: '8mm' }}>
              {[1, 2, 3, 4, 5].map((i) => (
                <div key={i} style={{ position: 'relative', paddingTop: '2mm' }}>
                  <Outline size="34pt" color={EM} style={{ position: 'absolute', right: 0, top: '-1mm', opacity: 0.9 }}>{String(i).padStart(2, '0')}</Outline>
                  <p style={{ fontSize: '12.5pt', fontWeight: 800, lineHeight: 1.2, maxWidth: '38mm', minHeight: '13mm' }}>{t(`personal.soft.${i}.t`)}</p>
                  <p style={{ fontSize: '9.2pt', lineHeight: 1.5, color: '#333', borderTop: `2px solid ${EM}`, paddingTop: 3, marginTop: 1 }}>{t(`personal.soft.${i}.d`)}</p>
                </div>
              ))}
            </div>
            <div style={{ marginTop: '8mm', background: EM, color: INK, borderRadius: 99, padding: '3.8mm 7mm', display: 'flex', alignItems: 'center', gap: '5mm' }}>
              <span style={{ fontSize: 7, letterSpacing: '0.2em', fontWeight: 800, flex: 'none' }}>{t('personal.hard.label')}</span>
              <span style={{ fontFamily: OSW, fontWeight: 600, fontSize: '12pt', textTransform: 'uppercase', letterSpacing: '0.03em' }}>{t('personal.ready')}</span>
            </div>
          </div>
        </div>
      </Page>

      {/* 10. Kontak (penutup gelap) */}
      <Page n={10} bg={INK} color="#fff" waves={{ c: EM, o: 0.18 }} footer="#8a8a8a">
        <div style={{ position: 'absolute', right: '-10mm', bottom: '-34mm', width: '150mm', height: '150mm', borderRadius: '50%', background: 'radial-gradient(circle, rgba(59, 130, 246,.6) 0%, rgba(59, 130, 246,.16) 50%, rgba(59, 130, 246,0) 70%)' }} />
        <div style={{ position: 'relative', height: '100%' }}>
          <Label c={EMB}>{t('contact.label')}</Label>
          <div style={{ width: '236mm', marginTop: 6 }}><Giant text={t('contact.title').toUpperCase()} id="gct" em={165} fade={1} c1={EMB} /></div>
          <p style={{ fontSize: '11.5pt', lineHeight: 1.5, marginTop: 10, maxWidth: '125mm', fontWeight: 700 }}>{t('contact.tagline')}</p>
          <p style={{ fontSize: '9.4pt', lineHeight: 1.55, marginTop: 6, maxWidth: '125mm', color: '#cfcfcf' }}>{t('contact.subtitle')}</p>
          <div style={{ marginTop: '9mm', width: '128mm', display: 'grid', gap: '3mm' }}>
            {[
              ['EMAIL', siteData.email],
              ['WHATSAPP', siteData.phone],
              ['LINKEDIN', siteData.linkedin.replace('https://www.', '')],
              [t('contact.location'), siteData.location],
            ].map(([k, v], idx) => (
              <div key={k} style={{ display: 'grid', gridTemplateColumns: '28mm 1fr', alignItems: 'center', border: `1px solid ${EM}`, borderRadius: 99, padding: '2.6mm 6mm', background: idx === 0 ? EM : 'rgba(255,255,255,.04)', color: idx === 0 ? INK : '#fff' }}>
                <p style={{ fontSize: 7, letterSpacing: '0.2em', fontWeight: 800, color: idx === 0 ? INK : EMB }}>{k}</p>
                <p style={{ fontSize: idx === 2 ? '10.5pt' : '12pt', fontWeight: 700 }}>{v}</p>
              </div>
            ))}
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/profile.png" alt="" style={{ position: 'absolute', right: '4mm', bottom: 0, height: '134mm', width: 'auto' }} />
        </div>
      </Page>
    </div>
  )
}
