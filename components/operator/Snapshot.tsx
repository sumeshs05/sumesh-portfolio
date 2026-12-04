import EditableText from "@/components/EditableText";
import { AddButton, RemoveButton } from "@/components/ListControls";
import { viewClass } from "@/lib/view";
import { SnapshotFact } from "@/lib/types";

/** The 30-second recruiter card: six facts, nothing else. */
export default function Snapshot({ facts, isAdmin }: { facts: SnapshotFact[]; isAdmin: boolean }) {
  return (
    <section id="snapshot" className={`${viewClass(isAdmin, "rec")} flex flex-col gap-4`}>
      <h2 className="font-display text-2xl font-bold text-ink">Snapshot</h2>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {facts.map((f, i) => (
          <div key={i} className="relative flex flex-col gap-1 rounded-xl border border-stroke bg-panel p-4">
            {isAdmin && <RemoveButton path="snapshot" index={i} />}
            <EditableText
              value={f.label}
              path={`snapshot.${i}.label`}
              isAdmin={isAdmin}
              as="span"
              className="font-mono text-[11px] uppercase text-muted"
            />
            <EditableText
              value={f.value}
              path={`snapshot.${i}.value`}
              isAdmin={isAdmin}
              as="p"
              className={`text-sm font-semibold tabular-nums ${f.label.toLowerCase() === "proof" ? "text-mint" : "text-ink"}`}
            />
          </div>
        ))}
      </div>
      {isAdmin && (
        <div>
          <AddButton path="snapshot" label="Add fact" item={{ label: "Label", value: "Value" }} />
        </div>
      )}
    </section>
  );
}
