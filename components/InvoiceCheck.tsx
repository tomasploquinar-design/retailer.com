import { invoices } from "@/content/home";
import { Eyebrow, H2, Section } from "@/components/ui/Section";

export function InvoiceCheck() {
  return (
    <Section id="invoices" tone="paper" labelledBy="invoices-title">
      <div className="max-w-2xl">
        <Eyebrow>{invoices.eyebrow}</Eyebrow>
        <H2 id="invoices-title">{invoices.title}</H2>
        <p className="mt-4 text-lg text-ink/75">{invoices.sub}</p>
      </div>

      <div className="mt-10 overflow-hidden rounded-2xl border border-ink/10 bg-white shadow-soft">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] text-left text-sm">
            <caption className="sr-only">Sample invoice check showing shorts, price mismatches, and damages</caption>
            <thead className="bg-cream text-xs uppercase tracking-wider text-ink/65">
              <tr>
                <th scope="col" className="px-4 py-3 font-semibold">
                  Item
                </th>
                <th scope="col" className="px-4 py-3 font-semibold">
                  Ordered
                </th>
                <th scope="col" className="px-4 py-3 font-semibold">
                  Received
                </th>
                <th scope="col" className="px-4 py-3 font-semibold">
                  Issue
                </th>
                <th scope="col" className="px-4 py-3 text-right font-semibold">
                  Credit
                </th>
              </tr>
            </thead>
            <tbody>
              {invoices.rows.map((row) => (
                <tr key={row.item} className="border-t border-ink/10">
                  <th scope="row" className="px-4 py-3 font-medium">
                    {row.item}
                  </th>
                  <td className="px-4 py-3">{row.ordered}</td>
                  <td className="px-4 py-3">{row.received}</td>
                  <td className="px-4 py-3">{row.issue}</td>
                  <td className="px-4 py-3 text-right font-semibold tabular-nums">{row.credit}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="flex flex-col gap-2 border-t border-ink/10 bg-cream px-4 py-3 text-sm sm:flex-row sm:items-center sm:justify-between">
          <p className="text-ink/70">{invoices.note}</p>
          <p className="font-semibold">Draft credit {invoices.total}</p>
        </div>
      </div>
    </Section>
  );
}
