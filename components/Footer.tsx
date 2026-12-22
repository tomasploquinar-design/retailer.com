import { site } from "@/content/site";

export function Footer() {
  return (
    <footer className="border-t border-ink/8 bg-paper">
      <p className="mx-auto max-w-[1120px] px-5 py-8 text-sm text-ink/65 md:px-8">
        {site.name} · Founded by {site.founderName}
      </p>
    </footer>
  );
}
