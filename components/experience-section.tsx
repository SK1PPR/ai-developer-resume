import { portfolioData } from '@/lib/portfolio-data'

export function ExperienceSection() {
  const { workExperience } = portfolioData

  return (
    <section id="experience" className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="max-w-4xl mx-auto">
        <div className="mb-12">
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">Experience</h2>
          <p className="text-lg text-muted-foreground">
            A timeline of roles and projects I've worked on
          </p>
        </div>

        <div className="space-y-8">
          {workExperience.map((role, index) => (
            <div
              key={index}
              className="relative pl-8 pb-8 border-l-2 border-border last:pb-0 last:border-transparent"
            >
              {/* Timeline dot */}
              <div
                className={`absolute left-[-13px] top-0 w-6 h-6 rounded-full border-2 border-border ${
                  role.isCurrent ? 'bg-primary' : 'bg-background'
                }`}
              />

              {/* Content */}
              <div className="space-y-2">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                  <div>
                    <h3 className="text-xl font-bold text-foreground">{role.role}</h3>
                    <p className="text-primary font-semibold">{role.company}</p>
                  </div>
                  <span className="text-sm text-muted-foreground font-medium">{role.period}</span>
                </div>

                <p className="text-muted-foreground leading-relaxed">{role.description}</p>

                {/* Highlights */}
                {role.highlights && role.highlights.length > 0 && (
                  <ul className="mt-3 space-y-1 text-sm">
                    {role.highlights.map((highlight, i) => (
                      <li key={i} className="text-muted-foreground flex items-start gap-2">
                        <span className="text-primary mt-1.5 flex-shrink-0">•</span>
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mt-4">
                  {role.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 rounded-full bg-background text-sm text-foreground border border-border"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
