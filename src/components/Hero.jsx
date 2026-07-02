import profile from '../assets/profile.jpg'

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col justify-center overflow-hidden blueprint-grid">
      {/* Ambient crosshair, decorative */}
      <div className="pointer-events-none absolute -right-24 -top-24 w-[500px] h-[500px] border border-line-muted/20 rounded-full hidden md:block" />
      <div className="pointer-events-none absolute -right-24 -top-24 w-[380px] h-[380px] border border-line-muted/15 rounded-full hidden md:block" />

      <div className="relative mx-auto w-full max-w-6xl px-6 md:px-10 py-32 md:py-0">
        <div className="grid md:grid-cols-[1.3fr_0.7fr] gap-12 md:gap-16 items-center">
          <div>
            <p className="font-mono text-xs md:text-sm tracking-[0.3em] text-redline mb-6">
              DWG NO. ST-001 &nbsp;·&nbsp; SCALE N.T.S. &nbsp;·&nbsp; REV 2026
            </p>
            <h1 className="font-display font-bold uppercase leading-[0.95] text-shadow-glow">
              <span className="block text-[13vw] md:text-[5.5vw] font-bold tracking-tight">
                Scott
              </span>
              <span className="block text-[13vw] md:text-[5.5vw] font-bold tracking-tight text-line-dim">
                Townsend
              </span>
            </h1>
            <p className="font-mono text-sm md:text-base text-line-dim mt-6 tracking-wide">
              SOFTWARE DEVELOPMENT&nbsp;&nbsp;/&nbsp;&nbsp;DATA ENGINEERING
            </p>
            <p className="font-body text-line-dim/90 mt-6 max-w-lg leading-relaxed">
              I build full-stack applications and backend data systems &mdash;
              from React interfaces to Snowflake warehouses &mdash; and ship
              them end to end.
            </p>

            <div className="flex flex-wrap gap-4 mt-10">
              <a
                href="#projects"
                className="font-mono text-xs tracking-[0.15em] uppercase bg-redline hover:bg-redline-dim transition-colors px-6 py-3 text-navy-deep font-semibold"
              >
                View Projects
              </a>
              <a
                href="/Townsend_S_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-xs tracking-[0.15em] uppercase border border-line-muted hover:border-line transition-colors px-6 py-3 text-line"
              >
                Download Resume
              </a>
            </div>
          </div>

          {/* Photo ID / title block card */}
          <div className="justify-self-center md:justify-self-end">
            <div className="reg-marks bg-panel/60 p-3 w-56 md:w-64">
              <div className="overflow-hidden aspect-[2/3]">
                <img
                  src={profile}
                  alt="Portrait of Scott Townsend"
                  className="w-full h-full object-cover grayscale-[15%]"
                />
              </div>
              <div className="mt-3 pt-3 border-t border-line-muted/30 font-mono text-[10px] tracking-[0.15em] text-line-muted flex justify-between">
                <span>ID / 001</span>
                <span className="text-status">● ACTIVE</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <a
        href="#experience"
        aria-label="Scroll to experience section"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 font-mono text-[10px] tracking-[0.3em] text-line-muted hover:text-line transition-colors flex flex-col items-center gap-2"
      >
        <span>SCROLL</span>
        <span className="w-px h-8 bg-line-muted" />
      </a>
    </section>
  )
}
