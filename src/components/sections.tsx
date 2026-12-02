"use client";

import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { FAQS, PROCESS, SERVICES, SITE, SOLUTIONS } from "@/lib/site";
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

/**
 * Process, shown as a hand of four cards.
 * On wide screens the cards fan out and overlap; the active one lifts, straightens and comes
 * into colour, and the cards after it slide aside so the next one is never buried.
 * On phones the same cards become a row you swipe through.
 */
export function Process() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-25% 0px" });
  const still = useReducedMotion();
  const [active, setActive] = useState(0);
  const [touched, setTouched] = useState(false);

  // Step through on its own while on screen, until the visitor picks a card themselves.
  useEffect(() => {
    if (!inView || touched || still) return;
    const id = setInterval(() => setActive((a) => (a + 1) % PROCESS.length), 3500);
    return () => clearInterval(id);
  }, [inView, touched, still]);

  const choose = (i: number) => {
    setTouched(true);
    setActive(i);
  };

  return (
    <section id="process" className="overflow-hidden border-t border-line bg-paper-2 py-24 sm:py-32">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 lg:grid-cols-[0.75fr_1.6fr] lg:items-center lg:gap-8">
        <Reveal>
          <h2 className="display text-5xl sm:text-6xl">Process</h2>
          <p className="mt-6 max-w-sm text-lg leading-relaxed text-mute">
            Four steps, no mystery. You see working software early and often, on a staging link you can open whenever
            you like.
          </p>
        </Reveal>

        <div ref={ref} className="deck" style={{ "--i": active } as React.CSSProperties}>
          {PROCESS.map((p, i) => (
            <button
              key={p.step}
              type="button"
              aria-pressed={active === i}
              onClick={() => choose(i)}
              onMouseEnter={() => choose(i)}
              onFocus={() => choose(i)}
              className={`deck-card ${active === i ? "is-active" : ""}`}
              style={{ "--k": i } as React.CSSProperties}
            >
              <span className="deck-num">0{i + 1}</span>
              <span className="label text-mute">{p.time}</span>
              <h3 className="deck-name">{p.step}</h3>
              <p className="deck-body">{p.body}</p>
            </button>
          ))}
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
