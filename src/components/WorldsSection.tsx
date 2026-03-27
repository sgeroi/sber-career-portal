'use client'

import { useEffect, useRef, useState } from 'react'
import AIDialogTrigger from './AIDialogTrigger'

const worlds = [
  {
    name: 'AI Research & GigaChat',
    color: '#8b5cf6',
    icon: '🤖',
    challenge: 'Reasoning на уровне GPT-o1',
    people: '120 ML-инженеров',
    achievement: 'GigaChat — 10M пользователей',
    position: 'Senior ML Engineer',
    tags: ['LLM', 'Inference', 'RLHF'],
  },
  {
    name: 'Платёжные инновации',
    color: '#f59e0b',
    icon: '💳',
    challenge: '100M+ транзакций в сутки без сбоев',
    people: '200 инженеров',
    achievement: 'СберПэй — #1 в России',
    position: 'Backend Engineer (Payments)',
    tags: ['Fintech', 'P2P', 'Open Banking'],
  },
  {
    name: 'Risk & Fraud Prevention',
    color: '#ef4444',
    icon: '🛡️',
    challenge: 'Остановить мошенника за 30мс',
    people: '80 data scientists',
    achievement: 'Сэкономили клиентам 300 млрд ₽',
    position: 'Data Scientist (Anti-fraud)',
    tags: ['Anti-fraud', 'Real-time ML'],
  },
  {
    name: 'SberCloud Infrastructure',
    color: '#38bdf8',
    icon: '☁️',
    challenge: 'Uptime 99.99% для 170M пользователей',
    people: '150 SRE-инженеров',
    achievement: 'Top-3 облако в РФ',
    position: 'SRE / DevOps Engineer',
    tags: ['Kubernetes', 'SRE', 'FinOps'],
  },
  {
    name: 'Customer Experience & UX',
    color: '#4ade80',
    icon: '✨',
    challenge: 'Дизайн для 100M пользователей',
    people: '60 дизайнеров',
    achievement: 'NPS мобильного банка +40 за год',
    position: 'Senior Product Designer',
    tags: ['UX Research', 'Design System'],
  },
  {
    name: 'Кибербезопасность',
    color: '#fb923c',
    icon: '🔐',
    challenge: 'Защитить финансовую инфраструктуру страны',
    people: '100 безопасников',
    achievement: '0 критических инцидентов за 2 года',
    position: 'Pentester / Red Team Lead',
    tags: ['Red Team', 'SOC', 'Threat Intel'],
  },
  {
    name: 'Мобильный банк',
    color: '#818cf8',
    icon: '📱',
    challenge: 'Приложение #1 по DAU в России',
    people: '300 разработчиков',
    achievement: '70M MAU · 4.8 в App Store',
    position: 'iOS/Android Developer',
    tags: ['iOS', 'Android', 'React Native'],
  },
  {
    name: 'HR Tech & Automation',
    color: '#2dd4bf',
    icon: '🚀',
    challenge: 'AI-рекрутинг для 300K+ сотрудников',
    people: '40 инженеров',
    achievement: 'Этот портал — наш продукт',
    position: 'Fullstack Developer (AI)',
    tags: ['HR AI', 'CareerGraph', 'People Analytics'],
  },
]

export default function WorldsSection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768)
    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  useEffect(() => {
    if (isMobile) return

    let ctx: ReturnType<typeof import('gsap')['default']['context']> | null = null

    const initGSAP = async () => {
      const gsapModule = await import('gsap')
      const scrollTriggerModule = await import('gsap/ScrollTrigger')
      const gsap = gsapModule.default
      const ScrollTrigger = scrollTriggerModule.ScrollTrigger

      gsap.registerPlugin(ScrollTrigger)

      if (!sectionRef.current || !trackRef.current) return

      ctx = gsap.context(() => {
        const track = trackRef.current!
        const cards = track.querySelectorAll<HTMLElement>('.world-card')
        const totalCards = cards.length
        const cardWidth = window.innerWidth * 0.8
        const gap = 24
        const totalScroll = (cardWidth + gap) * (totalCards - 1)

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: `+=${totalScroll + window.innerHeight}`,
            pin: true,
            scrub: 1,
            anticipatePin: 1,
            onUpdate: (self) => {
              const progress = self.progress
              const idx = Math.round(progress * (totalCards - 1))
              setActiveIndex(idx)
            },
          },
        })

        tl.to(track, {
          x: -totalScroll,
          ease: 'none',
        })

        cards.forEach((card, i) => {
          const inner = card.querySelector('.card-inner')
          const icon = card.querySelector('.card-icon')
          const details = card.querySelectorAll('.card-detail')

          gsap.fromTo(
            icon,
            { scale: 0, rotation: -180 },
            {
              scale: 1,
              rotation: 0,
              duration: 0.5,
              ease: 'back.out(1.7)',
              scrollTrigger: {
                trigger: sectionRef.current,
                start: `top+=${i * (cardWidth + gap) * 0.7} top`,
                end: `top+=${i * (cardWidth + gap) * 0.7 + 200} top`,
                scrub: 1,
              },
            }
          )

          gsap.fromTo(
            details,
            { opacity: 0, y: 30 },
            {
              opacity: 1,
              y: 0,
              stagger: 0.05,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: sectionRef.current,
                start: `top+=${i * (cardWidth + gap) * 0.7 + 100} top`,
                end: `top+=${i * (cardWidth + gap) * 0.7 + 500} top`,
                scrub: 1,
              },
            }
          )

          gsap.fromTo(
            inner,
            { boxShadow: '0 0 0px rgba(0,0,0,0)' },
            {
              boxShadow: `0 0 60px ${worlds[i].color}33, 0 0 120px ${worlds[i].color}11`,
              scrollTrigger: {
                trigger: sectionRef.current,
                start: `top+=${i * (cardWidth + gap) * 0.7} top`,
                end: `top+=${(i + 0.5) * (cardWidth + gap) * 0.7} top`,
                scrub: 1,
              },
            }
          )
        })
      }, sectionRef)
    }

    initGSAP()

    return () => {
      if (ctx) ctx.revert()
    }
  }, [isMobile])

  // World background color morphing
  const bgLayerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!bgLayerRef.current) return
    const color = worlds[activeIndex]?.color || worlds[0].color
    bgLayerRef.current.style.setProperty('--world-bg', color)
  }, [activeIndex])

  return (
    <section id="worlds" ref={sectionRef} className="relative">
      {/* Background color morph layer */}
      <div
        ref={bgLayerRef}
        className="absolute inset-0 pointer-events-none transition-all duration-700 ease-out"
        style={{
          background: 'radial-gradient(ellipse at center, var(--world-bg, #8b5cf6) 0%, transparent 60%)',
          opacity: 0.08,
          ['--world-bg' as string]: worlds[0].color,
        }}
      />

      {/* Header */}
      <div className="px-6 md:px-20 pt-20 pb-8">
        <h2 className="font-display text-[clamp(28px,4vw,48px)] font-black leading-tight text-white tracking-tight mb-4">
          Найди свою <span className="text-lime">команду</span>
        </h2>
        <p className="text-[17px] text-muted2 max-w-[680px] leading-relaxed">
          8 направлений. Живые команды с конкретными задачами, победами и местом для тебя.
        </p>
      </div>

      {/* Desktop: Horizontal scrollytelling */}
      {!isMobile && (
        <>
          <div className="h-screen flex flex-col justify-center overflow-hidden">
            <div
              ref={trackRef}
              className="flex gap-6 pl-[10vw] pr-[20vw]"
              style={{ willChange: 'transform' }}
            >
              {worlds.map((w, i) => (
                <div
                  key={w.name}
                  className="world-card flex-shrink-0"
                  style={{ width: '80vw' }}
                >
                  <div
                    className="card-inner relative h-[70vh] rounded-2xl overflow-hidden border border-border bg-bg2 flex flex-col"
                    style={{ borderLeft: `4px solid ${w.color}` }}
                  >
                    {/* Color accent gradient at top */}
                    <div
                      className="absolute top-0 left-0 right-0 h-1"
                      style={{ background: `linear-gradient(90deg, ${w.color}, transparent)` }}
                    />

                    <div className="flex-1 flex flex-col md:flex-row p-8 md:p-12 gap-8">
                      {/* Left: Main info */}
                      <div className="flex-1 flex flex-col justify-center">
                        <div className="card-icon text-[64px] mb-6 inline-block w-fit">
                          {w.icon}
                        </div>

                        <div className="card-detail">
                          <h3 className="font-display text-[clamp(24px,3vw,40px)] font-black text-white leading-tight mb-6">
                            {w.name}
                          </h3>
                        </div>

                        <div className="card-detail mb-6">
                          <div className="text-[12px] font-display font-bold uppercase tracking-[0.15em] mb-2" style={{ color: w.color }}>
                            Их вызов сегодня
                          </div>
                          <p className="text-[20px] md:text-[24px] text-white/90 leading-snug font-medium">
                            {w.challenge}
                          </p>
                        </div>

                        <div className="card-detail flex flex-wrap gap-2 mb-6">
                          {w.tags.map((tag) => (
                            <span
                              key={tag}
                              className="text-[10px] font-bold uppercase tracking-wider rounded-full px-3 py-1 border"
                              style={{
                                color: w.color,
                                borderColor: `${w.color}33`,
                                backgroundColor: `${w.color}0d`,
                              }}
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Right: Stats & CTA */}
                      <div className="w-full md:w-[340px] flex flex-col justify-center gap-5">
                        <div className="card-detail bg-bg3 border border-border rounded-xl p-5">
                          <div className="text-[11px] font-bold uppercase tracking-wider text-muted mb-1">Команда</div>
                          <div className="text-[18px] font-display font-black text-white">{w.people}</div>
                        </div>

                        <div className="card-detail bg-bg3 border border-border rounded-xl p-5">
                          <div className="text-[11px] font-bold uppercase tracking-wider text-muted mb-1">Победа</div>
                          <div className="text-[18px] font-display font-black" style={{ color: w.color }}>
                            {w.achievement}
                          </div>
                        </div>

                        <div
                          className="card-detail border rounded-xl p-5"
                          style={{ borderColor: `${w.color}44`, backgroundColor: `${w.color}0a` }}
                        >
                          <div className="text-[11px] font-bold uppercase tracking-wider text-muted mb-1">
                            Место для тебя
                          </div>
                          <div className="text-[16px] font-display font-black text-white mb-3">
                            {w.position}
                          </div>
                          <button
                            className="text-[13px] font-bold uppercase tracking-wider transition-colors"
                            style={{ color: w.color }}
                          >
                            Узнать больше →
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Card number */}
                    <div className="absolute top-6 right-8 font-display text-[64px] font-black leading-none" style={{ color: `${w.color}15` }}>
                      {String(i + 1).padStart(2, '0')}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Progress indicator */}
            <div className="flex justify-center gap-2 mt-8">
              {worlds.map((w, i) => (
                <div
                  key={w.name}
                  className="h-1.5 rounded-full transition-all duration-300"
                  style={{
                    width: activeIndex === i ? '32px' : '8px',
                    backgroundColor: activeIndex === i ? w.color : '#333',
                  }}
                />
              ))}
            </div>

            {/* Active world name */}
            <div className="text-center mt-3 h-6">
              <span
                className="text-[12px] font-display font-bold uppercase tracking-[0.15em] transition-colors duration-300"
                style={{ color: worlds[activeIndex]?.color }}
              >
                {worlds[activeIndex]?.name}
              </span>
            </div>
          </div>
        </>
      )}

      {/* Mobile: Vertical scroll with animated cards */}
      {isMobile && (
        <div className="px-6 pb-8 flex flex-col gap-4">
          {worlds.map((w, i) => (
            <MobileWorldCard key={w.name} world={w} index={i} />
          ))}
        </div>
      )}

      {/* CTA after worlds */}
      <div className="flex justify-center py-16">
        <AIDialogTrigger />
      </div>
    </section>
  )
}

function MobileWorldCard({ world: w, index: i }: { world: typeof worlds[number]; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = cardRef.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.2 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={cardRef}
      className="relative transition-all duration-700 ease-out"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(40px)',
      }}
    >
      {/* Mobile color morph background */}
      <div
        className="absolute inset-0 rounded-2xl pointer-events-none transition-opacity duration-700"
        style={{
          background: `radial-gradient(ellipse at center, ${w.color} 0%, transparent 60%)`,
          opacity: visible ? 0.08 : 0,
        }}
      />
      <div
        className="relative rounded-2xl overflow-hidden border border-border bg-bg2"
        style={{ borderLeft: `4px solid ${w.color}` }}
      >
        <div
          className="h-1"
          style={{ background: `linear-gradient(90deg, ${w.color}, transparent)` }}
        />

        <div className="p-6">
          <div className="flex items-center gap-4 mb-4">
            <div className="text-[40px]">{w.icon}</div>
            <div>
              <h3 className="font-display text-[18px] font-black text-white leading-tight">
                {w.name}
              </h3>
              <div className="text-[11px] font-bold text-muted uppercase tracking-wider mt-0.5">
                {w.people}
              </div>
            </div>
          </div>

          <div className="mb-4">
            <div
              className="text-[10px] font-display font-bold uppercase tracking-[0.15em] mb-1"
              style={{ color: w.color }}
            >
              Вызов
            </div>
            <p className="text-[15px] text-white/90 leading-snug">{w.challenge}</p>
          </div>

          <div className="mb-4 bg-bg3 border border-border rounded-lg p-4">
            <div className="text-[10px] font-bold uppercase tracking-wider text-muted mb-1">Победа</div>
            <div className="text-[15px] font-display font-bold" style={{ color: w.color }}>
              {w.achievement}
            </div>
          </div>

          <div
            className="rounded-lg p-4 border"
            style={{ borderColor: `${w.color}44`, backgroundColor: `${w.color}0a` }}
          >
            <div className="text-[10px] font-bold uppercase tracking-wider text-muted mb-1">
              Место для тебя
            </div>
            <div className="text-[14px] font-display font-bold text-white mb-2">
              {w.position}
            </div>
            <span className="text-[12px] font-bold" style={{ color: w.color }}>
              Узнать больше →
            </span>
          </div>

          <div className="flex flex-wrap gap-1.5 mt-4">
            {w.tags.map((tag) => (
              <span
                key={tag}
                className="text-[9px] font-bold uppercase tracking-wider rounded-full px-2.5 py-0.5 border"
                style={{
                  color: w.color,
                  borderColor: `${w.color}33`,
                  backgroundColor: `${w.color}0d`,
                }}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div
          className="absolute top-4 right-4 font-display text-[48px] font-black leading-none"
          style={{ color: `${w.color}12` }}
        >
          {String(i + 1).padStart(2, '0')}
        </div>
      </div>
    </div>
  )
}
