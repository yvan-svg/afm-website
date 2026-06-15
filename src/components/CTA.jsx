import { motion } from 'framer-motion'

export default function CTA() {
  return (
    <section id="booking" style={{
      background: 'var(--dark)',
      padding: '96px 48px 80px',
      position: 'relative', overflow: 'hidden',
    }}>
      <div style={{
        position: 'absolute', inset: 0, opacity: 0.04,
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
        backgroundSize: '180px', pointerEvents: 'none', zIndex: 0,
      }} />
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: 'linear-gradient(rgba(245,240,235,0.022) 1px, transparent 1px), linear-gradient(90deg, rgba(245,240,235,0.022) 1px, transparent 1px)',
        backgroundSize: '64px 64px', pointerEvents: 'none', zIndex: 0,
      }} />
      <div style={{
        position: 'absolute', width: 560, height: 560, borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(255,45,123,0.07) 0%, transparent 60%)',
        top: -200, left: -160, pointerEvents: 'none', zIndex: 0,
      }} />
      <div style={{
        position: 'absolute', width: 360, height: 360, borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(255,45,123,0.05) 0%, transparent 65%)',
        bottom: -80, right: -60, pointerEvents: 'none', zIndex: 0,
      }} />

      <div style={{
        position: 'relative', zIndex: 10,
        maxWidth: 900, margin: '0 auto',
        display: 'grid', gridTemplateColumns: '1fr auto',
        gap: 56, alignItems: 'center',
      }}>
        {/* Left */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10, marginBottom: 24 }}>
            <div style={{ width: 24, height: 1, background: 'var(--pink)', opacity: 0.7 }} />
            <div style={{ fontSize: 10, fontWeight: 500, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'rgba(255,45,123,0.7)' }}>Your next move</div>
          </div>

          <h2 style={{
            fontFamily: 'var(--serif)',
            fontSize: 'clamp(2.2rem, 4.5vw, 3.6rem)',
            fontWeight: 300, lineHeight: 1.08,
            color: '#F5F0EB', letterSpacing: '-0.015em',
            marginBottom: 18,
          }}>
            Forty-five minutes.<br />
            <em style={{ color: 'rgba(245,240,235,0.28)' }}>No deck. No pitch.</em><br />
            <span style={{ color: 'var(--pink)', fontWeight: 400 }}>Just the truth.</span>
          </h2>

          <p style={{
            fontSize: 12.5, fontWeight: 300, lineHeight: 1.8,
            color: 'rgba(245,240,235,0.38)', maxWidth: 400,
          }}>
            We don't take every client. We take the ones we can genuinely help — and we'll tell you on the call if that's not you. If it is, you'll leave knowing exactly{' '}
            <strong style={{ color: 'rgba(245,240,235,0.6)', fontWeight: 400 }}>what's broken, what's working, and what compounding growth looks like for your specific brand.</strong>
          </p>

          {/* Social proof */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 18 }}>
            <div style={{ display: 'flex' }}>
              {['S', 'P', 'L', 'M'].map((initial, i) => (
                <div key={i} style={{
                  width: 26, height: 26, borderRadius: '50%',
                  background: 'rgba(255,45,123,0.1)',
                  border: '2px solid #0D0D0D',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontFamily: 'var(--serif)', fontSize: '0.68rem',
                  color: 'rgba(255,45,123,0.55)',
                  marginLeft: i === 0 ? 0 : -7, flexShrink: 0,
                }}>{initial}</div>
              ))}
            </div>
            <div style={{ fontSize: 10, fontWeight: 300, color: 'rgba(245,240,235,0.24)', lineHeight: 1.4 }}>
              Joined by <strong style={{ color: 'rgba(245,240,235,0.42)', fontWeight: 400 }}>20+ female founders</strong><br />
              across US & Canada
            </div>
          </div>
        </motion.div>

        {/* Right */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          style={{ display: 'flex', flexDirection: 'column', gap: 12, flexShrink: 0, minWidth: 210 }}
        >
          <a href="https://calendar.app.google/eeAxU2zws2nWRrxa7" target="_blank" rel="noreferrer" style={{
            display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 8,
            background: 'var(--pink)', color: '#fff',
            fontSize: 11, fontWeight: 500, letterSpacing: '0.13em', textTransform: 'uppercase',
            padding: '15px 24px', borderRadius: 2,
            textDecoration: 'none', fontFamily: 'var(--sans)', width: '100%',
            transition: 'opacity 0.2s',
          }}
          onMouseEnter={e => e.currentTarget.style.opacity = '0.88'}
          onMouseLeave={e => e.currentTarget.style.opacity = '1'}
          >
            Book a Strategy Call →
          </a>

          <a href="#work" style={{
            display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 8,
            background: 'transparent', color: 'rgba(245,240,235,0.3)',
            fontSize: 11, fontWeight: 400, letterSpacing: '0.12em', textTransform: 'uppercase',
            padding: '11px 0', borderRadius: 2,
            textDecoration: 'none', fontFamily: 'var(--sans)', width: '100%',
            borderBottom: '1px solid rgba(245,240,235,0.08)',
          }}>
            See the results first
          </a>

          <div style={{
            display: 'flex', alignItems: 'flex-start', gap: 9,
            padding: '13px 14px',
            border: '1px solid rgba(245,240,235,0.06)',
            borderRadius: 2, background: 'rgba(245,240,235,0.02)',
          }}>
            <div style={{
              width: 18, height: 18, borderRadius: '50%',
              border: '1px solid rgba(255,45,123,0.22)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: 'rgba(255,45,123,0.45)', flexShrink: 0, marginTop: 1,
            }}>
              <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="20 6 9 17 4 12"/>
              </svg>
            </div>
            <div style={{ fontSize: 10.5, fontWeight: 300, lineHeight: 1.55, color: 'rgba(245,240,235,0.24)' }}>
              <strong style={{ color: 'rgba(245,240,235,0.42)', fontWeight: 400 }}>No obligation.</strong>
              {' '}If we're not right for each other, we'll say so — and point you somewhere better. That's what a real partner does.
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}