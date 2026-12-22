import { agents } from "@/content/home";
import { OrderPreview } from "@/components/agents/OrderPreview";
import { H2, Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";

export function Agents() {
  return (
    <Section id="agents" tone="white" labelledBy="agents-title">
      <H2 id="agents-title" className="max-w-xl">
        {agents.title}
      </H2>
      <Reveal className="mt-12 rounded-2xl border border-ink/8 bg-paper p-6 md:p-10">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <h3 className="font-display text-2xl font-semibold tracking-tight md:text-3xl">{agents.name}</h3>
            <p className="mt-4 max-w-md text-lg text-ink/65">{agents.line}</p>
          </div>
          <div className="rounded-2xl border border-ink/8 bg-white p-5 md:p-6">
            <OrderPreview />
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
