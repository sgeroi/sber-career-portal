'use client'

import { useEffect, useRef, useState, useCallback } from 'react'

export type CandidateProfile = {
  answers: string[]
  matchedTeam: string
  matchScore: number
  summary: string
}

type Message = {
  role: 'ai' | 'user'
  text: string
  typing?: boolean
}

const AI_QUESTIONS = [
  'Привет! Я — AI-рекрутер Сбера. Давай поговорим. Что тебя больше всего заводит в работе?',
  'Расскажи о проекте, которым ты больше всего гордишься.',
  'Если бы ты мог решить одну проблему масштаба страны — какую?',
]

const AI_ACKS = [
  'Интересно! Это говорит о тебе многое.',
  'Впечатляет. Вижу в этом сильный паттерн.',
]

const TEAMS = [
  { name: 'AI Research', color: '#8b5cf6', keywords: ['ml', 'ai', 'нейросет', 'модел', 'данн', 'research', 'алгоритм', 'обучен', 'искусственн'] },
  { name: 'Платежи', color: '#14b8a6', keywords: ['платеж', 'финанс', 'банк', 'деньг', 'транзакц', 'перевод', 'карт', 'оплат'] },
  { name: 'Risk & Fraud', color: '#ef4444', keywords: ['риск', 'fraud', 'мошенн', 'безопасн', 'защит', 'аналитик', 'аномал'] },
  { name: 'SberCloud', color: '#3b82f6', keywords: ['cloud', 'облак', 'инфраструктур', 'devops', 'kubernetes', 'серверн', 'масштаб'] },
  { name: 'UX & Product', color: '#f59e0b', keywords: ['дизайн', 'ux', 'ui', 'продукт', 'интерфейс', 'пользовател', 'опыт', 'удобств'] },
  { name: 'Кибербезопасность', color: '#10b981', keywords: ['кибер', 'безопасн', 'хакер', 'взлом', 'криптограф', 'шифрован', 'уязвим'] },
  { name: 'Мобильный банк', color: '#06b6d4', keywords: ['мобильн', 'приложен', 'ios', 'android', 'swift', 'kotlin', 'flutter', 'телефон'] },
  { name: 'HR Tech', color: '#ec4899', keywords: ['hr', 'люд', 'команд', 'найм', 'культур', 'обучен', 'рост', 'сотрудник', 'талант'] },
]

type Employee = {
  name: string
  previousRole: string
  currentRole: string
  years: number
  quote: string
}

const TEAM_EMPLOYEES: Record<string, Employee[]> = {
  'AI Research': [
    { name: 'Алексей Петров', previousRole: 'ML-инженер в Яндексе', currentRole: 'Principal Research Scientist', years: 4, quote: 'Здесь я работаю с моделями, которые используют миллионы людей' },
    { name: 'Мария Козлова', previousRole: 'Data Scientist в стартапе', currentRole: 'Lead ML Engineer', years: 3, quote: 'За 3 года прошла путь от джуна до лида — такой рост возможен только здесь' },
    { name: 'Дмитрий Ан', previousRole: 'Аспирант НИУ ВШЭ', currentRole: 'Senior Research Engineer', years: 2, quote: 'Мои исследования превращаются в продукты для 100M+ пользователей' },
  ],
  'Платежи': [
    { name: 'Ирина Волкова', previousRole: 'Разработчик в Тинькофф', currentRole: 'Tech Lead платёжного ядра', years: 5, quote: 'Каждый день через мой код проходят миллиарды рублей' },
    { name: 'Сергей Лим', previousRole: 'Backend-разработчик в fintech', currentRole: 'Senior Platform Engineer', years: 3, quote: 'Масштаб задач здесь невозможно представить, пока не окажешься внутри' },
    { name: 'Анна Белова', previousRole: 'Аналитик в банке', currentRole: 'Product Owner Transfers', years: 4, quote: 'Я создаю продукт, которым пользуется вся моя семья' },
  ],
  'Risk & Fraud': [
    { name: 'Олег Чернов', previousRole: 'Аналитик в Group-IB', currentRole: 'Head of Fraud Detection', years: 5, quote: 'Мы спасаем людям деньги каждый день — это лучшая мотивация' },
    { name: 'Екатерина Рыжова', previousRole: 'Data Analyst в ритейле', currentRole: 'Senior Risk Analyst', years: 3, quote: 'Находить мошенников в данных — как решать детективные загадки' },
    { name: 'Артём Касимов', previousRole: 'Разработчик в Kaspersky', currentRole: 'Lead Anti-Fraud Engineer', years: 4, quote: 'Здесь я на передовой борьбы с киберпреступностью' },
  ],
  'SberCloud': [
    { name: 'Никита Орлов', previousRole: 'DevOps в Mail.ru Cloud', currentRole: 'Principal Cloud Architect', years: 4, quote: 'Я проектирую инфраструктуру, на которой работает целая экосистема' },
    { name: 'Владимир Тан', previousRole: 'SRE в Avito', currentRole: 'Senior Platform Engineer', years: 3, quote: 'Масштаб наших систем — это вызов, который держит в тонусе каждый день' },
    { name: 'Дарья Миронова', previousRole: 'Системный администратор', currentRole: 'Cloud Solutions Engineer', years: 2, quote: 'Из сисадмина в облачного архитектора — это мой путь в Сбере' },
  ],
  'UX & Product': [
    { name: 'Полина Жукова', previousRole: 'UX-дизайнер в Ozon', currentRole: 'Head of Product Design', years: 4, quote: 'Мои решения влияют на опыт 100 миллионов пользователей' },
    { name: 'Максим Греков', previousRole: 'Product Manager в стартапе', currentRole: 'Senior Product Owner', years: 3, quote: 'Здесь я научился думать масштабом страны' },
    { name: 'Лиза Новикова', previousRole: 'UX-researcher фрилансер', currentRole: 'Lead UX Researcher', years: 2, quote: 'Исследования здесь — это не формальность, а основа решений' },
  ],
  'Кибербезопасность': [
    { name: 'Роман Щербаков', previousRole: 'Пентестер в Positive Tech', currentRole: 'Head of Red Team', years: 5, quote: 'Я атакую системы Сбера, чтобы сделать их неприступными' },
    { name: 'Алиса Фёдорова', previousRole: 'SOC-аналитик', currentRole: 'Senior Threat Hunter', years: 3, quote: 'Каждый день — новый вызов, и ни одного скучного дня за 3 года' },
    { name: 'Тимур Гафуров', previousRole: 'Криптограф в НИИ', currentRole: 'Lead Security Architect', years: 4, quote: 'Защищать данные 100M людей — миссия, которая вдохновляет' },
  ],
  'Мобильный банк': [
    { name: 'Кирилл Смирнов', previousRole: 'iOS-разработчик в Revolut', currentRole: 'Lead Mobile Architect', years: 4, quote: 'СберБанк Онлайн — #1 в AppStore, и это моя заслуга тоже' },
    { name: 'Юлия Ким', previousRole: 'Android-разработчик в VK', currentRole: 'Senior Mobile Engineer', years: 3, quote: 'Мой код в кармане у каждого второго человека в стране' },
    { name: 'Денис Павлов', previousRole: 'Flutter-разработчик', currentRole: 'Mobile Platform Lead', years: 2, quote: 'Перешёл с Flutter на натив — и не жалею ни секунды' },
  ],
  'HR Tech': [
    { name: 'Наталья Соколова', previousRole: 'HR-менеджер в KPMG', currentRole: 'Product Owner HR Platform', years: 4, quote: 'Я автоматизировала HR для 300 000 сотрудников' },
    { name: 'Андрей Воронов', previousRole: 'Fullstack-разработчик', currentRole: 'Senior HR Tech Engineer', years: 3, quote: 'Tech + HR — это комбо, которое меняет жизнь людей' },
    { name: 'Оксана Демидова', previousRole: 'L&D-специалист', currentRole: 'Head of Learning Tech', years: 5, quote: 'Я создаю платформу, на которой учатся тысячи людей каждый день' },
  ],
}

const TEAM_REASONS: Record<string, string[]> = {
  'AI Research': [
    'Твой интерес к интеллектуальным вызовам совпадает с духом исследований',
    'Ты мыслишь системно — ключевое качество для ML-инженера',
    'Масштаб задач, которые тебя вдохновляют, соответствует амбициям команды',
  ],
  'Платежи': [
    'Ты ценишь надёжность и точность — это ДНК платёжной инфраструктуры',
    'Финансовая грамотность в сочетании с техническим мышлением — редкость',
    'Твой фокус на результат отлично вписывается в product-driven культуру',
  ],
  'Risk & Fraud': [
    'Ты умеешь видеть паттерны там, где другие видят хаос',
    'Аналитический склад ума — must-have для борьбы с мошенничеством',
    'Ты мотивирован задачами, где на кону реальные деньги людей',
  ],
  'SberCloud': [
    'Ты думаешь масштабом — идеально для облачной платформы',
    'Инфраструктурное мышление считывается в каждом ответе',
    'Тебе нравится строить фундамент, на котором работает всё остальное',
  ],
  'UX & Product': [
    'Ты ставишь пользователя в центр — это основа продуктового мышления',
    'Эмпатия + системность = идеальный продуктовый профиль',
    'Ты видишь проблемы как возможности для улучшения опыта',
  ],
  'Кибербезопасность': [
    'Ты думаешь как защитник — ключевое качество для ИБ',
    'Системное мышление + паранойя = лучшая комбинация для кибербеза',
    'Твоя мотивация защищать людей идеально ложится на миссию команды',
  ],
  'Мобильный банк': [
    'Ты чувствуешь мобильный UX на интуитивном уровне',
    'Внимание к деталям — must-have для мобильной разработки',
    'Ты хочешь, чтобы твой продукт был в кармане у миллионов',
  ],
  'HR Tech': [
    'Ты искренне интересуешься людьми и командной динамикой',
    'Tech + human — редкое сочетание, которое мы ищем',
    'Ты веришь, что технологии могут сделать работу лучше для каждого',
  ],
}

function matchTeam(answers: string[]): { team: typeof TEAMS[0]; score: number } {
  const combined = answers.join(' ').toLowerCase()
  const scores = TEAMS.map((team) => {
    const hits = team.keywords.filter((kw) => combined.includes(kw)).length
    return { team, hits }
  })
  scores.sort((a, b) => b.hits - a.hits)
  // If no keywords match, pick random
  const best = scores[0].hits > 0 ? scores[0] : scores[Math.floor(Math.random() * scores.length)]
  const score = 85 + Math.floor(Math.random() * 13) // 85-97
  return { team: best.team, score }
}

export default function AIDialog({
  isOpen,
  onClose,
  onComplete,
}: {
  isOpen: boolean
  onClose: () => void
  onComplete: (profile: CandidateProfile) => void
}) {
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState('')
  const [questionIndex, setQuestionIndex] = useState(0)
  const [isTyping, setIsTyping] = useState(false)
  const [phase, setPhase] = useState<'chat' | 'processing' | 'result'>('chat')
  const [result, setResult] = useState<{ team: typeof TEAMS[0]; score: number; summary: string } | null>(null)
  const [userAnswers, setUserAnswers] = useState<string[]>([])
  const [displayedText, setDisplayedText] = useState('')
  const [typingMessageIndex, setTypingMessageIndex] = useState(-1)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [])

  // Typewriter effect
  useEffect(() => {
    if (typingMessageIndex < 0 || typingMessageIndex >= messages.length) return
    const fullText = messages[typingMessageIndex].text
    if (displayedText.length >= fullText.length) {
      setIsTyping(false)
      setTypingMessageIndex(-1)
      return
    }
    const timer = setTimeout(() => {
      setDisplayedText(fullText.slice(0, displayedText.length + 1))
      scrollToBottom()
    }, 20 + Math.random() * 30)
    return () => clearTimeout(timer)
  }, [displayedText, typingMessageIndex, messages, scrollToBottom])

  // Initial message
  useEffect(() => {
    if (isOpen && messages.length === 0) {
      const timer = setTimeout(() => {
        typeAIMessage(AI_QUESTIONS[0])
      }, 600)
      return () => clearTimeout(timer)
    }
  }, [isOpen]) // eslint-disable-line react-hooks/exhaustive-deps

  // Reset on close
  useEffect(() => {
    if (!isOpen) {
      setMessages([])
      setInput('')
      setQuestionIndex(0)
      setIsTyping(false)
      setPhase('chat')
      setResult(null)
      setUserAnswers([])
      setDisplayedText('')
      setTypingMessageIndex(-1)
    }
  }, [isOpen])

  useEffect(() => {
    scrollToBottom()
  }, [messages, scrollToBottom])

  const typeAIMessage = (text: string) => {
    setIsTyping(true)
    setDisplayedText('')
    const newMsg: Message = { role: 'ai', text }
    setMessages((prev) => {
      const updated = [...prev, newMsg]
      setTypingMessageIndex(updated.length - 1)
      return updated
    })
  }

  const handleSend = () => {
    if (!input.trim() || isTyping || phase !== 'chat') return
    const userText = input.trim()
    setInput('')
    setMessages((prev) => [...prev, { role: 'user', text: userText }])
    const newAnswers = [...userAnswers, userText]
    setUserAnswers(newAnswers)

    const nextQ = questionIndex + 1
    setQuestionIndex(nextQ)

    if (nextQ < AI_QUESTIONS.length) {
      // Show acknowledgment, then next question
      setTimeout(() => {
        typeAIMessage(AI_ACKS[nextQ - 1])
        setTimeout(() => {
          typeAIMessage(AI_QUESTIONS[nextQ])
        }, 2000)
      }, 800)
    } else {
      // All questions answered — process
      setTimeout(() => {
        typeAIMessage(AI_ACKS[1])
        setTimeout(() => {
          setPhase('processing')
          setTimeout(() => {
            const { team, score } = matchTeam(newAnswers)
            const summary = `Профиль: аналитик-визионер с фокусом на ${team.name.toLowerCase()}. Сильные стороны: системное мышление, амбиция, ориентация на результат.`
            setResult({ team, score, summary })
            setPhase('result')
            onComplete({
              answers: newAnswers,
              matchedTeam: team.name,
              matchScore: score,
              summary,
            })
          }, 3000)
        }, 2000)
      }, 800)
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') handleSend()
  }

  const handleRestart = () => {
    setMessages([])
    setInput('')
    setQuestionIndex(0)
    setIsTyping(false)
    setPhase('chat')
    setResult(null)
    setUserAnswers([])
    setDisplayedText('')
    setTypingMessageIndex(-1)
    setTimeout(() => {
      typeAIMessage(AI_QUESTIONS[0])
    }, 600)
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-60 flex flex-col bg-bg/98 backdrop-blur-xl">
      {/* Subtle animated bg dots */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {Array.from({ length: 30 }).map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 rounded-full bg-lime/10"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `float-particle ${6 + Math.random() * 8}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 5}s`,
            }}
          />
        ))}
      </div>

      {/* Header */}
      <div className="relative z-10 flex items-center justify-between px-6 py-4 border-b border-border">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-lime/20 flex items-center justify-center">
            <div className="w-3 h-3 rounded-full bg-lime animate-pulse" />
          </div>
          <div>
            <div className="text-sm font-semibold text-text">AI-рекрутер</div>
            <div className="text-xs text-muted">Сбер Карьера</div>
          </div>
        </div>
        <button
          onClick={onClose}
          className="w-10 h-10 rounded-full border border-border hover:border-muted flex items-center justify-center text-muted hover:text-text transition-colors cursor-pointer"
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M12 4L4 12M4 4l8 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </button>
      </div>

      {/* Messages area */}
      <div className="relative z-10 flex-1 overflow-y-auto px-4 md:px-6 py-6">
        <div className="max-w-2xl mx-auto flex flex-col gap-4">
          {messages.map((msg, i) => {
            const isAI = msg.role === 'ai'
            const isCurrentlyTyping = i === typingMessageIndex
            const textToShow = isCurrentlyTyping ? displayedText : msg.text

            return (
              <div
                key={i}
                className={`flex ${isAI ? 'justify-start' : 'justify-end'}`}
                style={{ animation: 'fadeUp 0.3s ease forwards' }}
              >
                <div
                  className={`max-w-[85%] md:max-w-[70%] px-5 py-3.5 rounded-2xl text-[15px] leading-relaxed ${
                    isAI
                      ? 'bg-bg3 text-text rounded-tl-sm border border-border'
                      : 'bg-lime text-bg font-medium rounded-tr-sm'
                  }`}
                >
                  {textToShow}
                  {isCurrentlyTyping && (
                    <span
                      className="inline-block w-2 h-4 bg-lime ml-0.5 align-middle"
                      style={{ animation: 'blink 1s infinite' }}
                    />
                  )}
                </div>
              </div>
            )
          })}

          {/* Processing phase */}
          {phase === 'processing' && (
            <div className="flex justify-center py-12" style={{ animation: 'fadeUp 0.3s ease forwards' }}>
              <div className="flex flex-col items-center gap-6">
                {/* Neural network visualization */}
                <div className="relative w-20 h-20">
                  {[0, 1, 2, 3, 4, 5].map((i) => (
                    <div
                      key={i}
                      className="absolute w-3 h-3 rounded-full bg-lime/60"
                      style={{
                        left: `${50 + 35 * Math.cos((i * Math.PI * 2) / 6)}%`,
                        top: `${50 + 35 * Math.sin((i * Math.PI * 2) / 6)}%`,
                        transform: 'translate(-50%, -50%)',
                        animation: `pulse-node ${1 + i * 0.2}s ease-in-out infinite`,
                      }}
                    />
                  ))}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div
                      className="w-5 h-5 rounded-full bg-lime"
                      style={{ animation: 'pulse-node 0.8s ease-in-out infinite' }}
                    />
                  </div>
                </div>
                <div className="text-sm text-muted font-medium">Анализирую твой профиль...</div>
                <div className="flex gap-1.5">
                  {[0, 1, 2].map((i) => (
                    <div
                      key={i}
                      className="w-2 h-2 rounded-full bg-lime/50"
                      style={{
                        animation: 'bounce-dot 1.2s ease-in-out infinite',
                        animationDelay: `${i * 0.2}s`,
                      }}
                    />
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Result phase */}
          {phase === 'result' && result && (
            <div className="max-w-2xl mx-auto w-full mt-4 flex flex-col gap-6">
              {/* Team match card */}
              <div
                style={{ animation: 'fadeUp 0.5s ease forwards' }}
              >
                <div className="relative rounded-2xl p-[1px] bg-gradient-to-br from-lime/50 via-green/30 to-purple/30">
                  <div className="rounded-2xl bg-bg2/95 backdrop-blur-xl p-6 md:p-8">
                    <div className="text-xs text-muted uppercase tracking-[0.15em] font-bold mb-4">
                      Твоя команда
                    </div>

                    <div className="flex items-center gap-3 mb-2">
                      <div
                        className="w-4 h-4 rounded-full"
                        style={{ backgroundColor: result.team.color }}
                      />
                      <h3 className="font-display text-2xl md:text-3xl font-bold text-text">
                        {result.team.name}
                      </h3>
                    </div>

                    {/* Score bar */}
                    <div className="flex items-center gap-3 mb-6">
                      <div className="flex-1 h-2 rounded-full bg-border overflow-hidden">
                        <div
                          className="h-full rounded-full bg-lime transition-all duration-1000 ease-out"
                          style={{ width: `${result.score}%` }}
                        />
                      </div>
                      <span className="text-lime font-display font-bold text-lg">{result.score}%</span>
                    </div>

                    {/* Reasons */}
                    <div className="flex flex-col gap-3 mb-6">
                      {(TEAM_REASONS[result.team.name] || TEAM_REASONS['AI Research']).map(
                        (reason, i) => (
                          <div key={i} className="flex gap-3 items-start">
                            <div className="w-1.5 h-1.5 rounded-full bg-lime mt-2 shrink-0" />
                            <span className="text-sm text-muted2 leading-relaxed">{reason}</span>
                          </div>
                        )
                      )}
                    </div>

                    <div className="text-xs text-muted leading-relaxed mb-6 p-3 rounded-lg bg-bg3/50 border border-border">
                      {result.summary}
                    </div>

                    <button
                      className="w-full py-3.5 rounded-full bg-lime text-bg font-bold text-sm tracking-wide hover:brightness-110 transition-all cursor-pointer"
                      onClick={onClose}
                    >
                      Познакомиться с командой
                    </button>

                    <button
                      className="w-full py-2.5 text-sm text-muted hover:text-text transition-colors mt-2 cursor-pointer"
                      onClick={handleRestart}
                    >
                      Попробовать снова
                    </button>
                  </div>
                </div>
              </div>

              {/* Employee cards — "People who were in your place" */}
              <div style={{ animation: 'fadeUp 0.6s ease forwards' }}>
                <h4 className="font-display text-lg font-bold text-text mb-4">
                  Люди, которые были на твоём месте
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {(TEAM_EMPLOYEES[result.team.name] || TEAM_EMPLOYEES['AI Research']).map(
                    (emp, i) => {
                      const initials = emp.name
                        .split(' ')
                        .map((w) => w[0])
                        .join('')
                      return (
                        <div
                          key={i}
                          className="rounded-xl border border-border bg-bg2/80 backdrop-blur-sm p-5 flex flex-col gap-3 opacity-0"
                          style={{
                            animation: `employeeCardIn 0.5s ease forwards`,
                            animationDelay: `${0.8 + i * 0.2}s`,
                          }}
                        >
                          {/* Avatar + name */}
                          <div className="flex items-center gap-3">
                            <div
                              className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold text-white shrink-0"
                              style={{ backgroundColor: result.team.color }}
                            >
                              {initials}
                            </div>
                            <div>
                              <div className="text-sm font-semibold text-text">{emp.name}</div>
                              <div className="flex items-center gap-1.5 mt-0.5">
                                <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-lime/15 text-lime font-medium">
                                  {emp.years} {emp.years === 1 ? 'год' : emp.years < 5 ? 'года' : 'лет'}
                                </span>
                              </div>
                            </div>
                          </div>
                          {/* Career path */}
                          <div className="text-xs text-muted2 leading-relaxed">
                            <span className="text-muted">{emp.previousRole}</span>
                            <span className="mx-1.5 text-lime">→</span>
                            <span className="text-text font-medium">{emp.currentRole}</span>
                          </div>
                          {/* Quote */}
                          <div className="text-xs text-muted italic leading-relaxed mt-auto">
                            &laquo;{emp.quote}&raquo;
                          </div>
                        </div>
                      )
                    }
                  )}
                </div>
              </div>

              {/* Personal route timeline */}
              <div
                className="opacity-0"
                style={{ animation: 'fadeUp 0.5s ease forwards', animationDelay: '1.6s' }}
              >
                <h4 className="font-display text-lg font-bold text-text mb-5">
                  Твой маршрут
                </h4>
                <div className="relative flex items-start justify-between gap-2 px-2">
                  {/* Connecting line */}
                  <div className="absolute top-3 left-6 right-6 h-[2px] bg-border" />
                  <div className="absolute top-3 left-6 h-[2px] bg-lime" style={{ width: 'calc(25% - 12px)' }} />

                  {[
                    { label: 'AI-диалог', status: 'completed' as const },
                    { label: 'Знакомство с командой', status: 'current' as const },
                    { label: 'Видео-отклик', status: 'upcoming' as const },
                    { label: 'Решение за 24 часа', status: 'upcoming' as const },
                  ].map((step, i) => (
                    <div key={i} className="relative flex flex-col items-center text-center flex-1 z-10">
                      <div
                        className={`w-6 h-6 rounded-full flex items-center justify-center mb-2 ${
                          step.status === 'completed'
                            ? 'bg-lime'
                            : step.status === 'current'
                            ? 'bg-bg border-2 border-lime'
                            : 'bg-bg border-2 border-border'
                        }`}
                      >
                        {step.status === 'completed' && (
                          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                            <path d="M2.5 6L5 8.5L9.5 4" stroke="#060606" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        )}
                        {step.status === 'current' && (
                          <div className="w-2 h-2 rounded-full bg-lime" style={{ animation: 'pulse-node 1.5s ease-in-out infinite' }} />
                        )}
                        {step.status === 'upcoming' && (
                          <div className="w-1.5 h-1.5 rounded-full bg-border" />
                        )}
                      </div>
                      <span className={`text-[11px] leading-tight font-medium ${
                        step.status === 'completed'
                          ? 'text-lime'
                          : step.status === 'current'
                          ? 'text-text'
                          : 'text-muted'
                      }`}>
                        {step.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Input area */}
      {phase === 'chat' && (
        <div className="relative z-10 px-4 md:px-6 py-4 border-t border-border">
          <div className="max-w-2xl mx-auto flex gap-3">
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={isTyping ? 'AI печатает...' : 'Напиши ответ...'}
              disabled={isTyping}
              className="flex-1 bg-bg3 border border-border rounded-full px-5 py-3 text-[15px] text-text placeholder:text-muted focus:outline-none focus:border-lime/50 transition-colors disabled:opacity-50"
            />
            <button
              onClick={handleSend}
              disabled={!input.trim() || isTyping}
              className="w-12 h-12 rounded-full bg-lime flex items-center justify-center text-bg shrink-0 hover:brightness-110 transition-all disabled:opacity-30 cursor-pointer disabled:cursor-not-allowed"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                <path
                  d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>
        </div>
      )}

      {/* CSS animations */}
      <style jsx>{`
        @keyframes float-particle {
          0%, 100% { transform: translateY(0) translateX(0); opacity: 0.1; }
          50% { transform: translateY(-20px) translateX(10px); opacity: 0.3; }
        }
        @keyframes pulse-node {
          0%, 100% { transform: translate(-50%, -50%) scale(1); opacity: 0.6; }
          50% { transform: translate(-50%, -50%) scale(1.4); opacity: 1; }
        }
        @keyframes bounce-dot {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-8px); }
        }
        @keyframes employeeCardIn {
          0% { opacity: 0; transform: translateY(16px); }
          100% { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  )
}
