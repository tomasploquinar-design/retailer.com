import { agents } from "@/content/home";

const bars = [10, 18, 28, 16, 34, 22, 40, 18, 30, 14, 24, 36, 20, 12, 26, 16];

export function VoiceCountPreview({ compact = false }: { compact?: boolean }) {
  const c = agents.counting;
  return (
    <div>
      <div className="flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand text-white" aria-hidden="true">
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
            <rect x="9" y="3" width="6" height="11" rx="3" />
            <path d="M6 11a6 6 0 0 0 12 0M12 17v4" />
          </svg>
        </span>
        <div className="flex h-10 flex-1 items-end gap-[3px]" aria-hidden="true">
          {bars.map((h, i) => (
            <span
              key={i}
              className="voice-bar w-full rounded-full bg-brand/70"
              style={{ height: `${h}px`, animationDelay: `${i * 60}ms` }}
            />
          ))}
        </div>
      </div>
      <p className={`mt-4 text-ink/70 ${compact ? "text-sm" : "text-base"}`}>“{c.transcript}”</p>
      <ul className="mt-4 divide-y divide-ink/8 rounded-xl bg-paper">
        {c.counts.map((row) => (
          <li key={row.item} className="flex items-center justify-between px-3 py-2.5 text-sm">
            <span>{row.item}</span>
            <span className="font-semibold tabular-nums">
              {row.qty}
              {row.note ? <span className="ml-2 font-medium text-brand">{row.note}</span> : null}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
