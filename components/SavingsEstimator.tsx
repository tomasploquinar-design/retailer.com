"use client";

import { useMemo, useState } from "react";
import { savings } from "@/content/home";
import { Eyebrow, H2, Section } from "@/components/ui/Section";

const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

function clampSales(n: number) {
  if (!Number.isFinite(n)) return savings.presets[0].weeklySales;
  return Math.min(1_000_000, Math.max(10_000, Math.round(n)));
}

export function SavingsEstimator() {
  const [presetId, setPresetId] = useState(savings.presets[0].id);
  const [weeklySales, setWeeklySales] = useState(savings.presets[0].weeklySales);

  const estimate = useMemo(() => {
    const sales = clampSales(weeklySales);
    const purchases = sales * (1 - savings.rates.grossMargin);
    const amounts = {
      counting: sales * savings.rates.countingShareOfSales,
      invoice: purchases * savings.rates.invoiceShareOfPurchases,
      inventory: sales * savings.rates.inventoryShareOfSales,
      price: purchases * savings.rates.priceShareOfPurchases,
      payables: purchases * savings.rates.payablesShareOfPurchases,
      analytics: sales * savings.rates.analyticsShareOfSales,
    };
    const weekly = Object.values(amounts).reduce((sum, n) => sum + n, 0);
    const hours = Math.max(8, Math.round(sales * savings.rates.hoursPerWeeklySalesDollar));
    return { amounts, weekly, annual: weekly * 52, hours };
  }, [weeklySales]);

  return (
    <Section id="savings" tone="white" labelledBy="savings-title">
      <div className="max-w-2xl">
        <Eyebrow>{savings.eyebrow}</Eyebrow>
        <H2 id="savings-title">{savings.title}</H2>
        <p className="mt-4 text-lg text-ink/70">{savings.sub}</p>
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
        <div className="rounded-2xl border border-ink/10 bg-paper p-6 md:p-8">
          <p className="text-sm font-semibold text-ink/70">Store size</p>
          <div role="group" aria-label="Store size" className="mt-3 grid grid-cols-3 gap-2">
            {savings.presets.map((p) => (
              <button
                key={p.id}
                type="button"
                aria-pressed={presetId === p.id}
                onClick={() => {
                  setPresetId(p.id);
                  setWeeklySales(p.weeklySales);
                }}
                className={`rounded-xl border px-3 py-2.5 text-sm font-semibold ${
                  presetId === p.id ? "border-brand bg-brand text-white" : "border-ink/15 bg-white text-ink hover:border-brand"
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>

          <label htmlFor="weekly-sales" className="mt-6 block text-sm font-semibold text-ink/70">
            {savings.weeklySalesLabel}
          </label>
          <div className="mt-2 flex items-center rounded-xl border border-ink/15 bg-white px-3">
            <span className="text-ink/50">$</span>
            <input
              id="weekly-sales"
              type="number"
              min={10000}
              max={1000000}
              step={1000}
              value={weeklySales}
              onChange={(e) => setWeeklySales(Number(e.target.value))}
              onBlur={() => setWeeklySales((n) => clampSales(n))}
              className="h-12 w-full bg-transparent px-2 text-lg font-semibold outline-none"
            />
          </div>
          <p className="mt-3 text-sm text-ink/60">Change the weekly sales figure to match your store.</p>
        </div>

        <div className="rounded-2xl border border-ink/10 bg-white p-6 md:p-8">
          <dl className="divide-y divide-ink/10">
            {savings.lines.map((line) => (
              <div key={line.id} className="flex items-start justify-between gap-6 py-4 first:pt-0">
                <div>
                  <dt className="font-semibold">{line.title}</dt>
                  <dd className="mt-1 text-sm text-ink/65">{line.body}</dd>
                </div>
                <dd className="shrink-0 font-display text-2xl font-semibold tabular-nums">
                  {usd.format(estimate.amounts[line.id as keyof typeof estimate.amounts])}
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-2 rounded-xl bg-ink px-5 py-4 text-cream">
            <p className="text-sm text-cream/70">{savings.totalLabel}</p>
            <p className="mt-1 font-display text-4xl font-semibold tracking-tight">{usd.format(estimate.weekly)}</p>
            <p className="mt-2 text-sm text-cream/75">
              {savings.annualLabel}: {usd.format(estimate.annual)}
            </p>
            <p className="mt-1 text-sm text-cream/75">
              {savings.hoursLabel}: {estimate.hours}
            </p>
          </div>
        </div>
      </div>

      <p className="mt-6 max-w-3xl text-sm leading-relaxed text-ink/60">{savings.disclaimer}</p>
      <p className="mt-2 max-w-3xl text-sm leading-relaxed text-ink/60">{savings.source}</p>
    </Section>
  );
}
