import { agents } from "@/content/home";
import { Eyebrow, H2, Section } from "@/components/ui/Section";

export function Agents() {
  return (
    <Section id="agents" tone="white" labelledBy="agents-title">
      <div className="max-w-2xl">
        <Eyebrow>{agents.eyebrow}</Eyebrow>
        <H2 id="agents-title">{agents.title}</H2>
        <p className="mt-4 text-lg text-ink/75">{agents.sub}</p>
      </div>

      <ol className="mt-12 divide-y divide-ink/10 border-y border-ink/10">
        {agents.items.map((agent, i) => (
          <li key={agent.id} id={agent.id} className="grid gap-4 py-8 md:grid-cols-[0.9fr_1.1fr] md:gap-12">
            <div>
              <p className="text-sm font-semibold text-brand">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight md:text-3xl">{agent.name}</h3>
              <p className="mt-3 text-ink/75">{agent.does}</p>
            </div>
            <ul className="space-y-3 text-ink/80">
              {agent.dayToDay.map((item) => (
                <li key={item} className="border-l-2 border-brand/30 pl-4">
                  {item}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </Section>
  );
}
