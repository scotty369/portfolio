const links = [
  { href: '#experience', label: 'Experience' },
  { href: '#projects', label: 'Projects' },
  { href: '#skills', label: 'Specs' },
]

export default function Nav() {
  return (
    <nav className="fixed top-0 inset-x-0 z-50 backdrop-blur-sm bg-navy/70 border-b border-line-muted/20">
      <div className="mx-auto max-w-6xl px-6 md:px-10 h-16 flex items-center justify-between">
        <a
          href="#"
          className="font-mono text-xs tracking-[0.2em] text-line hover:text-redline transition-colors"
        >
          S. TOWNSEND
        </a>
        <div className="flex items-center gap-6 md:gap-8">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="font-mono text-[11px] md:text-xs tracking-[0.15em] uppercase text-line-dim hover:text-redline transition-colors"
            >
              {l.label}
            </a>
          ))}
        </div>
      </div>
    </nav>
  )
}
