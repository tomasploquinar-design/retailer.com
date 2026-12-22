"use client";

import { useId, useState } from "react";
import { savings } from "@/content/home";
import { H2, Section } from "@/components/ui/Section";

const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

function estimate(annualSales: number) {
  const { grossMargin, wasteShareOfSales, buyShareOfPurchases, hoursPerWeeklySalesDollar } = savings.rates;
  const buying = annualSales * (1 - grossMargin) * buyShareOfPurchases;
  const waste = annualSales * wasteShareOfSales;
  const hours = Math.max(3, Math.round((annualSales / 52) * hoursPerWeeklySalesDollar));
  return { buying, waste, total: buying + waste, hours };
}

export function SavingsEstimator() {
  const { min, max, step, initial } = savings.slider;
  const [sales, setSales] = useState(initial);
  const id = useId();
  const e = estimate(sales);
  const salesLabel = `$${sales / 1_000_000}M`;

  return (
    <Section id="savings" tone="paper" labelledBy="savings-title">
      <H2 id="savings-title" className="max-w-2xl text-balance">
        {savings.title}
      </H2>

      <div className="mt-12 grid gap-10 rounded-[28px] bg-white p-6 md:p-10 lg:grid-cols-2 lg:gap-16">
        <div className="flex flex-col justify-between gap-10">
          <div>
            <div className="flex items-baseline justify-between gap-4">
              <label htmlFor={id} className="text-lg font-medium">
                Your annual sales
              </label>
              <output htmlFor={id} className="font-display text-3xl font-semibold tabular-nums tracking-tight">
                {salesLabel}
              </output>
            </div>
            <input
              id={id}
              type="range"
              min={min}
              max={max}
              step={step}
              value={sales}
              aria-valuetext={`${sales / 1_000_000} million dollars`}
              onChange={(ev) => setSales(Number(ev.target.value))}
              className="mt-5 h-8 w-full cursor-pointer accent-brand-dark"
            />
            <div className="flex justify-between text-sm text-ink/65" aria-hidden="true">
              <span>${min / 1_000_000}M</span>
              <span>${max / 1_000_000}M</span>
            </div>
          </div>
          <p className="text-sm text-ink/70">{savings.footnote}</p>
        </div>

        <div>
          <p className="text-lg font-medium">Back in your margin each year</p>
          <p className="mt-2 font-display text-6xl font-semibold tabular-nums tracking-[-0.045em] text-brand-dark sm:text-7xl md:text-[88px]">
            {usd.format(e.total)}
          </p>
          <dl className="mt-8 divide-y divide-ink/10 border-t border-ink/10">
            {[
              ["Better prices", usd.format(e.buying)],
              ["Less over-ordering", usd.format(e.waste)],
              ["Time back", `${e.hours} hours a week`],
            ].map(([label, value]) => (
              <div key={label} className="flex justify-between gap-4 py-3.5">
                <dt className="text-ink/70">{label}</dt>
                <dd className="font-semibold tabular-nums">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </Section>
  );
}
