import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, FileText } from "lucide-react";
import rawContent from "@/data/writingSamplesContent.json";
import { Container } from "@/components/ui/container";
import { buildMetadata } from "@/lib/seo";

type ContentBlock = {
  type: string;
  text?: string;
  items?: string[];
};

type SampleRecord = {
  slug: string;
  title: string;
  category: string;
  client: string;
  wordCount?: number;
  blocks: ContentBlock[];
};

const contentMap = rawContent as Record<string, SampleRecord>;

export async function generateStaticParams() {
  return Object.keys(contentMap).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const record = contentMap[slug];
  if (!record) {
    return buildMetadata({
      title: "Writing Sample Not Found",
      description: "Requested writing sample could not be found.",
      path: `/writing-samples/${slug}`,
    });
  }
  return buildMetadata({
    title: `${record.title} | Writing Sample`,
    description: `${record.category} sample prepared for ${record.client}.`,
    path: `/writing-samples/${slug}`,
  });
}

export default async function WritingSampleDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const record = contentMap[slug];
  if (!record) notFound();

  return (
    <section className="py-12 sm:py-16 lg:py-20">
      <Container className="max-w-4xl">
        <Link
          href="/portfolio#writing-samples"
          className="inline-flex items-center gap-2 rounded-full border border-border bg-card/80 px-4 py-2 text-xs font-semibold text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground"
        >
          <ArrowLeft className="size-3.5" />
          <span>Back to Portfolio Archive</span>
        </Link>

        <header className="mt-8 border-b border-border pb-8">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-primary">
              <FileText className="size-3" />
              {record.category}
            </span>
            <span className="font-mono text-xs text-muted-foreground">
              {record.client}
            </span>
            {record.wordCount ? (
              <span className="font-mono text-xs text-muted-foreground">
                · {record.wordCount.toLocaleString()} words
              </span>
            ) : null}
          </div>

          <h1 className="mt-4 font-display text-2xl sm:text-4xl font-black tracking-tight text-foreground leading-tight">
            {record.title}
          </h1>
        </header>

        <article className="mt-8 space-y-5 text-sm sm:text-base leading-relaxed text-foreground/90">
          {record.blocks.map((block, idx) => {
            if (block.type === "h2") {
              return (
                <h2
                  key={idx}
                  className="pt-4 font-display text-xl sm:text-2xl font-bold text-foreground"
                >
                  {block.text}
                </h2>
              );
            }
            if (block.type === "h3") {
              return (
                <h3
                  key={idx}
                  className="pt-2 font-display text-lg font-semibold text-foreground"
                >
                  {block.text}
                </h3>
              );
            }
            if ((block.type === "ul" || block.type === "list") && block.items) {
              return (
                <ul key={idx} className="list-disc space-y-1.5 pl-6 text-muted-foreground">
                  {block.items.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              );
            }
            if (!block.text) return null;
            return (
              <p key={idx} className="text-muted-foreground">
                {block.text}
              </p>
            );
          })}
        </article>
      </Container>
    </section>
  );
}
