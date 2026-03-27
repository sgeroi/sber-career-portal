'use client'

import { useState, useEffect, useCallback } from 'react'

type Phase = 'form' | 'processing' | 'result'

type ExperienceLevel = '0-1' | '1-3' | '3-5' | '5-10' | '10+'

type SkillArea =
  | 'Frontend'
  | 'Backend'
  | 'ML/AI'
  | 'Data Science'
  | 'Design'
  | 'DevOps'
  | 'Security'
  | 'Product'
  | 'Analytics'
  | 'Management'

type TimelineNode = {
  year: number
  label: string
  role: string
  salaryMultiplier: string
  skills: string[]
  people: number
}

type CareerResult = {
  nodes: TimelineNode[]
  advantages: [string, string]
  gaps: [string, string]
}

const SKILL_OPTIONS: SkillArea[] = [
  'Frontend',
  'Backend',
  'ML/AI',
  'Data Science',
  'Design',
  'DevOps',
  'Security',
  'Product',
  'Analytics',
  'Management',
]

const EXPERIENCE_OPTIONS: { value: ExperienceLevel; label: string }[] = [
  { value: '0-1', label: '0–1 год' },
  { value: '1-3', label: '1–3 года' },
  { value: '3-5', label: '3–5 лет' },
  { value: '5-10', label: '5–10 лет' },
  { value: '10+', label: '10+ лет' },
]

const CAREER_PATHS: Record<
  SkillArea,
  {
    paths: Record<ExperienceLevel, [string, string, string]>
    skills1y: string[]
    skills3y: string[]
    skills5y: string[]
    advantages: [string, string]
    gaps: [string, string]
  }
> = {
  Frontend: {
    paths: {
      '0-1': ['Middle Frontend Developer', 'Senior Frontend Developer', 'Tech Lead Frontend'],
      '1-3': ['Senior Frontend Developer', 'Tech Lead Frontend', 'Head of Frontend'],
      '3-5': ['Tech Lead Frontend', 'Head of Frontend', 'Engineering Director'],
      '5-10': ['Head of Frontend', 'Engineering Director', 'VP of Engineering'],
      '10+': ['Engineering Director', 'VP of Engineering', 'CTO'],
    },
    skills1y: ['TypeScript', 'System Design', 'Code Review'],
    skills3y: ['Архитектура микрофронтендов', 'Менторинг', 'Performance'],
    skills5y: ['Стратегическое планирование', 'People Management', 'Cross-team collaboration'],
    advantages: [
      'Фронтенд-разработчики Сбера работают с аудиторией 100M+ пользователей',
      'Доступ к внутренним AI-инструментам для генерации интерфейсов',
    ],
    gaps: [
      'Рекомендуем подтянуть навыки системного дизайна',
      'Опыт работы с Design System на масштабе будет преимуществом',
    ],
  },
  Backend: {
    paths: {
      '0-1': ['Middle Backend Developer', 'Senior Backend Developer', 'Software Architect'],
      '1-3': ['Senior Backend Developer', 'Software Architect', 'Engineering Manager'],
      '3-5': ['Software Architect', 'Engineering Manager', 'VP of Engineering'],
      '5-10': ['Engineering Manager', 'VP of Engineering', 'CTO'],
      '10+': ['VP of Engineering', 'CTO', 'Chief Architect'],
    },
    skills1y: ['Distributed Systems', 'Kafka', 'Kubernetes'],
    skills3y: ['System Architecture', 'Team Leadership', 'Capacity Planning'],
    skills5y: ['Technology Strategy', 'Org Design', 'P&L Management'],
    advantages: [
      'Backend Сбера обрабатывает 50M+ транзакций в сутки — уникальный опыт масштаба',
      'Работа с самым большим Kubernetes-кластером в России',
    ],
    gaps: [
      'Стоит развить навыки работы с высоконагруженными системами',
      'Знание финтех-специфики ускорит адаптацию',
    ],
  },
  'ML/AI': {
    paths: {
      '0-1': ['ML Engineer', 'Senior ML Engineer', 'ML Research Lead'],
      '1-3': ['Senior ML Engineer', 'ML Research Lead', 'Head of AI'],
      '3-5': ['ML Research Lead', 'Head of AI', 'VP of AI & Research'],
      '5-10': ['Head of AI', 'VP of AI & Research', 'Chief AI Officer'],
      '10+': ['VP of AI & Research', 'Chief AI Officer', 'Chief Scientist'],
    },
    skills1y: ['MLOps', 'LLM Fine-tuning', 'A/B Testing'],
    skills3y: ['Research Management', 'ML Architecture', 'Cross-functional Leadership'],
    skills5y: ['AI Strategy', 'Research Direction', 'Industry Influence'],
    advantages: [
      'GigaChat — крупнейшая LLM-модель в России, ты будешь на переднем крае',
      'Доступ к GPU-кластерам и петабайтам данных для обучения моделей',
    ],
    gaps: [
      'Рекомендуем опыт продуктовизации ML-моделей',
      'Навыки работы с production ML pipelines будут критичны',
    ],
  },
  'Data Science': {
    paths: {
      '0-1': ['Middle Data Scientist', 'Senior Data Scientist', 'Lead Data Scientist'],
      '1-3': ['Senior Data Scientist', 'Lead Data Scientist', 'Head of Analytics'],
      '3-5': ['Lead Data Scientist', 'Head of Analytics', 'Director of Data Science'],
      '5-10': ['Head of Analytics', 'Director of Data Science', 'Chief Data Officer'],
      '10+': ['Director of Data Science', 'Chief Data Officer', 'Chief Analytics Officer'],
    },
    skills1y: ['Feature Engineering', 'Spark', 'Statistical Modeling'],
    skills3y: ['Data Strategy', 'Team Building', 'Business Intelligence'],
    skills5y: ['Data Governance', 'Executive Communication', 'P&L Impact'],
    advantages: [
      'Данные 100M+ клиентов — беспрецедентный масштаб для аналитики',
      'Прямое влияние на бизнес-решения на уровне правления',
    ],
    gaps: [
      'Углуби понимание банковских продуктов и метрик',
      'Опыт real-time аналитики будет серьёзным плюсом',
    ],
  },
  Design: {
    paths: {
      '0-1': ['Middle Designer', 'Senior Designer', 'Lead Designer'],
      '1-3': ['Senior Designer', 'Lead Designer', 'Design Director'],
      '3-5': ['Lead Designer', 'Design Director', 'VP of Design'],
      '5-10': ['Design Director', 'VP of Design', 'Chief Design Officer'],
      '10+': ['VP of Design', 'Chief Design Officer', 'Chief Experience Officer'],
    },
    skills1y: ['Design System', 'Figma Plugins', 'Motion Design'],
    skills3y: ['Design Ops', 'UX Research', 'Design Strategy'],
    skills5y: ['Brand Architecture', 'Executive Storytelling', 'Innovation Framework'],
    advantages: [
      'СберДизайн — одна из крупнейших дизайн-команд в Европе (300+ дизайнеров)',
      'Возможность влиять на дизайн-систему, которую используют 50+ продуктов',
    ],
    gaps: [
      'Опыт работы с Design System на масштабе enterprise будет преимуществом',
      'Рекомендуем развить навыки UX-исследований с большими выборками',
    ],
  },
  DevOps: {
    paths: {
      '0-1': ['Middle DevOps Engineer', 'Senior DevOps Engineer', 'DevOps Architect'],
      '1-3': ['Senior DevOps Engineer', 'DevOps Architect', 'Head of Platform'],
      '3-5': ['DevOps Architect', 'Head of Platform', 'Director of Infrastructure'],
      '5-10': ['Head of Platform', 'Director of Infrastructure', 'VP of Engineering'],
      '10+': ['Director of Infrastructure', 'VP of Engineering', 'CTO'],
    },
    skills1y: ['Terraform', 'Service Mesh', 'Observability'],
    skills3y: ['Platform Strategy', 'SRE Practices', 'Cost Optimization'],
    skills5y: ['Infrastructure Strategy', 'Vendor Management', 'Cloud Economics'],
    advantages: [
      'Один из крупнейших private cloud в России (100K+ серверов)',
      'Собственная PaaS-платформа с уникальным стеком технологий',
    ],
    gaps: [
      'Знание специфики FinTech compliance будет важным',
      'Рекомендуем прокачать навыки chaos engineering',
    ],
  },
  Security: {
    paths: {
      '0-1': ['Middle Security Engineer', 'Senior Security Engineer', 'Security Architect'],
      '1-3': ['Senior Security Engineer', 'Security Architect', 'Head of Security'],
      '3-5': ['Security Architect', 'Head of Security', 'CISO Deputy'],
      '5-10': ['Head of Security', 'CISO Deputy', 'CISO'],
      '10+': ['CISO Deputy', 'CISO', 'Chief Risk Officer'],
    },
    skills1y: ['Threat Modeling', 'SAST/DAST', 'Incident Response'],
    skills3y: ['Security Architecture', 'Compliance', 'Red Team Management'],
    skills5y: ['Risk Management', 'Regulatory Strategy', 'Board Communication'],
    advantages: [
      'Сбер отражает 10K+ кибератак ежедневно — уникальный опыт',
      'Доступ к передовым инструментам threat intelligence',
    ],
    gaps: [
      'Опыт работы с регуляторными требованиями ЦБ будет плюсом',
      'Рекомендуем углубить знания в области AppSec',
    ],
  },
  Product: {
    paths: {
      '0-1': ['Product Manager', 'Senior Product Manager', 'Group Product Manager'],
      '1-3': ['Senior Product Manager', 'Group Product Manager', 'Head of Product'],
      '3-5': ['Group Product Manager', 'Head of Product', 'VP of Product'],
      '5-10': ['Head of Product', 'VP of Product', 'Chief Product Officer'],
      '10+': ['VP of Product', 'Chief Product Officer', 'CEO Digital'],
    },
    skills1y: ['Unit Economics', 'A/B Testing', 'SQL & Analytics'],
    skills3y: ['Product Strategy', 'Stakeholder Management', 'OKR Framework'],
    skills5y: ['Business Development', 'P&L Ownership', 'Market Strategy'],
    advantages: [
      'Продуктовые менеджеры Сбера управляют продуктами с MAU 50M+',
      'Возможность запускать продукты в экосистеме с 100+ сервисами',
    ],
    gaps: [
      'Понимание специфики финтех-продуктов ускорит рост',
      'Рекомендуем развить навыки работы с data-driven решениями',
    ],
  },
  Analytics: {
    paths: {
      '0-1': ['Middle Analyst', 'Senior Analyst', 'Lead Analyst'],
      '1-3': ['Senior Analyst', 'Lead Analyst', 'Head of Analytics'],
      '3-5': ['Lead Analyst', 'Head of Analytics', 'Director of Analytics'],
      '5-10': ['Head of Analytics', 'Director of Analytics', 'Chief Analytics Officer'],
      '10+': ['Director of Analytics', 'Chief Analytics Officer', 'Chief Strategy Officer'],
    },
    skills1y: ['Advanced SQL', 'Python', 'Tableau/Power BI'],
    skills3y: ['Analytics Strategy', 'Team Management', 'Business Partnering'],
    skills5y: ['Data-Driven Culture', 'Executive Analytics', 'Strategic Planning'],
    advantages: [
      'Аналитики Сбера работают с данными, влияющими на экономику страны',
      'Прямой доступ к топ-менеджменту для презентации инсайтов',
    ],
    gaps: [
      'Рекомендуем прокачать навыки storytelling с данными',
      'Опыт работы с real-time дашбордами будет преимуществом',
    ],
  },
  Management: {
    paths: {
      '0-1': ['Team Lead', 'Engineering Manager', 'Senior Engineering Manager'],
      '1-3': ['Engineering Manager', 'Senior Engineering Manager', 'Director of Engineering'],
      '3-5': ['Senior Engineering Manager', 'Director of Engineering', 'VP of Engineering'],
      '5-10': ['Director of Engineering', 'VP of Engineering', 'SVP of Technology'],
      '10+': ['VP of Engineering', 'SVP of Technology', 'CTO'],
    },
    skills1y: ['1:1 Frameworks', 'Agile at Scale', 'Hiring & Onboarding'],
    skills3y: ['Org Design', 'Strategy Execution', 'Cross-functional Leadership'],
    skills5y: ['Executive Leadership', 'Board Reporting', 'M&A Integration'],
    advantages: [
      'Управление командами до 500+ инженеров в одном дивизионе',
      'Программа Leadership Academy с менторами из C-level',
    ],
    gaps: [
      'Рекомендуем развить навыки управления удалёнными командами',
      'Опыт трансформации процессов на масштабе будет плюсом',
    ],
  },
}

const SALARY_MULTIPLIERS: Record<ExperienceLevel, [string, string, string]> = {
  '0-1': ['×1.5', '×2.3', '×3.8'],
  '1-3': ['×1.4', '×2.1', '×3.5'],
  '3-5': ['×1.3', '×2.0', '×3.2'],
  '5-10': ['×1.3', '×1.8', '×2.8'],
  '10+': ['×1.2', '×1.6', '×2.5'],
}

function generateResult(skill: SkillArea, experience: ExperienceLevel): CareerResult {
  const path = CAREER_PATHS[skill]
  const roles = path.paths[experience]
  const multipliers = SALARY_MULTIPLIERS[experience]
  const basePeople = Math.floor(Math.random() * 800) + 200

  return {
    nodes: [
      {
        year: 1,
        label: '1 год',
        role: roles[0],
        salaryMultiplier: multipliers[0],
        skills: path.skills1y,
        people: basePeople + Math.floor(Math.random() * 300),
      },
      {
        year: 3,
        label: '3 года',
        role: roles[1],
        salaryMultiplier: multipliers[1],
        skills: path.skills3y,
        people: Math.floor(basePeople * 0.6) + Math.floor(Math.random() * 200),
      },
      {
        year: 5,
        label: '5 лет',
        role: roles[2],
        salaryMultiplier: multipliers[2],
        skills: path.skills5y,
        people: Math.floor(basePeople * 0.3) + Math.floor(Math.random() * 100),
      },
    ],
    advantages: path.advantages,
    gaps: path.gaps,
  }
}

export default function CareerMirror({
  isOpen,
  onClose,
}: {
  isOpen: boolean
  onClose: () => void
}) {
  const [phase, setPhase] = useState<Phase>('form')
  const [role, setRole] = useState('')
  const [experience, setExperience] = useState<ExperienceLevel | ''>('')
  const [skill, setSkill] = useState<SkillArea | ''>('')
  const [result, setResult] = useState<CareerResult | null>(null)
  const [animatedNodes, setAnimatedNodes] = useState<number[]>([])
  const [lineProgress, setLineProgress] = useState(0)

  // Reset on close
  useEffect(() => {
    if (!isOpen) {
      setPhase('form')
      setRole('')
      setExperience('')
      setSkill('')
      setResult(null)
      setAnimatedNodes([])
      setLineProgress(0)
    }
  }, [isOpen])

  // Animate timeline when result appears
  const animateTimeline = useCallback(() => {
    // Animate line
    let progress = 0
    const lineInterval = setInterval(() => {
      progress += 2
      setLineProgress(Math.min(progress, 100))
      if (progress >= 100) clearInterval(lineInterval)
    }, 20)

    // Animate nodes sequentially
    setTimeout(() => setAnimatedNodes([0]), 400)
    setTimeout(() => setAnimatedNodes([0, 1]), 1200)
    setTimeout(() => setAnimatedNodes([0, 1, 2]), 2000)
  }, [])

  const handleSubmit = () => {
    if (!role.trim() || !experience || !skill) return
    setPhase('processing')

    setTimeout(() => {
      const careerResult = generateResult(skill as SkillArea, experience as ExperienceLevel)
      setResult(careerResult)
      setPhase('result')
      animateTimeline()
    }, 3000)
  }

  const handleShare = () => {
    if (!result) return
    const text = `Мой карьерный прогноз в Сбере:\n${result.nodes.map((n) => `${n.label}: ${n.role} (${n.salaryMultiplier})`).join('\n')}\n\nУзнай свой путь: sber-career.ru`
    const url = `https://t.me/share/url?url=${encodeURIComponent('https://sber-career.ru')}&text=${encodeURIComponent(text)}`
    window.open(url, '_blank')
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-60 flex items-center justify-center bg-bg/95 backdrop-blur-xl overflow-y-auto">
      {/* Background neural dots */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {Array.from({ length: 40 }).map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 rounded-full bg-lime/8"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `cm-float ${6 + Math.random() * 8}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 5}s`,
            }}
          />
        ))}
      </div>

      {/* Close button */}
      <button
        onClick={onClose}
        className="absolute top-4 right-4 md:top-6 md:right-6 z-20 w-10 h-10 rounded-full border border-border hover:border-muted flex items-center justify-center text-muted hover:text-text transition-colors cursor-pointer"
      >
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
          <path d="M12 4L4 12M4 4l8 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </button>

      {/* Content */}
      <div className="relative z-10 w-full max-w-2xl mx-auto px-4 py-8 md:py-12">
        {/* Form Phase */}
        {phase === 'form' && (
          <div style={{ animation: 'cm-fadeUp 0.5s ease forwards' }}>
            <div className="text-center mb-8">
              <div className="text-4xl mb-4">🪞</div>
              <h2 className="font-display text-2xl md:text-3xl font-bold text-text mb-3">
                Зеркало карьеры
              </h2>
              <p className="text-muted2 text-sm md:text-base max-w-md mx-auto">
                Узнай, кем ты можешь стать в Сбере через 1, 3 и 5 лет. AI проанализирует 50 000+ карьерных траекторий.
              </p>
            </div>

            <div className="bg-bg2/80 backdrop-blur-xl border border-border rounded-2xl p-6 md:p-8 space-y-5">
              {/* Current role */}
              <div>
                <label className="block text-xs text-muted uppercase tracking-[0.1em] font-bold mb-2">
                  Текущая роль
                </label>
                <input
                  type="text"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  placeholder="Например: Frontend-разработчик"
                  className="w-full bg-bg3 border border-border rounded-xl px-4 py-3 text-[15px] text-text placeholder:text-muted focus:outline-none focus:border-lime/50 transition-colors"
                />
              </div>

              {/* Experience */}
              <div>
                <label className="block text-xs text-muted uppercase tracking-[0.1em] font-bold mb-2">
                  Опыт работы
                </label>
                <div className="flex flex-wrap gap-2">
                  {EXPERIENCE_OPTIONS.map((opt) => (
                    <button
                      key={opt.value}
                      onClick={() => setExperience(opt.value)}
                      className={`px-4 py-2 rounded-lg text-sm font-medium transition-all cursor-pointer border ${
                        experience === opt.value
                          ? 'bg-lime/15 border-lime/40 text-lime'
                          : 'bg-bg3 border-border text-muted2 hover:border-muted hover:text-text'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Key skill */}
              <div>
                <label className="block text-xs text-muted uppercase tracking-[0.1em] font-bold mb-2">
                  Ключевой навык
                </label>
                <div className="flex flex-wrap gap-2">
                  {SKILL_OPTIONS.map((s) => (
                    <button
                      key={s}
                      onClick={() => setSkill(s)}
                      className={`px-4 py-2 rounded-lg text-sm font-medium transition-all cursor-pointer border ${
                        skill === s
                          ? 'bg-lime/15 border-lime/40 text-lime'
                          : 'bg-bg3 border-border text-muted2 hover:border-muted hover:text-text'
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              {/* Submit */}
              <button
                onClick={handleSubmit}
                disabled={!role.trim() || !experience || !skill}
                className="w-full py-3.5 rounded-full bg-lime text-bg font-bold text-sm tracking-wide hover:brightness-110 transition-all cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed mt-2"
              >
                Узнать свой путь
              </button>
            </div>
          </div>
        )}

        {/* Processing Phase */}
        {phase === 'processing' && (
          <div className="flex flex-col items-center justify-center min-h-[60vh]" style={{ animation: 'cm-fadeUp 0.4s ease forwards' }}>
            {/* Neural network visualization */}
            <div className="relative w-32 h-32 mb-8">
              {/* Outer ring nodes */}
              {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
                const angle = (i * Math.PI * 2) / 8
                const x = 50 + 40 * Math.cos(angle)
                const y = 50 + 40 * Math.sin(angle)
                return (
                  <div
                    key={`outer-${i}`}
                    className="absolute w-3 h-3 rounded-full bg-lime/50"
                    style={{
                      left: `${x}%`,
                      top: `${y}%`,
                      transform: 'translate(-50%, -50%)',
                      animation: `cm-pulse ${1 + i * 0.15}s ease-in-out infinite`,
                    }}
                  />
                )
              })}
              {/* Inner ring nodes */}
              {[0, 1, 2, 3].map((i) => {
                const angle = (i * Math.PI * 2) / 4 + Math.PI / 4
                const x = 50 + 20 * Math.cos(angle)
                const y = 50 + 20 * Math.sin(angle)
                return (
                  <div
                    key={`inner-${i}`}
                    className="absolute w-2.5 h-2.5 rounded-full bg-green/60"
                    style={{
                      left: `${x}%`,
                      top: `${y}%`,
                      transform: 'translate(-50%, -50%)',
                      animation: `cm-pulse ${0.8 + i * 0.2}s ease-in-out infinite`,
                    }}
                  />
                )
              })}
              {/* Center node */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div
                  className="w-6 h-6 rounded-full bg-lime"
                  style={{ animation: 'cm-pulse 0.7s ease-in-out infinite' }}
                />
              </div>
              {/* Connecting lines (CSS only, using pseudo borders) */}
              <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100">
                {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
                  const angle = (i * Math.PI * 2) / 8
                  const x = 50 + 40 * Math.cos(angle)
                  const y = 50 + 40 * Math.sin(angle)
                  return (
                    <line
                      key={`line-${i}`}
                      x1="50"
                      y1="50"
                      x2={x}
                      y2={y}
                      stroke="rgba(170,255,62,0.15)"
                      strokeWidth="0.5"
                    />
                  )
                })}
              </svg>
            </div>

            <p className="text-base text-text font-medium mb-2">Анализируем 50 000+ карьерных траекторий...</p>
            <p className="text-sm text-muted mb-6">Строим персональный прогноз</p>

            <div className="flex gap-1.5">
              {[0, 1, 2].map((i) => (
                <div
                  key={i}
                  className="w-2 h-2 rounded-full bg-lime/50"
                  style={{
                    animation: 'cm-bounce 1.2s ease-in-out infinite',
                    animationDelay: `${i * 0.2}s`,
                  }}
                />
              ))}
            </div>
          </div>
        )}

        {/* Result Phase */}
        {phase === 'result' && result && (
          <div style={{ animation: 'cm-fadeUp 0.5s ease forwards' }}>
            <div className="text-center mb-8">
              <div className="text-xs text-muted uppercase tracking-[0.15em] font-bold mb-2">
                Твой карьерный путь в Сбере
              </div>
              <h2 className="font-display text-xl md:text-2xl font-bold text-text">
                {role} → {result.nodes[2].role}
              </h2>
            </div>

            {/* Timeline */}
            <div className="relative ml-6 md:ml-12 mb-10">
              {/* Timeline line */}
              <div className="absolute left-4 top-0 bottom-0 w-px bg-border">
                <div
                  className="w-full rounded-full"
                  style={{
                    height: `${lineProgress}%`,
                    background: 'linear-gradient(to bottom, #21A038, #aaff3e)',
                    transition: 'height 0.1s linear',
                  }}
                />
              </div>

              {/* Nodes */}
              <div className="flex flex-col gap-8">
                {result.nodes.map((node, i) => {
                  const isVisible = animatedNodes.includes(i)
                  return (
                    <div
                      key={i}
                      className="relative pl-12"
                      style={{
                        opacity: isVisible ? 1 : 0,
                        transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
                        transition: 'all 0.5s ease',
                      }}
                    >
                      {/* Node dot */}
                      <div
                        className="absolute left-0 top-4 w-8 h-8 rounded-full flex items-center justify-center"
                        style={{
                          background: 'rgba(170,255,62,0.15)',
                          boxShadow: isVisible ? '0 0 20px rgba(170,255,62,0.3)' : 'none',
                        }}
                      >
                        <div className="w-3 h-3 rounded-full bg-lime" />
                      </div>

                      {/* Card */}
                      <div className="bg-bg2/80 backdrop-blur-xl border border-border rounded-xl p-5 hover:border-lime/20 transition-colors">
                        <div className="flex items-center justify-between mb-3">
                          <span className="text-xs text-lime font-bold uppercase tracking-wider">
                            {node.label}
                          </span>
                          <span className="text-xs text-muted">
                            {node.people} сотрудников прошли этот путь
                          </span>
                        </div>

                        <h3 className="font-display text-lg md:text-xl font-bold text-text mb-3">
                          {node.role}
                        </h3>

                        {/* Salary multiplier bar */}
                        <div className="flex items-center gap-3 mb-4">
                          <span className="text-xs text-muted shrink-0">Рост дохода</span>
                          <div className="flex-1 h-2 rounded-full bg-border overflow-hidden">
                            <div
                              className="h-full rounded-full"
                              style={{
                                width: `${Math.min(parseFloat(node.salaryMultiplier.replace('×', '')) / 4 * 100, 100)}%`,
                                background: 'linear-gradient(to right, #21A038, #aaff3e)',
                                transition: 'width 1s ease',
                              }}
                            />
                          </div>
                          <span className="text-lime font-display font-bold text-sm shrink-0">
                            {node.salaryMultiplier}
                          </span>
                        </div>

                        {/* Skills */}
                        <div className="flex flex-wrap gap-2">
                          {node.skills.map((s, j) => (
                            <span
                              key={j}
                              className="px-3 py-1 rounded-full bg-bg3 border border-border text-xs text-muted2"
                            >
                              {s}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Advantages & Gaps */}
            <div className="grid md:grid-cols-2 gap-4 mb-8">
              <div className="bg-bg2/80 backdrop-blur-xl border border-border rounded-xl p-5">
                <div className="text-xs text-lime uppercase tracking-[0.1em] font-bold mb-3">
                  Твоё преимущество
                </div>
                <div className="flex flex-col gap-3">
                  {result.advantages.map((a, i) => (
                    <div key={i} className="flex gap-3 items-start">
                      <div className="w-1.5 h-1.5 rounded-full bg-lime mt-1.5 shrink-0" />
                      <span className="text-sm text-muted2 leading-relaxed">{a}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-bg2/80 backdrop-blur-xl border border-border rounded-xl p-5">
                <div className="text-xs text-amber uppercase tracking-[0.1em] font-bold mb-3">
                  Твой gap
                </div>
                <div className="flex flex-col gap-3">
                  {result.gaps.map((g, i) => (
                    <div key={i} className="flex gap-3 items-start">
                      <div className="w-1.5 h-1.5 rounded-full bg-amber mt-1.5 shrink-0" />
                      <span className="text-sm text-muted2 leading-relaxed">{g}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={handleShare}
                className="flex-1 py-3 rounded-full border border-border text-muted2 hover:text-text hover:border-muted text-sm font-medium transition-all cursor-pointer flex items-center justify-center gap-2"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                Поделиться в Telegram
              </button>
              <button
                onClick={() => window.print()}
                className="flex-1 py-3 rounded-full border border-border text-muted2 hover:text-text hover:border-muted text-sm font-medium transition-all cursor-pointer flex items-center justify-center gap-2"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                Скачать PDF
              </button>
            </div>

            <button
              onClick={onClose}
              className="w-full mt-4 py-3.5 rounded-full bg-lime text-bg font-bold text-sm tracking-wide hover:brightness-110 transition-all cursor-pointer"
            >
              Начать путь
            </button>
          </div>
        )}
      </div>

      {/* CSS animations */}
      <style jsx>{`
        @keyframes cm-float {
          0%, 100% { transform: translateY(0) translateX(0); opacity: 0.08; }
          50% { transform: translateY(-25px) translateX(15px); opacity: 0.2; }
        }
        @keyframes cm-pulse {
          0%, 100% { transform: translate(-50%, -50%) scale(1); opacity: 0.5; }
          50% { transform: translate(-50%, -50%) scale(1.5); opacity: 1; }
        }
        @keyframes cm-bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-8px); }
        }
        @keyframes cm-fadeUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  )
}
