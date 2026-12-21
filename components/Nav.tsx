"use client";

import { cta, nav } from "@/content/home";
import { site } from "@/content/site";
import { DemoButton } from "@/components/demo/DemoButton";
import { Logo } from "@/components/ui/Logo";
import { btn } from "@/components/ui/styles";

export function Nav() {
  return (
    <header className="sticky top-0 z-40 border-b border-ink/5 bg-paper/90 backdrop-blur">
      <nav aria-label="Main" className="mx-auto flex h-16 max-w-[1120px] items-center gap-6 px-5 md:px-8">
        <a href="#top" aria-label={`${site.name} home`} className="shrink-0">
          <Logo />
        </a>
        <div className="ml-auto flex items-center gap-1 sm:gap-2">
          {nav.links.map((l) => (
            <a key={l.label} href={l.href} className="hidden rounded-full px-3 py-2 text-[15px] text-ink/70 hover:text-ink sm:inline">
              {l.label}
            </a>
          ))}
          <DemoButton intent="review" className={`${btn.dark} ${btn.small}`}>
            {cta.review}
          </DemoButton>
        </div>
      </nav>
    </header>
  );
}
