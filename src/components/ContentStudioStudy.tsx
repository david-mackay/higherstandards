import Link from "next/link";
import { contentStudio } from "@/content/projects";
import { ProjectNavigator } from "./ProjectNavigator";
import { RenderComparison } from "./RenderComparison";
import { SectionLabel } from "./SectionLabel";

export function ContentStudioStudy() {
  return (
    <article>
      <div className="mx-auto max-w-6xl px-6 pb-14 pt-8 lg:px-8 lg:pb-20">
        <Link
          className="inline-block py-3 text-sm text-stone-600 hover:text-accent"
          href="/work"
        >
          ← All work
        </Link>
        <div className="mt-7 grid items-center gap-x-9 gap-y-6 md:grid-cols-[1.25fr_1fr] lg:gap-x-16">
          <div className="md:self-end">
            <p className="font-mono text-xs text-accent">
              {contentStudio.category}
            </p>
            <h1 className="mt-5 font-serif text-[clamp(2.3rem,6vw,4.75rem)] leading-none tracking-[-.045em]">
              {contentStudio.title}
            </h1>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-stone-600 lg:text-xl">
              We built ContentStudio to make animated shorts. It keeps the
              cameras, dialogue and captions on the same clock, even when we cut
              between two different 3D programs.
            </p>
            <h2 className="mt-9 font-serif text-3xl tracking-tight">
              Room 12 · For the Dog
            </h2>
            <p className="mt-3 max-w-lg leading-relaxed text-stone-600">
              June hands in her homework. Eli hands in the one scrap his dog
              left behind. The class goldfish has a suggestion.
            </p>
          </div>
          <dl className="order-last max-w-lg divide-y divide-stone-300 border-y border-stone-300 md:self-start">
            <div className="py-4">
              <dt className="font-mono text-xs text-accent">
                0–4.5 s · Unreal Engine
              </dt>
              <dd className="mt-2">
                Four camera shots take us from June’s page to the scrap with
                Eli’s name on it.
              </dd>
            </div>
            <div className="py-4">
              <dt className="font-mono text-xs text-accent">
                4.5–11 s · Blender Cycles
              </dt>
              <dd className="mt-2">
                We hold on the bowl for 156 frames. The fish looks at his last
                flake of food and nudges it towards Eli.
              </dd>
            </div>
          </dl>
          <figure className="mx-auto w-full max-w-[20rem] md:col-start-2 md:row-span-2 md:row-start-1">
            <video
              controls
              playsInline
              muted
              preload="none"
              width={720}
              height={1280}
              poster={contentStudio.thumbnail}
              src={contentStudio.film}
              aria-label="For the Dog, a silent short with captions"
              className="aspect-[9/16] w-full rounded-2xl bg-ink shadow-xl"
            >
              <a href={contentStudio.film}>Watch For the Dog</a>
            </video>
            <figcaption className="mt-4 text-center font-mono text-xs text-stone-600">
              11 seconds · 24 fps · Silent with captions
            </figcaption>
          </figure>
        </div>
      </div>
      <RenderComparison />
      <section className="mx-auto max-w-6xl px-6 py-14 lg:px-8 lg:py-20">
        <SectionLabel>Inside ContentStudio</SectionLabel>
        <h2 className="mt-4 font-serif text-3xl tracking-tight sm:text-4xl">
          When a line changes
        </h2>
        <div className="mt-8 grid gap-8 leading-relaxed text-stone-600 md:grid-cols-3">
          <div>
            <h3 className="mb-2 font-medium text-ink">Check the cut</h3>
            <p>
              We read the script against the captions and try the timing at half
              resolution. Our Python tools check the camera settings and give
              each renderer its part of the shot list.
            </p>
          </div>
          <div>
            <h3 className="mb-2 font-medium text-ink">Reuse the picture</h3>
            <p>
              If a new take fits the same mouth movements and captions, we can
              replace the mix and check that every video frame stayed intact. A
              longer pause might need a new reaction shot.
            </p>
          </div>
          <div>
            <h3 className="mb-2 font-medium text-ink">Review before release</h3>
            <p>
              We use FFmpeg to check every frame of the clean and captioned
              films. Once the edit is ready, we save a draft in ContentStudio
              and choose where to share it.
            </p>
          </div>
        </div>
      </section>
      <ProjectNavigator slug={contentStudio.slug} />
    </article>
  );
}
