import { portfolioData } from '@/lib/portfolio-data'

export function ProjectsSection() {
  const { aiProjects } = portfolioData

  return (
    <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <div className="mb-12">
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">AI & Expertise</h2>
          <p className="text-lg text-muted-foreground">
            Featured projects and specialized expertise in AI systems
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {aiProjects.map((project, index) => (
            <div
              key={index}
              className="group relative p-6 rounded-xl bg-gradient-to-br from-primary/5 to-transparent border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-lg"
            >
              {/* Accent line */}
              <div className="absolute top-0 left-0 w-1 h-12 bg-primary rounded-b-full opacity-0 group-hover:opacity-100 transition-opacity" />

              <div className="space-y-4">
                <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                  {project.title}
                </h3>

                <p className="text-muted-foreground leading-relaxed">
                  {project.description}
                </p>

                {/* Impact */}
                <div className="pt-2 border-t border-border/50">
                  <p className="text-sm text-primary font-semibold">
                    Impact: {project.impact}
                  </p>
                </div>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2 pt-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 rounded-full bg-primary/10 text-sm text-primary font-medium border border-primary/20"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Key Areas Section */}
        <div className="mt-16 p-8 rounded-xl bg-muted/50 border border-border">
          <h3 className="text-2xl font-bold text-foreground mb-6">Core AI Competencies</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {[
              'Large Language Models (LLMs)',
              'Model Context Protocols (MCPs)',
              'Agentic Systems & IC Architecture',
              'Prompt Engineering',
              'Agent-to-Agent (A2A) Communication',
              'Workflow Automation with n8n',
            ].map((competency) => (
              <div key={competency} className="flex items-start gap-3">
                <span className="text-primary mt-1 flex-shrink-0">✓</span>
                <span className="text-foreground font-medium">{competency}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
