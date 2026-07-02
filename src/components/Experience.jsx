import SheetLabel from './SheetLabel'

const roles = [
  {
    company: 'PENN Entertainment',
    title: 'Revenue Audit Analyst',
    dates: '10/2024 — Present',
    bullets: [
      'Built SQL-based workflows to extract, transform, and analyze large-scale transactional datasets for audit reporting.',
      'Engineered validation and reconciliation logic to improve reliability of financial data pipelines.',
      'Developed and maintained Tableau dashboards serving operational data to stakeholders.',
    ],
  },
  {
    company: 'Pioneer Commercial Cleaning',
    title: 'Data & Analytics Engineer (Contract)',
    dates: '2024 — 2025',
    bullets: [
      'Designed an AWS-based data warehouse integrating multiple enterprise sources into one analytics platform.',
      'Built automated ETL pipelines using S3, EC2, and AWS DMS.',
      'Implemented GitLab CI/CD workflows to automate pipeline deployment and version control.',
    ],
  },
  {
    company: 'Convenience Store Analytics',
    title: 'Data Engineer',
    dates: 'Project Engagement',
    bullets: [
      'Engineered distributed pipelines in Databricks using PySpark to transform millions of transactional records.',
      'Built interactive Plotly dashboards surfacing operational metrics and trends.',
    ],
  },
  {
    company: 'Marcus Harris Foundation',
    title: 'Data Analyst',
    dates: 'Internship',
    bullets: [
      'Consolidated multi-source nonprofit datasets into standardized reporting workflows.',
      'Improved data reliability by 25% through standardized ingestion and transformation processes.',
    ],
  },
]

const stats = [
  { value: '30%', label: 'Faster ETL processing' },
  { value: '40%', label: 'More stakeholder engagement' },
  { value: '25%', label: 'Better data accuracy' },
  { value: '75%', label: 'Faster analytics processing' },
]

export default function Experience() {
  return (
    <section id="experience" className="relative py-28 md:py-36 px-6 md:px-10">
      <div className="mx-auto max-w-6xl">
        <SheetLabel number="01" title="Experience" />

        <div className="grid md:grid-cols-4 gap-8 md:gap-6 mb-20">
          {stats.map((s) => (
            <div key={s.label} className="reg-marks p-5 bg-panel/40">
              <div className="font-mono text-3xl md:text-4xl font-bold text-redline">
                {s.value}
              </div>
              <div className="font-body text-sm text-line-dim mt-2 leading-snug">
                {s.label}
              </div>
            </div>
          ))}
        </div>

        {/* Dimension-line timeline */}
        <div className="relative pl-8 md:pl-12">
          <div className="absolute left-0 top-2 bottom-2 w-px bg-line-muted/40" />
          {roles.map((role, i) => (
            <div key={role.company} className="relative pb-16 last:pb-0">
              <div className="absolute -left-8 md:-left-12 top-1.5 flex items-center gap-3">
                <span className="w-3 h-3 rounded-full bg-redline block" />
              </div>
              <p className="font-mono text-xs tracking-[0.2em] text-line-muted mb-2">
                {role.dates}
              </p>
              <h3 className="font-display text-xl md:text-2xl font-semibold text-line">
                {role.title}
              </h3>
              <p className="font-mono text-sm text-redline mb-4">{role.company}</p>
              <ul className="space-y-2">
                {role.bullets.map((b) => (
                  <li
                    key={b}
                    className="font-body text-sm md:text-base text-line-dim/90 leading-relaxed pl-4 relative before:content-['—'] before:absolute before:left-0 before:text-line-muted"
                  >
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
