import { useState, useEffect } from 'react'

const QUOTES = [
  {
    text: "Yvan doesn't feel like an agency. He feels like the smartest person on my team — who happens to run our ads.",
    attr: "Founder, Skincare Brand",
    detail: "Client for 4+ years"
  },
  {
    text: "I've worked with three agencies. None of them could tell me why something worked. Yvan shows his work every single week.",
    attr: "Co-founder, Wellness Brand",
    detail: "Client for 2+ years"
  },
  {
    text: "Some clients leave for bigger agencies. I almost did. I came back. Same results, higher cost, less care — that's what I found.",
    attr: "Founder, Fashion Label",
    detail: "Returned client"
  },
]

export default function CredibilityBar() {
  const [index, setIndex] = useState(0)
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const interval = setInterval(() => {
      setVisible(false)
      setTimeout(() => {
        setIndex(i => (i + 1) % QUOTES.length)
        setVisible(true)
      }, 400)
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  const q = QUOTES[index]

  return (
    <div style={{
      background: 'var(--offwhite)',
      borderTop: '1px solid rgba(13,13,13,0.07)',
      borderBottom: '1px solid rgba(13,13,13,0.07)',
    }}>
      {/* Top row */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '18px 48px',
        borderBottom: '1px solid rgba(13,13,13,0.06)',
        gap: 20,
        flexWrap: 'wrap',
      }}>
        <div style={{
          fontSize: 9, fontWeight: 500,
          letterSpacing: '0.2em', textTransform: 'uppercase',
          color: 'rgba(13,13,13,0.3)', whiteSpace: 'nowrap', flexShrink: 0,
        }}>
          Trusted by brands in
        </div>

        <div style={{ width: 1, height: 24, background: 'rgba(13,13,13,0.1)', flexShrink: 0 }} />

        <div style={{
          display: 'flex', alignItems: 'center',
          gap: 20, flex: 1, justifyContent: 'center', flexWrap: 'wrap',
        }}>
          {['Beauty', 'Fashion', 'Wellness', 'Home & Living', 'DTC & Subscription'].map((item, i, arr) => (
            <div key={item} style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
              <span style={{
                fontSize: 11, fontWeight: 500,
                letterSpacing: '0.1em',
                color: 'rgba(13,13,13,0.26)',
              }}>{item}</span>
              {i < arr.length - 1 && (
                <div style={{
                  width: 3, height: 3, borderRadius: '50%',
                  background: 'rgba(13,13,13,0.12)',
                }} />
              )}
            </div>
          ))}
        </div>

        <div style={{ width: 1, height: 24, background: 'rgba(13,13,13,0.1)', flexShrink: 0 }} />

        <div style={{ display: 'flex', gap: 6, flexShrink: 0 }}>
          {['Meta', 'Google', 'TikTok'].map(p => (
            <div key={p} style={{
              fontSize: 9, fontWeight: 500,
              letterSpacing: '0.12em', textTransform: 'uppercase',
              color: 'rgba(13,13,13,0.32)',
              border: '1px solid rgba(13,13,13,0.1)',
              padding: '4px 9px', borderRadius: 2,
            }}>{p}</div>
          ))}
        </div>
      </div>

      {/* Quote strip */}
      <div style={{
        padding: '16px 48px 20px',
        display: 'flex', alignItems: 'flex-start', gap: 12,
      }}>
        <div style={{
          fontFamily: 'var(--serif)',
          fontSize: '2.5rem', fontWeight: 300,
          color: 'var(--pink)', opacity: 0.4,
          lineHeight: 0.7, flexShrink: 0, marginTop: 4,
        }}>"</div>
        <div style={{ flex: 1 }}>
          <div style={{
            fontFamily: 'var(--serif)',
            fontSize: '0.98rem', fontStyle: 'italic',
            color: 'rgba(13,13,13,0.52)', lineHeight: 1.6,
            opacity: visible ? 1 : 0,
            transition: 'opacity 0.4s ease',
          }}>
            {q.text}
          </div>
          <div style={{
            fontSize: 9, fontWeight: 500,
            letterSpacing: '0.14em', textTransform: 'uppercase',
            color: 'rgba(13,13,13,0.28)', marginTop: 7,
            opacity: visible ? 1 : 0,
            transition: 'opacity 0.4s ease',
          }}>
            — <span style={{ color: 'rgba(255,45,123,0.55)' }}>{q.attr}</span> · {q.detail}
          </div>
        </div>
      </div>
    </div>
  )
}