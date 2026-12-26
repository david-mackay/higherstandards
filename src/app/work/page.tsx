import type { Metadata } from "next";
import { projects } from "@/content/projects";
import { ProjectCard } from "@/components/ProjectCard";
import { SectionLabel } from "@/components/SectionLabel";
export const metadata: Metadata = {
  title: "Work",
  description:
    "Explore Graider, Luv Lettrs and Shh! through their screens, from the first tap to the final handoff.",
};
export default function WorkPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-14 sm:py-20 lg:px-8">
      <SectionLabel>Higher Standards · Selected work</SectionLabel>
      <h1 className="mt-5 max-w-4xl font-serif text-5xl leading-[1.06] tracking-tight text-ink lg:text-6xl">
        Three reasons to pick up a phone.
      </h1>
      <p className="mt-6 max-w-xl text-lg leading-relaxed text-stone-600">
        Mark a paper, send a letter or get the whole room guessing. Explore the
        decisions behind each product.
      </p>
      <div className="mt-12 grid gap-x-7 gap-y-14 md:grid-cols-3">
        {projects.map((p, i) => (
          <ProjectCard key={p.slug} project={p} index={i} />
        ))}
      </div>
    </div>
  );
}
