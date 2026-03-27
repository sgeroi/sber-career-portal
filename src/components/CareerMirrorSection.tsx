'use client'

import { useState, useRef, useEffect } from 'react'
import CareerMirror from './CareerMirror'

export default function CareerMirrorSection() {
  const [isOpen, setIsOpen] = useState(false)
  const sectionRef = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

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
      { threshold: 0.15 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <section
        id="mirror"
        ref={sectionRef}
        className="relative py-24 md:py-32 px-6 md:px-20 overflow-hidden"
      >
        {/* Subtle radial glow */}
        <div className="absolute inset-0 pointer-events-none" style={{
          background: 'radial-gradient(ellipse 50% 50% at 50% 50%, rgba(170,255,62,0.04) 0%, transparent 70%)'
        }} />

        <div
          className="relative z-10 max-w-4xl mx-auto text-center transition-all duration-1000 ease-out"
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? 'translateY(0)' : 'translateY(40px)',
          }}
        >
          {/* Mirror icon */}
          <div className="text-6xl mb-6">🪞</div>

          <h2 className="font-display text-[clamp(28px,4vw,48px)] font-black leading-tight text-white tracking-tight mb-5">
            Кем ты станешь через <span className="text-lime">5 лет</span>?
          </h2>

          <p className="text-lg text-muted2 max-w-[560px] mx-auto leading-relaxed mb-10">
            AI проанализирует 50 000+ карьерных траекторий и покажет твой персональный путь в Сбере.
          </p>

          {/* Decorative timeline preview */}
          <div className="flex items-center justify-center gap-4 md:gap-8 mb-12">
            {['1 год', '3 года', '5 лет'].map((label, i) => (
              <div key={label} className="flex items-center gap-4 md:gap-8">
                <div className="flex flex-col items-center gap-2">
                  <div
                    className="w-10 h-10 md:w-12 md:h-12 rounded-full border-2 border-lime/30 flex items-center justify-center transition-all duration-700"
                    style={{
                      opacity: visible ? 1 : 0,
                      transform: visible ? 'scale(1)' : 'scale(0.5)',
                      transitionDelay: `${i * 200 + 400}ms`,
                    }}
                  >
                    <div className="w-3 h-3 rounded-full bg-lime/60" />
                  </div>
                  <span className="text-xs text-muted font-medium">{label}</span>
                </div>
                {i < 2 && (
                  <div
                    className="w-12 md:w-20 h-px bg-gradient-to-r from-lime/30 to-lime/10 transition-all duration-700"
                    style={{
                      opacity: visible ? 1 : 0,
                      transitionDelay: `${i * 200 + 600}ms`,
                    }}
                  />
                )}
              </div>
            ))}
          </div>

          {/* CTA */}
          <button
            onClick={() => setIsOpen(true)}
            className="group relative inline-flex items-center gap-3 bg-lime text-bg font-bold text-base px-8 py-4 rounded-full hover:brightness-110 transition-all cursor-pointer"
          >
            <span className="absolute inset-0 rounded-full bg-lime/10 blur-xl" />
            <span className="relative">Узнать свой путь</span>
          </button>
        </div>
      </section>

      <CareerMirror isOpen={isOpen} onClose={() => setIsOpen(false)} />
    </>
  )
}
