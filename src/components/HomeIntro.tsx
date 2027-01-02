"use client";

import { useLayoutEffect, useRef } from "react";
import { Monogram } from "./HeroEmblem";
import styles from "./HomeIntro.module.css";

let played = false;

export function HomeIntro() {
  const curtain = useRef<HTMLDivElement>(null);
  const mark = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const layer = curtain.current!;
    const logo = mark.current!;
    const target = document.querySelector<HTMLElement>("[data-home-emblem]");
    const [navigation] = performance.getEntriesByType(
      "navigation",
    ) as PerformanceNavigationTiming[];
    const motion = matchMedia("(prefers-reduced-motion: reduce)");

    // An introduction belongs to a fresh homepage load, never a history restore.
    if (
      !target ||
      played ||
      location.hash ||
      scrollY ||
      motion.matches ||
      (navigation &&
        (navigation.type === "back_forward" ||
          new URL(navigation.name).pathname !== "/")) ||
      getComputedStyle(layer).visibility === "hidden" ||
      !layer.offsetWidth
    ) {
      played = true;
      layer.hidden = true;
      return;
    }

    const events = new AbortController();
    const { signal } = events;
    const dismiss = () => {
      played = true;
      layer.hidden = true;
      target.removeAttribute("data-arriving");
      events.abort();
    };
    motion.addEventListener("change", dismiss, { signal });
    window.addEventListener("keydown", dismiss, { signal });
    window.addEventListener("scroll", dismiss, { signal, passive: true });
    window.addEventListener("pagehide", dismiss, { signal });
    layer.addEventListener("click", dismiss, { signal });

    const fill = Array.from(logo.querySelectorAll("[data-rise]")).flatMap(
      (el) => el.getAnimations(),
    );
    const ready = () => {
      document.fonts.ready.then(() => {
        if (signal.aborted) return;
        // Shorten the timeline around the current frame. Changing playbackRate
        // alone can leave Chrome painting the masked SVG at its previous speed.
        for (const animation of fill) {
          const effect = animation.effect;
          if (!effect) continue;
          const elapsed = Number(animation.currentTime);
          const end = Number(effect.getComputedTiming().endTime);
          const left = end - elapsed;
          const remaining = 240 + left * 0.19;
          if (left <= remaining) continue;
          const scale = remaining / left;
          effect.updateTiming({
            duration: end * scale,
            delay: elapsed * (1 - scale),
          });
        }
      });
    };
    if (document.readyState === "complete") ready();
    else window.addEventListener("load", ready, { once: true, signal });

    const open = async () => {
      await Promise.all(fill.map((animation) => animation.finished));
      if (signal.aborted) return;
      const from = logo.getBoundingClientRect();
      const to = target.getBoundingClientRect();
      const x = to.left + to.width / 2 - (from.left + from.width / 2);
      const y = to.top + to.height / 2 - (from.top + from.height / 2);
      target.setAttribute("data-arriving", "");
      target.setAttribute("data-landed", "");
      layer.setAttribute("data-opening", "");
      // The completed mark travels to the exact bounds of its interactive twin.
      await logo.animate(
        [
          { transform: "none" },
          {
            transform: `translate(${x}px, ${y}px) scale(${to.width / from.width})`,
          },
        ],
        {
          delay: 100,
          duration: 700,
          easing: "cubic-bezier(.53, 0, .16, 1)",
          fill: "forwards",
        },
      ).finished;
      if (!signal.aborted) dismiss();
    };
    open().catch(() => {
      if (!signal.aborted) dismiss();
    });
    return () => {
      events.abort();
      target.removeAttribute("data-arriving");
    };
  }, []);

  return (
    <div
      className={styles.curtain}
      data-home-intro=""
      ref={curtain}
      aria-hidden="true"
    >
      <div ref={mark} className={styles.mark}>
        <Monogram />
      </div>
      <div className={styles.signature}>Higher Standards</div>
    </div>
  );
}
