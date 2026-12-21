import { Agents } from "@/components/Agents";
import { FinalCta } from "@/components/FinalCta";
import { Faq } from "@/components/Faq";
import { Footer } from "@/components/Footer";
import { Founder } from "@/components/Founder";
import { Hero } from "@/components/Hero";
import { HowItWorks } from "@/components/HowItWorks";
import { Integrations } from "@/components/Integrations";
import { InvoiceCheck } from "@/components/InvoiceCheck";
import { JsonLd } from "@/components/JsonLd";
import { Nav } from "@/components/Nav";
import { OperateDeepDive } from "@/components/OperateDeepDive";
import { PricingTeaser } from "@/components/PricingTeaser";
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
        <SavingsEstimator />
        <Agents />
        <OperateDeepDive />
        <InvoiceCheck />
        <HowItWorks />
        <Integrations />
        <Founder />
        <PricingTeaser />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
    </Providers>
  );
}
