import Image from "next/image";
import Link from "next/link";
import { engineering } from "@/content/engineering";
import { contentStudio, projects } from "@/content/projects";
import { ProjectCard } from "./ProjectCard";
import { SectionLabel } from "./SectionLabel";

export function ProjectGallery() {
  return (
    <>
      <div className="grid gap-x-7 gap-y-12 md:grid-cols-6">
        {projects.map((project, index) => (
          <ProjectCard key={project.slug} project={project} index={index} />
        ))}
        <Link
          href={`/work/${contentStudio.slug}`}
          className="group grid scroll-mt-20 overflow-hidden rounded-[1.25rem] bg-ink text-parchment md:col-span-6 md:grid-cols-[5fr_6fr]"
        >
          <div className="grid grid-cols-3 gap-1 overflow-hidden md:order-last">
            {["june", "eli", "corner"].map((frame) => (
              <div
                key={frame}
                className="relative aspect-[9/16] overflow-hidden md:aspect-auto"
              >
                <Image
                  src={`/projects/content-studio/${frame}.webp`}
                  alt=""
                  fill
                  unoptimized
                  className="object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105"
                />
              </div>
            ))}
          </div>
          <div className="self-center p-6 sm:p-8 lg:p-12">
            <p className="font-mono text-xs text-orange-200">
              {String(projects.length + 1).padStart(2, "0")} · Room 12
            </p>
            <h3 className="mt-5 flex items-center justify-between gap-2 font-serif text-3xl tracking-tight lg:text-4xl">
              {contentStudio.title}
              <span className="font-sans text-2xl text-orange-200" aria-hidden>
                →
              </span>
            </h3>
            <p className="mt-2 font-mono text-xs text-orange-200">
              {contentStudio.category}
            </p>
            <p className="mt-4 max-w-md leading-relaxed text-stone-200">
              {contentStudio.excerpt}
            </p>
          </div>
        </Link>
      </div>

      <div className="mt-16 border-t border-stone-200 pt-10">
        <SectionLabel>Open source</SectionLabel>
        <h2 className="mt-3 font-serif text-3xl tracking-tight lg:text-4xl">
          Engineering notes
        </h2>
        <div className="mt-8 grid gap-10 md:grid-cols-2 md:gap-7">
          {engineering.map((project) => (
            <Link
              key={project.slug}
              href={`/work/${project.slug}`}
              className="group block border-t border-stone-300 pt-5"
            >
              <p className="font-mono text-xs" style={{ color: project.color }}>
                {project.category}
              </p>
              <div className="mt-3 flex items-center justify-between gap-2">
                <h3 className="font-serif text-2xl tracking-tight sm:text-3xl">
                  {project.title}
                </h3>
                <span
                  aria-hidden
                  className="text-2xl transition-transform group-hover:translate-x-1"
                  style={{ color: project.color }}
                >
                  →
                </span>
              </div>
              <p className="mt-3 max-w-md leading-relaxed text-stone-600">
                {project.excerpt}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}
