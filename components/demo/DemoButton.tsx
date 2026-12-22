"use client";

import type { ReactNode } from "react";
import { cta } from "@/content/home";
import { btn } from "@/components/ui/styles";
import { useDemo } from "./Providers";

/** Opens the store ops review form. */
export function DemoButton({ className = btn.primary, children = cta.review }: { className?: string; children?: ReactNode }) {
  const { openDemo } = useDemo();
  return (
    <button type="button" className={className} onClick={() => openDemo()} aria-haspopup="dialog">
      {children}
    </button>
  );
}
