import type { Project } from "@/content/projects";
import { SectionLabel } from "@/components/SectionLabel";

export function ProjectStoryPreview({ project }: { project: Project }) {
  if (project.slug === "shh") {
    return (
      <section className="border-y border-stone-200 bg-white/40 px-6 py-16">
        <div className="mx-auto grid max-w-4xl items-center gap-10 sm:grid-cols-2">
          <div>
            <SectionLabel>Party Mix · Sample card</SectionLabel>
            <h2 className="mt-4 font-serif text-3xl leading-tight text-ink sm:text-4xl">
              Can you get a friend to guess it?
            </h2>
            <p className="my-5 leading-relaxed text-stone-600">
              Describe the word on top without saying it or any of the five words below.
            </p>
            <details className="text-stone-600">
              <summary className="cursor-pointer font-medium text-accent">Show a possible clue</summary>
              <p className="mt-3">“It comes in a square box, starts out round and usually ends up in triangles.”</p>
            </details>
          </div>
          <div className="mx-auto w-full max-w-xs rounded-3xl p-3 shadow-lg" style={{ backgroundColor: project.color }}>
            <p className="py-6 text-center font-serif text-5xl text-white">Pizza</p>
            <ul className="divide-y divide-stone-200 rounded-2xl bg-white px-7 text-center text-lg font-medium text-ink">
              {["Cheese", "Slice", "Italian", "Pepperoni", "Delivery"].map((word) => (
                <li className="py-2.5" key={word}>{word}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    );
  }
  return (
    <section className="border-b border-stone-200 bg-gradient-to-b from-white/50 to-parchment py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <SectionLabel>Behind the work</SectionLabel>
          <h2 className="mt-3 font-serif text-2xl text-ink lg:text-3xl">
            Screenshots coming soon
          </h2>
          <p className="mt-5 text-base leading-relaxed text-stone-600 lg:text-lg">
            Scroll for the full case study — what we built, why, and what
            shipped.
          </p>
        </div>

        <div className="mx-auto mt-12 grid max-w-4xl gap-6 sm:grid-cols-3">
          {project.approach.slice(0, 3).map((item, i) => (
            <div
              key={i}
              className="rounded-2xl border border-stone-200 bg-white/50 p-6"
            >
              <p className="font-mono text-xs text-stone-400">
                {String(i + 1).padStart(2, "0")}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-stone-600">
                {item}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
