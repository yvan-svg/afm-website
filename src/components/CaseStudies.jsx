import { useState } from 'react'
import { motion } from 'framer-motion'

const STUDIES = [
  {
    tab: 'Skincare Brand',
    tag: 'Beauty & Skincare · $2.8M',
    title: 'From bleeding margins',
    titleEm: 'to their best quarter ever.',
    situation: "A female-founded skincare brand had been running Meta ads for 18 months. ROAS hovering at 1.3× — barely covering ad spend. CPA was $68 on a $55 AOV product. The founder was close to pulling the plug on paid entirely.",
    whatWeDid: [
      'Started by actually listening to where the money was going',
      'Rebuilt campaign structure around hero SKU with proven demand',
      'VOC research surfaced new creative angles the brand had never tested',
    ],
    period: '90 days',
    metrics: [
      { name: 'ROAS', before: '1.3×', after: '4.2', suffix: '×' },
      { name: 'CPA', before: '$68', after: '$41', suffix: ' ↓' },
      { name: 'Monthly Revenue', before: '$38K', after: '$94', suffix: 'K' },
    ],
    quote: "I spent 18 months being told to be patient. Yvan got us to a 4× ROAS in three months and actually explained every single decision.",
    attr: 'Founder · Beauty & Skincare',
  },
  {
    tab: 'Wellness DTC',
    tag: 'Wellness & Supplements · $1.4M',
    title: 'Traffic that finally',
    titleEm: 'turned into customers.',
    situation: "Solid traffic — 40K+ monthly sessions — but a conversion rate stuck at 0.9%. Their offer hadn't been touched in two years. That was the whole problem.",
    whatWeDid: [
      'Offer audit — restructured bundles and introduced a 30-day guarantee',
      'Built campaign-specific landing pages for top 3 Google ad groups',
      'Rewrote page copy using customer review language',
    ],
    period: '60 days',
    metrics: [
      { name: 'Conversion Rate', before: '0.9%', after: '2.8', suffix: '%' },
      { name: 'Google ROAS', before: '1.8×', after: '3.6', suffix: '×' },
      { name: 'Monthly Revenue', before: '$19K', after: '$55', suffix: 'K' },
    ],
    quote: "The offer restructure alone changed everything — I wish we'd done it two years ago.",
    attr: 'Co-founder · Wellness DTC',
  },
  {
    tab: 'Fashion Label',
    tag: 'Fashion & Apparel · $4.1M',
    title: 'Scaling past $100K months',
    titleEm: 'without touching the budget.',
    situation: "Plateaued at $55–65K monthly despite increasing ad spend. Same three ad formats running for seven months. ROAS declining while spend climbed. Nobody had told them their creative was tired. We did — in week one.",
    whatWeDid: [
      'Creative audit — retired 11 fatigued ad sets immediately',
      'Launched 3 new creative angles from competitor gap analysis',
      'UGC-style formats — hook rate jumped from 14% to 41%',
    ],
    period: '75 days',
    metrics: [
      { name: 'Monthly Revenue', before: '$61K', after: '$118', suffix: 'K' },
      { name: 'ROAS', before: '1.9×', after: '3.8', suffix: '×' },
      { name: 'Hook Rate', before: '14%', after: '41', suffix: '%' },
    ],
    quote: "We almost doubled revenue without spending a single dollar more on ads.",
    attr: 'Founder · Fashion Label',
  },
]

export default function CaseStudies() {
  const [active, setActive] = useState(0)
  const s = STUDIES[active]

  return (
    <section id="work" style={{
      background: 'var(--offwhite)',
      padding: '88px 48px 96px',
      position: 'relative', overflow: 'hidden',
    }}>
      <div style={{ position: 'relative', zIndex: 10, maxWidth: 900, margin: '0 auto' }}>

        {/* Header */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 40, alignItems: 'end', marginBottom: 44 }}>
          <div>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
              <div style={{ width: 24, height: 1, background: 'var(--pink)', opacity: 0.6 }} />
              <div style={{ fontSize: 10, fontWeight: 500, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'rgba(255,45,123,0.65)' }}>Client Results</div>
            </div>
            <h2 style={{ fontFamily: 'var(--serif)', fontSize: 'clamp(2rem, 3.8vw, 2.9rem)', fontWeight: 300, lineHeight: 1.1, color: '#0D0D0D' }}>
              What right actually looks like.<br />
              <em style={{ color: 'rgba(13,13,13,0.28)' }}>In numbers.</em>
            </h2>
          </div>
          <div>
            <p style={{ fontSize: 12.5, fontWeight: 300, lineHeight: 1.8, color: 'rgba(13,13,13,0.42)' }}>
              Real clients. Real numbers. Not peak months —{' '}
              <strong style={{ color: 'rgba(13,13,13,0.65)', fontWeight: 400 }}>sustained performance across the engagement.</strong>
              {' '}We'll show you the actual dashboards on the call — not a PDF we made to look good.
            </p>
          </div>
        </div>

        {/* Tabs */}
        <div style={{ display: 'flex', borderBottom: '1px solid rgba(13,13,13,0.1)', overflowX: 'auto', scrollbarWidth: 'none' }}>
          {STUDIES.map((s, i) => (
            <button key={i} onClick={() => setActive(i)} style={{
              padding: '13px 20px 11px',
              fontSize: 10, fontWeight: 500,
              letterSpacing: '0.15em', textTransform: 'uppercase',
              color: active === i ? '#0D0D0D' : 'rgba(13,13,13,0.28)',
              cursor: 'pointer', border: 'none',
              borderBottom: active === i ? '2px solid var(--pink)' : '2px solid transparent',
              marginBottom: -1, background: 'none',
              fontFamily: 'var(--sans)', whiteSpace: 'nowrap',
              transition: 'color 0.2s',
              display: 'flex', alignItems: 'center', gap: 7,
            }}>
              <div style={{ width: 6, height: 6, borderRadius: '50%', background: active === i ? 'var(--pink)' : 'rgba(13,13,13,0.15)', transition: 'background 0.2s' }} />
              {s.tab}
            </button>
          ))}
        </div>

        {/* Panel */}
        <motion.div
          key={active}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 2, marginTop: 2 }}
        >
          {/* Left — story */}
          <div style={{ background: '#0D0D0D', padding: '36px 32px', borderRadius: '3px 0 0 3px' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 9, fontWeight: 500, letterSpacing: '0.17em', textTransform: 'uppercase', color: 'rgba(255,45,123,0.5)', border: '1px solid rgba(255,45,123,0.13)', padding: '4px 9px', borderRadius: 2, marginBottom: 22 }}>
              <div style={{ width: 4, height: 4, borderRadius: '50%', background: 'var(--pink)', opacity: 0.55 }} />
              {s.tag}
            </div>
            <h3 style={{ fontFamily: 'var(--serif)', fontSize: 'clamp(1.35rem, 2.5vw, 1.8rem)', fontWeight: 300, lineHeight: 1.2, color: '#F5F0EB', marginBottom: 18 }}>
              {s.title}<br />
              <em style={{ color: 'rgba(245,240,235,0.3)' }}>{s.titleEm}</em>
            </h3>
            <div style={{ fontSize: 9, fontWeight: 500, letterSpacing: '0.17em', textTransform: 'uppercase', color: 'rgba(245,240,235,0.2)', marginBottom: 7 }}>The situation</div>
            <p style={{ fontSize: 12, fontWeight: 300, lineHeight: 1.75, color: 'rgba(245,240,235,0.4)', marginBottom: 18 }}>{s.situation}</p>
            <div style={{ borderTop: '1px solid rgba(245,240,235,0.06)', paddingTop: 18 }}>
              <div style={{ fontSize: 9, fontWeight: 500, letterSpacing: '0.17em', textTransform: 'uppercase', color: 'rgba(245,240,235,0.2)', marginBottom: 10 }}>What we did</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
                {s.whatWeDid.map((w, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 8, fontSize: 11.5, fontWeight: 300, color: 'rgba(245,240,235,0.35)', lineHeight: 1.5 }}>
                    <div style={{ width: 3, height: 3, borderRadius: '50%', background: 'var(--pink)', opacity: 0.45, flexShrink: 0, marginTop: 7 }} />
                    {w}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right — results */}
          <div style={{ background: 'var(--offwhite)', border: '1px solid rgba(13,13,13,0.07)', borderRadius: '0 3px 3px 0', padding: '36px 32px', display: 'flex', flexDirection: 'column' }}>
            <div style={{ fontSize: 9, fontWeight: 500, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'rgba(13,13,13,0.25)', marginBottom: 22 }}>
              Results — {s.period}
            </div>
            {s.metrics.map((m, i) => (
              <div key={i} style={{ padding: '16px 0', borderBottom: '1px solid rgba(13,13,13,0.07)', borderTop: i === 0 ? '1px solid rgba(13,13,13,0.07)' : 'none', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
                <div style={{ fontSize: 9.5, fontWeight: 500, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'rgba(13,13,13,0.32)', flex: 1 }}>{m.name}</div>
                <div style={{ fontFamily: 'var(--serif)', fontSize: '1.2rem', fontWeight: 300, color: 'rgba(13,13,13,0.2)', textDecoration: 'line-through', textDecorationColor: 'rgba(13,13,13,0.1)', minWidth: 44, textAlign: 'right' }}>{m.before}</div>
                <div style={{ color: 'rgba(13,13,13,0.15)', fontSize: 11 }}>→</div>
                <div style={{ fontFamily: 'var(--serif)', fontSize: '1.75rem', fontWeight: 300, color: '#0D0D0D', lineHeight: 1, minWidth: 60, textAlign: 'right' }}>
                  {m.after}<sup style={{ fontSize: '0.75rem', color: 'var(--pink)' }}>{m.suffix}</sup>
                </div>
              </div>
            ))}
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 20 }}>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, background: 'rgba(255,45,123,0.07)', border: '1px solid rgba(255,45,123,0.14)', padding: '5px 10px', borderRadius: 2, fontSize: 9, fontWeight: 500, letterSpacing: '0.13em', textTransform: 'uppercase', color: 'rgba(255,45,123,0.6)' }}>
                ⏱ {s.period}
              </div>
            </div>
            <div style={{ marginTop: 20, paddingTop: 16, borderTop: '1px solid rgba(13,13,13,0.07)' }}>
              <div style={{ fontFamily: 'var(--serif)', fontSize: '2rem', fontWeight: 300, color: 'var(--pink)', opacity: 0.3, lineHeight: 0.8, marginBottom: 7 }}>"</div>
              <p style={{ fontFamily: 'var(--serif)', fontSize: '0.92rem', fontStyle: 'italic', color: 'rgba(13,13,13,0.46)', lineHeight: 1.55, marginBottom: 8 }}>{s.quote}</p>
              <div style={{ fontSize: 9, fontWeight: 500, letterSpacing: '0.13em', textTransform: 'uppercase', color: 'rgba(13,13,13,0.26)' }}>
                — <span style={{ color: 'rgba(255,45,123,0.55)' }}>{s.attr}</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Bottom */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 40, paddingTop: 28, borderTop: '1px solid rgba(13,13,13,0.08)', gap: 20, flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', gap: 6 }}>
            {STUDIES.map((_, i) => (
              <div key={i} onClick={() => setActive(i)} style={{ width: active === i ? 18 : 6, height: 6, borderRadius: active === i ? 3 : '50%', background: active === i ? 'var(--pink)' : 'rgba(13,13,13,0.12)', cursor: 'pointer', transition: 'all 0.2s' }} />
            ))}
          </div>
          <a href="#booking" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'var(--pink)', color: '#fff', fontSize: 11, fontWeight: 500, letterSpacing: '0.14em', textTransform: 'uppercase', padding: '13px 24px', borderRadius: 2, textDecoration: 'none', fontFamily: 'var(--sans)' }}>
            Get results like these →
          </a>
        </div>
        <p style={{ fontSize: 10, fontWeight: 300, color: 'rgba(13,13,13,0.22)', fontStyle: 'italic', marginTop: 12, textAlign: 'center' }}>
          All figures are real client results. Client names withheld by agreement. Dashboards available on request.
        </p>
      </div>
    </section>
  )
}