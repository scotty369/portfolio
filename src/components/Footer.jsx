export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="relative border-t border-line-muted/25 blueprint-grid-fine">
      <div className="mx-auto max-w-6xl px-6 md:px-10 py-14">
        <div className="grid md:grid-cols-3 gap-8 md:gap-6">
          <div>
            <p className="font-display text-xl font-bold uppercase tracking-tight text-line">
              Scott Townsend
            </p>
            <p className="font-mono text-xs text-line-muted tracking-wide mt-2">
              SOFTWARE DEVELOPMENT / DATA ENGINEERING
            </p>
          </div>

          <div className="font-mono text-xs text-line-dim space-y-2">
            <p className="text-line-muted tracking-[0.2em] mb-3">CONTACT</p>
            <a
              href="mailto:stownsend678@gmail.com"
              className="block hover:text-redline transition-colors"
            >
              stownsend678@gmail.com
            </a>
            <a
              href="https://www.linkedin.com/in/scott-townsend-0ab515262/"
              target="_blank"
              rel="noopener noreferrer"
              className="block hover:text-redline transition-colors"
            >
              LinkedIn ↗
            </a>
            <a
              href="/Townsend_S_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="block hover:text-redline transition-colors"
            >
              Resume (PDF) ↗
            </a>
          </div>

          <div className="font-mono text-[10px] text-line-muted tracking-wide md:text-right self-end">
            <p>DRAWN BY: S. TOWNSEND</p>
            <p>REV {year}.01</p>
            <p className="mt-2">© {year} SCOTT TOWNSEND</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
