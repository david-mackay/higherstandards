import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProject, getProjectSlugs } from "@/content/projects";
import { ProjectWalkthrough } from "@/components/ProjectWalkthrough";
import { ProjectStoryPreview } from "@/components/ProjectStoryPreview";
import { SectionLabel } from "@/components/SectionLabel";
import { ProjectNavigator } from "@/components/ProjectNavigator";
import { EngineeringStudy } from "@/components/EngineeringStudy";
import { ContentStudioStudy } from "@/components/ContentStudioStudy";
type Props = { params: Promise<{ slug: string }> };
export async function generateStaticParams() {
  return getProjectSlugs().map((slug) => ({ slug }));
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getProject((await params).slug);
  if (!p) return { title: "Project not found" };
  return {
    title: p.title,
    description: p.excerpt,
    openGraph: {
      title: p.title + " · Higher Standards",
      description: p.excerpt,
      images: p.thumbnail
        ? [{ url: p.thumbnail, alt: "beats" in p ? p.beats[0].alt : p.alt }]
        : [{ url: "/apple-icon.png", alt: "Higher Standards" }],
    },
  };
}
export default async function ProjectPage({ params }: Props) {
  const p = getProject((await params).slug);
  if (!p) notFound();
  if ("film" in p) return <ContentStudioStudy />;
  if (!("beats" in p)) return <EngineeringStudy project={p} />;
  return (
    <article>
      <div className="mx-auto max-w-6xl px-6 pb-14 pt-8 lg:px-8 lg:pb-20">
        <Link
          className="inline-block py-3 text-sm text-stone-600 hover:text-accent"
          href="/work"
        >
          ← All work
        </Link>
        <ProjectWalkthrough project={p} />
      </div>
      <section className="border-y border-stone-200 bg-white/40">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 py-16 lg:grid-cols-2 lg:gap-16 lg:px-8 lg:py-24">
          <div>
            <SectionLabel>Design notes · {p.label}</SectionLabel>
            <h2 className="mt-4 text-balance font-serif text-3xl leading-tight tracking-tight lg:text-4xl">
              {p.question}
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-stone-600">
              {p.decision}
            </p>
            {p.slug === "shh" && (
              <p className="mt-4 text-stone-600">
                Try the Party Mix card with a friend. Describe the word at the
                top without saying it or any of the five words below.
              </p>
            )}
          </div>
          <ProjectStoryPreview project={p} />
        </div>
      </section>
      <dl className="mx-auto grid max-w-6xl gap-8 px-6 pt-14 pb-12 sm:grid-cols-2 lg:px-8">
        <div>
          <dt className="font-mono text-xs text-stone-500">Studio work</dt>
          <dd className="mt-3">{p.role}</dd>
        </div>
        <div>
          <dt className="font-mono text-xs text-stone-500">Built with</dt>
          <dd className="mt-3">{p.stack.join(" · ")}</dd>
        </div>
      </dl>
      <ProjectNavigator slug={p.slug} />
    </article>
  );
}
