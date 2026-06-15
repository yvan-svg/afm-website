import { motion } from 'framer-motion'

const CARDS = [
  {
    num: '01',
    title: "You're acquiring customers you can't afford",
    body: "The math doesn't work and you know it. $40 in, $35 back. Your agency calls it a learning phase. You call it what it is: your runway, disappearing.",
    quote: '"We kept being told it needs more time. Six months later, nothing had changed."',
    icon: (<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>),
  },
  {
    num: '02',
    title: "The reports look great. The bank account doesn't.",
    body: "Blended ROAS is where accountability goes to die. If the numbers in your dashboard don't match the numbers in your business, someone is managing your perception instead of your growth.",
    quote: '"The numbers in their reports never matched what I was actually seeing."',
    icon: (<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="23 18 13.5 8.5 8.5 13.5 1 6"/><polyline points="17 18 23 18 23 12"/></svg>),
  },
  {
    num: '03',
    title: "You have traffic. You don't have sales.",
    body: "The clicks are there. The conversions aren't. And every week your agency talks about the funnel instead of fixing it. You're not a funnel problem. You're a partner problem.",
    quote: '"We had our best click-through month ever and our worst revenue month ever."',
    icon: (<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M3 3l7.07 16.97 2.51-7.39 7.39-2.51L3 3z"/></svg>),
  },
  {
    num: '04',
    title: "You became the account manager for the account manager.",
    body: "You're chasing updates, writing the briefs, explaining your brand for the fourth time. You hired an agency so you could focus on your business. Instead you're running theirs.",
    quote: '"I had to chase them for two weeks just to get an answer on why our CPA doubled."',
    icon: (<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><line x1="18" y1="8" x2="23" y2="13"/><line x1="23" y1="8" x2="18" y2="13"/></svg>),
  },
]

export default function Problem() {
  return (
    <section style={{
      background: 'var(--dark)',
      padding: '88px 48px 96px',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Grain */}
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
        position: 'absolute', width: 400, height: 400, borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(255,45,123,0.05) 0%, transparent 65%)',
        top: -100, left: -80, pointerEvents: 'none', zIndex: 0,
      }} />

      <div style={{ position: 'relative', zIndex: 10, maxWidth: 900, margin: '0 auto' }}>

        {/* Eyebrow */}
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
          <div style={{ width: 24, height: 1, background: 'var(--pink)', opacity: 0.7 }} />
          <div style={{ fontSize: 10, fontWeight: 500, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'rgba(255,45,123,0.7)' }}>
            Does this sound familiar?
          </div>
        </div>

        {/* Headline */}
        <h2 style={{
          fontFamily: 'var(--serif)',
          fontSize: 'clamp(2rem, 3.8vw, 2.9rem)',
          fontWeight: 300, lineHeight: 1.1,
          color: '#F5F0EB', marginBottom: 10,
        }}>
          You're scaling fast. You're doing everything right.<br />
          <em style={{ color: 'rgba(245,240,235,0.32)' }}>So why does it still feel like you're doing it alone?</em>
        </h2>

        {/* Sub */}
        <p style={{
          fontSize: 13, fontWeight: 300, lineHeight: 1.8,
          color: 'rgba(245,240,235,0.38)', maxWidth: 500, marginBottom: 44,
        }}>
          You hired them to take things off your plate. Instead you're managing them, chasing reports, and still not seeing the numbers move.{' '}
          <strong style={{ color: 'rgba(245,240,235,0.65)', fontWeight: 400 }}>That's not growth. That's overhead with a logo on it.</strong>
        </p>

        {/* Cards */}
        <div style={{
          display: 'grid', gridTemplateColumns: '1fr 1fr',
          gap: 2, background: 'rgba(245,240,235,0.03)',
        }}>
          {CARDS.map((card, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              style={{
                background: '#111111',
                padding: 28,
                position: 'relative',
                cursor: 'default',
              }}
            >
              <div style={{
                fontFamily: 'var(--serif)',
                fontSize: '3rem', fontWeight: 300,
                color: 'rgba(245,240,235,0.04)',
                position: 'absolute', top: 18, right: 22,
                userSelect: 'none', lineHeight: 1,
              }}>{card.num}</div>

              <div style={{ color: 'rgba(255,45,123,0.5)', marginBottom: 14 }}>
                {card.icon}
              </div>

              <div style={{
                width: 18, height: 1,
                background: 'var(--pink)', opacity: 0.35,
                marginBottom: 12,
              }} />

              <h3 style={{
                fontFamily: 'var(--serif)',
                fontSize: '1.2rem', fontWeight: 400,
                color: '#F5F0EB', marginBottom: 10,
                paddingRight: 32, lineHeight: 1.25,
              }}>{card.title}</h3>

              <p style={{
                fontSize: 12, fontWeight: 300,
                lineHeight: 1.75, color: 'rgba(245,240,235,0.35)',
              }}>{card.body}</p>

              <div style={{
                marginTop: 14, paddingTop: 12,
                borderTop: '1px solid rgba(245,240,235,0.05)',
                fontFamily: 'var(--serif)',
                fontSize: '0.88rem', fontStyle: 'italic',
                color: 'rgba(245,240,235,0.2)',
              }}>{card.quote}</div>
            </motion.div>
          ))}
        </div>

        {/* Bottom */}
        <div style={{
          marginTop: 40, display: 'flex',
          alignItems: 'center', justifyContent: 'space-between',
          paddingTop: 28, borderTop: '1px solid rgba(245,240,235,0.06)',
          gap: 32, flexWrap: 'wrap',
        }}>
          <p style={{
            fontFamily: 'var(--serif)',
            fontSize: 'clamp(1.2rem, 2.2vw, 1.7rem)',
            fontWeight: 300, fontStyle: 'italic',
            color: 'rgba(245,240,235,0.45)', lineHeight: 1.35,
          }}>
            This isn't what scaling is supposed to feel like.<br />
            <span style={{ color: '#F5F0EB', fontStyle: 'normal', fontWeight: 400 }}>
              And it doesn't have to.
            </span>
          </p>
          <a href="#booking" style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            background: 'var(--pink)', color: '#fff',
            fontSize: 11, fontWeight: 500,
            letterSpacing: '0.14em', textTransform: 'uppercase',
            padding: '13px 24px', borderRadius: 2,
            textDecoration: 'none', fontFamily: 'var(--sans)',
            whiteSpace: 'nowrap', flexShrink: 0,
          }}>
            See what right looks like →
          </a>
        </div>
      </div>
    </section>
  )
}