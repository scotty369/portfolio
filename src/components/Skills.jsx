import SheetLabel from './SheetLabel'

const specs = [
  {
    label: 'Languages',
    items: ['Python', 'SQL', 'JavaScript', 'R'],
  },
  {
    label: 'Full-Stack',
    items: ['React', 'Tailwind CSS', 'Supabase', 'REST APIs', 'Netlify'],
  },
  {
    label: 'Data Engineering',
    items: ['ETL/ELT Pipelines', 'Distributed Processing (Spark)', 'Data Architecture', 'System Automation'],
  },
  {
    label: 'Cloud & Platforms',
    items: ['AWS (S3, EC2, DMS)', 'Databricks', 'Snowflake', 'Apache Spark'],
  },
  {
    label: 'DevOps',
    items: ['GitLab CI/CD', 'Git', 'Airflow', 'Infrastructure-as-Code'],
  },
  {
    label: 'Analytics & Viz',
    items: ['Tableau', 'Power BI', 'Plotly', 'Streamlit'],
  },
]

export default function Skills() {
  return (
    <section id="skills" className="relative py-28 md:py-36 px-6 md:px-10">
      <div className="mx-auto max-w-6xl">
        <SheetLabel number="03" title="Specifications" />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-10">
          {specs.map((group) => (
            <div key={group.label}>
              <p className="font-mono text-xs tracking-[0.2em] text-redline mb-4 pb-2 border-b border-line-muted/25">
                {group.label.toUpperCase()}
              </p>
              <ul className="space-y-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="font-body text-sm text-line-dim/90 flex items-baseline gap-2"
                  >
                    <span className="font-mono text-line-muted text-xs">·</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 pt-8 border-t border-line-muted/25 flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          <div>
            <p className="font-display text-lg font-semibold text-line">
              B.S. Data Science, Minor in Statistics
            </p>
            <p className="font-mono text-xs text-line-muted tracking-wide mt-1">
              BRIGHAM YOUNG UNIVERSITY — IDAHO &nbsp;·&nbsp; APRIL 2025
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
