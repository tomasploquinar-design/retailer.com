"use client";

import { useMemo, useState } from "react";
import { savings } from "@/content/home";
import { H2, Section } from "@/components/ui/Section";

const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

export function SavingsEstimator() {
  const [presetId, setPresetId] = useState(savings.presets[1].id);
  const preset = savings.presets.find((p) => p.id === presetId) ?? savings.presets[1];

  const estimate = useMemo(() => {
    const annualSales = preset.annualSales;
    const weeklySales = annualSales / 52;
    const purchases = annualSales * (1 - savings.rates.grossMargin);
    const annualMargin =
      annualSales * savings.rates.countingShareOfSales +
      purchases * savings.rates.invoiceShareOfPurchases +
      annualSales * savings.rates.inventoryShareOfSales +
      purchases * savings.rates.priceShareOfPurchases +
      purchases * savings.rates.payablesShareOfPurchases +
      annualSales * savings.rates.analyticsShareOfSales;
    const hours = Math.max(4, Math.round(weeklySales * savings.rates.hoursPerWeeklySalesDollar));
    const credits = purchases * savings.rates.invoiceShareOfPurchases;
    return { margin: annualMargin, hours, credits };
  }, [preset.annualSales]);

  const values = {
    margin: usd.format(estimate.margin),
    hours: String(estimate.hours),
    credits: usd.format(estimate.credits),
  };

  return (
    <Section id="savings" tone="paper" labelledBy="savings-title">
      <H2 id="savings-title">{savings.title}</H2>

      <div role="group" aria-label="Annual store sales" className="mt-10 flex flex-wrap gap-2">
        {savings.presets.map((p) => (
          <button
            key={p.id}
            type="button"
            aria-pressed={presetId === p.id}
            onClick={() => setPresetId(p.id)}
            className={`rounded-full px-4 py-2 text-sm font-semibold ${
              presetId === p.id ? "bg-ink text-white" : "border border-ink/15 bg-white text-ink/75 hover:text-ink"
            }`}
          >
            {p.label}
          </button>
        ))}
      </div>

      <dl className="mt-12 grid gap-10 md:grid-cols-3">
        {savings.metrics.map((metric) => (
          <div key={metric.id}>
            <dd className="font-display text-5xl font-semibold tracking-tight md:text-6xl">
              {values[metric.id as keyof typeof values]}
            </dd>
            <dt className="mt-3 text-ink/60">{metric.label}</dt>
          </div>
        ))}
      </dl>

      <p className="mt-10 text-sm text-ink/65">{savings.footnote}</p>
    </Section>
  );
}
