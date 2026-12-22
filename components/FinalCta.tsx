import { finalCta } from "@/content/home";
import { StoreField } from "@/components/demo/StoreField";

export function FinalCta() {
  return (
    <section aria-labelledby="final-title" className="bg-paper px-3 pb-6 md:px-6">
      <div className="shelf-lines mx-auto max-w-[1320px] rounded-[28px] bg-brand-dark px-4 py-20 text-center text-white md:rounded-[40px] md:py-28">
        <h2
          id="final-title"
          className="mx-auto max-w-3xl text-balance font-display text-[38px] font-semibold leading-[1.03] tracking-[-0.04em] md:text-6xl"
        >
          {finalCta.title}
        </h2>
        <StoreField className="mt-9" />
      </div>
    </section>
  );
}
