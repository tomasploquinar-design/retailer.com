import { agents } from "@/content/home";
import { OrderPreview } from "@/components/agents/OrderPreview";
import { VoiceCountPreview } from "@/components/agents/VoiceCountPreview";
import { H2, Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";

export function Agents() {
  return (
    <Section id="agents" tone="white" labelledBy="agents-title">
      <H2 id="agents-title" className="max-w-xl">
        {agents.title}
      </H2>
      <div className="mt-12 grid gap-6 lg:grid-cols-2">
        <Reveal className="rounded-2xl border border-ink/8 bg-paper p-6 md:p-8">
          <h3 className="font-display text-2xl font-semibold tracking-tight">{agents.counting.name}</h3>
          <p className="mt-3 max-w-md text-ink/65">{agents.counting.line}</p>
          <div className="mt-8 rounded-2xl border border-ink/8 bg-white p-5">
            <VoiceCountPreview />
          </div>
        </Reveal>
        <Reveal delay={0.06} className="rounded-2xl border border-ink/8 bg-paper p-6 md:p-8">
          <h3 className="font-display text-2xl font-semibold tracking-tight">{agents.ordering.name}</h3>
          <p className="mt-3 max-w-md text-ink/65">{agents.ordering.line}</p>
          <div className="mt-8 rounded-2xl border border-ink/8 bg-white p-5">
            <OrderPreview />
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
