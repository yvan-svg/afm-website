import { motion } from 'framer-motion'

export default function About() {
  return (
    <section id="about" style={{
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
        position: 'absolute', inset: 0,
        backgroundImage: 'linear-gradient(rgba(245,240,235,0.022) 1px, transparent 1px), linear-gradient(90deg, rgba(245,240,235,0.022) 1px, transparent 1px)',
        backgroundSize: '64px 64px', pointerEvents: 'none', zIndex: 0,
      }} />
      <div style={{
        position: 'absolute', width: 450, height: 450, borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(255,45,123,0.05) 0%, transparent 65%)',
        top: -80, left: -100, pointerEvents: 'none', zIndex: 0,
      }} />

      <div style={{ position: 'relative', zIndex: 10, maxWidth: 900, margin: '0 auto' }}>

        {/* Eyebrow */}
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10, marginBottom: 40 }}>
          <div style={{ width: 24, height: 1, background: 'var(--pink)', opacity: 0.7 }} />
          <div style={{ fontSize: 10, fontWeight: 500, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'rgba(255,45,123,0.7)' }}>The person behind the system</div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '260px 1fr', gap: 48, alignItems: 'start' }}>

          {/* Photo col */}
          <div>
            <div style={{ position: 'relative', borderRadius: 3, overflow: 'hidden' }}>
              {/* Placeholder for photo */}
              <div style={{
                width: '100%', height: 340,
                background: 'rgba(245,240,235,0.06)',
                border: '1px solid rgba(245,240,235,0.08)',
                borderRadius: 3,
                display: 'flex', flexDirection: 'column',
                alignItems: 'center', justifyContent: 'center', gap: 12,
              }}>
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="rgba(255,45,123,0.3)" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>
                </svg>
                <div style={{ fontSize: 9, fontWeight: 500, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'rgba(245,240,235,0.2)', textAlign: 'center', lineHeight: 1.6, padding: '0 20px' }}>
                  Replace with yvan-lozano.png<br />in /public/assets/
                </div>
              </div>
              <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: 18, background: 'linear-gradient(to top, rgba(13,13,13,0.9), transparent)' }}>
                <div style={{ fontFamily: 'var(--serif)', fontSize: '1.3rem', fontWeight: 400, color: '#F5F0EB', marginBottom: 3 }}>Yvan Lozano</div>
                <div style={{ fontSize: 9, fontWeight: 500, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'rgba(255,45,123,0.6)' }}>Founder & Lead Strategist</div>
              </div>
            </div>
            <div style={{ width: '100%', height: 2, background: 'linear-gradient(to right, rgba(255,45,123,0.4), transparent)', marginTop: 12 }} />
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 7, marginTop: 8, fontSize: 9, fontWeight: 500, letterSpacing: '0.13em', textTransform: 'uppercase', color: 'rgba(255,45,123,0.4)', border: '1px solid rgba(255,45,123,0.12)', padding: '6px 10px', borderRadius: 2 }}>
              <span style={{ width: 4, height: 4, borderRadius: '50%', background: 'var(--pink)', opacity: 0.55, animation: 'pulse 2s ease-in-out infinite', display: 'inline-block' }} />
              AI-augmented workflow — active
            </div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 7, marginTop: 8, fontSize: 9, fontWeight: 500, letterSpacing: '0.13em', textTransform: 'uppercase', color: 'rgba(245,240,235,0.3)', border: '1px solid rgba(245,240,235,0.08)', padding: '6px 10px', borderRadius: 2 }}>
              ⟳ 7-year client relationship · active
            </div>
          </div>

          {/* Story col */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 style={{ fontFamily: 'var(--serif)', fontSize: 'clamp(1.8rem, 3.5vw, 2.6rem)', fontWeight: 300, lineHeight: 1.1, color: '#F5F0EB', letterSpacing: '-0.01em', marginBottom: 22 }}>
              I built the agency<br />
              I wished had existed<br />
              <em style={{ color: 'rgba(245,240,235,0.28)' }}>when I needed one.</em>
            </h2>

            <p style={{ fontSize: 12.5, fontWeight: 300, lineHeight: 1.85, color: 'rgba(245,240,235,0.4)', marginBottom: 16 }}>
              I've been doing this for over a decade. My longest client hired me when she was just getting started. That was{' '}
              <strong style={{ color: 'rgba(245,240,235,0.7)', fontWeight: 400 }}>seven years ago.</strong>
              {' '}She's still here — not because of a contract, but because of what we've built together.
            </p>

            <p style={{ fontSize: 12.5, fontWeight: 300, lineHeight: 1.85, color: 'rgba(245,240,235,0.4)', marginBottom: 16 }}>
              I embed into my clients' businesses. I sit in on the calls I'm not being paid for. I flag the things nobody asked me to flag. I do more than the scope because{' '}
              <strong style={{ color: 'rgba(245,240,235,0.7)', fontWeight: 400 }}>the scope was never the point — your growth was.</strong>
            </p>

            <div style={{ width: 28, height: 1, background: 'rgba(255,45,123,0.28)', margin: '22px 0' }} />

            <div style={{ borderLeft: '2px solid rgba(255,45,123,0.28)', padding: '14px 0 14px 18px', marginBottom: 26 }}>
              <p style={{ fontFamily: 'var(--serif)', fontSize: '1rem', fontStyle: 'italic', color: 'rgba(245,240,235,0.42)', lineHeight: 1.6 }}>
                "I do way more than I get compensated for — not because I have to, but because I can't help it. Your business gets under my skin. That's just how I work."
              </p>
            </div>

            <div style={{ background: 'rgba(255,45,123,0.04)', border: '1px solid rgba(255,45,123,0.1)', borderRadius: 2, padding: '14px 16px', marginBottom: 24, fontSize: 12, fontWeight: 300, lineHeight: 1.7, color: 'rgba(245,240,235,0.38)' }}>
              Some clients have left to try bigger agencies.{' '}
              <strong style={{ color: 'rgba(245,240,235,0.62)', fontWeight: 400 }}>Most have come back.</strong>
              {' '}Not because I told them to — but because they found out what a big agency actually feels like when you're not their biggest account. Same results. Higher cost. Less care.
            </div>

            {/* Principles */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 26 }}>
              {[
                { title: 'Margin-first thinking', body: 'ROAS is a starting point. Profit is the destination. Every strategy is built around what actually lands in your account.' },
                { title: 'One strategist. AI-powered.', body: 'Accountable to you — not to 200 other clients. Senior-level thinking on every account, every week.' },
                { title: 'Boutique by design', body: "I'm not the biggest. I never plan to be. But I will be the most invested person in your business who doesn't have their name on the door." },
              ].map((p, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
                  <div style={{ width: 28, height: 28, borderRadius: 2, border: '1px solid rgba(255,45,123,0.14)', background: 'rgba(255,45,123,0.04)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, color: 'rgba(255,45,123,0.5)', marginTop: 1 }}>
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
                    </svg>
                  </div>
                  <div>
                    <div style={{ fontSize: 10.5, fontWeight: 500, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(245,240,235,0.5)', marginBottom: 2 }}>{p.title}</div>
                    <div style={{ fontSize: 11.5, fontWeight: 300, lineHeight: 1.6, color: 'rgba(245,240,235,0.28)' }}>{p.body}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Tool tags */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5, marginBottom: 26 }}>
              {['Meta Ads', 'Google Ads', 'Claude AI', 'Creative Strategy', 'Offer Engineering'].map(tag => (
                <div key={tag} style={{ fontSize: 9, fontWeight: 500, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'rgba(245,240,235,0.26)', border: '1px solid rgba(245,240,235,0.07)', padding: '4px 9px', borderRadius: 2 }}>{tag}</div>
              ))}
            </div>

            {/* CTAs */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <a href="#booking" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'var(--pink)', color: '#fff', fontSize: 11, fontWeight: 500, letterSpacing: '0.14em', textTransform: 'uppercase', padding: '13px 24px', borderRadius: 2, textDecoration: 'none', fontFamily: 'var(--sans)' }}>
                Book a call with Yvan →
              </a>
              <a href="#work" style={{ fontSize: 11, fontWeight: 400, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'rgba(245,240,235,0.3)', textDecoration: 'none', borderBottom: '1px solid rgba(245,240,235,0.1)', paddingBottom: 2, fontFamily: 'var(--sans)' }}>
                See the results first
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}