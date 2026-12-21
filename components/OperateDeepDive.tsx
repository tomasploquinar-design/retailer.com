import { Handshake } from "lucide-react";
import { operate } from "@/content/home";
import { Eyebrow, H2, Section } from "@/components/ui/Section";
import { PriceCompareDemo } from "./operate/PriceCompareDemo";

export function OperateDeepDive() {
  return (
    <Section id="operate" tone="ink" labelledBy="operate-title">
      <div className="max-w-3xl">
        <Eyebrow tone="light">{operate.eyebrow}</Eyebrow>
        <H2 id="operate-title">{operate.title}</H2>
        <p className="mt-4 text-lg text-cream/85">{operate.sub}</p>
      </div>

      <div className="mt-12">
        <PriceCompareDemo />
      </div>

      <p className="mt-8 flex items-center gap-2 text-sm text-cream/80">
        <Handshake className="h-4 w-4 text-navy-light" aria-hidden="true" />
        {operate.note}
      </p>
    </Section>
  );
}
