import Link from "next/link";
import { SITE } from "@/lib/site";
import { Logo } from "./nav";

export function Footer() {
  return (
    <footer className="border-t border-line bg-paper-2 text-ink">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:grid-cols-2 md:grid-cols-4">
        <div className="sm:col-span-2">
          <Logo />
          <p className="mt-4 max-w-xs text-sm text-ink/60">{SITE.description}</p>
        </div>
        <div>
          <p className="label text-ink/50">Explore</p>
          <ul className="mt-4 space-y-2 text-sm">
            {[
              ["/#work", "Delivered work"],
              ["/#automations", "Solutions"],
              ["/#services", "Services"],
              ["/#process", "Process"],
            ].map(([href, label]) => (
              <li key={href}>
                <Link href={href} className="text-ink/80 hover:text-signal">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="label text-ink/50">Contact</p>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <Link href="/contact" className="text-ink/80 hover:text-signal">
                Start a project
              </Link>
            </li>
            <li>
              <a href={`mailto:${SITE.contactEmail}`} className="text-ink/80 hover:text-signal">
                {SITE.contactEmail}
              </a>
            </li>
            <li className="text-ink/50">{SITE.location}</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-line">
        <div className="label mx-auto flex max-w-6xl flex-wrap justify-between gap-2 px-5 py-5 text-ink/45">
          <span>
            © {SITE.name} · {SITE.tagline}
          </span>
          <span>{SITE.location}</span>
        </div>
      </div>
    </footer>
  );
}
