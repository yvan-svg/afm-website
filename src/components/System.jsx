import { useState } from 'react'
import { motion } from 'framer-motion'

const TABS = [
  {
    num: '01', label: 'Intelligence',
    title: 'Market Intelligence',
    subtitle: 'Know before you spend.',
    body: "Before a single dollar goes live, our AI scans your competitive landscape, customer language, and creative patterns. We already know what the market is rewarding right now.",
    bullets: ['Competitor ad library analysis — angles, hooks, spend patterns', 'Voice-of-customer mining — real language your buyers use', 'Creative fatigue detection before it tanks your ROAS'],
    tags: ['Claude AI', 'Market Scanning', 'VOC Analysis'],
    metrics: [
      { label: 'Competitor angles mapped', value: '92', suffix: '%', delta: 'Pre-launch' },
      { label: 'VOC phrases identified', value: '78', suffix: '%', delta: 'Match rate' },
      { label: 'Winning angles prioritised', value: '88', suffix: '%', delta: 'Accuracy' },
    ],
  },
  {
    num: '02', label: 'Creative',
    title: 'Creative Engine',
    subtitle: 'Made to stop. Built to convert.',
    body: "We build an always-on testing engine — hooks, formats, angles — that systematically finds what resonates. No gut feelings. No recycled templates.",
    bullets: ['Hook testing framework — first 3 seconds, scientifically', 'AI-assisted copy built from your customer\'s exact language', 'Winning concepts scaled within 72 hours of first signal'],
    tags: ['Hook Testing', 'AI Copywriting', 'Creative Iteration'],
    metrics: [
      { label: 'Hook Rate (avg)', value: '38', suffix: '%', delta: '↑ vs 18% avg' },
      { label: 'Creative Cycle Time', value: '72', suffix: 'h', delta: 'Concept → live' },
      { label: 'Variations / month', value: '20+', suffix: '', delta: 'Per campaign' },
    ],
  },
  {
    num: '03', label: 'Paid Media',
    title: 'Paid Media Execution',
    subtitle: 'Every dollar, accountable.',
    body: "Meta and Google campaigns architected for return. Full-funnel structures with bidding strategies tied to your actual unit economics — not platform-reported ROAS.",
    bullets: ['Full-funnel Meta & Google campaign architecture', 'Bid strategy aligned to your true margin', 'Weekly budget reallocation — money follows performance'],
    tags: ['Meta Ads', 'Google Ads', 'Margin-first Bidding'],
    metrics: [
      { label: 'Avg ROAS improvement', value: '3.2', suffix: '×', delta: '↑ in 90 days' },
      { label: 'CPA reduction', value: '32', suffix: '%', delta: 'Avg across clients' },
      { label: 'Reallocation cadence', value: '7', suffix: 'd', delta: 'Weekly' },
    ],
  },
  {
    num: '04', label: 'Conversion',
    title: 'Landing Pages & Offer Design',
    subtitle: 'The click deserves a close.',
    body: "Getting traffic is the easy part. We build the pages and craft the offers that turn browsers into buyers — because a great ad sending people to a mediocre page is just an expensive way to lose.",
    bullets: ['High-converting landing pages per campaign angle', 'Offer engineering — pricing, bundles, guarantees that convert', 'Message-to-market match — ad and page speak the same language'],
    tags: ['Landing Pages', 'Offer Engineering', 'Message Match'],
    metrics: [
      { label: 'Pages per launch', value: '1–2', suffix: '', delta: 'Per campaign' },
      { label: 'Offer restructure', value: '30', suffix: 'd', delta: 'First audit' },
      { label: 'Page iteration cadence', value: '30', suffix: 'd', delta: 'Data-driven' },
    ],
  },
  {
    num: '05', label: 'Compounding',
    title: 'Compounding Returns',
    subtitle: 'Growth that builds on itself.',
    body: "Every test, every insight, every winning creative feeds the next cycle. Month three outperforms month one because the system has learned. That's the compounding advantage most agencies never build — because they're not planning to stay.",
    bullets: ['Monthly intelligence reports — what we learned, what\'s next', 'Retention strategy layered on top of acquisition', 'Scaling playbook built from your brand\'s own data'],
    tags: ['Retention Layer', 'LTV Optimisation', 'Scaling Playbook'],
    metrics: [
      { label: 'Month 1 ROAS', value: '1.8', suffix: '×', delta: 'System learning' },
      { label: 'Month 3 ROAS', value: '3.2', suffix: '×', delta: 'Compounding' },
      { label: 'Month 6 ROAS', value: '4.7', suffix: '×', delta: 'Fully optimised' },
    ],
  },
]

function CheckMark() {
  return (
    <div style={{
      width: 15, height: 15, borderRadius: '50%',
      border: '1px solid rgba(255,45,123,0.28)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      flexShrink: 0, marginTop: 1, color: 'var(--pink)',
    }}>
      <svg width="7" height="7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="20 6 9 17 4 12"/>
      </svg>
    </div>
  )
}

export default function System() {
  const [active, setActive] = useState(0)
  const tab = TABS[active]

  return (
    <div>
      {/* Dark header */}
      <div style={{
        background: 'var(--dark)', padding: '72px 48px 0',
        position: 'relative', overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute', inset: 0, opacity: 0.035,
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          backgroundSize: '180px', pointerEvents: 'none', zIndex: 0,
        }} />
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: 'linear-gradient(rgba(245,240,235,0.022) 1px, transparent 1px), linear-gradient(90deg, rgba(245,240,235,0.022) 1px, transparent 1px)',
          backgroundSize: '64px 64px', pointerEvents: 'none', zIndex: 0,
        }} />

        <div style={{ position: 'relative', zIndex: 10, maxWidth: 900, margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 40, alignItems: 'end', paddingBottom: 52 }}>
          <div>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
              <div style={{ width: 24, height: 1, background: 'var(--pink)', opacity: 0.7 }} />
              <div style={{ fontSize: 10, fontWeight: 500, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'rgba(255,45,123,0.7)' }}>The AFM System</div>
            </div>
            <h2 style={{ fontFamily: 'var(--serif)', fontSize: 'clamp(2rem, 3.8vw, 2.9rem)', fontWeight: 300, lineHeight: 1.1, color: '#F5F0EB' }}>
              Not a service.<br />An operating system<br />
              <em style={{ color: 'rgba(245,240,235,0.3)' }}>built for your growth.</em>
            </h2>
          </div>
          <div>
            <p style={{ fontSize: 13, fontWeight: 300, lineHeight: 1.8, color: 'rgba(245,240,235,0.4)', marginBottom: 18 }}>
              Most agencies hand you a media plan and call it strategy. We build a{' '}
              <strong style={{ color: 'rgba(245,240,235,0.68)', fontWeight: 400 }}>closed-loop system around your business</strong>
              {' '}— one that learns, compounds, and gets smarter every single month. Because we're not here for a campaign. We're here for the long game.
            </p>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '7px 13px', border: '1px solid rgba(255,45,123,0.18)', background: 'rgba(255,45,123,0.05)', borderRadius: 2, fontSize: 9, fontWeight: 500, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'rgba(255,45,123,0.6)' }}>
              <span style={{ width: 5, height: 5, borderRadius: '50%', background: 'var(--pink)', animation: 'pulse 2s ease-in-out infinite', display: 'inline-block' }} />
              AI-Powered Operating System — Active
            </div>
          </div>
        </div>
      </div>

      {/* Light tab body */}
      <div style={{ background: 'var(--offwhite)', padding: '0 48px 72px' }}>
        <div style={{ maxWidth: 900, margin: '0 auto' }}>

          {/* Tabs */}
          <div style={{ display: 'flex', borderBottom: '1px solid rgba(13,13,13,0.1)', overflowX: 'auto' }}>
            {TABS.map((t, i) => (
              <button key={i} onClick={() => setActive(i)} style={{
                padding: '16px 20px 14px',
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
                <span style={{ fontFamily: 'var(--serif)', fontSize: '0.82rem', color: active === i ? 'var(--pink)' : 'rgba(13,13,13,0.18)' }}>{t.num}</span>
                {t.label}
              </button>
            ))}
          </div>

          {/* Panel */}
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 44, paddingTop: 40 }}
          >
            {/* Left */}
            <div>
              <div style={{ width: 40, height: 40, display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid rgba(255,45,123,0.16)', background: 'rgba(255,45,123,0.05)', borderRadius: 3, color: 'rgba(255,45,123,0.6)', marginBottom: 18 }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="4"/>
                </svg>
              </div>
              <h3 style={{ fontFamily: 'var(--serif)', fontSize: 'clamp(1.45rem, 2.6vw, 1.9rem)', fontWeight: 300, color: '#0D0D0D', lineHeight: 1.15, marginBottom: 14 }}>
                {tab.title}<br />
                <em style={{ color: 'rgba(13,13,13,0.35)' }}>{tab.subtitle}</em>
              </h3>
              <p style={{ fontSize: 12.5, fontWeight: 300, lineHeight: 1.8, color: 'rgba(13,13,13,0.48)', marginBottom: 22 }}>{tab.body}</p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {tab.bullets.map((b, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 10, fontSize: 12, fontWeight: 300, color: 'rgba(13,13,13,0.5)', lineHeight: 1.5 }}>
                    <CheckMark />{b}
                  </div>
                ))}
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5, marginTop: 16 }}>
                {tab.tags.map(tag => (
                  <div key={tag} style={{ fontSize: 9, fontWeight: 500, letterSpacing: '0.13em', textTransform: 'uppercase', color: 'rgba(255,45,123,0.45)', border: '1px solid rgba(255,45,123,0.14)', padding: '4px 8px', borderRadius: 2 }}>{tag}</div>
                ))}
              </div>
            </div>

            {/* Right — metrics */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
              {tab.metrics.map((m, i) => (
                <div key={i} style={{
                  background: '#0D0D0D',
                  padding: '20px 22px',
                  display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 14,
                  borderRadius: i === 0 ? '3px 3px 0 0' : i === tab.metrics.length - 1 ? '0 0 3px 3px' : 0,
                }}>
                  <div style={{ fontSize: 9.5, fontWeight: 400, letterSpacing: '0.13em', textTransform: 'uppercase', color: 'rgba(245,240,235,0.28)' }}>{m.label}</div>
                  <div style={{ fontFamily: 'var(--serif)', fontSize: '1.8rem', fontWeight: 300, color: '#F5F0EB', lineHeight: 1 }}>
                    {m.value}<sup style={{ fontSize: '0.8rem', color: 'var(--pink)' }}>{m.suffix}</sup>
                  </div>
                  <div style={{ fontSize: 9.5, fontWeight: 500, color: 'rgba(255,45,123,0.6)', background: 'rgba(255,45,123,0.08)', border: '1px solid rgba(255,45,123,0.14)', padding: '3px 7px', borderRadius: 2, whiteSpace: 'nowrap' }}>{m.delta}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Progress nav */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 28, paddingTop: 24, borderTop: '1px solid rgba(13,13,13,0.07)' }}>
            {TABS.map((_, i) => (
              <div key={i} onClick={() => setActive(i)} style={{
                width: active === i ? 18 : 6, height: 6,
                borderRadius: active === i ? 3 : '50%',
                background: active === i ? 'var(--pink)' : 'rgba(13,13,13,0.12)',
                cursor: 'pointer', transition: 'all 0.2s',
              }} />
            ))}
            <button onClick={() => setActive(i => i < 4 ? i + 1 : i)} style={{
              marginLeft: 'auto', fontSize: 10, fontWeight: 500,
              letterSpacing: '0.13em', textTransform: 'uppercase',
              color: 'rgba(13,13,13,0.35)', background: 'none',
              border: 'none', cursor: 'pointer', fontFamily: 'var(--sans)',
            }}>
              {active < 4 ? 'Next module →' : 'Book a Strategy Call →'}
            </button>
          </div>

        </div>
      </div>
    </div>
  )
}