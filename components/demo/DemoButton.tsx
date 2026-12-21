"use client";

import type { ReactNode } from "react";
import { cta } from "@/content/home";
import { btn } from "@/components/ui/styles";
import { useDemo, type DemoIntent } from "./Providers";

/** Every demo / ops-review button opens the same modal form. */
export function DemoButton({
  className = btn.primary,
  children = cta.review,
  intent = "review",
  onBeforeOpen,
}: {
  className?: string;
  children?: ReactNode;
  intent?: DemoIntent;
  onBeforeOpen?: () => void;
}) {
  const { openDemo } = useDemo();
  return (
    <button
      type="button"
      className={className}
      onClick={() => {
        onBeforeOpen?.();
        openDemo(intent);
      }}
      aria-haspopup="dialog"
    >
      {children}
    </button>
  );
}
