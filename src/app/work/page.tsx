import type { Metadata } from "next";
import { ProjectGallery } from "@/components/ProjectGallery";
import { SectionLabel } from "@/components/SectionLabel";
export const metadata: Metadata = {
  title: "Work",
  description:
    "Explore our apps, multiplayer games and open-source projects, from Graider and Mackay Poker Club to Expo audio and Solana liquidity monitoring.",
};
export default function WorkPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-14 sm:py-20 lg:px-8">
      <SectionLabel>Higher Standards · Selected work</SectionLabel>
      <h1 className="mt-5 max-w-4xl font-serif text-5xl leading-[1.06] tracking-tight text-ink lg:text-6xl">
        What we build
      </h1>
      <p className="mt-6 max-w-xl text-lg leading-relaxed text-stone-600">
        We design for teachers marking papers, friends trading clues and
        people writing letters. Here’s how those everyday moments shaped our
        apps, along with some of the tools we share with other developers.
      </p>
      <div className="mt-12">
        <ProjectGallery />
      </div>
    </div>
  );
}
