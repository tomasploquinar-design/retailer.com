import { cta, finalCta } from "@/content/home";
import { DemoButton } from "@/components/demo/DemoButton";
import { btn } from "@/components/ui/styles";

export function FinalCta() {
  return (
    <section aria-labelledby="final-title" className="bg-white py-24 md:py-32">
      <div className="mx-auto w-full max-w-[720px] px-5 text-center md:px-8">
        <h2 id="final-title" className="font-display text-[36px] font-semibold leading-[1.05] tracking-tight md:text-5xl">
          {finalCta.title}
        </h2>
        <div className="mt-8">
          <DemoButton intent="review" className={`${btn.primary} ${btn.large}`}>
            {cta.review}
          </DemoButton>
        </div>
      </div>
    </section>
  );
}
