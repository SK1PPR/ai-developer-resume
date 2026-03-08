import { portfolioData } from '@/lib/portfolio-data'

export function HeroSection() {
  const { personal } = portfolioData

  return (
    <section id="about" className="min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 pt-16">
      <div className="max-w-4xl mx-auto text-center space-y-8">
        {/* Main Heading */}
        <div className="space-y-4">
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-balance">
            <span className="text-foreground">{personal.name}</span>
          </h1>
          <p className="text-2xl sm:text-3xl text-primary font-semibold">
            {personal.title}
          </p>
        </div>

        {/* Subtitle */}
        <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed text-balance">
          {personal.subtitle}
        </p>

        {/* Key Specializations */}
        <div className="flex flex-wrap justify-center gap-3 pt-4">
          {['LLMs', 'MCPs', 'Agentic Systems', 'AI Workflows', 'Gemini'].map((skill) => (
            <span
              key={skill}
              className="px-4 py-2 rounded-full bg-muted text-foreground text-sm font-medium border border-border"
            >
              {skill}
            </span>
          ))}
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
          <a
            href="#contact"
            className="px-8 py-3 rounded-lg bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-colors inline-block"
          >
            Get in Touch
          </a>
          <a
            href="#experience"
            className="px-8 py-3 rounded-lg border border-border text-foreground font-medium hover:bg-muted transition-colors inline-block"
          >
            View My Work
          </a>
        </div>

        {/* Contact Info */}
        <div className="pt-12 flex flex-wrap justify-center gap-6 text-sm text-muted-foreground">
          <a href={`mailto:${personal.email}`} className="hover:text-foreground transition-colors">
            {personal.email}
          </a>
          <a
            href={`https://${personal.linkedin}`}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-foreground transition-colors"
          >
            LinkedIn
          </a>
          <a
            href={`https://${personal.github}`}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-foreground transition-colors"
          >
            GitHub
          </a>
        </div>

        {/* Scroll Indicator */}
        <div className="pt-12 flex justify-center animate-bounce">
          <svg className="w-6 h-6 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </div>
    </section>
  )
}
