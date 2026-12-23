"use client";

import { Check, Clock, Minus, Plus } from "lucide-react";
import { useState } from "react";
import { bestOffer, money, orderItems, usualOffer } from "@/content/order";

const MAX_CASES = 24;
const suppliers = [...new Set(orderItems.map((i) => bestOffer(i).supplier))];

/** Working sample order: change cases, approve, and watch the POs go out. */
export function OrderDesk() {
  const [cases, setCases] = useState<Record<string, number>>(() =>
    Object.fromEntries(orderItems.map((i) => [i.id, i.cases])),
  );
  const [sent, setSent] = useState(false);

  const total = orderItems.reduce((sum, i) => sum + cases[i.id] * bestOffer(i).price, 0);
  const saved = orderItems.reduce((sum, i) => sum + cases[i.id] * (usualOffer(i).price - bestOffer(i).price), 0);
  const active = suppliers.filter((s) => orderItems.some((i) => cases[i.id] > 0 && bestOffer(i).supplier === s));

  const change = (id: string, by: number) =>
    setCases((c) => ({ ...c, [id]: Math.min(MAX_CASES, Math.max(0, c[id] + by)) }));

  return (
    <div className="grid items-center gap-4 text-left lg:grid-cols-[1fr_minmax(0,480px)_1fr] lg:gap-6">
      <div className="hidden rounded-2xl bg-[#3E59D4] p-5 text-white lg:block">
        <p className="font-display text-lg font-semibold tracking-tight">Running low</p>
        <ul className="mt-4 space-y-4">
          {orderItems.map((i) => (
            <li key={i.id} className="text-sm">
              <div className="flex justify-between gap-2">
                <span className="font-medium">{i.name}</span>
                <span className="tabular-nums text-white/85">
                  {i.onHand} / {i.par}
                </span>
              </div>
              <div className="mt-1.5 h-1.5 rounded-full bg-white/20">
                <div className="h-full rounded-full bg-tag" style={{ width: `${(i.onHand / i.par) * 100}%` }} />
              </div>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-sm text-white/85">On hand against par</p>
      </div>

      <div className="rounded-3xl bg-white p-5 text-ink shadow-lift sm:p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-display text-xl font-semibold tracking-tight sm:text-2xl">Wholesale order</p>
            <p className="mt-0.5 text-sm text-ink/65">Sample order, example prices</p>
          </div>
          <span
            className={`shrink-0 rounded-full px-3 py-1 text-sm font-medium ${sent ? "bg-brand/10 text-brand-dark" : "bg-tag text-ink"}`}
          >
            {sent ? "Sent" : "Needs approval"}
          </span>
        </div>

        <ul className="mt-4 divide-y divide-ink/10 border-y border-ink/10">
          {orderItems.map((i) => {
            const best = bestOffer(i);
            return (
              <li key={i.id} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 gap-y-1 py-3 sm:grid-cols-[minmax(0,1fr)_auto_4.5rem]">
                <div className="col-start-1 row-span-2 row-start-1 min-w-0 sm:row-span-1">
                  <p className="font-medium">{i.name}</p>
                  <p className="text-sm text-ink/65">
                    {best.supplier} · {money(best.price)}
                  </p>
                </div>
                {sent ? (
                  <span className="col-start-2 row-start-2 justify-self-end text-sm tabular-nums text-ink/65 sm:row-start-1">{cases[i.id]} cs</span>
                ) : (
                  <div className="col-start-2 row-start-2 flex items-center justify-self-end rounded-full border border-ink/15 sm:row-start-1">
                    <button
                      type="button"
                      aria-label={`One case less of ${i.name}`}
                      disabled={cases[i.id] === 0}
                      onClick={() => change(i.id, -1)}
                      className="grid h-8 w-8 place-items-center rounded-full hover:bg-ink/5 disabled:opacity-30"
                    >
                      <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                    <span className="w-6 text-center text-sm font-semibold tabular-nums">
                      {cases[i.id]}
                      <span className="sr-only"> cases</span>
                    </span>
                    <button
                      type="button"
                      aria-label={`One case more of ${i.name}`}
                      disabled={cases[i.id] === MAX_CASES}
                      onClick={() => change(i.id, 1)}
                      className="grid h-8 w-8 place-items-center rounded-full hover:bg-ink/5 disabled:opacity-30"
                    >
                      <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                )}
                <span className="col-start-2 row-start-1 text-right font-semibold tabular-nums sm:col-start-3">{money(cases[i.id] * best.price)}</span>
              </li>
            );
          })}
        </ul>

        <div className="mt-4 flex items-end justify-between gap-4">
          <p className="text-sm text-ink/65">
            <span className="font-semibold text-brand-dark">{money(saved)} less</span>
            <br />
            than your usual distributors
          </p>
          <p className="font-display text-3xl font-semibold tabular-nums tracking-tight">{money(total)}</p>
        </div>

        <button
          type="button"
          disabled={active.length === 0}
          onClick={() => setSent((s) => !s)}
          className={`mt-4 w-full rounded-2xl px-5 py-3.5 font-semibold transition-colors disabled:opacity-50 ${
            sent ? "border border-ink/15 text-ink hover:bg-ink/5" : "bg-brand-dark text-white hover:bg-[#1733A8]"
          }`}
        >
          {sent ? "Start over" : "Approve order"}
        </button>
        <p className="sr-only" role="status">
          {sent ? `Order approved. ${active.length} purchase orders sent.` : ""}
        </p>
      </div>

      <div className="rounded-2xl bg-[#3E59D4] p-5 text-white">
        <p className="font-display text-lg font-semibold tracking-tight">{sent ? "Purchase orders sent" : "Waiting on you"}</p>
        <ul className="mt-4 space-y-3">
          {active.map((s, n) => (
            <li key={s} className="flex items-center gap-3 text-sm">
              <span className={`grid h-7 w-7 shrink-0 place-items-center rounded-full ${sent && n < 2 ? "bg-tag text-ink" : "bg-white/20"}`}>
                {sent && n < 2 ? <Check className="h-4 w-4" aria-hidden="true" /> : <Clock className="h-4 w-4" aria-hidden="true" />}
              </span>
              <span>
                <span className="block font-medium">{s}</span>
                <span className="text-white/85">{!sent ? "PO drafted" : n < 2 ? "Confirmed" : "Agent following up"}</span>
              </span>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-sm text-white/85">{sent ? "Follow-ups stay with the agent" : "Nothing is sent until you approve"}</p>
      </div>
    </div>
  );
}
