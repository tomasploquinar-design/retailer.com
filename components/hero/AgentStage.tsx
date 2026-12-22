"use client";

import { useEffect, useState } from "react";
import { agents } from "@/content/home";
import { OrderPreview } from "@/components/agents/OrderPreview";

const FRAME_MS = 4200;

/** Quiet hero loop through the Ordering Agent: pars, PO draft, vendor follow-up. */
export function AgentStage() {
  const [index, setIndex] = useState(0);
  const frame = agents.frames[index] ?? agents.frames[0];

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) return;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % agents.frames.length), FRAME_MS);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div
      className="min-h-[360px] rounded-2xl border border-ink/10 bg-white p-5 text-left shadow-soft md:min-h-[372px] md:p-6"
      aria-live="polite"
    >
      <div className="mb-4 flex items-center justify-between">
        <p className="text-sm text-ink/50">{frame.label}</p>
        <div className="flex gap-1.5" aria-hidden="true">
          {agents.frames.map((f, i) => (
            <span key={f.id} className={`h-1.5 w-1.5 rounded-full ${i === index ? "bg-brand" : "bg-ink/15"}`} />
          ))}
        </div>
      </div>
      <OrderPreview compact frameId={frame.id} />
    </div>
  );
}
