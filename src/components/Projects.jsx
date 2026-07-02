import SheetLabel from './SheetLabel'

const fullStack = [
  {
    name: 'Harris IC Portfolio',
    href: 'https://scotty369.github.io/Harris/',
    tech: ['React', 'REST APIs', 'JavaScript'],
    desc: 'Four internal-style applications simulating Industrialized Construction workflows: a Purchase Order Tracker, Material Lead Time Tracker (FRED API), Estimating Cost Index Tool (FRED API), and Manufacturing Work Order Tracker (Open-Meteo API).',
    status: 'LIVE',
  },
  {
    name: 'Sarah Styles Client Tracker',
    href: 'https://sarahr.netlify.app/',
    tech: ['React', 'Supabase', 'Tailwind CSS', 'Netlify'],
    desc: 'Client management app built for a working hair salon, backed by a real Postgres database with a bold, editorial design system.',
    status: 'LIVE',
  },
  {
    name: 'Recipe Tracker',
    href: 'https://recipesr.netlify.app/',
    tech: ['React', 'Supabase', 'Netlify'],
    desc: 'Personal recipe organizer with a two-level category taxonomy and a custom useRecipes data hook.',
    status: 'LIVE',
  },
]

const dataEng = [
  {
    name: 'Convenience Store Data Engineering',
    href: 'https://github.com/scotty369/Convenience_Store_DE',
    tech: ['Databricks', 'PySpark', 'SQL'],
    desc: 'Distributed ETL pipelines processing millions of retail transactions into analysis-ready datasets.',
    status: 'REPO',
  },
  {
    name: 'C-Store Analytics Platform',
    href: 'https://huggingface.co/spaces/scotty369/cstore-app',
    tech: ['Databricks', 'Streamlit', 'Docker'],
    desc: 'End-to-end analytics platform connecting Databricks pipelines to an interactive dashboard layer.',
    status: 'LIVE',
  },
  {
    name: 'Spatial Visualization of U.S. Accidents',
    href: 'https://scotty369.github.io/Blog_Project/projects/Spatial_View/',
    tech: ['R', 'Shiny', 'ggplot2'],
    desc: 'Interactive geographic visualization of nationwide accident data.',
    status: 'LIVE',
  },
  {
    name: 'Streaming Services Analysis',
    href: 'https://github.com/scotty369/Streaming_Services',
    tech: ['Python', 'Pandas'],
    desc: 'Exploratory data analysis of streaming platform growth and market trends.',
    status: 'REPO',
  },
]

function ProjectCard({ project }) {
  return (
    <a
      href={project.href}
      target="_blank"
      rel="noopener noreferrer"
      className="group reg-marks block bg-panel/40 hover:bg-panel/70 transition-colors p-6 h-full flex flex-col"
    >
      <div className="flex items-start justify-between gap-3 mb-3">
        <h4 className="font-display text-lg font-semibold text-line leading-snug">
          {project.name}
        </h4>
        <span className="shrink-0 font-mono text-[10px] tracking-[0.15em] text-status border border-status/40 px-2 py-0.5">
          {project.status}
        </span>
      </div>
      <p className="font-body text-sm text-line-dim/85 leading-relaxed mb-5 flex-1">
        {project.desc}
      </p>
      <div className="flex flex-wrap gap-2 mb-4">
        {project.tech.map((t) => (
          <span
            key={t}
            className="font-mono text-[10px] tracking-wide uppercase text-line-muted border border-line-muted/30 px-2 py-1"
          >
            {t}
          </span>
        ))}
      </div>
      <span className="font-mono text-xs text-redline tracking-wide flex items-center gap-1 group-hover:gap-2 transition-all">
        View project <span aria-hidden="true">→</span>
      </span>
    </a>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="relative py-28 md:py-36 px-6 md:px-10 bg-navy-deep/40">
      <div className="mx-auto max-w-6xl">
        <SheetLabel number="02" title="Projects" />

        <div className="mb-16">
          <p className="font-mono text-xs tracking-[0.2em] text-line-muted mb-6">
            TRACK A &nbsp;/&nbsp; FULL-STACK APPLICATIONS
          </p>
          <div className="grid md:grid-cols-3 gap-6">
            {fullStack.map((p) => (
              <ProjectCard key={p.name} project={p} />
            ))}
          </div>
        </div>

        <div>
          <p className="font-mono text-xs tracking-[0.2em] text-line-muted mb-6">
            TRACK B &nbsp;/&nbsp; DATA ENGINEERING &amp; ANALYTICS
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            {dataEng.map((p) => (
              <ProjectCard key={p.name} project={p} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
