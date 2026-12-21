import { Check } from "lucide-react";
import { pricing } from "@/content/home";
import { site } from "@/content/site";
import { DemoButton } from "@/components/demo/DemoButton";
import { Section } from "@/components/ui/Section";
import { btn } from "@/components/ui/styles";

export function PricingTeaser() {
  return (
    <Section id="pricing" tone="paper" labelledBy="pricing-title">
      <div className="mx-auto max-w-xl rounded-2xl border border-ink/10 bg-white p-8 shadow-soft md:p-10">
        <h2 id="pricing-title" className="font-display text-3xl font-semibold leading-tight tracking-tight">
          {pricing.title}
        </h2>
        <p className="mt-6">
          <span className="font-display text-[56px] font-semibold leading-none tracking-tight">{site.price}</span>
          <span className="ml-1 text-ink/70">{pricing.priceSuffix}</span>
        </p>
        <ul className="mt-8 space-y-3">
          {pricing.bullets.map((b) => (
            <li key={b} className="flex gap-2">
              <Check className="mt-0.5 h-5 w-5 shrink-0 text-brand" aria-hidden="true" />
              {b}
            </li>
          ))}
        </ul>
        <DemoButton className={`${btn.primary} mt-8`}>{pricing.button}</DemoButton>
      </div>
    </Section>
  );
}
