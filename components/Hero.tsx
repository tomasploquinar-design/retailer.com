import { cta, hero } from "@/content/home";
import { DemoButton } from "@/components/demo/DemoButton";
import { AgentStage } from "@/components/hero/AgentStage";
import { Typewriter } from "@/components/hero/Typewriter";
import { btn } from "@/components/ui/styles";

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="bg-paper pb-20 pt-16 md:pb-28 md:pt-24">
      <div className="mx-auto w-full max-w-[1100px] px-5 text-center md:px-8">
        <h1
          id="hero-title"
          className="font-display text-[40px] font-semibold leading-[1.02] tracking-[-0.045em] text-ink sm:text-[56px] lg:text-[68px]"
        >
          {hero.titleLead}
          <span className="mt-1 block min-h-[2.2em] text-brand-dark sm:min-h-[1.15em] sm:whitespace-nowrap">
            <Typewriter words={hero.storeTypes} />
          </span>
          <span className="sr-only"> independent food retailers: {hero.storeTypes.join(", ")}.</span>
        </h1>
        <p className="mx-auto mt-6 max-w-[40rem] text-balance text-lg text-ink/65 md:text-xl">{hero.sub}</p>
        <div className="mt-8">
          <DemoButton intent="review" className={`${btn.primary} ${btn.large}`}>
            {cta.review}
          </DemoButton>
        </div>
      </div>
      <div className="mx-auto mt-14 w-full max-w-[560px] px-5 md:mt-16 md:px-8">
        <AgentStage />
      </div>
    </section>
  );
}
