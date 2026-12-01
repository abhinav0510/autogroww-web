"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { BUDGETS, NEEDS, SITE, TIMELINES } from "@/lib/site";

type Status = "idle" | "sending" | "sent" | "error";

/** An inline text field that sits inside the sentence and grows with its content. */
function Blank({
  value,
  onChange,
  placeholder,
  label,
  type = "text",
  autoComplete,
}: {
  value: string;
  onChange: (v: string) => void;
  placeholder: string;
  label: string;
  type?: string;
  autoComplete?: string;
}) {
  return (
    <span className="relative inline-block max-w-full align-baseline">
      <span aria-hidden className="invisible whitespace-pre px-1">
        {value || placeholder}
      </span>
      <input
        aria-label={label}
        type={type}
        autoComplete={autoComplete}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="absolute inset-0 w-full border-b-2 border-ink/25 bg-transparent px-1 text-signal-ink outline-none transition-colors placeholder:text-ink/30 focus:border-signal"
      />
    </span>
  );
}

/** A word in the sentence that opens a set of choices. */
function Choice({
  value,
  options,
  onChange,
  label,
}: {
  value: string;
  options: string[];
  onChange: (v: string) => void;
  label: string;
}) {
  const [open, setOpen] = useState(false);
  return (
    <span className="relative inline-block">
      <button
        type="button"
        aria-label={`${label}: ${value}`}
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        onBlur={(e) => {
          if (!e.currentTarget.parentElement?.contains(e.relatedTarget)) setOpen(false);
        }}
        className="border-b-2 border-signal px-1 text-signal-ink transition-colors hover:bg-signal/10"
      >
        {value}
        <span aria-hidden className="ml-1 inline-block text-[0.5em] align-middle">
          ▼
        </span>
      </button>
      <AnimatePresence>
        {open && (
          <motion.span
            role="listbox"
            aria-label={label}
            initial={{ opacity: 0, y: -6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.16 }}
            className="absolute left-0 top-full z-20 mt-2 flex w-max max-w-[80vw] flex-col rounded-xl border border-ink bg-card p-1.5 font-sans text-base font-normal tracking-normal shadow-[0_22px_45px_-22px_rgb(74_92_255/0.55)]"
          >
            {options.map((o) => (
              <button
                key={o}
                type="button"
                role="option"
                aria-selected={o === value}
                onClick={() => {
                  onChange(o);
                  setOpen(false);
                }}
                className={`rounded-lg px-3 py-2 text-left transition-colors hover:bg-ink hover:text-paper ${o === value ? "text-signal-ink" : ""}`}
              >
                {o}
              </button>
            ))}
          </motion.span>
        )}
      </AnimatePresence>
    </span>
  );
}

export function ContactForm() {
  const [form, setForm] = useState({
    name: "",
    company: "",
    email: "",
    need: NEEDS[0],
    budget: BUDGETS[4],
    timeline: TIMELINES[1],
    message: "",
    website: "",
  });
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const set = (key: keyof typeof form) => (v: string) => setForm((f) => ({ ...f, [key]: v }));

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.name.trim()) return setError("Add your name so we know who to reply to.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) return setError("Add an email address we can reply to.");
    setError("");
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) throw new Error(data.error || "We couldn't send that just now.");
      setStatus("sent");
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "We couldn't send that just now.");
    }
  }

  if (status === "sent") {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-3xl border border-ink bg-card p-8 shadow-[0_30px_60px_-30px_rgb(14_17_20/0.4)] sm:p-12"
        role="status"
      >
        <motion.svg width="64" height="64" viewBox="0 0 64 64" initial="a" animate="b" aria-hidden>
          <motion.circle cx="32" cy="32" r="30" fill="var(--color-ok)" variants={{ a: { scale: 0 }, b: { scale: 1 } }} transition={{ type: "spring", stiffness: 200, damping: 14 }} />
          <motion.path
            d="M19 33 l9 9 l17 -19"
            fill="none"
            stroke="#fff"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
            variants={{ a: { pathLength: 0 }, b: { pathLength: 1 } }}
            transition={{ delay: 0.3, duration: 0.5 }}
          />
        </motion.svg>
        <h2 className="display mt-6 text-4xl sm:text-5xl">
          Got it, {form.name.trim().split(" ")[0]}.
        </h2>
        <p className="mt-4 max-w-md text-lg text-mute">
          Your note is with us. Expect a reply at <span className="text-ink">{form.email.trim()}</span> within{" "}
          {SITE.replyTime}.
        </p>
      </motion.div>
    );
  }

  return (
    <form onSubmit={submit} noValidate>
      <p className="display text-[clamp(1.5rem,3.4vw,2.5rem)] leading-[1.6]">
        Hi, I&apos;m <Blank label="Your name" value={form.name} onChange={set("name")} placeholder="your name" autoComplete="name" /> from{" "}
        <Blank label="Company" value={form.company} onChange={set("company")} placeholder="company" autoComplete="organization" />. We need
        help with <Choice label="What you need" value={form.need} options={NEEDS} onChange={set("need")} />, our budget is{" "}
        <Choice label="Budget" value={form.budget} options={BUDGETS} onChange={set("budget")} /> and we&apos;d like to start{" "}
        <Choice label="Timeline" value={form.timeline} options={TIMELINES} onChange={set("timeline")} />. Reach me at{" "}
        <Blank label="Email address" type="email" value={form.email} onChange={set("email")} placeholder="you@company.com" autoComplete="email" />.
      </p>

      <label className="mt-10 block">
        <span className="label text-mute">Anything else we should know? (optional)</span>
        <textarea
          value={form.message}
          onChange={(e) => set("message")(e.target.value)}
          rows={4}
          placeholder="The process that eats your week, the tool you wish existed, a link…"
          className="mt-3 w-full resize-y rounded-2xl border border-line bg-card p-4 text-base outline-none transition-colors placeholder:text-ink/35 focus:border-ink"
        />
      </label>

      {/* Honeypot for bots; hidden from people and assistive tech. */}
      <input type="text" tabIndex={-1} autoComplete="off" aria-hidden value={form.website} onChange={(e) => set("website")(e.target.value)} className="absolute -left-[9999px] h-0 w-0 opacity-0" />

      <div className="mt-8 flex flex-wrap items-center gap-5">
        <button
          type="submit"
          disabled={status === "sending"}
          className="group btn btn-solid !px-7 !py-4 disabled:opacity-60"
        >
          {status === "sending" ? "Sending…" : "Send it over"}
          <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">
            →
          </span>
        </button>
        <p role="alert" className="text-sm text-signal-ink">
          {error}
          {status === "error" && (
            <>
              {" "}
              Email us at{" "}
              <a className="underline" href={`mailto:${SITE.contactEmail}`}>
                {SITE.contactEmail}
              </a>{" "}
              instead.
            </>
          )}
        </p>
      </div>
    </form>
  );
}
