"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useMotionValueEvent, useScroll } from "motion/react";
import { useState } from "react";
import { SITE } from "@/lib/site";

const LINKS = [
  { href: "/#work", label: "Work" },
  { href: "/#services", label: "Services" },
  { href: "/#automations", label: "Automations" },
  { href: "/#process", label: "Process" },
];

/** The wordmark. Use `light` on dark backgrounds. */
export function Logo({ light = false, className = "" }: { light?: boolean; className?: string }) {
  return (
    <Image
      src={light ? "/logo-light.png" : "/logo.png"}
      alt={SITE.name}
      width={1603}
      height={299}
      priority
      className={`h-6 w-auto sm:h-8 ${className}`}
    />
  );
}

export function Nav() {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setHidden(y > prev && y > 240);
    setScrolled(y > 24);
  });

  return (
    <motion.header
      className="fixed inset-x-0 top-0 z-50 px-4 pt-4"
      animate={{ y: hidden ? -96 : 0 }}
      transition={{ duration: 0.35, ease: [0.2, 0.7, 0.2, 1] }}
    >
      <nav
        className={`mx-auto flex max-w-7xl items-center lg:px-9 justify-between rounded-lg border px-3 py-2.5 sm:px-5 transition-all duration-300 ${
          scrolled ? "border-line bg-paper/80 shadow-[0_8px_30px_-18px_rgb(20_19_15/0.5)] backdrop-blur-md" : "border-transparent"
        }`}
      >
        <Link href="/" aria-label={`${SITE.name} home`}>
          <Logo />
        </Link>
        <ul className="hidden items-center gap-8 text-sm md:flex">
          {LINKS.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="group relative py-1 text-ink/75 transition-colors hover:text-ink">
                {l.label}
                <span className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-signal transition-transform duration-300 group-hover:scale-x-100" />
              </Link>
            </li>
          ))}
        </ul>
        <Link
          href="/contact"
          className="group btn btn-solid !gap-2 !px-3 !py-2 sm:!px-4 sm:!py-2.5"
        >
          Get in touch
          <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-0.5">→</span>
        </Link>
      </nav>
    </motion.header>
  );
}
