import { agents } from "@/content/home";

type FrameId = (typeof agents.frames)[number]["id"];

export function OrderPreview({
  compact = false,
  frameId = "po",
}: {
  compact?: boolean;
  frameId?: FrameId;
}) {
  const frame = agents.frames.find((f) => f.id === frameId) ?? agents.frames[1];

  return (
    <div>
      <p className={`font-display font-semibold tracking-tight ${compact ? "text-xl" : "text-2xl"}`}>{frame.title}</p>
      <ul className="mt-4 divide-y divide-ink/8 rounded-xl bg-paper">
        {frame.rows.map((row) => (
          <li key={row.item} className="flex items-center justify-between gap-3 px-3 py-2.5 text-sm">
            <span>
              <span className="block font-medium">{row.item}</span>
              <span className="text-ink/55">{row.detail}</span>
            </span>
            {"price" in row && row.price ? (
              <span className="font-semibold tabular-nums">{row.price}</span>
            ) : "note" in row && row.note ? (
              <span className="font-medium text-brand">{row.note}</span>
            ) : null}
          </li>
        ))}
      </ul>
      <p className="mt-3 text-sm text-ink/55">{frame.footer}</p>
    </div>
  );
}
