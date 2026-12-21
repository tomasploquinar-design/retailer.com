import { founder } from "@/content/home";
import { site } from "@/content/site";
import { H2, Section } from "@/components/ui/Section";

export function Founder() {
  return (
    <Section tone="white" labelledBy="founder-title">
      <div className="mx-auto max-w-2xl">
        <H2 id="founder-title">{founder.title}</H2>
        <p className="mt-5 text-lg text-ink/75">{founder.body}</p>
        <p className="mt-8 font-semibold">
          {site.founderName}, {site.founderTitle}
        </p>
        <p className="text-sm text-ink/65">{site.founderBackground}</p>
      </div>
    </Section>
  );
}
