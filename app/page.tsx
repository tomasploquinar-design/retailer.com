import { Channels } from "@/components/Channels";
import { FinalCta } from "@/components/FinalCta";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { JsonLd } from "@/components/JsonLd";
import { Nav } from "@/components/Nav";
import { OrderDay } from "@/components/OrderDay";
import { PriceShelf } from "@/components/PriceShelf";
import { SavingsEstimator } from "@/components/SavingsEstimator";
import { Providers } from "@/components/demo/Providers";

export default function Home() {
  return (
    <Providers>
      <JsonLd />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-cream"
      >
        Skip to content
      </a>
      <Nav />
      <main id="main">
        <Hero />
        <Channels />
        <PriceShelf />
        <OrderDay />
        <SavingsEstimator />
        <FinalCta />
      </main>
      <Footer />
    </Providers>
  );
}
