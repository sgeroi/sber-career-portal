'use client'

import { useRef, useState, useEffect, useCallback } from 'react'

type Stage = 'idle' | 'preview' | 'recording' | 'review' | 'analyzing' | 'result'

interface AIFeedback {
  confidence: number
  skills: string[]
  assessment: string
}

export default function VideoSection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const playbackRef = useRef<HTMLVideoElement>(null)
  const mediaRecorderRef = useRef<MediaRecorder | null>(null)
  const streamRef = useRef<MediaStream | null>(null)
  const chunksRef = useRef<Blob[]>([])
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null)

  const [visible, setVisible] = useState(false)
  const [stage, setStage] = useState<Stage>('idle')
  const [error, setError] = useState<string | null>(null)
  const [seconds, setSeconds] = useState(0)
  const [recordedBlob, setRecordedBlob] = useState<Blob | null>(null)
  const [recordedUrl, setRecordedUrl] = useState<string | null>(null)
  const [feedback, setFeedback] = useState<AIFeedback | null>(null)

  // Intersection observer for fade-in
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

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      stopAllTracks()
      if (timerRef.current) clearInterval(timerRef.current)
      if (recordedUrl) URL.revokeObjectURL(recordedUrl)
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const stopAllTracks = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop())
      streamRef.current = null
    }
  }, [])

  const formatTime = (s: number) => {
    const m = Math.floor(s / 60)
    const sec = s % 60
    return `${String(m).padStart(2, '0')}:${String(sec).padStart(2, '0')}`
  }

  // ---- State transitions ----

  const handleStartCamera = async () => {
    setError(null)

    // navigator.mediaDevices is undefined on insecure (HTTP) origins
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setError('Камера требует HTTPS. Откройте https://185.125.203.17:8141 (подтвердите сертификат).')
      return
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true })
      streamRef.current = stream
      setStage('preview')
      // Attach stream to video element after state update
      requestAnimationFrame(() => {
        if (videoRef.current) {
          videoRef.current.srcObject = stream
        }
      })
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : String(err)
      if (msg.includes('Permission') || msg.includes('NotAllowed')) {
        setError('Доступ к камере запрещён. Разрешите доступ в настройках браузера.')
      } else if (msg.includes('NotFound') || msg.includes('DevicesNotFound')) {
        setError('Камера или микрофон не найдены.')
      } else if (msg.includes('insecure') || msg.includes('secure context')) {
        setError('Камера требует HTTPS. Откройте https://185.125.203.17:8141 (подтвердите сертификат).')
      } else {
        setError(`Ошибка доступа к камере: ${msg}`)
      }
    }
  }

  const handleCancelPreview = () => {
    stopAllTracks()
    setStage('idle')
  }

  const handleStartRecording = () => {
    if (!streamRef.current) return
    chunksRef.current = []
    setSeconds(0)

    const mimeType = MediaRecorder.isTypeSupported('video/webm;codecs=vp9,opus')
      ? 'video/webm;codecs=vp9,opus'
      : MediaRecorder.isTypeSupported('video/webm;codecs=vp8,opus')
      ? 'video/webm;codecs=vp8,opus'
      : 'video/webm'

    const mr = new MediaRecorder(streamRef.current, { mimeType })
    mediaRecorderRef.current = mr

    mr.ondataavailable = (e) => {
      if (e.data.size > 0) chunksRef.current.push(e.data)
    }

    mr.onstop = () => {
      const blob = new Blob(chunksRef.current, { type: mimeType })
      const url = URL.createObjectURL(blob)
      if (recordedUrl) URL.revokeObjectURL(recordedUrl)
      setRecordedBlob(blob)
      setRecordedUrl(url)
      stopAllTracks()
      setStage('review')
    }

    mr.start(1000)
    setStage('recording')

    // Timer
    timerRef.current = setInterval(() => {
      setSeconds((prev) => {
        if (prev >= 119) {
          // Auto-stop at 2:00
          handleStopRecording()
          return 120
        }
        return prev + 1
      })
    }, 1000)
  }

  const handleStopRecording = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current)
      timerRef.current = null
    }
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
      mediaRecorderRef.current.stop()
    }
  }

  const handleReRecord = async () => {
    if (recordedUrl) URL.revokeObjectURL(recordedUrl)
    setRecordedBlob(null)
    setRecordedUrl(null)
    setSeconds(0)
    // Re-open camera
    await handleStartCamera()
  }

  const handleSubmit = () => {
    setStage('analyzing')
    setTimeout(() => {
      setFeedback({
        confidence: 87,
        skills: ['Коммуникабельность', 'Аналитическое мышление', 'Управление проектами'],
        assessment: 'Чёткая речь, структурированное мышление, хороший контакт с камерой',
      })
      setStage('result')
    }, 3000)
  }

  const handleReset = () => {
    if (recordedUrl) URL.revokeObjectURL(recordedUrl)
    setRecordedBlob(null)
    setRecordedUrl(null)
    setFeedback(null)
    setSeconds(0)
    setStage('idle')
  }

  // ---- Render helpers ----

  const renderIdle = () => (
    <div className="flex flex-col md:flex-row gap-12 md:gap-16 items-center">
      {/* Left: prompt card */}
      <div className="flex-1 w-full max-w-md">
        <div className="relative aspect-video rounded-2xl bg-bg2 border border-border overflow-hidden flex items-center justify-center p-8">
          <div className="text-center">
            <div className="w-16 h-16 rounded-full border-2 border-muted/30 flex items-center justify-center mx-auto mb-5">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" className="text-muted/50">
                <path d="M23 7l-7 5 7 5V7z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                <rect x="1" y="5" width="15" height="14" rx="2" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            </div>
            <p className="text-sm text-muted2 leading-relaxed italic">
              &laquo;Расскажи, почему тебе интересно это направление и какой проект ты бы хотел реализовать?&raquo;
            </p>
          </div>
        </div>
      </div>

      {/* Right: text + CTA */}
      <div className="flex-1">
        <h2 className="font-display text-[clamp(24px,3.5vw,40px)] font-black leading-tight text-white tracking-tight mb-5">
          Познакомься с командой <span className="text-lime">лично</span>
        </h2>
        <p className="text-base text-muted2 leading-relaxed mb-8">
          Запиши 2-минутное видео вместо резюме. AI проанализирует и даст фидбэк сразу.
        </p>

        <div className="flex flex-col gap-4 mb-10">
          {[
            { icon: '🎙️', text: 'AI-анализ речи' },
            { icon: '⚡', text: 'Мгновенный фидбэк' },
            { icon: '📄', text: 'Без резюме' },
          ].map((item) => (
            <div key={item.text} className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-bg3 border border-border flex items-center justify-center text-lg shrink-0">
                {item.icon}
              </div>
              <span className="text-[15px] text-text font-medium">{item.text}</span>
            </div>
          ))}
        </div>

        <button
          onClick={handleStartCamera}
          className="inline-flex items-center gap-3 bg-lime text-black font-bold text-base px-8 py-4 rounded-full hover:brightness-110 transition-all cursor-pointer"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="shrink-0">
            <path d="M23 7l-7 5 7 5V7z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            <rect x="1" y="5" width="15" height="14" rx="2" stroke="currentColor" strokeWidth="2" />
          </svg>
          Включить камеру
        </button>

        {error && (
          <p className="mt-4 text-sm text-red-400">{error}</p>
        )}
      </div>
    </div>
  )

  const renderPreview = () => (
    <div className="max-w-2xl mx-auto text-center">
      <h2 className="font-display text-2xl md:text-3xl font-black text-white mb-2">Камера готова</h2>
      <p className="text-muted2 text-sm mb-6">Проверь, что тебя хорошо видно и слышно</p>

      <div className="relative aspect-video rounded-2xl bg-bg2 border border-border overflow-hidden mb-6">
        <video
          ref={videoRef}
          autoPlay
          muted
          playsInline
          className="w-full h-full object-cover"
        />
      </div>

      <div className="bg-bg2 border border-border rounded-xl p-4 mb-6 text-left">
        <p className="text-sm text-muted2 italic">
          &laquo;Расскажи, почему тебе интересно это направление и какой проект ты бы хотел реализовать?&raquo;
        </p>
      </div>

      <div className="flex items-center justify-center gap-4">
        <button
          onClick={handleStartRecording}
          className="inline-flex items-center gap-2 bg-lime text-black font-bold text-base px-8 py-4 rounded-full hover:brightness-110 transition-all cursor-pointer"
        >
          <div className="w-3 h-3 rounded-full bg-red-600" />
          Начать запись
        </button>
        <button
          onClick={handleCancelPreview}
          className="text-muted2 hover:text-white text-sm transition-colors cursor-pointer"
        >
          Отмена
        </button>
      </div>
    </div>
  )

  const renderRecording = () => (
    <div className="max-w-2xl mx-auto text-center">
      <div
        className="relative aspect-video rounded-2xl bg-bg2 border-2 border-lime/30 overflow-hidden mb-6"
        style={{ boxShadow: '0 0 40px rgba(170, 255, 62, 0.15)' }}
      >
        <video
          ref={videoRef}
          autoPlay
          muted
          playsInline
          className="w-full h-full object-cover"
        />

        {/* REC indicator */}
        <div className="absolute top-4 left-4 flex items-center gap-2 bg-black/60 backdrop-blur-sm rounded-full px-3 py-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-red-500 animate-pulse" />
          <span className="text-[11px] text-red-400 font-bold uppercase tracking-wider">REC</span>
        </div>

        {/* Timer */}
        <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-sm rounded-full px-3 py-1.5">
          <span className="text-[13px] text-white font-mono">
            {formatTime(seconds)} / 02:00
          </span>
        </div>

        {/* Progress bar */}
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-black/40">
          <div
            className="h-full bg-lime transition-all duration-1000 ease-linear"
            style={{ width: `${Math.min((seconds / 120) * 100, 100)}%` }}
          />
        </div>
      </div>

      <button
        onClick={handleStopRecording}
        className="inline-flex items-center gap-2 bg-red-600 text-white font-bold text-base px-8 py-4 rounded-full hover:bg-red-700 transition-all cursor-pointer"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
          <rect x="4" y="4" width="16" height="16" rx="2" />
        </svg>
        Остановить
      </button>
    </div>
  )

  const renderReview = () => (
    <div className="max-w-2xl mx-auto text-center">
      <h2 className="font-display text-2xl md:text-3xl font-black text-white mb-2">Проверь запись</h2>
      <p className="text-muted2 text-sm mb-6">
        Длительность: {formatTime(seconds)}
        {recordedBlob && ` • ${(recordedBlob.size / (1024 * 1024)).toFixed(1)} МБ`}
      </p>

      <div className="relative aspect-video rounded-2xl bg-bg2 border border-border overflow-hidden mb-6">
        {recordedUrl && (
          <video
            ref={playbackRef}
            src={recordedUrl}
            controls
            playsInline
            className="w-full h-full object-cover"
          />
        )}
      </div>

      <div className="flex items-center justify-center gap-4">
        <button
          onClick={handleSubmit}
          className="inline-flex items-center gap-2 bg-lime text-black font-bold text-base px-8 py-4 rounded-full hover:brightness-110 transition-all cursor-pointer"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M22 2L11 13" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M22 2L15 22L11 13L2 9L22 2Z" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Отправить
        </button>
        <button
          onClick={handleReRecord}
          className="text-muted2 hover:text-white text-sm transition-colors cursor-pointer"
        >
          Записать заново
        </button>
      </div>
    </div>
  )

  const renderAnalyzing = () => (
    <div className="max-w-md mx-auto text-center py-12">
      <div className="flex items-center justify-center gap-2 mb-6">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="w-3 h-3 rounded-full bg-lime"
            style={{
              animation: 'pulse 1.4s ease-in-out infinite',
              animationDelay: `${i * 0.2}s`,
            }}
          />
        ))}
      </div>
      <h2 className="font-display text-2xl font-black text-white mb-2">Анализируем видео...</h2>
      <p className="text-muted2 text-sm">AI обрабатывает речь, мимику и содержание</p>
    </div>
  )

  const renderResult = () => (
    <div className="max-w-lg mx-auto">
      {/* Success header */}
      <div className="text-center mb-8">
        <div className="w-16 h-16 rounded-full bg-lime/20 border border-lime/30 flex items-center justify-center mx-auto mb-4">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" className="text-lime">
            <path d="M20 6L9 17L4 12" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <h2 className="font-display text-2xl md:text-3xl font-black text-white mb-1">Отправлено рекрутеру</h2>
        <p className="text-muted2 text-sm">Ответ придёт в течение 24 часов</p>
      </div>

      {/* Feedback card */}
      {feedback && (
        <div className="bg-bg2 border border-border rounded-2xl p-6 mb-6 space-y-5">
          {/* Confidence */}
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted2">Уверенность</span>
            <span className="text-3xl font-black text-lime">{feedback.confidence}%</span>
          </div>

          <div className="h-px bg-border" />

          {/* Skills */}
          <div>
            <span className="text-sm text-muted2 block mb-3">Обнаруженные навыки</span>
            <div className="flex flex-wrap gap-2">
              {feedback.skills.map((skill) => (
                <span
                  key={skill}
                  className="text-xs font-medium bg-bg3 border border-border text-text px-3 py-1.5 rounded-full"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div className="h-px bg-border" />

          {/* Assessment */}
          <div>
            <span className="text-sm text-muted2 block mb-2">Общая оценка</span>
            <p className="text-[15px] text-text leading-relaxed">{feedback.assessment}</p>
          </div>
        </div>
      )}

      <div className="text-center">
        <button
          onClick={handleReset}
          className="text-muted2 hover:text-lime text-sm transition-colors cursor-pointer"
        >
          ← Вернуться на главную
        </button>
      </div>
    </div>
  )

  // ---- Main render ----

  const renderStage = () => {
    switch (stage) {
      case 'idle': return renderIdle()
      case 'preview': return renderPreview()
      case 'recording': return renderRecording()
      case 'review': return renderReview()
      case 'analyzing': return renderAnalyzing()
      case 'result': return renderResult()
    }
  }

  return (
    <section
      ref={sectionRef}
      className="relative py-24 md:py-32 px-6 md:px-20 overflow-hidden"
    >
      <div
        className="relative z-10 max-w-5xl mx-auto transition-all duration-1000 ease-out"
        style={{
          opacity: visible ? 1 : 0,
          transform: visible ? 'translateY(0)' : 'translateY(40px)',
        }}
      >
        {renderStage()}
      </div>

      <style jsx>{`
        @keyframes pulse {
          0%, 80%, 100% { opacity: 0.3; transform: scale(0.8); }
          40% { opacity: 1; transform: scale(1.2); }
        }
      `}</style>
    </section>
  )
}
