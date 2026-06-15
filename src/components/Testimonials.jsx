import { motion } from 'framer-motion'

const GRID_TESTIMONIALS = [
  {
    initial: 'P',
    name: 'Priya K.',
    company: 'Co-founder · Wellness DTC',
    industry: 'Wellness',
    quote: "We had the traffic. We just weren't converting it. The offer restructure alone changed everything — I wish we'd done it two years ago.",
    result: '2.8×',
    resultLabel: 'CVR lift',
  },
  {
    initial: 'L',
    name: 'Lauren T.',
    company: 'Founder · Fashion Label',
    industry: 'Fashion',
    quote: "We almost doubled revenue without spending a single dollar more on ads. The creative strategy was the unlock we'd been missing for months.",
    result: '$118K',
    resultLabel: 'Best month',
  },
  {
    initial: 'M',
    name: 'Maya R.',
    company: 'Founder · Home brand',
    industry: 'Home & Living',
    quote: "I had to chase my last agency for two weeks to get an answer on why our CPA doubled. Yvan flagged it before I even noticed. Night and day.",
    result: '32%',
    resultLabel: 'CPA drop',
  },
]

function Stars() {
  return (
    <div style={{ display: 'flex', gap: 3 }}>
      {[...Array(5)].map((_, i) => (
        <div key={i} style={{
          width: 7, height: 7,
          background: 'var(--pink)', opacity: 0.45,
          clipPath: 'polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)',
        }} />
      ))}
    </div>
  )
}

export default function Testimonials() {
  return (
    <section style={{
      background: 'var(--offwhite)',
      padding: '88px 48px 96px',
      position: 'relative', overflow: 'hidden',
    }}>
      <div style={{
        position: 'absolute', inset: 0, opacity: 0.025,
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
        backgroundSize: '180px', pointerEvents: 'none', zIndex: 0,
      }} />

      <div style={{ position: 'relative', zIndex: 10, maxWidth: 900, margin: '0 auto' }}>

        {/* Header */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 40, alignItems: 'end', marginBottom: 48 }}>
          <div>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
              <div style={{ width: 24, height: 1, background: 'var(--pink)', opacity: 0.6 }} />
              <div style={{ fontSize: 10, fontWeight: 500, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'rgba(255,45,123,0.65)' }}>Client voices</div>
            </div>
            <h2 style={{ fontFamily: 'var(--serif)', fontSize: 'clamp(2rem, 3.8vw, 2.9rem)', fontWeight: 300, lineHeight: 1.1, color: '#0D0D0D' }}>
              Don't take our word for it.<br />
              <em style={{ color: 'rgba(13,13,13,0.28)' }}>Take theirs.</em>
            </h2>
          </div>
          <div>
            <p style={{ fontSize: 12.5, fontWeight: 300, lineHeight: 1.8, color: 'rgba(13,13,13,0.4)' }}>
              Real founders. Real results.{' '}
              <strong style={{ color: 'rgba(13,13,13,0.62)', fontWeight: 400 }}>No manufactured enthusiasm.</strong>
              {' '}These are the words of women who trusted us with their growth — and what happened next.
            </p>
          </div>
        </div>

        {/* Featured testimonial */}
        <div style={{
          background: '#0D0D0D', borderRadius: 3,
          padding: '40px 36px', marginBottom: 3,
          position: 'relative', overflow: 'hidden',
        }}>
          <div style={{
            position: 'absolute', width: 280, height: 280, borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(255,45,123,0.06) 0%, transparent 65%)',
            top: -80, right: -60, pointerEvents: 'none',
          }} />
          <div style={{ position: 'relative', zIndex: 2, display: 'grid', gridTemplateColumns: '1fr auto', gap: 36, alignItems: 'center' }}>
            <div>
              <div style={{ fontFamily: 'var(--serif)', fontSize: '4.5rem', fontWeight: 300, color: 'var(--pink)', opacity: 0.22, lineHeight: 0.7, marginBottom: 14 }}>"</div>
              <p style={{ fontFamily: 'var(--serif)', fontSize: 'clamp(1.05rem, 2vw, 1.3rem)', fontWeight: 300, fontStyle: 'italic', color: 'rgba(245,240,235,0.65)', lineHeight: 1.65, marginBottom: 20 }}>
                I've worked with agencies that had 40 people and couldn't tell me why my ROAS dropped. Yvan spotted it before I did, fixed it before I panicked, and explained every decision like I was the smartest person in the room — because he actually thinks I am.
              </p>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <div style={{ width: 32, height: 32, borderRadius: '50%', background: 'rgba(255,45,123,0.1)', border: '1px solid rgba(255,45,123,0.18)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--serif)', fontSize: '0.88rem', color: 'rgba(255,45,123,0.6)', flexShrink: 0 }}>S</div>
                <div>
                  <div style={{ fontSize: 10, fontWeight: 500, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(245,240,235,0.5)' }}>Sarah M.</div>
                  <div style={{ fontSize: 9.5, fontWeight: 300, color: 'rgba(245,240,235,0.26)', marginTop: 2 }}>Founder · Skincare brand · In her 4th year with AFM</div>
                </div>
              </div>
            </div>
            <div style={{ textAlign: 'center', padding: '24px 28px', border: '1px solid rgba(245,240,235,0.06)', borderRadius: 3, background: 'rgba(245,240,235,0.03)', flexShrink: 0 }}>
              <div style={{ fontFamily: 'var(--serif)', fontSize: '2.6rem', fontWeight: 300, color: '#F5F0EB', lineHeight: 1, marginBottom: 5 }}>
                4.2<sup style={{ fontSize: '0.9rem', color: 'var(--pink)' }}>×</sup>
              </div>
              <div style={{ fontSize: 9, fontWeight: 500, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'rgba(245,240,235,0.2)', lineHeight: 1.5 }}>ROAS<br />achieved</div>
              <div style={{ width: 18, height: 1, background: 'rgba(255,45,123,0.22)', margin: '12px auto' }} />
              <div style={{ fontFamily: 'var(--serif)', fontSize: '1.5rem', fontWeight: 300, color: '#F5F0EB', lineHeight: 1, marginBottom: 5 }}>
                90<sup style={{ fontSize: '0.7rem', color: 'var(--pink)' }}>d</sup>
              </div>
              <div style={{ fontSize: 9, fontWeight: 500, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'rgba(245,240,235,0.2)', lineHeight: 1.5 }}>To get<br />there</div>
            </div>
          </div>
        </div>

        {/* Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 3, marginBottom: 3 }}>
          {GRID_TESTIMONIALS.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              style={{ background: '#0D0D0D', borderRadius: 2, padding: '26px 22px' }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
                <Stars />
                <div style={{ fontSize: 8, fontWeight: 500, letterSpacing: '0.13em', textTransform: 'uppercase', color: 'rgba(255,45,123,0.38)', border: '1px solid rgba(255,45,123,0.1)', padding: '3px 7px', borderRadius: 2 }}>{t.industry}</div>
              </div>
              <p style={{ fontFamily: 'var(--serif)', fontSize: '0.92rem', fontStyle: 'italic', color: 'rgba(245,240,235,0.44)', lineHeight: 1.65, marginBottom: 16 }}>"{t.quote}"</p>
              <div style={{ borderTop: '1px solid rgba(245,240,235,0.05)', paddingTop: 13, display: 'flex', alignItems: 'center', gap: 9 }}>
                <div style={{ width: 26, height: 26, borderRadius: '50%', background: 'rgba(255,45,123,0.07)', border: '1px solid rgba(255,45,123,0.13)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--serif)', fontSize: '0.7rem', color: 'rgba(255,45,123,0.5)', flexShrink: 0 }}>{t.initial}</div>
                <div>
                  <div style={{ fontSize: 9.5, fontWeight: 500, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(245,240,235,0.35)' }}>{t.name}</div>
                  <div style={{ fontSize: 9, fontWeight: 300, color: 'rgba(245,240,235,0.18)', marginTop: 1 }}>{t.company}</div>
                </div>
                <div style={{ marginLeft: 'auto', textAlign: 'right' }}>
                  <div style={{ fontFamily: 'var(--serif)', fontSize: '1.05rem', fontWeight: 300, color: 'rgba(245,240,235,0.5)' }}>{t.result}</div>
                  <div style={{ fontFamily: 'var(--sans)', fontSize: 7.5, fontWeight: 500, letterSpacing: '0.11em', textTransform: 'uppercase', color: 'rgba(245,240,235,0.17)', marginTop: 1 }}>{t.resultLabel}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Placeholder banner */}
        <div style={{
          background: 'rgba(255,45,123,0.04)',
          border: '1px dashed rgba(255,45,123,0.18)',
          borderRadius: 3, padding: '16px 20px',
          display: 'flex', alignItems: 'center', gap: 12,
        }}>
          <div style={{ width: 28, height: 28, borderRadius: 2, background: 'rgba(255,45,123,0.07)', border: '1px solid rgba(255,45,123,0.13)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'rgba(255,45,123,0.4)', flexShrink: 0 }}>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
            </svg>
          </div>
          <p style={{ fontSize: 11, fontWeight: 300, color: 'rgba(13,13,13,0.35)', fontStyle: 'italic' }}>
            <strong style={{ color: 'rgba(13,13,13,0.52)', fontWeight: 400, fontStyle: 'normal' }}>More testimonials coming.</strong>
            {' '}Client interviews in progress — real words, real results, landing here soon.
          </p>
        </div>

        {/* Bottom */}
        <div style={{ marginTop: 44, paddingTop: 32, borderTop: '1px solid rgba(13,13,13,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 28, flexWrap: 'wrap' }}>
          <p style={{ fontFamily: 'var(--serif)', fontSize: 'clamp(1.1rem, 2vw, 1.5rem)', fontWeight: 300, fontStyle: 'italic', color: 'rgba(13,13,13,0.35)', lineHeight: 1.4, maxWidth: 300 }}>
            Ready to be the next<br />
            <span style={{ color: '#0D0D0D', fontStyle: 'normal', fontWeight: 400 }}>success story?</span>
          </p>
          <a href="#booking" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'var(--pink)', color: '#fff', fontSize: 11, fontWeight: 500, letterSpacing: '0.14em', textTransform: 'uppercase', padding: '13px 24px', borderRadius: 2, textDecoration: 'none', fontFamily: 'var(--sans)' }}>
            Book your strategy call →
          </a>
        </div>

      </div>
    </section>
  )
}