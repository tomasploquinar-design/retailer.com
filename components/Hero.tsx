import { hero } from "@/content/home";
import { StoreField } from "@/components/demo/StoreField";
import { OrderDesk } from "@/components/hero/OrderDesk";
import { Typewriter } from "@/components/hero/Typewriter";

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="bg-white pt-14 md:pt-20">
      <div className="mx-auto w-full max-w-[1100px] px-5 text-center md:px-8">
        <h1
          id="hero-title"
          className="font-display text-[37px] font-semibold leading-[1.02] tracking-[-0.045em] text-ink sm:text-[60px] lg:text-[62px] xl:text-[70px]"
        >
          <span className="block text-balance">{hero.titleLead}</span>
          <span className="mt-1 block min-h-[2.1em] text-brand-dark sm:min-h-[1.15em] sm:whitespace-nowrap">
            <Typewriter words={hero.storeTypes} />
          </span>
          <span className="sr-only"> independent food retailers: {hero.storeTypes.join(", ")}.</span>
        </h1>
        <p className="mx-auto mt-5 max-w-[40rem] text-balance text-lg text-ink/70 md:text-xl">{hero.sub}</p>
        <StoreField className="mt-8" />
      </div>
      <div className="mx-auto mt-12 w-full max-w-[1320px] px-3 md:mt-16 md:px-6">
        <div className="shelf-lines rounded-[28px] bg-brand-dark px-3 py-6 sm:px-8 md:rounded-[40px] md:py-14 lg:px-12">
          <OrderDesk />
        </div>
      </div>
    </section>
  );
}
