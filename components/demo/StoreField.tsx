"use client";

import { ArrowRight } from "lucide-react";
import { useId, useState } from "react";
import { cta } from "@/content/home";
import { btn } from "@/components/ui/styles";
import { useDemo } from "./Providers";

/** Store name field that carries its value into the review form. */
export function StoreField({ className = "" }: { className?: string }) {
  const { openDemo } = useDemo();
  const [store, setStore] = useState("");
  const id = useId();

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        openDemo(store.trim());
      }}
      className={`mx-auto flex w-full max-w-[560px] flex-col gap-2 rounded-[22px] border border-ink/10 bg-white p-2 shadow-lift sm:flex-row ${className}`}
    >
      <label htmlFor={id} className="sr-only">
        {cta.storeLabel}
      </label>
      <input
        id={id}
        value={store}
        onChange={(e) => setStore(e.target.value)}
        placeholder={cta.storeLabel}
        autoComplete="organization"
        className="min-w-0 flex-1 rounded-2xl bg-transparent px-4 py-3 text-base text-ink placeholder:text-ink/60"
      />
      <button type="submit" aria-haspopup="dialog" className={`${btn.primary} !rounded-2xl !px-5 !py-3.5`}>
        {cta.review}
        <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </button>
    </form>
  );
}
