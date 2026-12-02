"use client";

import { motion } from "motion/react";
import { useEntryReady } from "@/lib/entry";
import { FEATURES, STATS } from "@/lib/site";
import { Counter, MagneticLink, Reveal, RiseText } from "./ui";
import { HeroBackground } from "./hero-background";
import { WorkflowCanvas } from "./workflow-canvas";

const ICONS = [
  <path key="a" d="M5 12.5 10 17l9-10" />,
  <path key="b" d="M12 3 4 6v6c0 4.5 3.4 7.9 8 9 4.6-1.1 8-4.5 8-9V6l-8-3Z" />,
  <path key="c" d="M4 6c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3Zm0 0v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3" />,
];

export function Hero() {
  // Content waits for the entry animation, so it rises as the logo lands in the top bar.
  const ready = useEntryReady();
  const fade = (delay: number) => ({
    initial: { opacity: 0, y: 18 },
    animate: ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 },
    transition: { delay, duration: 0.8 },
  });

  return (
    <section className="relative overflow-hidden pt-36 sm:pt-44">
      <div className="glow-bg pointer-events-none absolute inset-x-0 top-0 h-[900px]" aria-hidden />
      <HeroBackground />

      <div className="relative mx-auto max-w-6xl px-5 text-center">
        <h1 className="display mx-auto max-w-5xl text-[clamp(3rem,10.4vw,8.25rem)]">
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

      {/* The live workflow, lit from behind */}
      <motion.div
        id="demo"
        className="relative mx-auto mt-16 max-w-4xl px-5 sm:mt-20"
        initial={{ opacity: 0, y: 50 }}
        animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
        transition={{ delay: 0.9, duration: 1, ease: [0.2, 0.7, 0.2, 1] }}
      >
        <div
          aria-hidden
          className="pointer-events-none absolute -inset-x-10 -top-10 bottom-10 rounded-[50%] bg-[radial-gradient(closest-side,rgb(74_92_255/0.38),rgb(155_92_255/0.16)_55%,transparent)] blur-3xl"
        />
        <div className="relative">
          <WorkflowCanvas />
        </div>
      </motion.div>

      {/* Numbers */}
      <div className="relative mx-auto mt-16 max-w-6xl px-5">
        <dl className="grid grid-cols-2 border-t border-line lg:grid-cols-4">
          {STATS.map((s, i) => (
            <div key={s.label} className={`border-line py-7 ${i % 2 ? "border-l pl-5 sm:pl-8" : "lg:border-l lg:pl-8"} ${i === 0 ? "lg:border-l-0 lg:pl-0" : ""} ${i < 2 ? "border-b lg:border-b-0" : ""}`}>
              <dd className="display text-4xl sm:text-5xl">
                <Counter value={s.value} suffix={s.suffix} />
              </dd>
              <dt className="label mt-3 text-mute">{s.label}</dt>
            </div>
          ))}
        </dl>
      </div>

      {/* Three reasons */}
      <div className="relative mx-auto grid max-w-6xl gap-10 px-5 py-20 sm:py-24 md:grid-cols-3 md:gap-8">
        {FEATURES.map((f, i) => (
          <Reveal key={f.title} delay={i * 0.1}>
            <span className="flex h-9 w-9 items-center justify-center rounded-md bg-signal">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                {ICONS[i]}
              </svg>
            </span>
            <h2 className="label mt-6 text-ink">{f.title}</h2>
            <p className="mt-3 text-[15px] leading-relaxed text-mute">{f.body}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
