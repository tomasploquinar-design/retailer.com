import { channels } from "@/content/home";
import { H2, Section } from "@/components/ui/Section";

/** The wholesale channels a store orders from, grouped by type. */
export function Channels() {
  return (
    <Section id="distributors" tone="white" labelledBy="channels-title" className="md:pb-10">
      <H2 id="channels-title" className="max-w-3xl text-balance">
        {channels.title}
      </H2>
      <p className="mt-5 max-w-xl text-lg text-ink/70">{channels.sub}</p>
      <dl className="mt-10 divide-y divide-ink/10 border-y border-ink/10">
        {channels.groups.map((g) => (
          <div key={g.label} className="grid gap-2 py-6 md:grid-cols-[14rem_minmax(0,1fr)] md:items-baseline md:gap-8">
            <dt className="text-ink/70">{g.label}</dt>
            <dd>
              <ul className="flex flex-wrap gap-x-8 gap-y-2 font-display text-2xl font-semibold tracking-tight md:text-3xl">
                {g.names.map((name) => (
                  <li key={name}>{name}</li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
