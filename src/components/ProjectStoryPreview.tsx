import Image from "next/image";
import type { Project } from "@/content/projects";
export function ProjectStoryPreview({ project: p }: { project: Project }) {
  if (p.slug === "letters-with-love")
    return (
      <figure>
        <div className="grid grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
          {["Garnet", "Gold", "Pine", "Iris"].map((color) => (
            <div key={color} className="text-center">
              <Image
                unoptimized
                src={
                  "/projects/letters-with-love/" + color.toLowerCase() + ".webp"
                }
                alt={color + " sealing wax"}
                width={320}
                height={320}
                className="mx-auto w-24 drop-shadow-md transition-transform hover:-rotate-6"
              />
              <p className="mt-2 font-mono text-xs text-stone-600">{color}</p>
            </div>
          ))}
        </div>
        <figcaption className="mt-8 text-center text-sm text-stone-600">
          Four wax studies from the Luv Lettrs writing desk.
        </figcaption>
      </figure>
    );
  if (p.slug === "graider")
    return (
      <div className="mx-auto max-w-md rounded-2xl border border-stone-200 bg-[#fffdf8] p-7 shadow-sm">
        <p className="font-mono text-xs text-stone-600">
          Fractions quiz · Sample answer
        </p>
        <p className="mt-5 font-serif text-2xl">
          Simplify 12/18. Show your work.
        </p>
        <p className="my-6 border-y border-stone-200 py-5 text-lg">
          “12/18 = 6/9. I divided both by 2.”
        </p>
        <details>
          <summary className="cursor-pointer font-medium text-[#235342]">
            See the teacher’s feedback
          </summary>
          <p className="mt-3 leading-relaxed text-stone-700">
            <strong>3/4 marks.</strong> Good first step. Divide 6 and 9 by 3 to
            finish simplifying.
          </p>
        </details>
      </div>
    );
  return (
    <div
      className="mx-auto w-full max-w-xs rounded-3xl p-3 shadow-lg"
      style={{ backgroundColor: p.color }}
    >
      <p className="py-6 text-center font-serif text-5xl text-white">Pizza</p>
      <ul className="divide-y divide-stone-200 rounded-2xl bg-white px-7 text-center text-lg font-medium text-ink">
        {["Cheese", "Slice", "Italian", "Pepperoni", "Delivery"].map((word) => (
          <li key={word} className="py-2.5">
            {word}
          </li>
        ))}
      </ul>
      <details className="p-4 text-white">
        <summary className="cursor-pointer text-center font-medium">
          Show a possible clue
        </summary>
        <p className="mt-3">
          “It comes in a square box, starts out round and usually ends up in
          triangles.”
        </p>
      </details>
    </div>
  );
}
