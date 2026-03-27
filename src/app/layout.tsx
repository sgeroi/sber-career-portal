import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Войти в Сбер — Карьерный портал нового поколения',
  description: 'AI-first карьерный портал. Без поиска вакансий. Без кнопки «Откликнуться». Портал, который отвечает на реальный вопрос кандидата.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ru">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Unbounded:wght@400;700;900&family=Manrope:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">
        {children}
      </body>
    </html>
  )
}
