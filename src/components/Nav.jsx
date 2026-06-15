import { useState, useEffect } from 'react'

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav style={{
      position: 'fixed',
      top: 0, left: 0, right: 0,
      zIndex: 100,
      padding: '20px 48px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      background: scrolled ? 'rgba(13,13,13,0.95)' : 'rgba(13,13,13,0.8)',
      backdropFilter: 'blur(12px)',
      WebkitBackdropFilter: 'blur(12px)',
      borderBottom: '1px solid rgba(245,240,235,0.05)',
      transition: 'background 0.3s ease',
    }}>
      <div style={{
        fontSize: 11,
        fontWeight: 500,
        letterSpacing: '0.22em',
        textTransform: 'uppercase',
        color: 'rgba(245,240,235,0.88)',
        fontFamily: 'var(--sans)',
      }}>
        <span style={{ color: 'var(--pink)', marginRight: 6 }}>AFM</span>
        Activated Frequency Marketing
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 28 }}>
        {['Services', 'Work', 'About'].map(link => (
          <a key={link} href={`#${link.toLowerCase()}`} style={{
            fontSize: 12,
            fontWeight: 400,
            letterSpacing: '0.06em',
            color: 'rgba(245,240,235,0.38)',
            textDecoration: 'none',
            fontFamily: 'var(--sans)',
            transition: 'color 0.2s',
          }}
          onMouseEnter={e => e.target.style.color = 'rgba(245,240,235,0.7)'}
          onMouseLeave={e => e.target.style.color = 'rgba(245,240,235,0.38)'}
          >
            {link}
          </a>
        ))}
        <a href="https://calendar.app.google/eeAxU2zws2nWRrxa7" target="_blank" rel="noreferrer" style={{
          fontSize: 11,
          fontWeight: 500,
          letterSpacing: '0.12em',
          textTransform: 'uppercase',
          color: 'var(--pink)',
          border: '1px solid rgba(255,45,123,0.3)',
          padding: '8px 18px',
          borderRadius: 2,
          textDecoration: 'none',
          background: 'rgba(255,45,123,0.06)',
          fontFamily: 'var(--sans)',
          transition: 'background 0.2s',
        }}
        onMouseEnter={e => e.target.style.background = 'rgba(255,45,123,0.12)'}
        onMouseLeave={e => e.target.style.background = 'rgba(255,45,123,0.06)'}
        >
          Book a Call
        </a>
      </div>
    </nav>
  )
}