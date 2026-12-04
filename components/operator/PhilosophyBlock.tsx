import EditableText from "@/components/EditableText";
import { AddButton, RemoveButton } from "@/components/ListControls";
import { SectionIntro, SiteContent } from "@/lib/types";

const TONES = ["text-sky", "text-mint", "text-gold", "text-coral"];

export default function PhilosophyBlock({
  intro,
  philosophy,
  isAdmin,
}: {
  intro: SectionIntro;
  philosophy: SiteContent["philosophy"];
  isAdmin: boolean;
}) {
  return (
    <div id="about" className="flex flex-col gap-3 pt-2">
      <div>
        <EditableText
          value={intro.kicker}
          path="philosophyIntro.kicker"
          isAdmin={isAdmin}
          as="span"
          className="font-mono text-xs uppercase text-gold"
        />
        <EditableText
          value={philosophy.quote}
          path="philosophy.quote"
          isAdmin={isAdmin}
          as="h3"
          className="mt-1 max-w-3xl font-display text-xl font-semibold leading-snug text-ink sm:text-2xl"
        />
      </div>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {philosophy.principles.map((p, i) => (
          <div key={i} className="relative flex flex-col gap-1.5 rounded-xl border border-stroke bg-void p-4">
            {isAdmin && <RemoveButton path="philosophy.principles" index={i} />}
            <span className={`font-mono text-xs uppercase ${TONES[i % TONES.length]}`}>
              {String(i + 1).padStart(2, "0")} ·{" "}
              <EditableText value={p.title} path={`philosophy.principles.${i}.title`} isAdmin={isAdmin} as="span" />
            </span>
            <EditableText
              value={p.description}
              path={`philosophy.principles.${i}.description`}
              isAdmin={isAdmin}
              as="p"
              className="text-xs leading-relaxed text-muted"
            />
          </div>
        ))}
      </div>
      {isAdmin && (
        <div>
          <AddButton
            path="philosophy.principles"
            label="Add principle"
            item={{ title: "New principle", description: "What it means in practice." }}
          />
        </div>
      )}
    </div>
  );
}
