"use client";
import Image from "next/image";
import { useState } from "react";
import type { Project } from "@/content/projects";

export function ProjectWalkthrough({ project: p }: { project: Project }) {
  const [selected, select] = useState(0);
  const screen = p.beats[selected];
  return (
    <section className="case-grid">
      <div className="case-copy">
        <p
          className="font-mono text-xs tracking-wide"
          style={{ color: p.color }}
        >
          {p.category}
        </p>
        <h1 className="mt-5 text-balance font-serif text-[clamp(2.9rem,5vw,4.6rem)] leading-[1.04] tracking-[-.04em]">
          {p.title}
        </h1>
        <p className="mt-5 max-w-lg text-lg leading-relaxed text-stone-600">
          {p.hero}
        </p>
        {p.links.length > 0 && (
          <div className="mt-6 flex flex-wrap gap-3">
            {p.links.map((link) => (
              <a
                className="inline-flex items-center gap-3 rounded-full border border-stone-300 px-5 py-3 text-sm font-medium first:border-transparent first:bg-ink first:text-parchment hover:underline"
                key={link.url}
                href={link.url}
                rel="noreferrer"
                target="_blank"
              >
                {link.label}
                <span aria-hidden>↗</span>
              </a>
            ))}
          </div>
        )}
      </div>
      <div className="case-stage" style={{ backgroundColor: p.backdrop }}>
        <div className="relative">
          <Image
            unoptimized
            key={screen.image}
            src={screen.image}
            alt={screen.alt}
            className="case-phone"
            width={660}
            height={p.screenHeight}
            loading="eager"
          />
        </div>
        <div className="stage-nav">
          <button
            aria-label="Previous screen"
            onClick={() =>
              select((selected + p.beats.length - 1) % p.beats.length)
            }
          >
            ←
          </button>
          <span className="font-mono text-xs tabular-nums" aria-live="polite">
            {selected + 1} / {p.beats.length} · {screen.title}
          </span>
          <button
            aria-label="Next screen"
            onClick={() => select((selected + 1) % p.beats.length)}
          >
            →
          </button>
        </div>
      </div>
      <div
        className="case-steps"
        role="group"
        aria-label="Explore product screens"
      >
        {p.beats.map((beat, i) => (
          <button
            key={beat.image}
            onClick={() => select(i)}
            aria-pressed={i === selected}
            className="case-step"
            style={{ borderColor: i === selected ? p.color : undefined }}
          >
            <span className="pt-1 font-mono text-xs" style={{ color: p.color }}>
              0{i + 1}
            </span>
            <span>
              <span className="block font-serif text-xl">{beat.title}</span>
              <span className="mt-1 block text-[15px] leading-relaxed text-stone-600">
                {beat.body}
              </span>
            </span>
            <span aria-hidden className="text-xl" style={{ color: p.color }}>
              {i === selected ? "●" : "○"}
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}
