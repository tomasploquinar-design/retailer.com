"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { prices } from "@/content/home";
import { bestOffer, money, orderItems, usualOffer } from "@/content/order";
import { H2, Section } from "@/components/ui/Section";

/** Supplier prices for one product, shown as shelf tags hanging on a rail. */
export function PriceShelf() {
  const [id, setId] = useState(orderItems[0].id);
  const item = orderItems.find((i) => i.id === id) ?? orderItems[0];
  const best = bestOffer(item);
  const gap = usualOffer(item).price - best.price;

  return (
    <Section id="prices" tone="white" labelledBy="prices-title">
      <H2 id="prices-title" className="max-w-3xl text-balance">
        {prices.title}
      </H2>
      <p className="mt-5 max-w-xl text-lg text-ink/70">{prices.sub}</p>

      <div role="group" aria-label="Product" className="mt-10 flex flex-wrap gap-2">
        {orderItems.map((i) => (
          <button
            key={i.id}
            type="button"
            aria-pressed={i.id === id}
            onClick={() => setId(i.id)}
            className={`rounded-full px-4 py-2.5 text-[15px] font-medium transition-colors ${
              i.id === id ? "bg-ink text-white" : "border border-ink/15 text-ink/75 hover:border-ink/40 hover:text-ink"
            }`}
          >
            {i.name}
          </button>
        ))}
      </div>

      <div className="mt-8 rounded-[28px] bg-paper px-4 pb-8 pt-10 sm:px-8">
        <ul className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {item.offers.map((offer, n) => {
            const isBest = offer.supplier === best.supplier;
            const isUsual = offer.supplier === item.usual;
            const [dollars, cents] = offer.price.toFixed(2).split(".");
            return (
              <motion.li
                key={`${item.id}-${offer.supplier}`}
                initial={{ y: -10 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.3, delay: n * 0.04, ease: "easeOut" }}
                className={`flex flex-col rounded-md border-t-[10px] border-ink p-4 sm:p-5 ${isBest ? "bg-tag" : "bg-white"}`}
              >
                <p className="font-semibold">{offer.supplier}</p>
                <p className="text-sm text-ink/70">{item.pack}</p>
                <p className="mt-5 flex items-start font-display font-semibold tracking-[-0.05em] tabular-nums">
                  <span className="sr-only">{money(offer.price)}</span>
                  <span aria-hidden="true" className="text-[56px] leading-[0.85] sm:text-[72px]">
                    {dollars}
                  </span>
                  <span aria-hidden="true" className="ml-1 text-2xl leading-none sm:text-3xl">
                    {cents}
                  </span>
                </p>
                <p className="mt-4 text-sm tabular-nums text-ink/70">
                  {money(offer.price / item.unitsPerCase)} per {item.unit === "each" ? "piece" : item.unit}
                </p>
                <p className="mt-4 min-h-6 border-t border-ink/15 pt-3 text-sm font-semibold">
                  {isBest ? "Best price" : isUsual ? "Your usual" : `${money(offer.price - best.price)} more`}
                </p>
              </motion.li>
            );
          })}
        </ul>
        <div className="mt-7 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
          <p className="text-lg font-medium" aria-live="polite">
            Buying from {best.supplier} saves {money(gap)} a case on {item.name.toLowerCase()}.
          </p>
          <p className="text-sm text-ink/70">{prices.footnote}</p>
        </div>
      </div>
    </Section>
  );
}
