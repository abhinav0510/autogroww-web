"use client";

import { AnimatePresence, motion, useScroll, useSpring } from "motion/react";
import { useRef, useState } from "react";
import { AUTOMATIONS, CAPABILITIES, CAPABILITY_GROUPS, FAQS, PROCESS, SERVICES, SITE, SOLUTIONS } from "@/lib/site";
import { MagneticLink, Reveal } from "./ui";

/** Heading in the form "Lead word. The rest of the sentence in grey." */
function Statement({ lead, children }: { lead: string; children: React.ReactNode }) {
  return (
    <h2 className="display max-w-5xl text-[clamp(1.75rem,4.2vw,3.5rem)] leading-[1.12]">
      {lead} <span className="text-mute">{children}</span>
    </h2>
  );
}

export function Solutions() {
  return (
    <section id="automations" className="border-t border-line bg-paper-2 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal className="grid gap-6 md:grid-cols-[1fr_1.4fr] md:items-end">
          <h2 className="display text-5xl sm:text-6xl">Solutions</h2>
          <p className="max-w-xl text-lg leading-relaxed text-mute sm:text-xl">
            Automations we build and run. Each one takes a job off someone&apos;s week and does it the same way every
            time.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SOLUTIONS.map((s, i) => (
            <Reveal key={s.title} delay={(i % 3) * 0.08}>
              <article className="panel group relative h-full overflow-hidden p-6 transition-colors duration-300 hover:border-signal sm:p-7">
                <span className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-signal/30 opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100" />
                <p className="label text-mute">{s.tag}</p>
                <h3 className="mt-4 flex items-center gap-2 text-[22px] leading-tight tracking-[-0.02em]">
                  {s.title}
                  <span aria-hidden className="-translate-x-2 text-signal-ink opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100">
                    →
                  </span>
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-mute">{s.body}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Capabilities() {
  const [group, setGroup] = useState<(typeof CAPABILITY_GROUPS)[number]>("All");
  const shown = CAPABILITIES.filter((c) => group === "All" || c.group === group);

  return (
    <section className="mx-auto max-w-6xl px-5 py-24 sm:py-32">
      <Reveal>
        <Statement lead="Capabilities.">
          Everything from the interface your users see to the workflows nobody sees, built by one team so it all
          arrives connected.
        </Statement>
      </Reveal>

      <Reveal className="mt-12">
        <div role="tablist" aria-label="Capability groups" className="flex flex-wrap gap-x-6 gap-y-2 border-b border-line pb-4">
          {CAPABILITY_GROUPS.map((g) => (
            <button
              key={g}
              role="tab"
              type="button"
              aria-selected={group === g}
              onClick={() => setGroup(g)}
              className={`relative text-[15px] transition-colors ${group === g ? "text-signal-ink" : "text-mute hover:text-ink"}`}
            >
              {g}
              {group === g && <motion.span layoutId="cap-underline" className="absolute -bottom-[17px] left-0 right-0 h-px bg-signal-ink" />}
            </button>
          ))}
        </div>

        <motion.ul layout className="mt-8 grid min-h-[230px] grid-cols-1 content-start gap-x-6 gap-y-5 sm:grid-cols-2 lg:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {shown.map((c) => (
              <motion.li
                key={c.name}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.25 }}
                className="flex items-center gap-3"
              >
                <span aria-hidden className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-line bg-card">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--color-signal-ink)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12.5 10 17l9-10" />
                  </svg>
                </span>
                <span className="text-[15px] leading-snug">{c.name}</span>
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      </Reveal>
    </section>
  );
}

export function Services() {
  return (
    <section id="services" className="relative overflow-hidden border-t border-line py-24 sm:py-32">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 top-10 h-[520px] w-[820px] -rotate-12 rounded-[50%] bg-[radial-gradient(closest-side,rgb(74_92_255/0.3),rgb(155_92_255/0.14)_60%,transparent)] blur-3xl"
      />
      <div className="relative mx-auto max-w-6xl px-5">
        <Reveal>
          <Statement lead="Services.">
            <span className="text-ink">
              We design, build and run the product and the automation behind it, then stay to keep it working.
            </span>
          </Statement>
        </Reveal>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((s, i) => (
            <Reveal key={s.id} delay={i * 0.08}>
              <article className="group flex h-full flex-col rounded-[10px] border border-line bg-card/70 p-6 backdrop-blur-md transition-colors duration-300 hover:border-signal">
                <span className="display text-4xl text-mute transition-colors duration-300 group-hover:text-signal-ink">{s.id}</span>
                <h3 className="mt-16 text-xl tracking-[-0.02em]">{s.title}</h3>
                <p className="mt-3 text-[14px] leading-relaxed text-mute">{s.body}</p>
                <ul className="mt-5 space-y-1.5 border-t border-line pt-4 text-[13px] text-ink/80">
                  {s.points.map((p) => (
                    <li key={p} className="flex gap-2">
                      <span className="text-signal-ink">+</span>
                      {p}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Automations() {
  const [active, setActive] = useState(0);
  const a = AUTOMATIONS[active];
  return (
    <section className="border-t border-line bg-paper-2 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal>
          <Statement lead="Fail-safe.">
            Anyone can wire two apps together. The work is in what happens when the sheet is empty, the name is
            misspelt or the request times out.
          </Statement>
        </Reveal>

        <Reveal className="mt-14 grid gap-4 lg:grid-cols-[1fr_1.1fr]">
          <div role="tablist" aria-label="Automations" className="flex flex-col gap-3">
            {AUTOMATIONS.map((item, i) => (
              <button
                key={item.name}
                role="tab"
                aria-selected={active === i}
                type="button"
                onClick={() => setActive(i)}
                className={`panel p-5 text-left transition-colors duration-300 ${active === i ? "!border-signal" : "hover:border-ink/40"}`}
              >
                <div className="flex items-baseline justify-between gap-4">
                  <span className="text-lg">{item.name}</span>
                  <span className="label shrink-0 text-mute">{String(i + 1).padStart(2, "0")}</span>
                </div>
                <div className="label mt-1.5 text-signal-ink">{item.trigger}</div>
                <AnimatePresence initial={false}>
                  {active === i && (
                    <motion.p
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden text-[15px] leading-relaxed text-mute"
                    >
                      <span className="block pt-3">{item.body}</span>
                    </motion.p>
                  )}
                </AnimatePresence>
              </button>
            ))}
          </div>

          <div className="panel overflow-hidden !bg-ink-2">
            <div className="label flex items-center justify-between border-b border-line px-5 py-3 text-mute">
              <span>execution log</span>
              <span className="flex items-center gap-1.5 text-ok">
                <span className="h-1.5 w-1.5 rounded-full bg-ok" /> success
              </span>
            </div>
            <ol key={active} className="min-h-[260px] space-y-3 p-5 font-mono text-[13px]">
              {a.log.map((line, i) => {
                const [verb, ...rest] = line.split(/\s{2,}/);
                return (
                  <motion.li
                    key={line}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.15 + i * 0.22 }}
                    className="flex gap-3"
                  >
                    <span className="text-ink/30">{String(i + 1).padStart(2, "0")}</span>
                    <span className="w-16 shrink-0 text-signal-ink">{verb}</span>
                    <span className="text-ink/80">{rest.join(" ")}</span>
                  </motion.li>
                );
              })}
              <motion.li
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.15 + a.log.length * 0.22 }}
                className="pt-2 text-ink/40"
              >
                finished · no errors<span className="caret">▍</span>
              </motion.li>
            </ol>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function Process() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 90, damping: 22 });

  return (
    <section id="process" className="border-t border-line bg-paper-2 py-24 sm:py-32">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 lg:grid-cols-[1fr_1.4fr]">
        <Reveal className="lg:sticky lg:top-28 lg:self-start">
          <h2 className="display text-5xl sm:text-6xl">Process</h2>
          <p className="mt-6 max-w-sm text-lg leading-relaxed text-mute">
            Four steps, no mystery. You see working software early and often, on a staging link you can open whenever
            you like.
          </p>
        </Reveal>
        <div ref={ref} className="relative pl-10">
          <span className="absolute left-[7px] top-2 bottom-2 w-px bg-line" />
          <motion.span className="absolute left-[7px] top-2 bottom-2 w-px origin-top bg-signal-ink" style={{ scaleY }} />
          <ol className="space-y-12">
            {PROCESS.map((p, i) => (
              <Reveal key={p.step}>
                <li className="relative">
                  <span className="absolute -left-10 top-2 h-[15px] w-[15px] rounded-full border-2 border-signal-ink bg-paper" />
                  <div className="label flex gap-3 text-mute">
                    <span className="text-signal-ink">0{i + 1}</span>
                    {p.time}
                  </div>
                  <h3 className="display mt-2 text-4xl">{p.step}</h3>
                  <p className="mt-3 max-w-lg leading-relaxed text-mute">{p.body}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="mx-auto max-w-6xl px-5 py-24 sm:py-32">
      <Reveal>
        <Statement lead="FAQs.">The questions we hear most about how we work and what to expect.</Statement>
      </Reveal>
      <Reveal className="mt-12 border-t border-line">
        {FAQS.map((f, i) => {
          const isOpen = open === i;
          return (
            <div key={f.q} className="border-b border-line">
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex w-full items-center justify-between gap-6 py-6 text-left text-xl tracking-[-0.02em] transition-colors hover:text-signal-ink sm:text-2xl"
              >
                {f.q}
                <motion.span aria-hidden animate={{ rotate: isOpen ? 45 : 0 }} className="shrink-0 text-2xl font-light text-mute">
                  +
                </motion.span>
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <p className="max-w-3xl pb-7 text-[17px] leading-relaxed text-mute">{f.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </Reveal>
    </section>
  );
}

export function CallToAction() {
  return (
    <section className="relative overflow-hidden border-t border-line">
      <div className="glow-bg pointer-events-none absolute inset-0 rotate-180" aria-hidden />
      <Reveal className="relative mx-auto max-w-4xl px-5 py-28 text-center sm:py-40">
        <span className="tag">We reply within {SITE.replyTime}</span>
        <h2 className="display mt-7 text-[clamp(2.6rem,8vw,6rem)]">
          Tell us what&apos;s <em>slowing you down.</em>
        </h2>
        <p className="mx-auto mt-6 max-w-md text-lg text-mute">
          A 30-minute call, no deck. We&apos;ll tell you honestly whether it&apos;s worth automating or building.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <MagneticLink href="/contact">Get in touch</MagneticLink>
          <a href={`mailto:${SITE.contactEmail}`} className="btn btn-ghost !normal-case !tracking-normal !text-[14px]">
            {SITE.contactEmail}
          </a>
        </div>
      </Reveal>
    </section>
  );
}
