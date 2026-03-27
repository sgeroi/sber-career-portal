'use client'

import { useEffect, useRef, useState, useCallback } from 'react'

interface EcoNode {
  name: string
  stat: string
  color: string
  ring: 'inner' | 'outer'
}

const nodes: EcoNode[] = [
  // Inner ring
  { name: 'СберБанк Онлайн', stat: '70M MAU', color: '#21A038', ring: 'inner' },
  { name: 'СберПэй', stat: '40M пользователей', color: '#aaff3e', ring: 'inner' },
  { name: 'Мегамаркет', stat: '15M заказов/мес', color: '#f59e0b', ring: 'inner' },
  { name: 'Сбер ID', stat: '100M+ аккаунтов', color: '#8b5cf6', ring: 'inner' },
  { name: 'Сбер Бизнес', stat: '3M компаний', color: '#14b8a6', ring: 'inner' },
  { name: 'ОкБанк', stat: '5M клиентов', color: '#38bdf8', ring: 'inner' },
  // Outer ring
  { name: 'SberCloud', stat: 'Top-3 облако РФ', color: '#38bdf8', ring: 'outer' },
  { name: 'GigaChat', stat: '10M пользователей', color: '#8b5cf6', ring: 'outer' },
  { name: 'SberDevices', stat: '5M устройств', color: '#aaff3e', ring: 'outer' },
  { name: 'Сбер Здоровье', stat: '8M консультаций', color: '#4ade80', ring: 'outer' },
  { name: 'SberAutoTech', stat: '500+ автомобилей', color: '#f59e0b', ring: 'outer' },
  { name: 'Сбер Логистика', stat: '2M доставок/день', color: '#fb923c', ring: 'outer' },
]

const innerNodes = nodes.filter((n) => n.ring === 'inner')
const outerNodes = nodes.filter((n) => n.ring === 'outer')

export default function EcosystemMap() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const [isVisible, setIsVisible] = useState(false)
  const [counter, setCounter] = useState(148_234_721)
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768)
    check()
    window.addEventListener('resize', check)
    return () => window.removeEventListener('resize', check)
  }, [])

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.15 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!isVisible) return
    const interval = setInterval(() => {
      setCounter((c) => c + Math.floor(Math.random() * 47 + 12))
    }, 80)
    return () => clearInterval(interval)
  }, [isVisible])

  const formatNumber = useCallback((n: number) => {
    return n.toLocaleString('ru-RU')
  }, [])

  return (
    <section ref={sectionRef} className="relative py-20 md:py-32 overflow-hidden">
      {/* Title */}
      <div className="px-6 md:px-20 mb-12 md:mb-20">
        <h2 className="font-display text-[clamp(28px,4vw,48px)] font-black leading-tight text-white tracking-tight mb-4">
          Масштаб <span className="text-lime">экосистемы</span>
        </h2>
        <p className="text-[17px] text-muted2 max-w-[680px] leading-relaxed">
          Десятки продуктов, миллионы пользователей — и всё это работает как единый организм.
        </p>
      </div>

      {/* Desktop: Orbital map */}
      {!isMobile && (
        <div className="relative mx-auto" style={{ width: '800px', height: '800px' }}>
          {/* SVG connection lines */}
          <svg
            className="absolute inset-0 w-full h-full"
            viewBox="0 0 800 800"
            style={{ pointerEvents: 'none' }}
          >
            {/* Inner ring circle */}
            <circle
              cx="400" cy="400" r="180"
              fill="none" stroke="#1c1c1c" strokeWidth="1"
              strokeDasharray="4 4"
            >
              {isVisible && (
                <animate attributeName="stroke-dashoffset" from="0" to="-80" dur="10s" repeatCount="indefinite" />
              )}
            </circle>
            {/* Outer ring circle */}
            <circle
              cx="400" cy="400" r="340"
              fill="none" stroke="#1c1c1c" strokeWidth="1"
              strokeDasharray="6 6"
            >
              {isVisible && (
                <animate attributeName="stroke-dashoffset" from="0" to="-120" dur="15s" repeatCount="indefinite" />
              )}
            </circle>

            {/* Connection lines from center to inner nodes */}
            {innerNodes.map((node, i) => {
              const angle = (i * 360) / innerNodes.length - 90
              const rad = (angle * Math.PI) / 180
              const x = 400 + 180 * Math.cos(rad)
              const y = 400 + 180 * Math.sin(rad)
              return (
                <line
                  key={`ci-${i}`}
                  x1="400" y1="400" x2={x} y2={y}
                  stroke={node.color}
                  strokeWidth="1"
                  strokeOpacity="0.2"
                  strokeDasharray="3 6"
                >
                  {isVisible && (
                    <animate attributeName="stroke-dashoffset" from="0" to="-36" dur="3s" repeatCount="indefinite" />
                  )}
                </line>
              )
            })}

            {/* Connection lines from inner to outer nodes */}
            {outerNodes.map((node, i) => {
              const outerAngle = (i * 360) / outerNodes.length - 90
              const outerRad = (outerAngle * Math.PI) / 180
              const ox = 400 + 340 * Math.cos(outerRad)
              const oy = 400 + 340 * Math.sin(outerRad)
              // Connect to nearest inner node
              const innerAngle = (i * 360) / innerNodes.length - 90
              const innerRad = (innerAngle * Math.PI) / 180
              const ix = 400 + 180 * Math.cos(innerRad)
              const iy = 400 + 180 * Math.sin(innerRad)
              return (
                <line
                  key={`co-${i}`}
                  x1={ix} y1={iy} x2={ox} y2={oy}
                  stroke={node.color}
                  strokeWidth="1"
                  strokeOpacity="0.15"
                  strokeDasharray="4 8"
                >
                  {isVisible && (
                    <animate attributeName="stroke-dashoffset" from="0" to="-48" dur="4s" repeatCount="indefinite" />
                  )}
                </line>
              )
            })}
          </svg>

          {/* Central node */}
          <div
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 transition-all duration-1000"
            style={{
              opacity: isVisible ? 1 : 0,
              transform: `translate(-50%, -50%) scale(${isVisible ? 1 : 0.5})`,
            }}
          >
            <div
              className="w-[100px] h-[100px] rounded-full flex items-center justify-center font-display font-black text-[22px] text-bg"
              style={{
                background: '#aaff3e',
                boxShadow: '0 0 40px rgba(170,255,62,0.4), 0 0 80px rgba(170,255,62,0.2), 0 0 120px rgba(170,255,62,0.1)',
              }}
            >
              Сбер
            </div>
          </div>

          {/* Outer ring rotation wrapper */}
          <div
            className="absolute inset-0"
            style={{
              animation: isVisible ? 'orbitSpin 120s linear infinite' : 'none',
            }}
          >
            {outerNodes.map((node, i) => {
              const angle = (i * 360) / outerNodes.length - 90
              const rad = (angle * Math.PI) / 180
              const x = 400 + 340 * Math.cos(rad)
              const y = 400 + 340 * Math.sin(rad)
              return (
                <div
                  key={node.name}
                  className="absolute transition-all duration-1000"
                  style={{
                    left: `${x}px`,
                    top: `${y}px`,
                    transform: 'translate(-50%, -50%)',
                    opacity: isVisible ? 1 : 0,
                    transitionDelay: `${300 + i * 100}ms`,
                  }}
                >
                  {/* Counter-rotate to keep text upright */}
                  <div style={{ animation: isVisible ? 'orbitSpinReverse 120s linear infinite' : 'none' }}>
                    <div
                      className="rounded-xl border border-border bg-bg2/90 backdrop-blur-sm px-4 py-3 text-center min-w-[120px] hover:scale-110 transition-transform cursor-default"
                      style={{ borderColor: `${node.color}33` }}
                    >
                      <div className="font-display text-[11px] font-bold text-white leading-tight mb-1 whitespace-nowrap">
                        {node.name}
                      </div>
                      <div className="text-[10px] font-bold" style={{ color: node.color }}>
                        {node.stat}
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

          {/* Inner ring (static) */}
          {innerNodes.map((node, i) => {
            const angle = (i * 360) / innerNodes.length - 90
            const rad = (angle * Math.PI) / 180
            const x = 400 + 180 * Math.cos(rad)
            const y = 400 + 180 * Math.sin(rad)
            return (
              <div
                key={node.name}
                className="absolute z-[5] transition-all duration-700"
                style={{
                  left: `${x}px`,
                  top: `${y}px`,
                  transform: 'translate(-50%, -50%)',
                  opacity: isVisible ? 1 : 0,
                  transitionDelay: `${150 + i * 80}ms`,
                }}
              >
                <div
                  className="rounded-xl border border-border bg-bg2 px-4 py-3 text-center min-w-[130px] hover:scale-110 transition-transform cursor-default"
                  style={{
                    borderColor: `${node.color}44`,
                    boxShadow: `0 0 20px ${node.color}15`,
                  }}
                >
                  <div className="font-display text-[12px] font-bold text-white leading-tight mb-1 whitespace-nowrap">
                    {node.name}
                  </div>
                  <div className="text-[10px] font-bold" style={{ color: node.color }}>
                    {node.stat}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      )}

      {/* Mobile: Grid of cards */}
      {isMobile && (
        <div className="px-6 grid grid-cols-2 gap-3">
          {/* Center card */}
          <div
            className="col-span-2 rounded-2xl p-5 text-center transition-all duration-700"
            style={{
              background: 'linear-gradient(135deg, rgba(170,255,62,0.15), rgba(33,160,56,0.1))',
              border: '1px solid rgba(170,255,62,0.3)',
              opacity: isVisible ? 1 : 0,
              transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
            }}
          >
            <div className="font-display text-[24px] font-black text-lime mb-1">Сбер</div>
            <div className="text-[13px] text-muted2">Центр экосистемы</div>
          </div>

          {nodes.map((node, i) => (
            <div
              key={node.name}
              className="rounded-xl border border-border bg-bg2 p-4 transition-all duration-500"
              style={{
                borderColor: `${node.color}22`,
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
                transitionDelay: `${100 + i * 60}ms`,
              }}
            >
              <div className="font-display text-[11px] font-bold text-white leading-tight mb-1">
                {node.name}
              </div>
              <div className="text-[10px] font-bold" style={{ color: node.color }}>
                {node.stat}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Live counter */}
      <div
        className="text-center mt-12 md:mt-16 transition-all duration-1000"
        style={{ opacity: isVisible ? 1 : 0 }}
      >
        <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-muted mb-2">
          Операций в экосистеме прямо сейчас
        </div>
        <div className="font-display text-[clamp(28px,4vw,48px)] font-black text-lime tabular-nums">
          {formatNumber(counter)}
        </div>
      </div>

      {/* Keyframes style tag */}
      <style jsx>{`
        @keyframes orbitSpin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes orbitSpinReverse {
          from { transform: rotate(0deg); }
          to { transform: rotate(-360deg); }
        }
      `}</style>
    </section>
  )
}
