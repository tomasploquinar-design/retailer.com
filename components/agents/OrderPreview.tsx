import { agents } from "@/content/home";

export function OrderPreview({ compact = false }: { compact?: boolean }) {
  return (
    <div>
      <p className={`font-display font-semibold tracking-tight ${compact ? "text-xl" : "text-2xl"}`}>Thursday order draft</p>
      <ul className="mt-4 divide-y divide-ink/8 rounded-xl bg-paper">
        {agents.ordering.rows.map((row) => (
          <li key={row.item} className="flex items-center justify-between gap-3 px-3 py-2.5 text-sm">
            <span>
              <span className="block font-medium">{row.item}</span>
              <span className="text-ink/55">
                {row.qty} · {row.vendor}
              </span>
            </span>
            <span className="font-semibold tabular-nums">{row.price}</span>
          </li>
        ))}
      </ul>
      <p className="mt-3 text-sm text-ink/55">Ready for approval</p>
    </div>
  );
}
