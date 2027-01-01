"use client";

import { useState } from "react";
import { CALLING, SITE } from "@/lib/site";
import { Reveal } from "./ui";

type Mode = "proposal" | "team";
type Status = "idle" | "sending" | "sent" | "error";

const MODES: { id: Mode; label: string }[] = [
  { id: "proposal", label: "Get a proposal" },
  { id: "team", label: "Talk to the team" },
];

/** A row of pill-shaped choices, built on native radio buttons so keyboards work as expected. */
function Pills({ legend, name, options, value, onChange }: { legend: string; name: string; options: readonly string[]; value: string; onChange: (v: string) => void }) {
  return (
    <fieldset>
      <legend className="text-[15px] font-semibold">{legend}</legend>
      <div className="mt-3 flex flex-wrap gap-2">
        {options.map((o) => (
          <label key={o} className="cursor-pointer">
            <input type="radio" name={name} value={o} checked={value === o} onChange={() => onChange(o)} className="peer sr-only" />
            <span className="block rounded-full border border-line bg-card px-4 py-2 text-sm transition-colors hover:border-ink/40 peer-checked:border-signal peer-checked:bg-signal peer-checked:text-white peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-signal-ink">
              {o}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

const FIELD =
  "mt-1.5 w-full rounded-lg border border-white/20 bg-white/5 px-3.5 py-2.5 text-[15px] text-white outline-none transition-colors placeholder:text-white/40 focus:border-[#98a2ff]";

/** Pick a product and a budget, then ask for a proposal or a conversation. Sends through the contact form's API. */
function ProposalForm() {
  const [mode, setMode] = useState<Mode>("proposal");
  const [product, setProduct] = useState<string>(CALLING.choices[2]);
  const [budget, setBudget] = useState<string>(CALLING.budgets[CALLING.budgets.length - 1]);
  const [form, setForm] = useState({ name: "", company: "", email: "", message: "", website: "" });
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const proposal = mode === "proposal";
  const set = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { value } = e.target;
    setForm((f) => ({ ...f, [key]: value }));
  };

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
        body: JSON.stringify({ ...form, need: `AI calling (${product}): ${proposal ? "custom proposal" : "talk to the team"}`, budget: proposal ? budget : "" }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) throw new Error(data.error || "We couldn't send that just now.");
      setStatus("sent");
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "We couldn't send that just now.");
    }
  }

  return (
    <form onSubmit={submit} noValidate className="grid overflow-hidden rounded-[22px] border border-line bg-paper-2 lg:grid-cols-[1.15fr_1fr]">
      <div className="space-y-8 p-6 sm:p-9">
        <div role="group" aria-label="What would you like?" className="inline-flex rounded-full border border-line bg-card p-1">
          {MODES.map((m) => (
            <button
              key={m.id}
              type="button"
              aria-pressed={mode === m.id}
              onClick={() => {
                setMode(m.id);
                // Switching after sending starts a fresh request.
                setStatus("idle");
                setError("");
              }}
              className={`whitespace-nowrap rounded-full px-3 py-2 text-[13px] font-semibold transition-colors sm:px-4 sm:text-sm ${mode === m.id ? "bg-ink text-paper" : "text-mute hover:text-ink"}`}
            >
              {m.label}
            </button>
          ))}
        </div>

        <Pills legend="What do you need?" name="calling-product" options={CALLING.choices} value={product} onChange={setProduct} />
        {proposal && <Pills legend="What is your budget?" name="calling-budget" options={CALLING.budgets} value={budget} onChange={setBudget} />}

        <label className="block">
          <span className="text-[15px] font-semibold">Tell us about your calls (optional)</span>
          <textarea
            value={form.message}
            onChange={set("message")}
            rows={3}
            placeholder="Your business, roughly how many calls a day, languages…"
            className="mt-3 w-full resize-y rounded-xl border border-line bg-card p-3.5 text-[15px] outline-none transition-colors placeholder:text-mute/70 focus:border-signal"
          />
        </label>
      </div>

      <div className="bg-[linear-gradient(155deg,#15153c,#0b0b10_60%)] p-6 text-white sm:p-9">
        {status === "sent" ? (
          <div role="status" className="flex h-full flex-col justify-center">
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-ok text-xl" aria-hidden>
              ✓
            </span>
            <p className="display mt-5 text-3xl">Got it, {form.name.trim().split(" ")[0]}.</p>
            <p className="mt-3 leading-relaxed text-white/70">
              {proposal ? "We'll use your answers to shape a proposal." : "Someone from the team will arrange a time with you."} Expect a reply at{" "}
              {form.email.trim()} within {SITE.replyTime}.
            </p>
          </div>
        ) : (
          <>
            <h3 className="display text-2xl sm:text-3xl">{proposal ? "A proposal shaped to your budget" : "Speak with a person"}</h3>
            <p className="mt-3 text-[15px] leading-relaxed text-white/70">
              {proposal
                ? "Tell us what you can spend and we'll set out what it covers: scope, a first milestone and a price."
                : "A 30-minute call to hear how your calls work today and whether this is a good fit."}
            </p>

            <div className="mt-6 space-y-4 text-sm font-medium">
              <label className="block">
                Your name
                <input value={form.name} onChange={set("name")} autoComplete="name" className={FIELD} />
              </label>
              <label className="block">
                Work email
                <input type="email" value={form.email} onChange={set("email")} autoComplete="email" placeholder="you@company.com" className={FIELD} />
              </label>
              <label className="block">
                Company (optional)
                <input value={form.company} onChange={set("company")} autoComplete="organization" className={FIELD} />
              </label>
            </div>

            {/* Honeypot for bots; hidden from people and assistive tech. */}
            <input type="text" tabIndex={-1} autoComplete="off" aria-hidden value={form.website} onChange={set("website")} className="absolute -left-[9999px] h-0 w-0 opacity-0" />

            <button type="submit" disabled={status === "sending"} className="btn btn-solid mt-6 w-full justify-center disabled:opacity-60">
              {status === "sending" ? "Sending…" : proposal ? "Request my proposal" : "Ask for a call"}
            </button>
            <p role="alert" className="mt-3 text-sm text-[#ffb4a8]">
              {error}
              {status === "error" && ` Email us at ${SITE.contactEmail} instead.`}
            </p>
          </>
        )}
      </div>
    </form>
  );
}

export function Calling() {
  return (
    <section id="calling" className="py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal className="grid gap-6 md:grid-cols-[1fr_1.1fr] md:items-end">
          <h2 className="display text-4xl sm:text-5xl">AI calling for your business</h2>
          <p className="max-w-xl text-lg leading-relaxed text-mute">{CALLING.intro}</p>
        </Reveal>

        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {CALLING.products.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.08}>
              <article className="h-full rounded-[22px] border border-line bg-card p-6 sm:p-9">
                <h3 className="text-2xl tracking-[-0.03em]">{p.title}</h3>
                <p className="mt-3 leading-relaxed text-mute">{p.body}</p>
                <ul className="mt-6 space-y-2.5 border-t border-line pt-5 text-[15px]">
                  {p.points.map((point) => (
                    <li key={point} className="flex gap-3">
                      <span aria-hidden className="text-signal">✓</span>
                      {point}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-4">
          <ProposalForm />
        </Reveal>
      </div>
    </section>
  );
}
