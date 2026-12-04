import EditableText from "@/components/EditableText";
import TagChip from "@/components/TagChip";
import { AddButton, RemoveButton } from "@/components/ListControls";
import { OperatingArea, SectionIntro } from "@/lib/types";

const TONES = ["text-sky", "text-coral", "text-mint", "text-gold"];

export default function FocusAreas({
  intro,
  areas,
  isAdmin,
}: {
  intro: SectionIntro;
  areas: OperatingArea[];
  isAdmin: boolean;
}) {
  return (
    <div id="focus" className="flex flex-col gap-3 pt-2">
      <div>
        <EditableText
          value={intro.kicker}
          path="operatingAreasIntro.kicker"
          isAdmin={isAdmin}
          as="span"
          className="font-mono text-xs uppercase text-sky"
        />
        <EditableText
          value={intro.heading ?? ""}
          path="operatingAreasIntro.heading"
          isAdmin={isAdmin}
          as="h3"
          className="mt-1 font-display text-2xl font-bold text-ink"
        />
        <EditableText
          value={intro.description ?? ""}
          path="operatingAreasIntro.description"
          isAdmin={isAdmin}
          as="p"
          className="mt-1 text-sm text-muted"
        />
      </div>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {areas.map((a, i) => (
          <div key={i} className="relative flex flex-col gap-2 rounded-xl border border-stroke bg-panel p-5">
            {isAdmin && <RemoveButton path="operatingAreas" index={i} />}
            <EditableText
              value={a.title}
              path={`operatingAreas.${i}.title`}
              isAdmin={isAdmin}
              as="span"
              className={`font-display text-base font-bold ${TONES[i % TONES.length]}`}
            />
            <EditableText
              value={a.description}
              path={`operatingAreas.${i}.description`}
              isAdmin={isAdmin}
              as="p"
              className="text-xs leading-relaxed text-muted"
            />
            {isAdmin ? (
              <div className="mt-1 flex flex-wrap gap-1.5">
                {a.tags.map((t, ti) => (
                  <TagChip key={ti} tag={t} path={`operatingAreas.${i}.tags`} index={ti} isAdmin />
                ))}
                <AddButton path={`operatingAreas.${i}.tags`} label="Tag" item="New tag" />
              </div>
            ) : (
              <span className="pt-1 font-mono text-[11px] leading-relaxed text-ink">{a.tags.join(" · ")}</span>
            )}
          </div>
        ))}
      </div>
      {isAdmin && (
        <div>
          <AddButton
            path="operatingAreas"
            label="Add focus area"
            item={{ title: "New focus area", description: "What this means in practice.", tags: [] }}
          />
        </div>
      )}
    </div>
  );
}
