"use client";

import { Menu, X } from "lucide-react";
import { useRef, useState } from "react";
import { cta, nav } from "@/content/home";
import { site } from "@/content/site";
import { DemoButton } from "@/components/demo/DemoButton";
import { Logo } from "@/components/ui/Logo";
import { btn } from "@/components/ui/styles";

export function Nav() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const drawerRef = useRef<HTMLDialogElement>(null);

  const openDrawer = () => {
    drawerRef.current?.showModal();
    setDrawerOpen(true);
  };
  const closeDrawer = () => drawerRef.current?.close();

  return (
    <header className="sticky top-0 z-40 bg-paper/90 px-3 pt-3 backdrop-blur md:px-5">
      <nav
        aria-label="Main"
        className="mx-auto flex h-14 max-w-[1200px] items-center gap-4 rounded-full border border-ink/10 bg-white/90 px-4 shadow-soft md:px-5"
      >
        <a href="#top" aria-label={`${site.name} home`} className="shrink-0">
          <Logo />
        </a>

        <div className="hidden flex-1 items-center justify-center gap-1 lg:flex">
          {nav.links.map((l) => (
            <a key={l.label} href={l.href} className="rounded-full px-3 py-2 text-[15px] font-medium hover:bg-ink/5">
              {l.label}
            </a>
          ))}
        </div>

        <div className="ml-auto flex items-center gap-2 lg:ml-0">
          <span className="hidden sm:block">
            <DemoButton className={`${btn.dark} ${btn.small}`}>{cta.demo}</DemoButton>
          </span>
          <button
            type="button"
            onClick={openDrawer}
            aria-label="Open menu"
            aria-haspopup="dialog"
            aria-expanded={drawerOpen}
            className="rounded-full p-2 hover:bg-ink/5 lg:hidden"
          >
            <Menu className="h-6 w-6" aria-hidden="true" />
          </button>
        </div>
      </nav>

      <dialog
        ref={drawerRef}
        aria-label="Menu"
        onClose={() => setDrawerOpen(false)}
        onClick={(e) => {
          if (e.target === e.currentTarget) closeDrawer();
        }}
        className="m-0 ml-auto h-dvh max-h-none w-[min(88vw,380px)] bg-white p-0 text-ink"
      >
        <div className="flex h-full flex-col overflow-y-auto">
          <div className="flex h-16 items-center justify-between border-b border-ink/10 px-5">
            <Logo />
            <button type="button" onClick={closeDrawer} aria-label="Close menu" className="rounded-full p-2 hover:bg-ink/5">
              <X className="h-6 w-6" aria-hidden="true" />
            </button>
          </div>
          <ul className="flex-1 px-2 py-6">
            {nav.links.map((l) => (
              <li key={l.label}>
                <a href={l.href} onClick={closeDrawer} className="block rounded-xl px-3 py-2.5 font-medium hover:bg-cream">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="border-t border-ink/10 p-5">
            <DemoButton className={`${btn.dark} w-full`} onBeforeOpen={closeDrawer}>
              {cta.demo}
            </DemoButton>
          </div>
        </div>
      </dialog>
    </header>
  );
}
