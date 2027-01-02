"use client";

import Image from "next/image";
import { useState } from "react";
import { SectionLabel } from "./SectionLabel";

// Room 12, For the Dog, frame 189. Both passes used 24 Cycles samples.
const passes = [
  { label: "Full frame", image: "whole", seconds: 10.243 },
  { label: "Moving area", image: "corner", seconds: 4.667 },
];

export function RenderComparison() {
  const [selected, select] = useState(1);
  return (
    <section className="bg-[#162c29] text-parchment">
      <div className="mx-auto grid max-w-6xl items-center gap-9 px-6 py-14 md:grid-cols-[1fr_1.25fr] lg:gap-16 lg:px-8 lg:py-20">
        <div className="max-w-lg">
          <SectionLabel className="text-orange-200!">
            Blender · Frame 189
          </SectionLabel>
          <h2 className="mt-4 text-balance font-serif text-3xl leading-tight tracking-tight sm:text-4xl">
            When the fish blinks, why redraw the whole bowl?
          </h2>
          <p className="mt-5 leading-relaxed text-stone-200">
            The camera stays still. We render the first frame in full, then
            redraw the area around the fish, the food and their reflections. We
            blend the edges back into the original picture.
          </p>
          <div
            role="group"
            aria-label="Compare render methods"
            className="mt-7 grid grid-cols-2 gap-3"
          >
            {passes.map((pass, i) => (
              <button
                key={pass.image}
                type="button"
                aria-pressed={selected === i}
                onClick={() => select(i)}
                className="cursor-pointer rounded-xl border border-white/35 p-3 text-left transition-colors hover:border-orange-200 focus-visible:outline-orange-200 aria-pressed:border-orange-200 aria-pressed:bg-orange-200 aria-pressed:text-ink sm:p-5"
              >
                <span className="block text-sm">{pass.label}</span>
                <span className="mt-2 block font-mono text-xl sm:text-2xl">
                  {pass.seconds.toFixed(2)} s
                </span>
              </button>
            ))}
          </div>
          <p className="mt-4 text-sm leading-relaxed text-stone-300">
            Switch between the two renders. We measured this frame at 1080 ×
            1920 with 24 samples per pixel. The shorter time includes blending.
          </p>
        </div>
        <figure className="mx-auto w-full max-w-[16rem] md:order-first">
          <div className="relative aspect-[9/16] overflow-hidden rounded-xl">
            {passes.map((pass, i) => (
              <Image
                key={pass.image}
                alt={
                  selected === i
                    ? "The goldfish facing the camera with a flake to his left"
                    : ""
                }
                unoptimized
                width={810}
                height={1440}
                className={`absolute inset-0 w-full ${selected === i ? "opacity-100" : "opacity-0"}`}
                src={`/projects/content-studio/${pass.image}.webp`}
              />
            ))}
            {selected === 1 && (
              <div
                aria-hidden
                className="absolute border-2 border-orange-200 shadow-[0_0_0_100vmax_#10252288]"
                style={{
                  left: `${(16 / 1080) * 100}%`,
                  top: `${(512 / 1920) * 100}%`,
                  bottom: `${(600 / 1920) * 100}%`,
                  right: 0,
                }}
              />
            )}
          </div>
          <figcaption
            className="mt-4 text-center font-mono text-xs text-orange-100"
            aria-live="polite"
          >
            {selected
              ? "The outlined area was redrawn"
              : "The entire frame was redrawn"}
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
