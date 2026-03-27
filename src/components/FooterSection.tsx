export default function FooterSection() {
  return (
    <footer className="border-t border-border py-12 px-6 md:px-20">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Left: branding */}
        <div className="font-display text-sm font-bold text-muted2">
          Войти в Сбер · 2026
        </div>

        {/* Center: links */}
        <div className="flex gap-6">
          <a href="#hero" className="text-xs text-muted hover:text-lime transition-colors no-underline">
            О проекте
          </a>
          <a href="#worlds" className="text-xs text-muted hover:text-lime transition-colors no-underline">
            Команды
          </a>
          <a href="#mirror" className="text-xs text-muted hover:text-lime transition-colors no-underline">
            Зеркало карьеры
          </a>
        </div>

        {/* Right: tagline */}
        <div className="text-xs text-muted text-center md:text-right">
          AI-first продукт экосистемы Сбера
        </div>
      </div>
    </footer>
  )
}
