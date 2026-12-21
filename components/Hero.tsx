import { cta, hero } from "@/content/home";
import { DemoButton } from "@/components/demo/DemoButton";
import { AgentStage } from "@/components/hero/AgentStage";
import { Typewriter } from "@/components/hero/Typewriter";
import { btn } from "@/components/ui/styles";

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="bg-paper pb-16 pt-12 md:pb-24 md:pt-16">
      <div className="mx-auto w-full max-w-[1200px] px-5 md:px-8">
        <h1
          id="hero-title"
          className="max-w-[18ch] font-display text-[40px] font-semibold leading-[1.02] tracking-[-0.045em] text-ink sm:max-w-none sm:text-[56px] lg:text-[68px]"
        >
          {hero.titleLead}
          <span className="mt-1 block min-h-[2.2em] text-brand-dark sm:min-h-[1.15em]">
            <Typewriter words={hero.storeTypes} />
          </span>
          <span className="sr-only"> independent food retailers: {hero.storeTypes.join(", ")}.</span>
        </h1>

        <div className="mt-10 grid items-start gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div>
            <p className="max-w-[34rem] text-lg leading-relaxed text-ink/70">{hero.sub}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <DemoButton intent="review" className={`${btn.primary} ${btn.large}`}>
                {cta.review}
              </DemoButton>
              <a href="#savings" className={`${btn.outline} ${btn.large}`}>
                See the savings breakdown
              </a>
            </div>
          </div>
          <AgentStage />
        </div>
      </div>
    </section>
  );
}
