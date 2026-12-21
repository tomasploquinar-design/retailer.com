"use client";

import { useEffect, useState } from "react";
import { VoiceCountPreview } from "@/components/agents/VoiceCountPreview";
import { OrderPreview } from "@/components/agents/OrderPreview";

const FRAME_MS = 4200;

/** Quiet hero loop: voice counting, then the draft vendor order. */
export function AgentStage() {
  const [step, setStep] = useState<"count" | "order">("count");

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) return;
    const id = window.setInterval(() => setStep((s) => (s === "count" ? "order" : "count")), FRAME_MS);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div className="min-h-[360px] rounded-2xl border border-ink/10 bg-white p-5 text-left shadow-soft md:min-h-[372px] md:p-6" aria-live="polite">
      <div className="mb-4 flex items-center justify-between">
        <p className="text-sm text-ink/50">{step === "count" ? "01  Count" : "02  Order"}</p>
        <div className="flex gap-1.5" aria-hidden="true">
          <span className={`h-1.5 w-1.5 rounded-full ${step === "count" ? "bg-brand" : "bg-ink/15"}`} />
          <span className={`h-1.5 w-1.5 rounded-full ${step === "order" ? "bg-brand" : "bg-ink/15"}`} />
        </div>
      </div>
      {step === "count" ? <VoiceCountPreview compact /> : <OrderPreview compact />}
    </div>
  );
}
