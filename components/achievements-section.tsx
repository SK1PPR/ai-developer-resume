import { portfolioData } from '@/lib/portfolio-data'

export function AchievementsSection() {
  const { generalAchievements } = portfolioData

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="max-w-5xl mx-auto">
        <div className="mb-12">
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">Achievements & Recognition</h2>
          <p className="text-lg text-muted-foreground">
            Notable accomplishments across various domains
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {generalAchievements.map((achievement, index) => (
            <div
              key={index}
              className="p-6 rounded-lg bg-background border border-border hover:border-muted-foreground/50 transition-colors"
            >
              <div className="space-y-3">
                {achievement.category && (
                  <span className="inline-block px-3 py-1 rounded-full bg-muted text-xs font-semibold text-muted-foreground">
                    {achievement.category}
                  </span>
                )}
                <h3 className="text-lg font-bold text-foreground">
                  {achievement.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {achievement.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
