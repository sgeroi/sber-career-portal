'use client'

import { useState, useEffect } from 'react'
import AIDialog, { type CandidateProfile } from './AIDialog'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [aiOpen, setAiOpen] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  const handleComplete = (profile: CandidateProfile) => {
    console.log('AI Dialog completed from nav:', profile)
  }

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 px-6 md:px-12 py-4 flex justify-between items-center transition-all duration-300 ${
          scrolled ? 'bg-bg/95 backdrop-blur-xl border-b border-border' : 'bg-transparent'
        }`}
      >
        <div className="font-display text-[14px] font-black text-lime tracking-wider">
          Войти в Сбер
        </div>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8">
          <a
            href="#worlds"
            className="text-[13px] text-muted2 font-semibold tracking-wide no-underline hover:text-lime transition-colors duration-200"
          >
            Команды
          </a>
          <a
            href="#mirror"
            className="text-[13px] text-muted2 font-semibold tracking-wide no-underline hover:text-lime transition-colors duration-200"
          >
            Зеркало карьеры
          </a>
          <a
            href="/recruiter"
            className="text-[13px] text-muted font-medium tracking-wide no-underline hover:text-lime/80 transition-colors duration-200 flex items-center gap-1.5"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
              <circle cx="9" cy="7" r="4" />
              <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
              <path d="M16 3.13a4 4 0 0 1 0 7.75" />
            </svg>
            Рекрутеру
          </a>
          <button
            onClick={() => setAiOpen(true)}
            className="bg-lime text-bg font-bold text-[13px] px-5 py-2 rounded-full hover:brightness-110 transition-all cursor-pointer"
          >
            Начать
          </button>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Menu"
        >
          <span className={`block w-5 h-0.5 bg-lime transition-transform ${mobileOpen ? 'rotate-45 translate-y-2' : ''}`} />
          <span className={`block w-5 h-0.5 bg-lime transition-opacity ${mobileOpen ? 'opacity-0' : ''}`} />
          <span className={`block w-5 h-0.5 bg-lime transition-transform ${mobileOpen ? '-rotate-45 -translate-y-2' : ''}`} />
        </button>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="absolute top-full left-0 right-0 bg-bg/98 backdrop-blur-xl border-b border-border py-6 px-6 md:hidden">
            <ul className="flex flex-col gap-4 list-none">
              <li>
                <a
                  href="#worlds"
                  className="text-sm text-muted2 font-semibold tracking-wide no-underline hover:text-lime"
                  onClick={() => setMobileOpen(false)}
                >
                  Команды
                </a>
              </li>
              <li>
                <a
                  href="#mirror"
                  className="text-sm text-muted2 font-semibold tracking-wide no-underline hover:text-lime"
                  onClick={() => setMobileOpen(false)}
                >
                  Зеркало карьеры
                </a>
              </li>
              <li>
                <a
                  href="/recruiter"
                  className="text-sm text-muted font-medium tracking-wide no-underline hover:text-lime/80 flex items-center gap-1.5"
                  onClick={() => setMobileOpen(false)}
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                    <circle cx="9" cy="7" r="4" />
                    <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                  </svg>
                  Рекрутеру
                </a>
              </li>
              <li>
                <button
                  onClick={() => { setAiOpen(true); setMobileOpen(false) }}
                  className="bg-lime text-bg font-bold text-[13px] px-5 py-2 rounded-full hover:brightness-110 transition-all cursor-pointer"
                >
                  Начать
                </button>
              </li>
            </ul>
          </div>
        )}
      </nav>

      <AIDialog isOpen={aiOpen} onClose={() => setAiOpen(false)} onComplete={handleComplete} />
    </>
  )
}
