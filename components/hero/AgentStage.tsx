"use client";

import { useEffect, useState } from "react";
import { agentStage } from "@/content/home";

const FRAME_MS = 3200;

/** Quiet cycling card for the six store-operations agents. */
export function AgentStage() {
  const frames = agentStage.frames;
  const [index, setIndex] = useState(0);
  const frame = frames[index];

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) return;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % frames.length), FRAME_MS);
    return () => window.clearInterval(id);
  }, [frames.length]);

  return (
    <div className="rounded-2xl border border-ink/10 bg-white px-6 py-6 text-left shadow-soft md:px-8 md:py-7" aria-live="polite">
      <div className="flex items-center justify-between gap-4">
        <p className="text-sm text-ink/50">{String(index + 1).padStart(2, "0")} / 06</p>
        <div className="flex gap-1.5" aria-hidden="true">
          {frames.map((item, i) => (
            <span key={item.id} className={`h-1.5 w-1.5 rounded-full ${i === index ? "bg-brand" : "bg-ink/15"}`} />
          ))}
        </div>
      </div>
      <p className="mt-5 text-sm font-medium text-brand">{frame.title}</p>
      <p className="mt-2 font-display text-2xl font-semibold tracking-tight md:text-3xl">{frame.status}</p>
      <p className="mt-3 text-ink/60">{frame.detail}</p>
    </div>
  );
}
