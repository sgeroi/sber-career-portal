'use client'

import { useState } from 'react'
import Link from 'next/link'

type Status = 'Новый' | 'На рассмотрении' | 'Собеседование' | 'Оффер'

interface Candidate {
  id: number
  name: string
  initials: string
  avatarColor: string
  matchScore: number
  team: string
  aiSummary: string
  fullSummary: string
  skills: string[]
  status: Status
  timeSince: string
  videoTranscript: string[]
  hardSkills: number
  softSkills: number
  careerPotential: 'Высокий' | 'Средний' | 'Низкий'
}

const candidates: Candidate[] = [
  {
    id: 1,
    name: 'Елена Петрова',
    initials: 'ЕП',
    avatarColor: 'from-lime/30 to-green/30',
    matchScore: 96,
    team: 'SberTech — Platform Engineering',
    aiSummary: 'Сильный бэкенд-разработчик с опытом микросервисной архитектуры и высоким потенциалом роста.',
    fullSummary: 'Елена — опытный бэкенд-разработчик с 6-летним стажем в микросервисной архитектуре. Работала в Яндексе и VK, где проектировала высоконагруженные системы. Демонстрирует глубокое понимание распределённых систем и отличные коммуникативные навыки. AI-модель оценивает её потенциал роста до Staff Engineer в течение 2 лет.',
    skills: ['Go', 'Kubernetes', 'PostgreSQL', 'gRPC', 'CI/CD'],
    status: 'Новый',
    timeSince: '2 часа назад',
    videoTranscript: [
      '— Расскажите о своём самом сложном проекте.',
      'Елена: Мы мигрировали монолит на 200+ микросервисов за 8 месяцев. Я была ответственна за service mesh.',
      '— Как вы решали проблемы с latency?',
      'Елена: Внедрили circuit breaker pattern и оптимизировали сериализацию. Снизили p99 с 800ms до 120ms.',
      '— Почему хотите в Сбер?',
      'Елена: Масштаб задач. 100 млн пользователей — это другой уровень инженерных вызовов.',
    ],
    hardSkills: 95,
    softSkills: 88,
    careerPotential: 'Высокий',
  },
  {
    id: 2,
    name: 'Максим Волков',
    initials: 'МВ',
    avatarColor: 'from-purple/30 to-purple/10',
    matchScore: 91,
    team: 'SberAI — ML Engineering',
    aiSummary: 'ML-инженер с публикациями и опытом в NLP, идеален для команды LLM-продуктов.',
    fullSummary: 'Максим — ML-инженер с 4 годами опыта в NLP и компьютерном зрении. Имеет 3 публикации на NeurIPS и EMNLP. Построил систему автоматической классификации документов, сократившую ручную обработку на 80%. AI-модель отмечает высокую техническую глубину и способность быстро осваивать новые подходы.',
    skills: ['Python', 'PyTorch', 'NLP', 'Transformers', 'MLOps'],
    status: 'На рассмотрении',
    timeSince: '5 часов назад',
    videoTranscript: [
      '— Какой ваш самый значимый ML-проект?',
      'Максим: Система классификации документов на базе BERT. Обрабатывает 50К документов в день.',
      '— Как вы следите за развитием области?',
      'Максим: Читаю arxiv ежедневно, участвую в Kaggle, веду Telegram-канал про ML.',
      '— Ваш подход к MLOps?',
      'Максим: Feature store + model registry + A/B тестирование. Автоматизация всего пайплайна.',
    ],
    hardSkills: 93,
    softSkills: 82,
    careerPotential: 'Высокий',
  },
  {
    id: 3,
    name: 'Дарья Новикова',
    initials: 'ДН',
    avatarColor: 'from-teal/30 to-teal/10',
    matchScore: 89,
    team: 'SberCloud — DevOps',
    aiSummary: 'DevOps-инженер с глубоким знанием облачных платформ и отличным culture fit.',
    fullSummary: 'Дарья — DevOps-инженер с 5-летним опытом работы с облачными инфраструктурами. Управляла кластерами из 500+ нод. Написала runbooks для команды из 15 человек и внедрила культуру reliability engineering. AI-модель прогнозирует рост до SRE Lead за 2 года на основе сходства с текущими тимлидами SberCloud.',
    skills: ['AWS', 'Terraform', 'Docker', 'Ansible', 'Linux'],
    status: 'Собеседование',
    timeSince: '3 часа назад',
    videoTranscript: [
      '— Опишите ваш подход к мониторингу.',
      'Дарья: Prometheus + Grafana + кастомные алерты. Главное — actionable алерты, а не шум.',
      '— Как справляетесь с инцидентами?',
      'Дарья: Runbooks + ротация on-call. После каждого инцидента — postmortem без blame culture.',
      '— Что привнесёте в команду?',
      'Дарья: Культуру reliability engineering. Хорошая инфра — это прежде всего процессы.',
    ],
    hardSkills: 90,
    softSkills: 86,
    careerPotential: 'Высокий',
  },
  {
    id: 4,
    name: 'Артём Козлов',
    initials: 'АК',
    avatarColor: 'from-amber/30 to-amber/10',
    matchScore: 84,
    team: 'SberMarketing — Growth',
    aiSummary: 'Маркетолог-аналитик с опытом в performance-маркетинге и глубоким пониманием unit-экономики.',
    fullSummary: 'Артём — маркетолог-аналитик с 3-летним опытом в performance-маркетинге. Вырастил конверсию на 40% за квартал через серию A/B тестов. Хорошо понимает unit-экономику и работает на стыке маркетинга и продукта. AI-модель отмечает аналитический склад ума и data-driven подход к принятию решений.',
    skills: ['Google Analytics', 'SQL', 'A/B тесты', 'CRM', 'Python'],
    status: 'На рассмотрении',
    timeSince: '1 день назад',
    videoTranscript: [
      '— Расскажите о своём лучшем результате.',
      'Артём: Вырастил конверсию воронки на 40% за квартал через серию из 12 A/B тестов.',
      '— Как вы принимаете решения?',
      'Артём: Всегда начинаю с данных. Если данных нет — проектирую эксперимент.',
      '— Что для вас важно в команде?',
      'Артём: Прозрачность и скорость. Не люблю политику и бесконечные согласования.',
    ],
    hardSkills: 82,
    softSkills: 80,
    careerPotential: 'Средний',
  },
  {
    id: 5,
    name: 'Игорь Сидоров',
    initials: 'ИС',
    avatarColor: 'from-coral/30 to-coral/10',
    matchScore: 81,
    team: 'SberDevices — Frontend',
    aiSummary: 'Frontend-разработчик с хорошим знанием React, переходит из небольшой компании.',
    fullSummary: 'Игорь — frontend-разработчик с 3 годами опыта в React и TypeScript. Работал в стартапе, где был единственным фронтендером и отвечал за весь UI. Хочет масштабных задач и менторства. AI-модель рекомендует собеседование с ментором команды для оценки потенциала роста до Senior уровня.',
    skills: ['React', 'TypeScript', 'Next.js', 'CSS', 'Figma'],
    status: 'Новый',
    timeSince: '2 дня назад',
    videoTranscript: [
      '— Почему решили сменить работу?',
      'Игорь: Хочу масштабных задач. В текущей компании я вырос из всех проектов.',
      '— Какой стек вам ближе?',
      'Игорь: React + TypeScript. Интересуюсь Server Components и Next.js App Router.',
      '— Как справляетесь со стрессом?',
      'Игорь: Спорт и планирование. Если задача большая — разбиваю на части.',
    ],
    hardSkills: 78,
    softSkills: 75,
    careerPotential: 'Средний',
  },
  {
    id: 6,
    name: 'Наталья Морозова',
    initials: 'НМ',
    avatarColor: 'from-green/30 to-lime/10',
    matchScore: 78,
    team: 'SberProduct — Product Management',
    aiSummary: 'Продакт-менеджер с опытом в B2C, сильное продуктовое мышление и навыки приоритизации.',
    fullSummary: 'Наталья — продакт-менеджер с 4-летним опытом в B2C продуктах. Руководила запуском мобильного приложения с 500К MAU. Сильна в приоритизации, понимании метрик и работе с кросс-функциональными командами. AI-модель видит потенциал для роста в Senior PM при работе с более сложными продуктовыми задачами.',
    skills: ['Jira', 'Amplitude', 'SQL', 'Figma', 'A/B тесты'],
    status: 'Оффер',
    timeSince: '5 дней назад',
    videoTranscript: [
      '— Расскажите о запуске продукта, которым гордитесь.',
      'Наталья: Мобильное приложение для финансового трекинга. За 6 месяцев — 500К MAU.',
      '— Как вы приоритизируете фичи?',
      'Наталья: RICE-фреймворк + custdev. Данные первичны, но интуиция тоже важна.',
      '— Как работаете с разработчиками?',
      'Наталья: Прозрачная документация, еженедельные синки, общие OKR.',
    ],
    hardSkills: 76,
    softSkills: 84,
    careerPotential: 'Высокий',
  },
]

const statusConfig: Record<Status, { bg: string; text: string }> = {
  'Новый': { bg: 'bg-lime/15 border-lime/25', text: 'text-lime' },
  'На рассмотрении': { bg: 'bg-amber/15 border-amber/25', text: 'text-amber' },
  'Собеседование': { bg: 'bg-purple/15 border-purple/25', text: 'text-purple' },
  'Оффер': { bg: 'bg-green/15 border-green/25', text: 'text-green-light' },
}

function StatCard({ value, label, accent }: { value: string; label: string; accent: string }) {
  return (
    <div className="bg-bg2 border border-border rounded-xl p-5 flex-1 min-w-[200px]">
      <div className={`font-display text-2xl md:text-3xl font-bold ${accent} mb-1`}>{value}</div>
      <div className="text-sm text-muted2">{label}</div>
    </div>
  )
}

function StatusPill({ status }: { status: Status }) {
  const config = statusConfig[status]
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border ${config.bg} ${config.text}`}>
      {status}
    </span>
  )
}

function SkillBar({ label, value }: { label: string; value: number }) {
  const color = value >= 85 ? 'bg-green' : value >= 70 ? 'bg-amber' : 'bg-coral'
  return (
    <div className="space-y-1.5">
      <div className="flex justify-between items-center">
        <span className="text-sm text-muted2">{label}</span>
        <span className="text-sm font-bold text-text">{value}%</span>
      </div>
      <div className="h-2.5 bg-bg rounded-full overflow-hidden">
        <div className={`h-full rounded-full ${color} transition-all duration-700`} style={{ width: `${value}%` }} />
      </div>
    </div>
  )
}

function CandidateModal({ candidate, onClose }: { candidate: Candidate; onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />

      {/* Modal */}
      <div className="relative bg-bg2 border border-border rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-bg2/95 backdrop-blur-sm border-b border-border p-6 flex items-start justify-between z-10">
          <div className="flex items-center gap-4">
            <div className={`w-14 h-14 rounded-full bg-gradient-to-br ${candidate.avatarColor} border border-white/10 flex items-center justify-center shrink-0`}>
              <span className="text-lg font-bold text-white">{candidate.initials}</span>
            </div>
            <div>
              <h2 className="font-display text-xl font-bold text-white">{candidate.name}</h2>
              <div className="text-sm text-muted2">{candidate.team}</div>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-muted2 hover:text-white transition-colors text-2xl leading-none cursor-pointer p-1"
          >
            &times;
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Match + Status */}
          <div className="flex items-center gap-3">
            <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-bold border ${
              candidate.matchScore >= 85 ? 'bg-green/20 text-green-light border-green/30' :
              candidate.matchScore >= 70 ? 'bg-amber/20 text-amber border-amber/30' :
              'bg-coral/20 text-coral border-coral/30'
            }`}>
              {candidate.matchScore}% match
            </span>
            <StatusPill status={candidate.status} />
            <span className="text-xs text-muted ml-auto">{candidate.timeSince}</span>
          </div>

          {/* Full AI Summary */}
          <div>
            <h3 className="font-display text-sm font-bold text-white mb-2">AI-саммари</h3>
            <p className="text-sm text-text/80 leading-relaxed bg-bg3/50 rounded-lg p-4 border border-border">
              {candidate.fullSummary}
            </p>
          </div>

          {/* Video Transcript */}
          <div>
            <h3 className="font-display text-sm font-bold text-white mb-2">Транскрипт видео-отклика</h3>
            <div className="bg-bg3/50 rounded-lg p-4 border border-border space-y-2">
              {candidate.videoTranscript.map((line, i) => (
                <p key={i} className={`text-sm leading-relaxed ${
                  line.startsWith('—') ? 'text-lime/80 font-medium' : 'text-text/70'
                }`}>
                  {line}
                </p>
              ))}
            </div>
          </div>

          {/* Skills Scores */}
          <div>
            <h3 className="font-display text-sm font-bold text-white mb-3">Оценка навыков</h3>
            <div className="space-y-3">
              <SkillBar label="Hard skills" value={candidate.hardSkills} />
              <SkillBar label="Soft skills" value={candidate.softSkills} />
            </div>
          </div>

          {/* Career Potential */}
          <div>
            <h3 className="font-display text-sm font-bold text-white mb-2">Карьерный потенциал</h3>
            <div className="flex items-center gap-2">
              <span className={`w-2.5 h-2.5 rounded-full ${
                candidate.careerPotential === 'Высокий' ? 'bg-green' :
                candidate.careerPotential === 'Средний' ? 'bg-amber' : 'bg-coral'
              }`} />
              <span className={`text-sm font-semibold ${
                candidate.careerPotential === 'Высокий' ? 'text-green-light' :
                candidate.careerPotential === 'Средний' ? 'text-amber' : 'text-coral'
              }`}>
                {candidate.careerPotential}
              </span>
            </div>
          </div>

          {/* Skills */}
          <div>
            <h3 className="font-display text-sm font-bold text-white mb-2">Навыки</h3>
            <div className="flex flex-wrap gap-1.5">
              {candidate.skills.map((skill) => (
                <span key={skill} className="px-2.5 py-1 rounded-md text-xs font-medium bg-bg3 text-muted2 border border-border">
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* CTA */}
          <button
            onClick={() => alert('Приглашение отправлено!')}
            className="w-full py-3 rounded-xl bg-lime text-bg font-bold text-sm hover:brightness-110 transition-all cursor-pointer"
          >
            Пригласить на собеседование
          </button>
        </div>
      </div>
    </div>
  )
}

export default function RecruiterPage() {
  const [selectedCandidate, setSelectedCandidate] = useState<Candidate | null>(null)

  return (
    <div className="min-h-screen bg-bg text-text">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-bg/90 backdrop-blur-xl border-b border-border">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/" className="text-lime font-display text-sm font-bold hover:text-lime/80 transition-colors no-underline">
              Войти в Сбер
            </Link>
            <div className="w-px h-5 bg-border" />
            <h1 className="font-display text-lg md:text-xl font-bold text-white">Панель рекрутера</h1>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8 space-y-8">
        {/* Stats row */}
        <div className="flex flex-wrap gap-4">
          <StatCard value="47" label="Новых кандидатов" accent="text-lime" />
          <StatCard value="38" label="AI-диалогов завершено" accent="text-purple" />
          <StatCard value="12" label="Видео-откликов" accent="text-teal" />
          <StatCard value="18 мин" label="Среднее время решения" accent="text-amber" />
        </div>

        {/* Candidate list header */}
        <div className="flex items-center justify-between">
          <h2 className="font-display text-lg font-bold text-white">Кандидаты</h2>
          <span className="text-sm text-muted">Сортировка: по match score</span>
        </div>

        {/* Candidate table */}
        <div className="space-y-3">
          {candidates
            .sort((a, b) => b.matchScore - a.matchScore)
            .map((c) => (
              <div
                key={c.id}
                className="bg-bg2 border border-border rounded-xl p-5 hover:border-lime/10 transition-all group"
              >
                <div className="flex flex-col md:flex-row md:items-center gap-4">
                  {/* Avatar + Name */}
                  <div className="flex items-center gap-3 md:w-[220px] shrink-0">
                    <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${c.avatarColor} border border-white/10 flex items-center justify-center shrink-0`}>
                      <span className="text-sm font-bold text-white">{c.initials}</span>
                    </div>
                    <div>
                      <div className="font-semibold text-white text-sm">{c.name}</div>
                      <div className="text-xs text-muted">{c.timeSince}</div>
                    </div>
                  </div>

                  {/* Team + Score */}
                  <div className="md:w-[240px] shrink-0">
                    <div className="text-sm text-muted2 mb-1">{c.team}</div>
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold border ${
                      c.matchScore >= 85 ? 'bg-green/20 text-green-light border-green/30' :
                      c.matchScore >= 70 ? 'bg-amber/20 text-amber border-amber/30' :
                      'bg-coral/20 text-coral border-coral/30'
                    }`}>
                      {c.matchScore}%
                    </span>
                  </div>

                  {/* AI Summary */}
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-text/70 truncate">{c.aiSummary}</p>
                    <div className="flex flex-wrap gap-1 mt-2">
                      {c.skills.slice(0, 4).map((skill) => (
                        <span key={skill} className="px-2 py-0.5 rounded text-[11px] font-medium bg-bg3 text-muted2 border border-border">
                          {skill}
                        </span>
                      ))}
                      {c.skills.length > 4 && (
                        <span className="px-2 py-0.5 rounded text-[11px] text-muted">+{c.skills.length - 4}</span>
                      )}
                    </div>
                  </div>

                  {/* Status + Action */}
                  <div className="flex items-center gap-3 md:shrink-0">
                    <StatusPill status={c.status} />
                    <button
                      onClick={() => setSelectedCandidate(c)}
                      className="px-4 py-2 text-sm font-semibold rounded-lg bg-bg3 border border-border text-text hover:border-lime/30 hover:text-lime transition-all cursor-pointer whitespace-nowrap"
                    >
                      Открыть профиль
                    </button>
                  </div>
                </div>
              </div>
            ))}
        </div>
      </main>

      {/* Candidate detail modal */}
      {selectedCandidate && (
        <CandidateModal candidate={selectedCandidate} onClose={() => setSelectedCandidate(null)} />
      )}
    </div>
  )
}
