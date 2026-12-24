import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/shared/Reveal";

interface TimelineEntry {
  year: string;
  title: string;
  description: string;
}

const timeline: TimelineEntry[] = [
  {
    year: "2021",
    title: "Founded FrameCipher & Web Engineering Focus",
    description:
      "Started building high-performance websites and digital foundations with a focus on speed, clean UX, and measurable business outcomes.",
  },
  {
    year: "2022",
    title: "Co-Founded Riha Web Tech",
    description:
      "Co-founded Riha Web Tech to help businesses grow online through conversion-focused web development, technical SEO, and structured acquisition systems.",
  },
  {
    year: "2023",
    title: "Semantic SEO & Full-Funnel Paid Advertising",
    description:
      "Scaled topical authority mapping (Koray Gübür's framework) alongside Meta, Google, and TikTok paid campaigns backed by GA4, Conversion API, and weekly creative testing.",
  },
  {
    year: "2025",
    title: "Transitioned Full-Time to FrameCipher (July 2025)",
    description:
      "Concluded tenure at Riha Web Tech in July 2025 to dedicate full focus to FrameCipher, engineering generative engine optimization (GEO), AI retrieval systems, and high-performance Next.js applications.",
  },
  {
    year: "Today",
    title: "৳15 Lakh+ Revenue & 50+ Delivered Projects",
    description:
      "Partnering with ambitious businesses across eCommerce, SaaS, and local services, delivering predictable growth systems.",
  },
];

export function Journey() {
  return (
    <section className="relative overflow-hidden py-14 sm:py-20 lg:py-24">
      <Container className="relative z-10">
        {/* Home ExperienceSection-matched Obsidian Card */}
        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#121318] p-5 sm:p-10 lg:p-14 shadow-2xl">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-4 left-4 sm:left-10 select-none text-[clamp(3.25rem,11vw,11rem)] font-display font-black uppercase tracking-[-0.05em] text-white/[0.03] leading-none z-0"
          >
            JOURNEY
          </div>

          <div className="relative z-10">
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 border-b border-white/10 pb-6 sm:pb-8">
              <h2 className="text-2xl sm:text-4xl lg:text-[2.75rem] xl:text-5xl font-display font-black tracking-tight text-white uppercase">
                /JOURNEY
              </h2>
              <span className="font-mono text-xs sm:text-sm font-semibold text-muted-foreground">
                2021 — PRESENT
              </span>
            </div>

            <div className="mt-2 divide-y divide-white/10">
              {timeline.map((entry, idx) => (
                <Reveal key={entry.year} delay={idx * 0.05}>
                  <div className="group flex flex-col sm:flex-row sm:items-start justify-between gap-3 py-5 sm:py-7">
                    <div className="max-w-2xl">
                      <h3 className="text-lg sm:text-2xl font-display font-bold text-white transition-colors group-hover:text-emerald-400">
                        {entry.title}
                      </h3>
                      <p className="mt-2 text-sm sm:text-base leading-relaxed text-muted-foreground">
                        {entry.description}
                      </p>
                    </div>
                    <span className="shrink-0 self-start rounded-full border border-primary/25 bg-primary/10 px-3 py-1 font-mono text-xs font-bold text-primary">
                      {entry.year}
                    </span>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
