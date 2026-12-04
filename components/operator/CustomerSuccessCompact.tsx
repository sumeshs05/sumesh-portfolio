import EditableText from "@/components/EditableText";
import CustomerSuccessBlock from "@/components/CustomerSuccessBlock";
import { AddButton, RemoveButton } from "@/components/ListControls";
import { CustomerSuccess } from "@/lib/types";

/** Short version first; the full write-up sits behind a native <details>. */
export default function CustomerSuccessCompact({ cs, isAdmin }: { cs: CustomerSuccess; isAdmin: boolean }) {
  return (
    <div className="flex flex-col gap-4">
      <div className="grid grid-cols-1 items-start gap-6 rounded-2xl border border-violet/40 bg-console p-6 md:grid-cols-12">
        <div className="flex flex-col gap-2 md:col-span-4">
          <span className="font-mono text-xs uppercase text-violet">Customer success</span>
          <EditableText
            value={cs.summary}
            path="customerSuccess.summary"
            isAdmin={isAdmin}
            as="h2"
            className="font-display text-xl font-bold leading-snug text-ink"
          />
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:col-span-8">
          {cs.quick.map((q, i) => (
            <div key={i} className="relative border-t border-stroke pt-3">
              {isAdmin && <RemoveButton path="customerSuccess.quick" index={i} />}
              <EditableText
                value={q.title}
                path={`customerSuccess.quick.${i}.title`}
                isAdmin={isAdmin}
                as="p"
                className="text-xs font-bold text-violet"
              />
              <EditableText
                value={q.description}
                path={`customerSuccess.quick.${i}.description`}
                isAdmin={isAdmin}
                as="p"
                className="mt-1 text-sm leading-relaxed text-muted"
              />
            </div>
          ))}
          {isAdmin && (
            <div>
              <AddButton
                path="customerSuccess.quick"
                label="Add card"
                item={{ title: "New card", description: "One line." }}
              />
            </div>
          )}
        </div>
      </div>

      <details className="group rounded-2xl border border-stroke bg-panel" open={isAdmin || undefined}>
        <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-5 py-3.5 font-mono text-xs text-sky marker:hidden [&::-webkit-details-marker]:hidden">
          <span>The full write-up</span>
          <span aria-hidden className="text-muted group-open:hidden">+</span>
          <span aria-hidden className="hidden text-muted group-open:inline">−</span>
        </summary>
        <div className="px-3 pb-3 sm:px-5 sm:pb-5">
          <CustomerSuccessBlock cs={cs} isAdmin={isAdmin} />
        </div>
      </details>
    </div>
  );
}
