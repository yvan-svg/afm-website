import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const SERVICES = [
  {
    num: '01',
    label: 'Paid Media',
    title: 'Performance Advertising — Meta & Google',
    desc: "Full-funnel paid media built around your margins, not platform metrics. We architect campaigns that acquire, retarget, and retain — with weekly optimisation cycles that keep your budget working harder every single week.",
    bullets: [
      'Campaign architecture from awareness through retention',
      'Bid strategy tied to your true unit economics',
      'Weekly budget reallocation — money follows performance',
      'Transparent weekly reporting — no vanity metrics',
    ],
    deliverables: [
      { label: 'Platform', text: 'Meta Ads — full funnel campaign build' },
      { label: 'Platform', text: 'Google Ads — search, shopping & display' },
      { label: 'Reporting', text: 'Weekly dashboard — your numbers, plain English' },
    ],
  },
  {
    num: '02',
    label: 'Creative & Messaging',
    title: 'Creative Strategy & Ad Production',
    desc: "Creative is your single biggest performance lever. We build an always-on creative engine rooted in your customer's real language that tests, learns, and scales what converts. Not what looks good. What sells.",
    bullets: [
      "Hook-first creative strategy built from VOC research",
      "AI-assisted copy — your customer's words, sharpened",
      'Static, video, and UGC-style ad production',
      'Systematic testing — winning angles scaled in 72 hours',
    ],
    deliverables: [
      { label: 'Monthly output', text: '8–12 new ad creatives per month' },
      { label: 'Testing', text: 'Structured hook & angle test every 2 weeks' },
      { label: 'Intelligence', text: 'Creative fatigue alerts before ROAS drops' },
    ],
  },
  {
    num: '03',
    label: 'Conversion & Offer',
    title: 'Landing Pages & Offer Engineering',
    desc: "Getting the click is the easy part. We build dedicated landing pages and craft offers so compelling that saying yes becomes the easiest decision your buyer makes all day.",
    bullets: [
      'Campaign-specific landing pages — one message, one action',
      'Offer architecture — pricing, bundles, guarantees that convert',
      'Message-to-market match throughout',
      'Iterative refinement — pages improve with every data cycle',
    ],
    deliverables: [
      { label: 'Deliverable', text: '1–2 landing pages per campaign launch' },
      { label: 'Strategy', text: 'Offer audit & restructure included' },
      { label: 'Iteration', text: 'Data-driven page updates every 30 days' },
    ],
  },
]

export default function Services() {
  const [open, setOpen] = useState(0)

  return (
    <section id="services" style={{
      background: 'var(--dark)',
      padding: '88px 48px 96px',
      position: 'relative', overflow: 'hidden',
    }}>
      <div style={{
        position: 'absolute', inset: 0, opacity: 0.035,
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
        backgroundSize: '180px', pointerEvents: 'none', zIndex: 0,
      }} />
      <div style={{
        position: 'absolute', width: 400, height: 400, borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(255,45,123,0.05) 0%, transparent 65%)',
        bottom: -80, right: -60, pointerEvents: 'none', zIndex: 0,
      }} />

      <div style={{ position: 'relative', zIndex: 10, maxWidth: 900, margin: '0 auto' }}>

        {/* Header */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 40, alignItems: 'end', marginBottom: 48 }}>
          <div>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
              <div style={{ width: 24, height: 1, background: 'var(--pink)', opacity: 0.7 }} />
              <div style={{ fontSize: 10, fontWeight: 500, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'rgba(255,45,123,0.7)' }}>What we do</div>
            </div>
            <h2 style={{ fontFamily: 'var(--serif)', fontSize: 'clamp(2rem, 3.8vw, 2.9rem)', fontWeight: 300, lineHeight: 1.1, color: '#F5F0EB' }}>
              Three things we do.<br />
              <em style={{ color: 'rgba(245,240,235,0.3)' }}>One reason clients stay for years.</em>
            </h2>
          </div>
          <div>
            <p style={{ fontSize: 13, fontWeight: 300, lineHeight: 1.8, color: 'rgba(245,240,235,0.4)', marginBottom: 16 }}>
              We don't offer packages. We offer{' '}
              <strong style={{ color: 'rgba(245,240,235,0.68)', fontWeight: 400 }}>partnership.</strong>
              {' '}Every service is chosen because it moves real revenue — and because it's something we can do better than anyone else in your corner of the market.
            </p>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 7, fontSize: 9, fontWeight: 500, letterSpacing: '0.15em', textTransform: 'uppercase', color: 'rgba(245,240,235,0.22)', border: '1px solid rgba(245,240,235,0.07)', padding: '6px 11px', borderRadius: 2 }}>
              🔒 Pricing is personal — we'll talk about it after we've listened
            </div>
          </div>
        </div>

        {/* Accordion */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          {SERVICES.map((svc, i) => (
            <div key={i} style={{
              background: open === i ? '#141414' : '#111',
              border: `1px solid ${open === i ? 'rgba(255,45,123,0.2)' : 'rgba(245,240,235,0.04)'}`,
              borderRadius: 3, overflow: 'hidden',
              transition: 'border-color 0.25s',
            }}>
              {/* Header */}
              <div
                onClick={() => setOpen(open === i ? -1 : i)}
                style={{
                  display: 'grid', gridTemplateColumns: '44px 1fr auto',
                  alignItems: 'center', gap: 18, padding: 24, cursor: 'pointer',
                }}
              >
                <div style={{ fontFamily: 'var(--serif)', fontSize: '1.8rem', fontWeight: 300, color: open === i ? 'rgba(255,45,123,0.22)' : 'rgba(245,240,235,0.07)', lineHeight: 1 }}>{svc.num}</div>
                <div>
                  <div style={{ fontSize: 9, fontWeight: 500, letterSpacing: '0.17em', textTransform: 'uppercase', color: 'rgba(255,45,123,0.45)', marginBottom: 5 }}>{svc.label}</div>
                  <div style={{ fontFamily: 'var(--serif)', fontSize: '1.3rem', fontWeight: 400, color: '#F5F0EB' }}>{svc.title}</div>
                </div>
                <div style={{
                  width: 26, height: 26, borderRadius: '50%',
                  border: `1px solid ${open === i ? 'rgba(255,45,123,0.28)' : 'rgba(245,240,235,0.08)'}`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: open === i ? 'var(--pink)' : 'rgba(245,240,235,0.22)',
                  transform: open === i ? 'rotate(45deg)' : 'none',
                  transition: 'transform 0.3s, border-color 0.2s',
                  flexShrink: 0,
                }}>
                  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
                  </svg>
                </div>
              </div>

              {/* Body */}
              <AnimatePresence>
                {open === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    style={{ overflow: 'hidden' }}
                  >
                    <div style={{
                      margin: '0 24px', padding: '24px 0',
                      borderTop: '1px solid rgba(245,240,235,0.05)',
                      display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 28,
                      marginBottom: 24,
                    }}>
                      <div>
                        <p style={{ fontSize: 12.5, fontWeight: 300, lineHeight: 1.8, color: 'rgba(245,240,235,0.4)', marginBottom: 18 }}>{svc.desc}</p>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
                          {svc.bullets.map((b, j) => (
                            <div key={j} style={{ display: 'flex', alignItems: 'flex-start', gap: 9, fontSize: 12, fontWeight: 300, color: 'rgba(245,240,235,0.38)', lineHeight: 1.5 }}>
                              <div style={{ width: 4, height: 4, borderRadius: '50%', background: 'var(--pink)', opacity: 0.45, flexShrink: 0, marginTop: 6 }} />
                              {b}
                            </div>
                          ))}
                        </div>
                      </div>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                        {svc.deliverables.map((d, j) => (
                          <div key={j} style={{ background: 'rgba(245,240,235,0.02)', border: '1px solid rgba(245,240,235,0.05)', borderRadius: 2, padding: '12px 14px', display: 'flex', alignItems: 'center', gap: 10 }}>
                            <div style={{ width: 22, height: 22, borderRadius: 2, background: 'rgba(255,45,123,0.07)', border: '1px solid rgba(255,45,123,0.13)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, color: 'rgba(255,45,123,0.5)' }}>
                              <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="20 6 9 17 4 12"/></svg>
                            </div>
                            <div>
                              <div style={{ fontSize: 9, fontWeight: 500, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(245,240,235,0.2)', marginBottom: 1 }}>{d.label}</div>
                              <div style={{ fontSize: 11, fontWeight: 300, color: 'rgba(245,240,235,0.4)', lineHeight: 1.4 }}>{d.text}</div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          marginTop: 44, paddingTop: 32, borderTop: '1px solid rgba(245,240,235,0.06)',
          gap: 32, flexWrap: 'wrap',
        }}>
          <p style={{ fontFamily: 'var(--serif)', fontSize: 'clamp(1.1rem, 2vw, 1.5rem)', fontWeight: 300, fontStyle: 'italic', color: 'rgba(245,240,235,0.38)', lineHeight: 1.35, maxWidth: 280 }}>
            Not sure which services{' '}
            <span style={{ color: '#F5F0EB', fontStyle: 'normal', fontWeight: 400 }}>you actually need?</span>
            {' '}We'll tell you on the call.
          </p>
          <a href="#booking" style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            background: 'var(--pink)', color: '#fff',
            fontSize: 11, fontWeight: 500, letterSpacing: '0.14em', textTransform: 'uppercase',
            padding: '13px 24px', borderRadius: 2, textDecoration: 'none',
            fontFamily: 'var(--sans)', whiteSpace: 'nowrap', flexShrink: 0,
          }}>
            Book a Strategy Call →
          </a>
        </div>
      </div>
    </section>
  )
}