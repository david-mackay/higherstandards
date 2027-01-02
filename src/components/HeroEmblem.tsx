"use client";

import { useEffect, useId, useRef, useState } from "react";
import styles from "./HeroEmblem.module.css";

// Center the letter outlines independently of the avatar's fixed overline.
const mark = {
  href: "/icon.svg#hs",
  transform: "translate(22.4 -25.25) scale(.85)",
};

export function HeroEmblem() {
  const id = useId();
  const frame = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const element = frame.current;
    if (!element) return;

    // Pausing the CSS timeline preserves the exact fill level on re-entry.
    const observer = new IntersectionObserver(([entry]) => {
      element.toggleAttribute("data-visible", entry.isIntersecting);
    });
    element.toggleAttribute("data-ready", true);
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={frame} className={styles.emblem} data-paused={paused}>
      <svg
        role="img"
        aria-label="Higher Standards monogram with a rising copper bar"
        viewBox="0 0 480 400"
        className="block w-full"
      >
        <defs>
          <pattern
            id={id + "-grid"}
            width="24"
            height="24"
            y="8"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M0 24V0H24"
              fill="none"
              stroke="#b5997a"
              strokeWidth="0.8"
            />
          </pattern>
          <radialGradient id={id + "-fade"}>
            <stop offset="0.45" stopColor="white" />
            <stop offset="1" stopColor="white" stopOpacity="0" />
          </radialGradient>
          <mask id={id + "-paper"}>
            <rect width="480" height="400" fill={`url(#${id}-fade)`} />
          </mask>
          <pattern
            id={id + "-hatch"}
            width="5"
            height="5"
            patternUnits="userSpaceOnUse"
            patternTransform="rotate(35)"
          >
            <rect width="5" height="5" fill="var(--parchment)" />
            <path d="M0 0V5" stroke="#bc8a5b" strokeWidth="1.4" />
          </pattern>
          <linearGradient id={id + "-ink"} x2="0.9" y2="0.5">
            <stop stopColor="#241912" />
            <stop offset="0.32" stopColor="#684127" />
            <stop offset="0.57" stopColor="#37251a" />
            <stop offset="1" stopColor="#211914" />
          </linearGradient>
          <linearGradient
            id={id + "-copper"}
            gradientUnits="userSpaceOnUse"
            x1="48"
            x2="432"
          >
            <stop stopColor="#944615" />
            <stop offset="0.24" stopColor="#c17a39" />
            <stop offset="0.46" stopColor="#f6c484" />
            <stop offset="0.68" stopColor="#c17a39" />
            <stop offset="1" stopColor="#944615" />
          </linearGradient>
          <linearGradient id={id + "-edge"} x2="0" y2="1">
            <stop stopColor="#ecad66" />
            <stop offset="0.18" stopColor="#c17a39" stopOpacity="0.65" />
            <stop offset="1" stopColor="#8b4513" stopOpacity="0" />
          </linearGradient>
          <mask id={id + "-letters"}>
            <use {...mark} fill="white" stroke="white" strokeWidth="1.5" />
          </mask>
        </defs>

        <rect
          width="480"
          height="400"
          fill={`url(#${id}-grid)`}
          mask={`url(#${id}-paper)`}
        />
        <g fill="none" stroke="#ad8861" strokeWidth="0.9">
          <g opacity="0.48">
            <circle cx="240" cy="200" r="180" />
            <circle cx="240" cy="200" r="171" strokeDasharray="1 5" />
            <path d="M240 4V396M32 200H448" strokeDasharray="5 5" />
            <path d="M52 111H428M52 289H428M80 76V324M400 76V324" />
          </g>
          <path d="M231 20H249M231 380H249M240 14V26M240 374V386" />
          {[80, 400].map((x) =>
            [111, 289].map((y) => (
              <path key={`${x}-${y}`} d={`M${x - 5} ${y}h10m-5 -5v10`} />
            )),
          )}
          {Array.from({ length: 21 }, (_, i) => {
            const y = 90 + i * 11;
            const length = i % 5 === 0 ? 14 : 6;
            return (
              <path key={y} d={`M26 ${y}h${length}M454 ${y}h-${length}`} />
            );
          })}
        </g>

        <use
          {...mark}
          fill={`url(#${id}-hatch)`}
          stroke="#9a6639"
          strokeWidth="1.5"
        />
        <g mask={`url(#${id}-letters)`}>
          <g className={styles.rise}>
            <rect width="480" height="240" fill={`url(#${id}-ink)`} />
            <rect width="480" height="48" fill={`url(#${id}-edge)`} />
          </g>
        </g>

        <g className={styles.rise}>
          <path d="M48 0H432" stroke="var(--parchment)" strokeWidth="5" />
          <path d="M48 0H432" stroke={`url(#${id}-copper)`} strokeWidth="3" />
          <path
            d="M40 0l7 -7 7 7 -7 7ZM440 0l-7 -7 -7 7 7 7Z"
            fill="var(--accent)"
          />
        </g>
      </svg>

      <button
        type="button"
        className={styles.control}
        onClick={() => setPaused(!paused)}
        aria-label={`${paused ? "Resume" : "Pause"} Raising the bar animation`}
      >
        <svg
          width="13"
          height="13"
          viewBox="0 0 16 16"
          fill="currentColor"
          aria-hidden="true"
        >
          <path
            d={paused ? "M3 2L14 8L3 14Z" : "M3 2H6V14H3ZM10 2H13V14H10Z"}
          />
        </svg>
        Raising the bar
      </button>
    </div>
  );
}
