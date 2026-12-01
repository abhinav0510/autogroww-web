"use client";

import { motion } from "motion/react";
import { useState } from "react";
import { PROJECTS } from "@/lib/site";
import { Reveal } from "./ui";

/** Stylised founder-portal screen. Shapes only: no client data is shown. */
export function PortalMock() {
  const bars = [38, 62, 45, 80, 56, 92, 70];
  return (
    <div className="rounded-xl border border-line bg-ink-2 p-3 sm:p-4">
      <div className="flex items-center gap-1.5">
        <span className="h-2 w-2 rounded-full bg-ink/20" />
        <span className="h-2 w-2 rounded-full bg-ink/20" />
        <span className="h-2 w-2 rounded-full bg-ink/20" />
        <span className="label ml-2 text-ink/40">founder portal</span>
      </div>
      <div className="mt-3 grid grid-cols-3 gap-2">
        {["Matches", "Meetings", "Profile"].map((k, i) => (
          <motion.div
            key={k}
            className="rounded-lg border border-line p-2.5"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 * i + 0.2 }}
          >
            <div className="label text-[9px] text-ink/45">{k}</div>
            <div className="mt-2 h-2.5 w-10 rounded bg-ink/70" />
            <div className="mt-1.5 h-1.5 w-14 rounded bg-ink/15" />
          </motion.div>
        ))}
      </div>
      <div className="mt-2 flex h-28 items-end gap-2 rounded-lg border border-line p-3">
        {bars.map((h, i) => (
          <motion.div
            key={i}
            className={`flex-1 origin-bottom rounded-t ${i === 5 ? "bg-signal" : "bg-ink/25"}`}
            style={{ height: `${h}%` }}
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.3 + i * 0.07, ease: [0.2, 0.7, 0.2, 1] }}
          />
        ))}
      </div>
      <div className="mt-2 space-y-1.5">
        {[70, 52, 61].map((w, i) => (
          <div key={i} className="flex items-center gap-2 rounded-md border border-line px-2.5 py-2">
            <span className="h-4 w-4 rounded-full bg-ink/15" />
            <span className="h-1.5 rounded bg-ink/25" style={{ width: `${w}%` }} />
            <span className={`ml-auto h-3.5 w-10 rounded-full ${i === 0 ? "bg-ok/70" : "bg-ink/10"}`} />
          </div>
        ))}
      </div>
    </div>
  );
}

const ROLES = {
  Registry: ["Register the case", "Serve notice", "Appoint arbitrator", "Schedule hearing", "Issue the award"],
  Parties: ["File the claim", "Receive notice", "Submit response", "Attend hearing", "Receive the award"],
  Arbitrator: ["—", "—", "Accept appointment", "Conduct hearing", "Sign the award"],
} as const;
const STAGES = ["Filed", "Notice", "Appointment", "Hearing", "Award"];

/** Interactive case-lifecycle view: one record, three roles. */
export function CaseMock() {
  const [role, setRole] = useState<keyof typeof ROLES>("Registry");
  return (
    <div className="rounded-xl border border-line bg-ink-2 p-3 sm:p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="label text-ink/40">one case record</span>
        <div className="flex rounded-full border border-line p-0.5">
          {(Object.keys(ROLES) as (keyof typeof ROLES)[]).map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setRole(r)}
              className="relative rounded-full px-2.5 py-1 text-[11px] font-medium text-ink/70 sm:px-3 sm:text-xs"
            >
              {role === r && (
                <motion.span layoutId="role-pill" className="absolute inset-0 rounded-full bg-signal" transition={{ type: "spring", stiffness: 380, damping: 30 }} />
              )}
              <span className={`relative ${role === r ? "text-white" : ""}`}>{r}</span>
            </button>
          ))}
        </div>
      </div>
      <ol className="mt-4 space-y-0">
        {STAGES.map((stage, i) => {
          const action = ROLES[role][i];
          const off = action === "—";
          return (
            <li key={stage} className="relative flex gap-3 pb-3.5 last:pb-0">
              {i < STAGES.length - 1 && <span className="absolute left-[9px] top-5 h-full w-px bg-line-dark" />}
              <span
                className={`relative mt-0.5 flex h-[19px] w-[19px] shrink-0 items-center justify-center rounded-full border font-mono text-[9px] ${
                  off ? "border-line text-ink/30" : "border-signal text-signal"
                }`}
              >
                {i + 1}
              </span>
              <div className="min-w-0 flex-1 rounded-md border border-line px-3 py-2">
                <div className="label text-[9px] text-ink/40">{stage}</div>
                <motion.div
                  key={role + i}
                  initial={{ opacity: 0, x: 8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className={`text-[13px] ${off ? "text-ink/30" : "text-ink"}`}
                >
                  {off ? "No access at this stage" : action}
                </motion.div>
              </div>
            </li>
          );
        })}
      </ol>
      <div className="label mt-3 flex items-center gap-2 text-[9px] text-ink/40">
        <span className="h-1.5 w-1.5 rounded-full bg-ok" /> every step written to an audit log that can&apos;t be edited
      </div>
    </div>
  );
}

function List({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <p className="label text-signal-ink">{title}</p>
      <ul className="mt-3 space-y-2.5 text-[14px] leading-snug text-ink/80">
        {items.map((item) => (
          <li key={item} className="flex gap-2.5">
            <span aria-hidden className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-signal-ink" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Work() {
  return (
    <section id="work" className="border-y border-line bg-paper-2 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal>
          <h2 className="display max-w-5xl text-[clamp(1.75rem,4.2vw,3.5rem)] leading-[1.12]">
            Delivered work. <span className="text-mute">The software we built and the automations we shipped, live in production with real users.</span>
          </h2>
        </Reveal>

        <div className="mt-16 space-y-8">
          {PROJECTS.map((p, i) => (
            <Reveal key={p.id}>
              <article className="grid gap-8 rounded-xl border border-line bg-card p-5 transition-colors duration-500 hover:border-ink/40 sm:p-8 lg:grid-cols-[1.25fr_1fr] lg:gap-12">
                <div className={i % 2 ? "lg:order-2" : ""}>
                  <div className="label flex flex-wrap items-center gap-x-3 gap-y-1 text-ink/50">
                    <span className="flex items-center gap-1.5 text-ok">
                      <span className="h-1.5 w-1.5 rounded-full bg-ok" /> Live
                    </span>
                    <span>{p.sector}</span>
                  </div>
                  <h3 className="display mt-5 text-3xl sm:text-[2.6rem]">{p.title}</h3>
                  <p className="mt-4 text-[16px] leading-relaxed text-ink/65">{p.summary}</p>

                  <div className="mt-8 grid gap-8 border-t border-line pt-7 sm:grid-cols-2">
                    <List title="Software built" items={p.software} />
                    <List title="Automations delivered" items={p.automations} />
                  </div>

                </div>
                <div className={`self-center ${i % 2 ? "lg:order-1" : ""}`}>{p.id === "cases" ? <CaseMock /> : <PortalMock />}</div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
