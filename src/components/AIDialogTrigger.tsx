'use client'

import { useState } from 'react'
import AIDialog, { type CandidateProfile } from './AIDialog'

export default function AIDialogTrigger() {
  const [isOpen, setIsOpen] = useState(false)

  const handleComplete = (profile: CandidateProfile) => {
    console.log('AI Dialog completed:', profile)
  }

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="group relative inline-flex items-center gap-3 bg-lime text-bg font-bold text-base px-8 py-4 rounded-full hover:brightness-110 transition-all cursor-pointer"
      >
        {/* Pulsing glow */}
        <span className="absolute inset-0 rounded-full bg-lime/30 animate-ping opacity-20" />
        <span className="absolute inset-0 rounded-full bg-lime/10 blur-xl" />

        <span className="relative flex items-center gap-3">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="shrink-0">
            <path
              d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          Начать диалог с AI
        </span>
      </button>

      <AIDialog
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        onComplete={handleComplete}
      />
    </>
  )
}
