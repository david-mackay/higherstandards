"use client";

import { useState } from "react";
import type { EngineeringProject } from "@/content/engineering";

const requests = [
  {
    label: "Network",
    path: "/solana/status",
    result: "Connection status and current slot",
  },
  {
    label: "Pool",
    path: "/pool/{pool_id}",
    result: "Pool ID, balance in lamports and data size",
  },
  {
    label: "Pair",
    path: "/token-pair/{token_a}/{token_b}",
    result: "Both token addresses and their account data sizes",
  },
];

function wave(t: number) {
  return (
    84 -
    Math.sin(t * Math.PI * 6) * (34 + 28 * Math.sin(t * Math.PI)) -
    8 * Math.sin(t * Math.PI * 12)
  ).toFixed(2);
}

function Waveform({ rate }: { rate: number }) {
  return (
    <svg viewBox="0 0 360 168" aria-hidden="true" className="my-6 w-full">
      <path
        d="M0 84H360M0 24H360M0 144H360"
        stroke="currentColor"
        opacity=".25"
        strokeDasharray="2 4"
      />
      <polyline
        fill="none"
        stroke="#ffdc98"
        strokeWidth="2"
        points={Array.from(
          { length: 361 },
          (_, i) => i + "," + wave(i / 360),
        ).join(" ")}
      />
      {Array.from({ length: rate }, (_, i) => {
        const t = (i + 0.5) / rate;
        return (
          <g key={i}>
            <path
              d={`M${t * 360} 84V${wave(t)}`}
              stroke="white"
              opacity=".35"
            />
            <circle cx={t * 360} cy={wave(t)} r="3.5" fill="white" />
          </g>
        );
      })}
    </svg>
  );
}

export function EngineeringDemo({
  slug,
  color,
}: Pick<EngineeringProject, "slug" | "color">) {
  const audio = slug === "expo-audio";
  const [selected, select] = useState(1);
  const rate = [16, 24][selected];
  const options = audio ? ["16 kHz", "24 kHz"] : requests.map((r) => r.label);

  return (
    <figure
      className="min-w-0 rounded-3xl p-6 text-white sm:p-9"
      style={{ backgroundColor: color }}
    >
      <figcaption className="font-mono text-xs">
        {audio ? "One millisecond of audio" : "Solana API · Example requests"}
      </figcaption>
      {audio ? (
        <Waveform rate={rate} />
      ) : (
        <div className="my-6 flex aspect-[360/168] flex-col items-center justify-center gap-3 text-center">
          <code className="break-all rounded-md border border-white/20 bg-black/15 px-3 py-2 text-sm text-amber-100">
            GET {requests[selected].path}
          </code>
          <span aria-hidden>↓</span>
          <p className="max-w-xs text-balance font-serif text-xl">
            {requests[selected].result}
          </p>
        </div>
      )}
      <div
        role="group"
        aria-label={audio ? "Sample rate" : "Request type"}
        className="flex flex-wrap justify-center gap-2"
      >
        {options.map((label, i) => (
          <button
            key={label}
            type="button"
            aria-pressed={selected === i}
            onClick={() => select(i)}
            className="min-h-11 cursor-pointer rounded-full border border-white/50 px-3 text-sm hover:border-white focus-visible:outline-white aria-pressed:bg-white aria-pressed:text-ink sm:px-5"
          >
            {label}
          </button>
        ))}
      </div>
      <p
        className="mt-5 text-center text-sm leading-relaxed text-white/90"
        aria-live="polite"
      >
        {audio
          ? `${rate} samples per millisecond · ${rate},000 per second`
          : `Example ${requests[selected].label.toLowerCase()} response fields`}
      </p>
    </figure>
  );
}
