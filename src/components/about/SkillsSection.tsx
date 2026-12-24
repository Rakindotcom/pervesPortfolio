import { skills } from "@/data/skills";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/shared/Reveal";
import { getLucideIcon } from "@/lib/icons";

const categoryLabels: Record<string, string> = {
  development: "Engineering & Web",
  seo: "Search & Semantic SEO",
  ads: "Paid Acquisition",
  tools: "Analytics & Infrastructure",
  strategy: "Growth & Strategy",
};

export function SkillsSection() {
  const categories = Array.from(new Set(skills.map((s) => s.category)));

  return (
    <section id="stack" className="relative overflow-hidden border-y border-border/80 bg-surface/40 py-14 sm:py-20 lg:py-24">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-4 left-4 sm:left-12 select-none text-[clamp(3.75rem,12vw,12rem)] font-display font-black uppercase tracking-[-0.05em] text-white/[0.025] leading-none z-0"
      >
        STACK
      </div>

      <Container className="relative z-10">
        <Reveal>
          <h2 className="text-2xl sm:text-4xl lg:text-[2.75rem] font-display font-black tracking-tight text-white uppercase">
            /SKILLS &amp; STACK
          </h2>
          <p className="mt-3 max-w-2xl text-sm sm:text-base lg:text-lg text-muted-foreground">
            Core frameworks, search systems, and analytics tools used to ship and scale production work.
          </p>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {categories.map((category, ci) => (
            <Reveal key={category} delay={ci * 0.06}>
              <div className="h-full rounded-2xl border border-border bg-card/80 p-6 backdrop-blur-md shadow-soft transition-colors hover:border-white/25">
                <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-primary">
                  {categoryLabels[category] ?? category}
                </h3>
                <ul className="mt-5 flex flex-wrap gap-2.5">
                  {skills
                    .filter((s) => s.category === category)
                    .map((skill) => {
                      const Icon = getLucideIcon(skill.icon);
                      return (
                        <li
                          key={skill.name}
                          className="inline-flex items-center gap-2 rounded-full border border-border/80 bg-surface/80 px-3.5 py-2 text-sm font-medium text-foreground transition-colors hover:border-primary/50 hover:text-white"
                        >
                          <Icon className="size-4 shrink-0 text-primary" />
                          <span>{skill.name}</span>
                        </li>
                      );
                    })}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
