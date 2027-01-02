import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/content/projects";

export function ProjectCard({
  project: p,
  index,
}: {
  project: Project;
  index: number;
}) {
  return (
    <Link
      href={"/work/" + p.slug}
      className={`folio group ${index >= 3 ? "folio-wide md:col-span-3" : "md:col-span-2"}`}
    >
      <div className="folio-art" style={{ backgroundColor: p.backdrop }}>
        <span className="folio-no" style={{ color: p.color }}>
          0{index + 1}
        </span>
        {[p.beats[1], p.beats[0]].map((screen, i) => (
          <Image
            key={screen.image}
            className={"folio-phone phone-" + i}
            alt=""
            width={660}
            height={p.screenHeight}
            unoptimized
            src={screen.image}
          />
        ))}
      </div>
      <div className="mt-6 flex items-center justify-between gap-3">
        <h3 className="font-serif text-3xl tracking-tight text-ink">
          {p.label}
        </h3>
        <span
          aria-hidden
          className="font-sans text-2xl transition-transform group-hover:translate-x-1"
          style={{ color: p.color }}
        >
          →
        </span>
      </div>
      <p className="mt-1 font-mono text-xs" style={{ color: p.color }}>
        {p.category}
      </p>
      <p className="mt-4 max-w-md text-base leading-relaxed text-stone-600">
        {p.excerpt}
      </p>
    </Link>
  );
}
