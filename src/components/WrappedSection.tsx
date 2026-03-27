'use client'

import { useRef, useState, useEffect } from 'react'

const traits = ['Системное мышление', 'Амбиция', 'Data-driven', 'Креативность', 'Лидерство']

const trajectories = [
  { name: 'Алексей К.', path: 'Junior → Director, 4 года', color: '#aaff3e' },
  { name: 'Мария С.', path: 'Стажёр → Team Lead, 3 года', color: '#21A038' },
  { name: 'Дмитрий В.', path: 'Аналитик → VP, 5 лет', color: '#8b5cf6' },
]

const stats = [
  { value: '12 минут', label: 'на сайте' },
  { value: '3 мира', label: 'команд изучено' },
  { value: '✓', label: 'AI-диалог пройден' },
]

export default function WrappedSection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)
  const [revealed, setRevealed] = useState(false)

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.1 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const handleShare = (platform: 'telegram' | 'linkedin') => {
    const text = encodeURIComponent('Мой Сбер Wrapped — персональный карьерный инсайт!')
    const url = encodeURIComponent(window.location.href)
    if (platform === 'telegram') {
      window.open(`https://t.me/share/url?url=${url}&text=${text}`, '_blank')
    } else {
      window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${url}`, '_blank')
    }
  }

  return (
    <section
      ref={sectionRef}
      className="relative py-24 md:py-32 px-6 md:px-20 overflow-hidden"
    >
      <style>{`
        @keyframes borderRotate {
          0% { --angle: 0deg; }
          100% { --angle: 360deg; }
        }
        @property --angle {
          syntax: '<angle>';
          initial-value: 0deg;
          inherits: false;
        }
        .wrapped-card-border {
          position: relative;
          border-radius: 20px;
          overflow: hidden;
        }
        .wrapped-card-border::before {
          content: '';
          position: absolute;
          inset: 0;
          border-radius: 20px;
          padding: 2px;
          background: conic-gradient(from var(--angle), #aaff3e, #21A038, #8b5cf6, #aaff3e);
          mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
          mask-composite: exclude;
          animation: borderRotate 4s linear infinite;
          pointer-events: none;
          z-index: 1;
        }
        .wrapped-reveal {
          animation: wrappedReveal 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        @keyframes wrappedReveal {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }
        .wrapped-locked-content {
          filter: blur(8px);
          user-select: none;
          pointer-events: none;
        }
        .wrapped-lock-overlay {
          position: absolute;
          inset: 0;
          z-index: 10;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          background: linear-gradient(
            180deg,
            rgba(10, 12, 16, 0.3) 0%,
            rgba(10, 12, 16, 0.85) 60%,
            rgba(10, 12, 16, 0.95) 100%
          );
          border-radius: 20px;
        }
      `}</style>

      <div
        className="relative z-10 max-w-4xl mx-auto transition-all duration-1000 ease-out"
        style={{
          opacity: visible ? 1 : 0,
          transform: visible ? 'translateY(0)' : 'translateY(40px)',
        }}
      >
        {/* Section header */}
        <div className="text-center mb-12">
          <h2 className="font-display text-[clamp(28px,4vw,48px)] font-black leading-tight text-white tracking-tight mb-4">
            Твой Сбер <span className="text-lime">Wrapped</span>
          </h2>
          <p className="text-base md:text-lg text-muted2 max-w-xl mx-auto">
            Персональная страница-инсайт на основе твоего пути по порталу
          </p>
        </div>

        {/* Wrapped card */}
        <div
          className={`wrapped-card-border ${revealed ? 'wrapped-reveal' : ''}`}
        >
          <div className="bg-gradient-to-br from-bg2 to-bg3 rounded-[20px] p-8 md:p-12 relative">
            {/* Lock overlay — shown when not revealed */}
            {!revealed && (
              <div className="wrapped-lock-overlay">
                <div className="text-5xl mb-4">🔒</div>
                <h3 className="font-display text-xl md:text-2xl font-bold text-white mb-2 text-center px-4">
                  Твой персональный инсайт готов
                </h3>
                <p className="text-sm text-muted2 mb-8 text-center px-4 max-w-sm">
                  Нажми кнопку ниже, чтобы увидеть свой Wrapped
                </p>
                <button
                  onClick={() => setRevealed(true)}
                  className="inline-flex items-center gap-3 bg-lime text-bg font-bold text-base px-10 py-4 rounded-full hover:bg-lime/90 hover:scale-105 transition-all cursor-pointer font-display"
                >
                  Получить свой Wrapped
                </button>
              </div>
            )}

            {/* Content — blurred when locked, visible when revealed */}
            <div className={!revealed ? 'wrapped-locked-content' : ''}>
              {/* Profile summary */}
              <div className="text-center mb-8">
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-lime/20 to-green/20 border border-lime/30 flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl">🧠</span>
                </div>
                <h3 className="font-display text-2xl md:text-3xl font-bold text-white mb-2">
                  Ты — аналитик-визионер
                </h3>
              </div>

              {/* Trait tags */}
              <div className="flex flex-wrap justify-center gap-2 mb-10">
                {traits.map((trait) => (
                  <span
                    key={trait}
                    className="px-4 py-1.5 rounded-full text-sm font-semibold bg-lime/10 text-lime border border-lime/20"
                  >
                    {trait}
                  </span>
                ))}
              </div>

              {/* Insight text */}
              <p className="text-center text-muted2 text-[15px] md:text-base leading-relaxed max-w-lg mx-auto mb-8">
                Ты похож на людей, которые в 2021 году делали то, что ты делаешь сейчас — и вот что с ними стало:
              </p>

              {/* Trajectory cards */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
                {trajectories.map((t) => (
                  <div
                    key={t.name}
                    className="bg-bg/60 border border-border rounded-xl p-4 flex items-center gap-3"
                  >
                    <div
                      className="w-10 h-10 rounded-full shrink-0 flex items-center justify-center text-sm font-bold text-bg"
                      style={{ backgroundColor: t.color }}
                    >
                      {t.name[0]}
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-text">{t.name}</div>
                      <div className="text-xs text-muted2">{t.path}</div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-4 mb-10">
                {stats.map((s) => (
                  <div
                    key={s.label}
                    className="text-center bg-bg/40 border border-border rounded-xl py-4 px-2"
                  >
                    <div className="text-xl md:text-2xl font-bold text-lime mb-1">{s.value}</div>
                    <div className="text-xs text-muted2">{s.label}</div>
                  </div>
                ))}
              </div>

              {/* Share buttons */}
              <div className="flex flex-wrap justify-center gap-3">
                <button
                  onClick={() => handleShare('telegram')}
                  className="inline-flex items-center gap-2 bg-[#229ED9]/15 border border-[#229ED9]/30 text-[#229ED9] font-semibold text-sm px-5 py-2.5 rounded-full hover:bg-[#229ED9]/25 transition-all cursor-pointer"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
                  </svg>
                  Поделиться в Telegram
                </button>
                <button
                  onClick={() => handleShare('linkedin')}
                  className="inline-flex items-center gap-2 bg-[#0A66C2]/15 border border-[#0A66C2]/30 text-[#0A66C2] font-semibold text-sm px-5 py-2.5 rounded-full hover:bg-[#0A66C2]/25 transition-all cursor-pointer"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                  Поделиться в LinkedIn
                </button>
                <button
                  onClick={() => alert('В разработке')}
                  className="inline-flex items-center gap-2 bg-bg3 border border-border text-muted2 font-semibold text-sm px-5 py-2.5 rounded-full hover:border-lime/30 hover:text-text transition-all cursor-pointer"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" strokeLinecap="round" strokeLinejoin="round" />
                    <polyline points="7 10 12 15 17 10" strokeLinecap="round" strokeLinejoin="round" />
                    <line x1="12" y1="15" x2="12" y2="3" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  Скачать PDF
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
