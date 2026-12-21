import { cta, finalCta } from "@/content/home";
import { DemoButton } from "@/components/demo/DemoButton";
import { btn } from "@/components/ui/styles";

export function FinalCta() {
  return (
    <section aria-labelledby="final-title" className="bg-ink py-16 text-cream md:py-24">
      <div className="mx-auto w-full max-w-[760px] px-5 text-center md:px-8">
        <h2 id="final-title" className="font-display text-[36px] font-semibold leading-[1.05] tracking-tight md:text-5xl">
          {finalCta.title}
        </h2>
        <p className="mx-auto mt-5 max-w-lg text-lg text-cream/80">{finalCta.sub}</p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <DemoButton intent="review" className={`${btn.light} ${btn.large}`}>
            {cta.review}
          </DemoButton>
          <DemoButton className={`${btn.outlineLight} ${btn.large}`}>{cta.demo}</DemoButton>
        </div>
      </div>
    </section>
  );
}
