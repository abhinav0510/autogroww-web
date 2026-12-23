"use client";

import { motion } from "motion/react";
import { useState } from "react";
import { PROJECTS } from "@/lib/site";
import { Counter, Reveal } from "./ui";

// Everything in this picture is invented sample content: no client names or figures.
const PORTAL_TILES = [
  { label: "Matches", value: 24, suffix: "", note: "▲ 3 this week", tone: "text-ok" },
  { label: "Meetings", value: 6, suffix: "", note: "2 upcoming", tone: "text-mute" },
  { label: "Profile", value: 92, suffix: "%", note: "", tone: "" },
];
const PORTAL_BARS = [38, 62, 45, 80, 56, 92, 70];
const PORTAL_ROWS = [
  { initial: "A", name: "Investor A", detail: "Seed · Fintech", status: "Meeting booked", avatar: "bg-signal", pill: "bg-ok/10 text-ok" },
  { initial: "B", name: "Investor B", detail: "Series A · Health", status: "Intro sent", avatar: "bg-[#8a3ff0]", pill: "bg-signal/10 text-signal-ink" },
  { initial: "C", name: "Investor C", detail: "Angel · SaaS", status: "In review", avatar: "bg-[#2a8fd8]", pill: "bg-ink/[0.07] text-mute" },
];
const EASE = [0.16, 1, 0.3, 1] as const;

/** A founder-portal screen, filled with sample content: numbers count up, bars grow, rows slide in. */
export function PortalMock() {
  return (
    <div className="rounded-2xl border border-line bg-ink-2 p-3 sm:p-4">
      <div className="flex items-center gap-1.5">
        <span className="h-2 w-2 rounded-full bg-ink/20" />
        <span className="h-2 w-2 rounded-full bg-ink/20" />
        <span className="h-2 w-2 rounded-full bg-ink/20" />
        <span className="label ml-2 text-mute">founder portal</span>
        <span className="label ml-auto rounded-full border border-line px-2 py-0.5 text-[9px] text-mute">Sample data</span>
      </div>

      <div className="mt-3 grid grid-cols-3 gap-2">
        {PORTAL_TILES.map((t, i) => (
          <motion.div
            key={t.label}
            className="rounded-xl border border-line bg-card p-2.5 sm:p-3"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 * i + 0.1, duration: 0.5, ease: EASE }}
          >
            <div className="label text-[9px] text-mute">{t.label}</div>
            <div className="mt-1 text-2xl font-bold leading-none tracking-[-0.04em] sm:text-[1.9rem]">
              <Counter value={t.value} suffix={t.suffix} />
            </div>
            {t.note ? (
              <div className={`mt-1.5 text-[11px] ${t.tone}`}>{t.note}</div>
            ) : (
              <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-ink/10">
                <motion.div
                  className="h-full origin-left rounded-full bg-signal"
                  style={{ width: `${t.value}%` }}
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: 0.4, ease: EASE }}
                />
              </div>
            )}
          </motion.div>
        ))}
      </div>

      <div className="mt-2 rounded-xl border border-line bg-card p-3 pb-2">
        <div className="flex h-28 items-end gap-2 bg-[linear-gradient(rgb(11_11_16/0.07)_1px,transparent_1px)] bg-[length:100%_25%] sm:gap-2.5">
          {PORTAL_BARS.map((h, i) => {
            const best = i === 5;
            return (
              <div key={i} className="relative flex h-full flex-1 items-end">
                {best && (
                  <motion.span
                    className="absolute left-1/2 z-10 -translate-x-1/2 whitespace-nowrap rounded-md bg-ink px-2 py-1 text-[10px] font-semibold text-paper"
                    style={{ bottom: `calc(${h}% + 6px)` }}
                    initial={{ opacity: 0, y: 4 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 1.1, duration: 0.4 }}
                  >
                    Best week
                  </motion.span>
                )}
                <motion.div
                  className={`w-full origin-bottom rounded-t-md ${best ? "bg-gradient-to-b from-signal to-[#7b4dff]" : "bg-gradient-to-b from-[#c9ceff] to-[#e3e6ff]"}`}
                  style={{ height: `${h}%` }}
                  initial={{ scaleY: 0 }}
                  whileInView={{ scaleY: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.3 + i * 0.07, ease: EASE }}
                />
              </div>
            );
          })}
        </div>
        <div className="mt-1.5 flex gap-2 sm:gap-2.5">
          {["M", "T", "W", "T", "F", "S", "S"].map((d, i) => (
            <span key={i} className="flex-1 text-center font-mono text-[9px] text-mute">
              {d}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-2 space-y-1.5">
        {PORTAL_ROWS.map((r, i) => (
          <motion.div
            key={r.name}
            className="flex items-center gap-2.5 rounded-xl border border-line bg-card px-2.5 py-2"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6 + i * 0.1, duration: 0.5, ease: EASE }}
          >
            <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[11px] font-semibold text-white ${r.avatar}`}>
              {r.initial}
            </span>
            <span className="min-w-0 leading-tight">
              <span className="block truncate text-[13px] font-semibold">{r.name}</span>
              <span className="block truncate text-[11px] text-mute">{r.detail}</span>
            </span>
            <span className={`ml-auto shrink-0 rounded-full px-2 py-1 text-[10px] font-semibold sm:px-2.5 sm:text-[11px] ${r.pill}`}>{r.status}</span>
          </motion.div>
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
    <div className="rounded-2xl border border-line bg-ink-2 p-3 sm:p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="label text-mute">one case record</span>
        <div className="flex rounded-full border border-line bg-card p-0.5">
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
                  off ? "border-line text-ink/30" : "border-signal bg-signal text-white"
                }`}
              >
                {i + 1}
              </span>
              <div className={`min-w-0 flex-1 rounded-xl border border-line px-3 py-2 ${off ? "" : "bg-card"}`}>
                <div className="label text-[9px] text-mute">{stage}</div>
                <motion.div
                  key={role + i}
                  initial={{ opacity: 0, x: 8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className={`text-[13px] ${off ? "text-ink/30" : "font-medium text-ink"}`}
                >
                  {off ? "No access at this stage" : action}
                </motion.div>
              </div>
            </li>
          );
        })}
      </ol>
      <div className="label mt-3 flex items-center gap-2 text-[9px] text-mute">
        <span className="h-1.5 w-1.5 rounded-full bg-ok" /> every step written to an audit log that can&apos;t be edited
      </div>
    </div>
  );
}

// Invented sample conversations. The agent says it is an AI in its first line of each.
const CALLS = {
  Incoming: {
    who: "New caller",
    lines: [
      ["agent", "Hello, you've reached the front desk. I'm the AI assistant. How can I help?"],
      ["caller", "Hi, are you open this Saturday?"],
      ["agent", "Yes, from ten until four. Shall I note down a time for you?"],
      ["caller", "Eleven would be great."],
    ],
  },
  Outgoing: {
    who: "New enquiry",
    lines: [
      ["agent", "Hi, this is the AI assistant calling about the enquiry you sent us. Is now a good time?"],
      ["caller", "Sure, go ahead."],
      ["agent", "Would you like someone from the team to walk you through the options?"],
      ["caller", "Yes, tomorrow morning works."],
    ],
  },
} as const;
const WAVE = [30, 55, 80, 45, 95, 60, 35, 75, 100, 65, 40, 85, 55, 90, 45, 70, 35, 60, 80, 40, 55, 30];

/** A phone call in progress: switch between an incoming and an outgoing one. */
export function CallMock() {
  const [mode, setMode] = useState<keyof typeof CALLS>("Incoming");
  const call = CALLS[mode];
  return (
    <div className="rounded-2xl border border-line bg-ink-2 p-3 sm:p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="label text-mute">sample call</span>
        <div className="flex rounded-full border border-line bg-card p-0.5">
          {(Object.keys(CALLS) as (keyof typeof CALLS)[]).map((m) => (
            <button
              key={m}
              type="button"
              aria-pressed={mode === m}
              onClick={() => setMode(m)}
              className="relative rounded-full px-3 py-1 text-[11px] font-medium text-ink/70 sm:text-xs"
            >
              {mode === m && (
                <motion.span layoutId="call-pill" className="absolute inset-0 rounded-full bg-signal" transition={{ type: "spring", stiffness: 380, damping: 30 }} />
              )}
              <span className={`relative ${mode === m ? "text-white" : ""}`}>{m}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="mt-3 rounded-xl bg-ink p-4 text-white">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-signal to-[#7b4dff]">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d="M6 3h3l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v3a3 3 0 0 1-3 3A15 15 0 0 1 3 6a3 3 0 0 1 3-3Z" />
            </svg>
          </span>
          <div className="min-w-0 leading-tight">
            <p className="text-[14px] font-semibold">{call.who}</p>
            <p className="mt-0.5 text-[11px] text-white/60">{mode} call · AI agent speaking</p>
          </div>
          <span className="ml-auto h-2 w-2 rounded-full bg-[#5fe0b0]" aria-hidden />
        </div>
        <div className="call-wave mt-4" aria-hidden>
          {WAVE.map((h, i) => (
            <i key={i} style={{ height: `${h}%`, animationDelay: `${(i % 7) * -0.17}s` }} />
          ))}
        </div>
      </div>

      <ol className="mt-2 space-y-2">
        {call.lines.map(([from, text], i) => (
          <motion.li
            key={mode + i}
            className={`flex ${from === "caller" ? "justify-end" : ""}`}
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 + i * 0.55, duration: 0.45, ease: EASE }}
          >
            <span
              className={`max-w-[85%] rounded-2xl px-3.5 py-2 text-[13px] leading-snug ${
                from === "agent" ? "rounded-bl-md border border-line bg-card" : "rounded-br-md bg-signal text-white"
              }`}
            >
              <span className="sr-only">{from === "agent" ? "AI agent: " : "Person: "}</span>
              {text}
            </span>
          </motion.li>
        ))}
      </ol>
    </div>
  );
}

const PICTURES = { portal: PortalMock, cases: CaseMock, calls: CallMock };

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
          {PROJECTS.map((p, i) => {
            const Picture = PICTURES[p.id];
            return (
            <Reveal key={p.id}>
              <article className="grid gap-8 rounded-xl border border-line bg-card p-5 transition-colors duration-500 hover:border-ink/40 sm:p-8 lg:grid-cols-[1.25fr_1fr] lg:gap-12">
                <div className={i % 2 ? "lg:order-2" : ""}>
                  <div className="label flex flex-wrap items-center gap-x-3 gap-y-1 text-ink/50">
                    <span className={`flex items-center gap-1.5 ${p.status === "Live" ? "text-ok" : "text-signal-ink"}`}>
                      <span className="h-1.5 w-1.5 rounded-full bg-current" /> {p.status}
                    </span>
                    <span>{p.sector}</span>
                  </div>
                  <h3 className="display mt-5 text-3xl sm:text-[2.6rem]">{p.title}</h3>
                  <p className="mt-4 text-[16px] leading-relaxed text-ink/65">{p.summary}</p>

                  <div className="mt-8 grid gap-8 border-t border-line pt-7 sm:grid-cols-2">
                    <List title={p.listTitles?.[0] ?? "Software built"} items={p.software} />
                    <List title={p.listTitles?.[1] ?? "Automations delivered"} items={p.automations} />
                  </div>

                </div>
                <div className={`self-center ${i % 2 ? "lg:order-1" : ""}`}><Picture /></div>
              </article>
            </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
