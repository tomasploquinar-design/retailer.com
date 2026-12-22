import { day } from "@/content/home";
import { H2, Section } from "@/components/ui/Section";

/** One order day as a two-lane log: everything is the agent's except the approval. */
export function OrderDay() {
  return (
    <Section id="how-it-works" tone="ink" labelledBy="day-title">
      <div className="grid gap-12 lg:grid-cols-[5fr_7fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <H2 id="day-title" className="text-balance">
            {day.title}
          </H2>
          <p className="mt-5 max-w-md text-lg text-white/75">{day.sub}</p>
        </div>
        <ol>
          {day.steps.map((s) => {
            const you = s.who === "you";
            return (
              <li
                key={s.time}
                className={`grid grid-cols-[4.5rem_minmax(0,1fr)] gap-x-4 sm:grid-cols-[5.5rem_minmax(0,1fr)_auto] sm:gap-x-6 ${
                  you ? "my-3 rounded-2xl bg-tag px-4 py-6 text-ink sm:px-6" : "border-b border-white/12 px-4 py-5 sm:px-6"
                }`}
              >
                <span className={`pt-1 text-sm tabular-nums ${you ? "text-ink/80" : "text-white/70"}`}>{s.time}</span>
                <div>
                  <h3 className="font-display text-xl font-semibold tracking-tight">{s.title}</h3>
                  <p className={`mt-1 ${you ? "text-ink/80" : "text-white/75"}`}>{s.text}</p>
                </div>
                <span className={`col-start-2 mt-2 text-sm font-medium sm:col-start-3 sm:mt-1 ${you ? "" : "text-brand-light"}`}>
                  {you ? "You" : "Agent"}
                </span>
              </li>
            );
          })}
        </ol>
      </div>
    </Section>
  );
}
