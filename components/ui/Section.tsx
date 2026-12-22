import type { ReactNode } from "react";

const tones = {
  paper: "bg-paper text-ink",
  cream: "bg-cream text-ink",
  white: "bg-white text-ink",
  ink: "bg-ink text-cream",
} as const;

export function Section({
  id,
  tone = "paper",
  className = "",
  children,
  labelledBy,
}: {
  id?: string;
  tone?: keyof typeof tones;
  className?: string;
  children: ReactNode;
  labelledBy?: string;
}) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={`${tones[tone]} py-20 md:py-28 ${className}`}>
      <div className="mx-auto w-full max-w-[1120px] px-5 md:px-8">{children}</div>
    </section>
  );
}

export function Eyebrow({ children, tone = "brand" }: { children: ReactNode; tone?: "brand" | "slate" | "light" }) {
  const color = { brand: "text-brand", slate: "text-navy", light: "text-brand-light" }[tone];
  return <p className={`mb-3 text-sm font-semibold uppercase tracking-[0.14em] ${color}`}>{children}</p>;
}

export function H2({ id, children, className = "" }: { id?: string; children: ReactNode; className?: string }) {
  return (
    <h2 id={id} className={`font-display text-[34px] font-semibold leading-[1.05] tracking-[-0.035em] md:text-[52px] ${className}`}>
      {children}
    </h2>
  );
}
