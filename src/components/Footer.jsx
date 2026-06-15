export default function Footer() {
  return (
    <footer style={{
      background: '#F5F0EB',
      borderTop: '1px solid rgba(13,13,13,0.08)',
    }}>
      <div style={{
        padding: '44px 48px 36px',
        maxWidth: 900, margin: '0 auto',
        display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 36,
      }}>
        {/* Col 1 — Brand */}
        <div>
          <div style={{ fontSize: 10, fontWeight: 500, letterSpacing: '0.22em', textTransform: 'uppercase', color: '#0D0D0D', opacity: 0.78, marginBottom: 12 }}>
            <span style={{ color: '#FF2D7B', marginRight: 5 }}>AFM</span>
            Activated Frequency Marketing
          </div>
          <div style={{ fontFamily: 'var(--serif)', fontSize: '0.95rem', fontStyle: 'italic', color: 'rgba(13,13,13,0.35)', lineHeight: 1.5, marginBottom: 16, maxWidth: 180 }}>
            The growth partner who stays.
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 9.5, fontWeight: 400, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(13,13,13,0.25)' }}>
            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="rgba(255,45,123,0.4)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
            </svg>
            Canada · Serving US & Canada
          </div>
        </div>

        {/* Col 2 — Nav */}
        <div>
          <div style={{ fontSize: 9, fontWeight: 500, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'rgba(13,13,13,0.22)', marginBottom: 14 }}>Navigation</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
            {[
              { label: 'Services', href: '#services' },
              { label: 'The AFM System', href: '#system' },
              { label: 'Case Studies', href: '#work' },
              { label: 'About Yvan', href: '#about' },
              { label: 'Book a Call', href: '#booking' },
            ].map(link => (
              <a key={link.label} href={link.href} style={{ fontSize: 12, fontWeight: 300, color: 'rgba(13,13,13,0.42)', textDecoration: 'none', fontFamily: 'var(--sans)' }}
                onMouseEnter={e => e.target.style.color = '#FF2D7B'}
                onMouseLeave={e => e.target.style.color = 'rgba(13,13,13,0.42)'}
              >{link.label}</a>
            ))}
          </div>
        </div>

        {/* Col 3 — Contact */}
        <div>
          <div style={{ fontSize: 9, fontWeight: 500, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'rgba(13,13,13,0.22)', marginBottom: 14 }}>Get in touch</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: 9 }}>
              <svg style={{ color: 'rgba(255,45,123,0.4)', flexShrink: 0, marginTop: 1 }} width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>
              </svg>
              <span style={{ fontSize: 11.5, fontWeight: 300, color: 'rgba(13,13,13,0.42)', lineHeight: 1.4 }}>hello@activatedfrequencymarketing.ca</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: 9 }}>
              <svg style={{ color: 'rgba(255,45,123,0.4)', flexShrink: 0, marginTop: 1 }} width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/>
                <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
              </svg>
              <span style={{ fontSize: 11.5, fontWeight: 300, color: 'rgba(13,13,13,0.42)', lineHeight: 1.4 }}>activatedfrequencymarketing.ca</span>
            </div>
            <a href="https://calendar.app.google/eeAxU2zws2nWRrxa7" target="_blank" rel="noreferrer" style={{
              display: 'inline-flex', alignItems: 'center', gap: 7,
              background: '#FF2D7B', color: '#fff',
              fontSize: 9.5, fontWeight: 500, letterSpacing: '0.13em', textTransform: 'uppercase',
              padding: '10px 16px', borderRadius: 2, textDecoration: 'none',
              fontFamily: 'var(--sans)', marginTop: 4, width: 'fit-content',
            }}>
              <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="4" width="18" height="18" rx="2"/>
                <line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/>
                <line x1="3" y1="10" x2="21" y2="10"/>
              </svg>
              Book via Google Meet
            </a>
          </div>
        </div>
      </div>

      {/* Divider */}
      <div style={{ maxWidth: 900, margin: '0 auto', height: 1, background: 'rgba(13,13,13,0.08)' }} />

      {/* Bottom bar */}
      <div style={{ maxWidth: 900, margin: '0 auto', padding: '18px 48px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 20, flexWrap: 'wrap' }}>
        <div style={{ fontSize: 9.5, fontWeight: 300, color: 'rgba(13,13,13,0.26)', letterSpacing: '0.05em' }}>
          © 2025 <span style={{ color: 'rgba(255,45,123,0.4)' }}>Activated Frequency Marketing</span>. All rights reserved.
        </div>
        <div style={{ display: 'flex', gap: 18 }}>
          {['Privacy Policy', 'Terms'].map(link => (
            <a key={link} href="#" style={{ fontSize: 9.5, fontWeight: 300, color: 'rgba(13,13,13,0.22)', textDecoration: 'none' }}>{link}</a>
          ))}
        </div>
        <div style={{ fontSize: 9.5, fontWeight: 300, color: 'rgba(13,13,13,0.18)', display: 'flex', alignItems: 'center', gap: 5 }}>
          <div style={{ width: 4, height: 4, borderRadius: '50%', background: '#FF2D7B', opacity: 0.35, animation: 'pulse 2s ease-in-out infinite' }} />
          The growth partner who stays.
        </div>
      </div>
    </footer>
  )
}