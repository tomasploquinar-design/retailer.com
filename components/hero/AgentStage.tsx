"use client";

import { useEffect, useState } from "react";
import { agentStage } from "@/content/home";

const FRAME_MS = 3200;

/** Cycles through the six store-operations agents with a small product frame for each. */
export function AgentStage() {
  const frames = agentStage.frames;
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const frame = frames[index];

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches || paused) return;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % frames.length), FRAME_MS);
    return () => window.clearInterval(id);
  }, [frames.length, paused]);

  return (
    <div
      className="overflow-hidden rounded-[28px] border border-ink/10 bg-white shadow-lift"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="flex items-center justify-between border-b border-ink/10 px-5 py-3">
        <p className="text-sm font-medium text-ink/70">Retailer.com</p>
        <span className="rounded-full bg-cream px-2.5 py-0.5 text-[11px] font-semibold text-ink/70">{agentStage.label}</span>
      </div>

      <div className="grid gap-0 md:grid-cols-[0.9fr_1.1fr]">
        <ol className="border-b border-ink/10 p-3 md:border-b-0 md:border-r">
          {frames.map((item, i) => (
            <li key={item.id}>
              <button
                type="button"
                onClick={() => setIndex(i)}
                aria-pressed={i === index}
                className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm ${
                  i === index ? "bg-cream font-semibold text-ink" : "text-ink/55 hover:bg-cream/70 hover:text-ink"
                }`}
              >
                <span className="w-5 text-xs tabular-nums text-brand">{String(i + 1).padStart(2, "0")}</span>
                {item.title}
              </button>
            </li>
          ))}
        </ol>

        <div className="p-5 md:p-6" aria-live="polite">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand">{frame.title}</p>
          <p className="mt-2 font-display text-2xl font-semibold tracking-tight">{frame.status}</p>
          <ul className="mt-5 space-y-2">
            {frame.rows.map((row) => (
              <li key={row.label} className="flex items-center justify-between rounded-xl bg-cream px-3 py-2.5 text-sm">
                <span>{row.label}</span>
                <span className="font-semibold tabular-nums">{row.value}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
