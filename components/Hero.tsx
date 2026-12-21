import { cta, hero } from "@/content/home";
import { DemoButton } from "@/components/demo/DemoButton";
import { btn } from "@/components/ui/styles";

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="bg-white pb-16 pt-16 md:pb-24 md:pt-24">
      <div className="mx-auto w-full max-w-[760px] px-5 text-center md:px-8">
        <p className="text-sm font-semibold uppercase tracking-[0.14em] text-brand">{hero.eyebrow}</p>
        <h1
          id="hero-title"
          className="mt-4 font-display text-[36px] font-semibold leading-[1.05] tracking-[-0.045em] text-ink sm:text-[56px] md:text-[64px]"
        >
          {hero.title}
        </h1>
        <p className="mx-auto mt-6 max-w-[620px] text-lg text-ink/70 md:text-xl">{hero.sub}</p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <DemoButton intent="review" className={`${btn.primary} ${btn.large}`}>
            {cta.review}
          </DemoButton>
          <a href="#savings" className={`${btn.outline} ${btn.large}`}>
            See the savings breakdown
          </a>
        </div>
      </div>
    </section>
  );
}
