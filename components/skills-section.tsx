import { portfolioData } from '@/lib/portfolio-data'

export function SkillsSection() {
  const { skills } = portfolioData

  const skillCategories = [
    { label: 'Languages', items: skills.languages },
    { label: 'AI & LLM Tools', items: skills.ai_tools },
    { label: 'Frameworks', items: skills.frameworks },
    { label: 'Infrastructure', items: skills.infrastructure },
    { label: 'Databases', items: skills.databases },
    { label: 'Tools', items: skills.tools },
  ]

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <div className="mb-12">
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">Technical Skills</h2>
          <p className="text-lg text-muted-foreground">
            Tools and technologies I work with
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skillCategories.map((category) => (
            <div key={category.label} className="space-y-4">
              <h3 className="text-lg font-bold text-foreground">{category.label}</h3>
              <div className="flex flex-wrap gap-2">
                {category.items.map((skill) => (
                  <span
                    key={skill}
                    className="px-4 py-2 rounded-lg bg-muted text-foreground text-sm font-medium border border-border hover:border-primary/50 transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Education */}
        <div className="mt-16 p-8 rounded-xl bg-primary/5 border border-primary/20">
          <h3 className="text-2xl font-bold text-foreground mb-4">Education</h3>
          <div>
            <h4 className="text-lg font-semibold text-foreground">{portfolioData.education.degree}</h4>
            <p className="text-primary font-medium">{portfolioData.education.school}</p>
            <p className="text-muted-foreground text-sm mt-1">
              {portfolioData.education.period} • GPA: {portfolioData.education.gpa}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
