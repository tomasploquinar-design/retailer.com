import { footer } from "@/content/home";
import { site } from "@/content/site";
import { Logo } from "@/components/ui/Logo";

export function Footer() {
  return (
    <footer className="bg-ink text-cream">
      <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-8 px-5 py-12 md:flex-row md:items-start md:justify-between md:px-8">
        <div>
          <Logo tone="light" />
          <p className="mt-4 max-w-xs text-sm text-cream/75">{footer.blurb}</p>
        </div>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
            {footer.links.map((l) => (
              <li key={l.label}>
                <a href={l.href} className="text-cream/85 hover:text-cream hover:underline">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="border-t border-cream/15">
        <p className="mx-auto max-w-[1200px] px-5 py-5 text-sm text-cream/70 md:px-8">
          © {site.year} {site.name}
        </p>
      </div>
    </footer>
  );
}
