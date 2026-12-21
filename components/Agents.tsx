import { agents } from "@/content/home";
import { Eyebrow, H2, Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";

export function Agents() {
  return (
    <Section id="agents" tone="paper" labelledBy="agents-title">
      <div className="max-w-2xl">
        <Eyebrow>{agents.eyebrow}</Eyebrow>
        <H2 id="agents-title">{agents.title}</H2>
        <p className="mt-4 text-lg text-ink/70">{agents.sub}</p>
      </div>

      <ol className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {agents.items.map((agent, i) => (
          <li key={agent.id} id={agent.id}>
            <Reveal delay={i * 0.05} className="h-full rounded-2xl border border-ink/10 bg-white p-6">
              <p className="text-sm font-semibold text-brand">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight">{agent.name}</h3>
              <p className="mt-3 text-ink/70">{agent.does}</p>
              <ul className="mt-5 space-y-2 text-sm text-ink/75">
                {agent.dayToDay.map((item) => (
                  <li key={item} className="border-l-2 border-brand/25 pl-3">
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}
