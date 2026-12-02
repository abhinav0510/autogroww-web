"use client";

import { motion, useInView } from "motion/react";
import { useRef } from "react";
import { useEntryReady } from "@/lib/entry";
import { FEATURES, STATS } from "@/lib/site";
import { Counter, MagneticLink, RiseText } from "./ui";
import { HeroBackground } from "./hero-background";
import { WorkflowCanvas } from "./workflow-canvas";

const ICONS = [
  <path key="a" d="M5 12.5 10 17l9-10" />,
  <path key="b" d="M12 3 4 6v6c0 4.5 3.4 7.9 8 9 4.6-1.1 8-4.5 8-9V6l-8-3Z" />,
  <path key="c" d="M4 6c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3Zm0 0v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3" />,
];

// A small picture for each number tile, in the same order as STATS.
const VIZ = [
  <div key="dots" className="viz viz-dots" aria-hidden>
    <i /><i /><i /><i /><i /><em>+</em>
  </div>,
  <div key="bars" className="viz viz-bars" aria-hidden>
    {[2, 3, 3, 5, 6, 8, 10].map((h, i) => (
      <i key={i} style={{ height: `${h * 10}%`, animationDelay: `${i * 0.06}s` }} />
    ))}
  </div>,
  <div key="live" className="viz viz-live" aria-hidden>
    <i />
    <span className="label">Running now</span>
  </div>,
  <div key="ring" className="viz viz-ring" aria-hidden>
    <svg viewBox="0 0 36 36">
      <circle cx="18" cy="18" r="15" />
      <circle className="arc" cx="18" cy="18" r="15" />
      <path d="M12 18.5l4 4 8-9" />
    </svg>
  </div>,
];

export function Hero() {
  // Content waits for the entry animation, so it rises as the logo lands in the top bar.
  const ready = useEntryReady();
  const fade = (delay: number) => ({
    initial: { opacity: 0, y: 18 },
    animate: ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 },
    transition: { delay, duration: 0.8 },
  });
  // The tiles' small pictures animate once, the first time the block scrolls into view.
  const bentoRef = useRef<HTMLDivElement>(null);
  const inView = useInView(bentoRef, { once: true, margin: "-15% 0px" });

  return (
    <section className="relative overflow-hidden pt-36 sm:pt-44">
      <div className="glow-bg pointer-events-none absolute inset-x-0 top-0 h-[900px]" aria-hidden />
      <HeroBackground />

      <div className="relative mx-auto max-w-6xl px-5 text-center">
        <h1 className="display mx-auto max-w-5xl text-[clamp(2.5rem,8.6vw,6.75rem)]">
          <RiseText text="Systems that" />
          <br />
          <RiseText text="run themselves." />
        </h1>

        <motion.p {...fade(0.6)} className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-mute sm:text-[22px] sm:leading-[1.45]">
          We build production software and the AI automations behind it, so your team stops doing work a workflow
          could do.
        </motion.p>

        <motion.div {...fade(0.75)} className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <MagneticLink href="/contact">Get in touch</MagneticLink>
          <MagneticLink href="/#work" variant="ghost">
            See live work
          </MagneticLink>
        </motion.div>
      </div>

      {/* Proof, on one screen: the live demo, the four numbers and the three reasons as a bento grid */}
      <motion.div
        id="demo"
        ref={bentoRef}
        className={`bento relative mx-auto mt-16 max-w-6xl px-5 pb-20 sm:mt-20 sm:pb-24 ${inView ? "is-in" : ""}`}
        initial={{ opacity: 0, y: 50 }}
        animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
        transition={{ delay: 0.9, duration: 1, ease: [0.2, 0.7, 0.2, 1] }}
      >
        <div className="bento-demo">
          <div
            aria-hidden
            className="pointer-events-none absolute -inset-x-10 -top-10 bottom-10 rounded-[50%] bg-[radial-gradient(closest-side,rgb(74_92_255/0.38),rgb(155_92_255/0.16)_55%,transparent)] blur-3xl"
          />
          <div className="relative">
            <WorkflowCanvas />
          </div>
        </div>

        {STATS.map((s, i) => (
          <div key={s.label} className={`bento-tile bento-stat bento-s${i + 1}`}>
            {VIZ[i]}
            <div>
              <p className="bento-num">
                <Counter value={s.value} suffix={s.suffix} />
              </p>
              <p className="label">{s.label}</p>
            </div>
          </div>
        ))}

        {FEATURES.map((f, i) => (
          <div key={f.title} className="bento-tile bento-why">
            <span className="bento-ic">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                {ICONS[i]}
              </svg>
            </span>
            <div>
              <h2>{f.title}</h2>
              <p>{f.body}</p>
            </div>
          </div>
        ))}
      </motion.div>
    </section>
  );
}
