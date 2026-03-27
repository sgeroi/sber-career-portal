'use client'

import { useEffect, useRef, useState } from 'react'
import AIDialogTrigger from './AIDialogTrigger'

export default function HeroSection() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [counter, setCounter] = useState(148234721)

  // Particle animation
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize)

    // Particles
    const particles: { x: number; y: number; vx: number; vy: number; size: number; opacity: number }[] = []
    for (let i = 0; i < 80; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        size: Math.random() * 2 + 0.5,
        opacity: Math.random() * 0.5 + 0.1,
      })
    }

    let mouseX = canvas.width / 2
    let mouseY = canvas.height / 2

    const handleMouse = (e: MouseEvent) => {
      mouseX = e.clientX
      mouseY = e.clientY
    }
    window.addEventListener('mousemove', handleMouse)

    let animFrame: number
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      // Draw connections
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x
          const dy = particles[i].y - particles[j].y
          const dist = Math.sqrt(dx * dx + dy * dy)
          if (dist < 150) {
            ctx.beginPath()
            ctx.strokeStyle = `rgba(33, 160, 56, ${0.08 * (1 - dist / 150)})`
            ctx.lineWidth = 0.5
            ctx.moveTo(particles[i].x, particles[i].y)
            ctx.lineTo(particles[j].x, particles[j].y)
            ctx.stroke()
          }
        }
      }

      // Draw and update particles
      for (const p of particles) {
        const dx = mouseX - p.x
        const dy = mouseY - p.y
        const dist = Math.sqrt(dx * dx + dy * dy)
        if (dist < 200) {
          p.vx += dx * 0.00003
          p.vy += dy * 0.00003
        }

        p.x += p.vx
        p.y += p.vy

        if (p.x < 0 || p.x > canvas.width) p.vx *= -1
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1

        ctx.beginPath()
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(170, 255, 62, ${p.opacity})`
        ctx.fill()
      }

      animFrame = requestAnimationFrame(animate)
    }
    animate()

    return () => {
      window.removeEventListener('resize', resize)
      window.removeEventListener('mousemove', handleMouse)
      cancelAnimationFrame(animFrame)
    }
  }, [])

  // Live counter
  useEffect(() => {
    const interval = setInterval(() => {
      setCounter((c) => c + Math.floor(Math.random() * 120 + 40))
    }, 800)
    return () => clearInterval(interval)
  }, [])

  return (
    <section id="hero" className="relative min-h-screen flex flex-col items-center justify-center px-6 py-32 overflow-hidden">
      {/* Radial gradient bg */}
      <div className="absolute inset-0 pointer-events-none" style={{
        background: 'radial-gradient(ellipse 70% 60% at 50% 50%, rgba(33,160,56,0.07) 0%, transparent 70%)'
      }} />

      {/* Particle canvas */}
      <canvas ref={canvasRef} className="particle-canvas" />

      {/* Content — centered */}
      <div className="relative z-10 flex flex-col items-center text-center max-w-3xl mx-auto">
        <h1 className="font-display text-[clamp(48px,7vw,96px)] font-black leading-none text-white tracking-tight mb-6">
          Войти в <span className="text-lime">Сбер</span>
        </h1>

        <p className="text-lg md:text-xl text-muted2 max-w-[600px] leading-relaxed mb-12">
          Не ищи вакансию. Расскажи, что тебя зажигает — и мы покажем команду, в которой ты найдёшь своё место.
        </p>

        <div className="mb-16">
          <AIDialogTrigger />
        </div>

        {/* Live counter */}
        <div className="text-muted text-sm tracking-wide">
          <span className="text-lime font-display font-bold text-base tabular-nums">
            {counter.toLocaleString('ru-RU')}
          </span>
          {' '}операций сегодня
        </div>
      </div>
    </section>
  )
}
