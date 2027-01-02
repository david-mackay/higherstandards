import Link from "next/link";
import type { EngineeringProject } from "@/content/engineering";
import { EngineeringDemo } from "./EngineeringDemo";
import { ProjectNavigator } from "./ProjectNavigator";

export function EngineeringStudy({ project }: { project: EngineeringProject }) {
  return (
    <article>
      <div className="mx-auto max-w-6xl px-6 pb-14 pt-8 lg:px-8 lg:pb-20">
        <Link
          className="inline-block py-3 text-sm text-stone-600 hover:text-accent"
          href="/work"
        >
          ← All work
        </Link>
        <div className="mt-8 grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <div>
            <p className="font-mono text-xs" style={{ color: project.color }}>
              {project.category}
            </p>
            <h1 className="mt-5 text-balance font-serif text-[clamp(2.6rem,5vw,4.6rem)] leading-[1.04] tracking-[-.04em]">
              {project.title}
            </h1>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-stone-600">
              {project.excerpt}
            </p>
            <a
              className="mt-7 inline-flex items-center gap-3 rounded-full bg-ink px-5 py-3 text-sm text-parchment hover:bg-accent"
              href={project.source}
            >
              {project.sourceLabel} <span aria-hidden>↗</span>
            </a>
          </div>
          <EngineeringDemo slug={project.slug} color={project.color} />
        </div>
        <div className="mt-14 grid gap-5 border-t border-stone-300 pt-10 lg:grid-cols-[1fr_2fr] lg:gap-14">
          <h2 className="font-serif text-3xl tracking-tight">
            {project.question}
          </h2>
          <div>
            <p className="text-lg leading-relaxed text-stone-600">
              {project.decision}
            </p>
            {project.slug === "expo-audio" && (
              <p className="mt-4 text-stone-600">
                We built on{" "}
                <a
                  className="text-accent underline underline-offset-4"
                  href="https://github.com/speechmatics/expo-two-way-audio"
                >
                  Speechmatics’ original module
                </a>
                . See{" "}
                <a
                  className="text-accent underline underline-offset-4"
                  href={
                    project.source +
                    "/commit/482ee6aab354626bfe5471f1ca8c49578c2cc6f1"
                  }
                >
                  what we changed
                </a>{" "}
                in Swift, Kotlin and TypeScript.
              </p>
            )}
            <p
              className="mt-7 font-mono text-sm"
              style={{ color: project.color }}
            >
              {project.stack.join(" · ")}
            </p>
          </div>
        </div>
      </div>
      <ProjectNavigator slug={project.slug} />
    </article>
  );
}
