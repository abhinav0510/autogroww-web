import type { Metadata } from "next";
import { ContactForm } from "@/components/contact-form";
import { Reveal, RiseText } from "@/components/ui";
import { SITE } from "@/lib/site";
import { JsonLd } from "@/components/json-ld";
import { contactSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Contact",
  description: `Tell ${SITE.name} what you want automated or built. A person replies within ${SITE.replyTime}.`,
  alternates: { canonical: "/contact" },
  openGraph: { title: `Contact ${SITE.name}`, url: "/contact" },
};

const NEXT = [
  { t: "We read it", d: `A person replies within ${SITE.replyTime}. No auto-responder sequence.` },
  { t: "30-minute call", d: "You walk us through the problem. We ask the awkward questions." },
  { t: "A short plan", d: "Scope, a fixed first milestone and a price, in plain language." },
];

export default function Contact() {
  return (
    <>
      <JsonLd data={contactSchema} />
    <section className="relative overflow-hidden pt-36 pb-24 sm:pt-44 sm:pb-32">
      <div className="glow-bg pointer-events-none absolute inset-0" aria-hidden />
      <div className="relative mx-auto max-w-6xl px-5">
        <p className="label flex items-center gap-2 text-mute">
          <span className="h-1.5 w-1.5 rounded-full bg-ok" /> Taking on new projects
        </p>
        <h1 className="display mt-5 text-[clamp(2.8rem,7.5vw,5.5rem)]">
          <RiseText text="Fill in the" />{" "}
          <em className="text-signal">
            <RiseText text="blanks." />
          </em>
        </h1>

        <div className="mt-14 grid gap-14 lg:grid-cols-[1.6fr_1fr] lg:gap-16">
          <Reveal>
            <ContactForm />
          </Reveal>

          <Reveal delay={0.15} className="lg:pt-3">
            <div className="panel p-7 sm:p-8">
              <p className="label text-ink/50">What happens next</p>
              <ol className="mt-6 space-y-6">
                {NEXT.map((n, i) => (
                  <li key={n.t} className="flex gap-4">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-signal font-mono text-xs text-signal">
                      {i + 1}
                    </span>
                    <div>
                      <p className="font-medium">{n.t}</p>
                      <p className="mt-1 text-sm leading-relaxed text-ink/60">{n.d}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <div className="mt-8 border-t border-line pt-6">
                <p className="label text-ink/50">Prefer email?</p>
                <a href={`mailto:${SITE.contactEmail}`} className="display mt-2 block break-all text-2xl hover:text-signal sm:text-3xl">
                  {SITE.contactEmail}
                </a>
                <p className="mt-3 text-sm text-ink/50">{SITE.location}</p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
    </>
  );
}
