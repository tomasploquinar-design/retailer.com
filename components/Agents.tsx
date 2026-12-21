import { agents } from "@/content/home";
import { H2, Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";

export function Agents() {
  return (
    <Section id="agents" tone="white" labelledBy="agents-title">
      <H2 id="agents-title" className="max-w-xl">
        {agents.title}
      </H2>
      <ol className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {agents.items.map((agent, i) => (
          <li key={agent.id}>
            <Reveal delay={i * 0.04} className="h-full rounded-2xl border border-ink/8 bg-paper px-6 py-7">
              <h3 className="font-display text-xl font-semibold tracking-tight">{agent.name}</h3>
              <p className="mt-3 text-ink/65">{agent.line}</p>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}
