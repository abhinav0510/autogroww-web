"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { markEntryReady } from "@/lib/entry";

/**
 * Entry animation, "Landing, light".
 *
 * On the first page of a visit, a white cover holds the logo mark large in the middle of
 * the screen. The mark then shrinks and travels to its place in the top bar, the name
 * writes in beside it, and the page content rises as it lands.
 *
 * - Plays once per browser tab session (see ENTRY_BOOT_SCRIPT, which runs before first paint).
 * - Skipped entirely for visitors who ask for reduced motion.
 * - Any click, key press, scroll or touch skips straight to the page.
 * - If scripts fail, a CSS fail-safe in globals.css clears the cover on its own.
 */

const STORAGE_KEY = "ag-entry-played";

// Timings in milliseconds from the moment the page becomes interactive.
const GROW_AT = 100;
const GROW_FOR = 750;
const TRAVEL_AT = 1000;
const TRAVEL_FOR = 900;
const LAND = TRAVEL_AT + TRAVEL_FOR;
const COVER_CLEARS_AT = 1050;
const COVER_CLEARS_FOR = 650;
const CONTENT_AT = LAND - 350;

const EXPO_OUT = "cubic-bezier(0.16, 1, 0.3, 1)";
const EXPO_IN_OUT = "cubic-bezier(0.76, 0, 0.24, 1)";

/** Runs before the page paints: decides whether the cover should show at all. */
export const ENTRY_BOOT_SCRIPT = `try{if(sessionStorage.getItem("${STORAGE_KEY}")||matchMedia("(prefers-reduced-motion: reduce)").matches)document.documentElement.dataset.entry="skip"}catch(e){document.documentElement.dataset.entry="skip"}`;

export function EntryAnimation() {
  const coverRef = useRef<HTMLDivElement>(null);
  const flyerRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    const cover = coverRef.current;
    const flyer = flyerRef.current;
    const part = (name: string) => document.querySelector<HTMLElement>(`[data-entry-part="${name}"]`);
    const navMark = part("mark");

    const done = () => {
      root.dataset.entry = "done";
      markEntryReady();
    };

    if (root.dataset.entry === "skip" || !cover || !flyer || !navMark) {
      done();
      return;
    }

    try {
      sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {
      // Private windows can refuse storage; the animation simply plays again next time.
    }

    const animations: Animation[] = [];
    const timers: ReturnType<typeof setTimeout>[] = [];
    const play = (el: Element | null, frames: Keyframe[], delay: number, duration: number, easing: string) => {
      if (el) animations.push(el.animate(frames, { delay, duration, easing, fill: "both" }));
    };
    const fadeUp = (y: number): Keyframe[] => [
      { opacity: 0, transform: `translateY(${y}px)` },
      { opacity: 1, transform: "none" },
    ];

    // The mark grows in at the centre of the cover.
    play(flyer, [{ opacity: 0, transform: "scale(0.55)" }, { opacity: 1, transform: "none" }], GROW_AT, GROW_FOR, EXPO_OUT);

    // The top bar's own mark stays hidden until the travelling one arrives on top of it.
    play(navMark, [{ opacity: 0 }, { opacity: 0 }], 0, LAND, "linear");

    // The name writes in beside the mark, then the menu and button follow.
    play(
      part("word"),
      [
        { clipPath: "inset(0 100% 0 0)", transform: "translateX(-8px)" },
        { clipPath: "inset(0 0% 0 0)", transform: "none" },
      ],
      LAND - 120,
      750,
      EXPO_OUT,
    );
    play(part("links"), fadeUp(-10), LAND + 80, 650, EXPO_OUT);
    play(part("cta"), fadeUp(-10), LAND + 160, 650, EXPO_OUT);

    // The white cover clears while the mark is on its way.
    play(cover, [{ opacity: 1 }, { opacity: 0 }], COVER_CLEARS_AT, COVER_CLEARS_FOR, "ease-in-out");

    // The flight is measured from the real layout just before it starts, so it lands exactly.
    timers.push(
      setTimeout(() => {
        const from = flyer.getBoundingClientRect();
        const to = navMark.getBoundingClientRect();
        const dx = to.left + to.width / 2 - (from.left + from.width / 2);
        const dy = to.top + to.height / 2 - (from.top + from.height / 2);
        animations.push(
          flyer.animate(
            [
              { opacity: 1, transform: "none" },
              { opacity: 1, transform: `translate(${dx}px, ${dy}px) scale(${to.width / flyer.offsetWidth})` },
            ],
            { duration: TRAVEL_FOR, easing: EXPO_IN_OUT, fill: "forwards" },
          ),
        );
      }, TRAVEL_AT),
    );

    timers.push(setTimeout(markEntryReady, CONTENT_AT));

    const teardown = () => {
      timers.forEach(clearTimeout);
      animations.forEach((a) => a.cancel());
      window.removeEventListener("pointerdown", finish);
      window.removeEventListener("keydown", finish);
      window.removeEventListener("wheel", finish);
      window.removeEventListener("touchmove", finish);
    };
    const finish = () => {
      teardown();
      done();
    };

    // Any interaction skips straight to the page.
    window.addEventListener("pointerdown", finish, { passive: true });
    window.addEventListener("keydown", finish);
    window.addEventListener("wheel", finish, { passive: true });
    window.addEventListener("touchmove", finish, { passive: true });

    // Once everything has settled, drop the animation layer entirely.
    timers.push(setTimeout(finish, LAND + 900));

    // Unmounting only tidies up; it must not mark the animation as finished.
    return teardown;
  }, []);

  return (
    <div className="entry" aria-hidden>
      <div ref={coverRef} className="entry-cover" />
      <Image ref={flyerRef} src="/logo-mark.png" alt="" width={365} height={299} priority className="entry-flyer" />
    </div>
  );
}
