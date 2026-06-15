import { useState, useEffect, useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const CYCLING_WORDS = ['and actually caring.', 'and here to stay.', 'and invested in you.', 'and treating it like ours.']

function PulseDot() {
  return (
    <span style={{
      display: 'inline-block',
      width: 5, height: 5,
      borderRadius: '50%',
      background: 'var(--pink)',
      marginRight: 8,
      animation: 'pulse 2s ease-in-out infinite',
      verticalAlign: 'middle',
    }} />
  )
}

function StatNumber({ value, suffix, label }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })

  useEffect(() => {
    if (!inView) return
    let start = 0
    const end = parseFloat(value)
    const duration = 1800
    const step = end / (duration / 16)
    const timer = setInterval(() => {
      start += step
      if (start >= end) {
        setCount(end)
        clearInterval(timer)
      } else {
        setCount(parseFloat(start.toFixed(1)))
      }
    }, 16)
    return () => clearInterval(timer)
  }, [inView, value])

  return (
    <div ref={ref}>
      <div style={{
        fontFamily: 'var(--serif)',
        fontSize: '2.2rem',
        fontWeight: 300,
        color: 'var(--offwhite)',
        lineHeight: 1,
        marginBottom: 4,
      }}>
        {String(value).includes('.') ? count.toFixed(1) : Math.floor(count)}
        <sup style={{ fontSize: '0.85rem', color: 'var(--pink)' }}>{suffix}</sup>
      </div>
      <div style={{
        fontSize: 9,
        fontWeight: 500,
        letterSpacing: '0.13em',
        textTransform: 'uppercase',
        color: 'rgba(245,240,235,0.26)',
        lineHeight: 1.5,
        whiteSpace: 'pre-line',
      }}>{label}</div>
    </div>
  )
}

export default function Hero() {
  const [wordIndex, setWordIndex] = useState(0)
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const interval = setInterval(() => {
      setVisible(false)
      setTimeout(() => {
        setWordIndex(i => (i + 1) % CYCLING_WORDS.length)
        setVisible(true)
      }, 300)
    }, 2800)
    return () => clearInterval(interval)
  }, [])

  return (
    <section style={{
      background: 'var(--dark)',
      padding: '140px 48px 88px',
      position: 'relative',
      overflow: 'hidden',
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
    }}>
      {/* Grain */}
      <div style={{
        position: 'absolute', inset: 0, opacity: 0.035,
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
        backgroundSize: '180px',
        pointerEvents: 'none', zIndex: 0,
      }} />
      {/* Grid */}
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: 'linear-gradient(rgba(245,240,235,0.022) 1px, transparent 1px), linear-gradient(90deg, rgba(245,240,235,0.022) 1px, transparent 1px)',
        backgroundSize: '64px 64px',
        pointerEvents: 'none', zIndex: 0,
      }} />
      {/* Glows */}
      <div style={{
        position: 'absolute', width: 500, height: 500, borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(255,45,123,0.07) 0%, transparent 65%)',
        top: -180, right: -80, pointerEvents: 'none', zIndex: 0,
      }} />
      <div style={{
        position: 'absolute', width: 300, height: 300, borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(255,45,123,0.04) 0%, transparent 70%)',
        bottom: -60, left: 60, pointerEvents: 'none', zIndex: 0,
      }} />

      <div style={{
        position: 'relative', zIndex: 10,
        maxWidth: 900, margin: '0 auto', width: '100%',
        display: 'grid',
        gridTemplateColumns: '1fr 360px',
        gap: 40,
        alignItems: 'center',
      }}>
        {/* Left */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 10,
            marginBottom: 24,
          }}>
            <div style={{ width: 24, height: 1, background: 'var(--pink)', opacity: 0.7 }} />
            <div style={{
              fontSize: 10, fontWeight: 500, letterSpacing: '0.2em',
              textTransform: 'uppercase', color: 'rgba(255,45,123,0.7)',
            }}>Boutique growth partner · Female-founded brands</div>
          </div>

          <h1 style={{
            fontFamily: 'var(--serif)',
            fontSize: 'clamp(2.4rem, 4.5vw, 3.6rem)',
            fontWeight: 300,
            lineHeight: 1.1,
            color: '#F5F0EB',
            letterSpacing: '-0.01em',
            marginBottom: 10,
          }}>
            Your last agency charged you to learn.<br />
            We show up already knowing —<br />
            <span style={{
              color: 'var(--pink)',
              fontWeight: 400,
              opacity: visible ? 1 : 0,
              transition: 'opacity 0.3s ease',
              display: 'inline-block',
            }}>
              {CYCLING_WORDS[wordIndex]}
            </span>
          </h1>

          <p style={{
            fontFamily: 'var(--serif)',
            fontSize: 'clamp(1.4rem, 2.5vw, 1.9rem)',
            fontWeight: 300,
            fontStyle: 'italic',
            color: 'rgba(245,240,235,0.28)',
            marginBottom: 26,
            lineHeight: 1.4,
          }}>
            Performance that compounds. A partner that stays.
          </p>

          <p style={{
            fontSize: 13,
            fontWeight: 300,
            lineHeight: 1.85,
            color: 'rgba(245,240,235,0.44)',
            maxWidth: 430,
            marginBottom: 30,
          }}>
            AFM is the growth partner female founders with{' '}
            <strong style={{ color: 'rgba(245,240,235,0.75)', fontWeight: 400 }}>$1M–$15M brands</strong>
            {' '}turn to when they're done paying for promises. We embed into your business, treat your budget like it's ours, and build the kind of compounding returns that only come from someone{' '}
            <strong style={{ color: 'rgba(245,240,235,0.75)', fontWeight: 400 }}>genuinely invested in where you're going</strong>
            {' '}— not just this month's ROAS.
          </p>

          <div style={{ display: 'flex', alignItems: 'center', gap: 18, flexWrap: 'wrap' }}>
            <a href="#booking" style={{
              display: 'inline-flex', alignItems: 'center', gap: 8,
              background: 'var(--pink)', color: '#fff',
              fontSize: 11, fontWeight: 500,
              letterSpacing: '0.14em', textTransform: 'uppercase',
              padding: '13px 24px', borderRadius: 2,
              textDecoration: 'none', fontFamily: 'var(--sans)',
              transition: 'opacity 0.2s',
            }}
            onMouseEnter={e => e.currentTarget.style.opacity = '0.88'}
            onMouseLeave={e => e.currentTarget.style.opacity = '1'}
            >
              Book a Strategy Call →
            </a>
            <a href="#work" style={{
              fontSize: 11, fontWeight: 400,
              letterSpacing: '0.12em', textTransform: 'uppercase',
              color: 'rgba(245,240,235,0.32)',
              textDecoration: 'none',
              borderBottom: '1px solid rgba(245,240,235,0.1)',
              paddingBottom: 2,
              fontFamily: 'var(--sans)',
            }}>
              See how we work
            </a>
          </div>

          <p style={{
            fontSize: 10, fontWeight: 300,
            color: 'rgba(245,240,235,0.2)',
            fontStyle: 'italic',
            marginTop: 10,
          }}>
            No pitch. No pressure. Just clarity.
          </p>
        </motion.div>

        {/* Right — Stats */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
        >
          <div style={{
            background: 'rgba(245,240,235,0.025)',
            border: '1px solid rgba(245,240,235,0.07)',
            borderTop: '2px solid rgba(255,45,123,0.4)',
            borderRadius: 3,
            padding: 24,
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 22,
          }}>
            <StatNumber value="3.2" suffix="×" label={`Average ROAS\nimprovement`} />
            <StatNumber value="32" suffix="%" label={`Average CPA\nreduction`} />
            <StatNumber value="7" suffix="yr" label={`Longest client\nrelationship`} />
            <StatNumber value="20" suffix="+" label={`Women-founded\nbrands served`} />
          </div>

          <div style={{
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            gap: 7, marginTop: 14,
            fontSize: 9, fontWeight: 500,
            letterSpacing: '0.14em', textTransform: 'uppercase',
            color: 'rgba(255,45,123,0.45)',
            border: '1px solid rgba(255,45,123,0.14)',
            padding: '6px 10px', borderRadius: 2,
          }}>
            <PulseDot />
            Currently accepting new clients
          </div>
        </motion.div>
      </div>
    </section>
  )
}