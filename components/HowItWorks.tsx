import { cta, howItWorks } from "@/content/home";
import { DemoButton } from "@/components/demo/DemoButton";
import { Eyebrow, H2, Section } from "@/components/ui/Section";
import { btn } from "@/components/ui/styles";

export function HowItWorks() {
  return (
    <Section id="how-it-works" tone="cream" labelledBy="how-title">
      <div className="max-w-2xl">
        <Eyebrow>{howItWorks.eyebrow}</Eyebrow>
        <H2 id="how-title">{howItWorks.title}</H2>
      </div>
      <ol className="mt-12 grid gap-8 md:grid-cols-3">
        {howItWorks.steps.map((s, i) => (
          <li key={s.title}>
            <p className="font-display text-sm font-semibold text-brand">{String(i + 1).padStart(2, "0")}</p>
            <h3 className="mt-3 font-display text-2xl font-semibold leading-snug">{s.title}</h3>
            <p className="mt-2 text-ink/75">{s.body}</p>
          </li>
        ))}
      </ol>
      <div className="mt-12">
        <DemoButton intent="review" className={btn.primary}>
          {cta.review}
        </DemoButton>
      </div>
    </Section>
  );
}
