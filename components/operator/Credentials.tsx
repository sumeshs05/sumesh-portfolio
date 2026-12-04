import EditableText from "@/components/EditableText";
import { AddButton, RemoveButton } from "@/components/ListControls";
import SkillChip from "@/components/SkillChip";
import { Certification, SectionIntro } from "@/lib/types";

function Group({
  label,
  tone,
  path,
  items,
  addLabel,
  isAdmin,
  first,
}: {
  label: string;
  tone: string;
  path: string;
  items: string[];
  addLabel: string;
  isAdmin: boolean;
  first?: boolean;
}) {
  return (
    <div className={`flex flex-col gap-2.5 ${first ? "" : "border-t border-stroke pt-4"}`}>
      <span className={`font-mono text-xs uppercase ${tone}`}>{label}</span>
      <div className="flex flex-wrap gap-2">
        {items.map((s, i) => (
          <SkillChip key={i} skill={s} index={i} isAdmin={isAdmin} path={path} variant="tool" />
        ))}
        {isAdmin && <AddButton path={path} label={addLabel} item="New item" />}
      </div>
    </div>
  );
}

export default function Credentials({
  certsIntro,
  certifications,
  skillsIntro,
  skills,
  aiSkills,
  aiTools,
  isAdmin,
}: {
  certsIntro: SectionIntro;
  certifications: Certification[];
  skillsIntro: SectionIntro;
  skills: string[];
  aiSkills: string[];
  aiTools: string[];
  isAdmin: boolean;
}) {
  return (
    <section id="credentials" className="flex flex-col gap-6">
      <div className="flex flex-col gap-1">
        <EditableText
          value={certsIntro.kicker}
          path="certificationsIntro.kicker"
          isAdmin={isAdmin}
          as="span"
          className="font-mono text-xs uppercase text-mint"
        />
        <EditableText
          value={certsIntro.heading ?? ""}
          path="certificationsIntro.heading"
          isAdmin={isAdmin}
          as="h2"
          className="font-display text-2xl font-bold text-ink"
        />
      </div>

      <div id="certifications" className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {certifications.map((c, i) => {
          const done = c.meta.trim().toLowerCase().startsWith("completed");
          const newest = c.id === "cert-airtribe";
          return (
            <div
              key={c.id}
              className={`relative flex items-center justify-between gap-3 rounded-xl border bg-panel p-4 ${
                newest ? "border-mint" : "border-stroke"
              }`}
            >
              {isAdmin && <RemoveButton path="certifications" index={i} />}
              <div className="min-w-0">
                <p className="text-sm font-semibold text-ink">
                  <EditableText value={c.title} path={`certifications.${i}.title`} isAdmin={isAdmin} as="span" />
                  <span className="text-muted"> · </span>
                  <EditableText value={c.org} path={`certifications.${i}.org`} isAdmin={isAdmin} as="span" className="font-normal text-muted" />
                </p>
                {isAdmin && (
                  <EditableText
                    value={c.tagline}
                    path={`certifications.${i}.tagline`}
                    isAdmin
                    as="p"
                    className="mt-1 text-xs text-muted"
                  />
                )}
              </div>
              <EditableText
                value={c.meta}
                path={`certifications.${i}.meta`}
                isAdmin={isAdmin}
                as="span"
                className={`shrink-0 text-right font-mono text-xs ${newest ? "text-mint" : done ? "text-muted" : "text-gold"}`}
              />
            </div>
          );
        })}
      </div>
      {isAdmin && (
        <div>
          <AddButton
            path="certifications"
            label="Add credential"
            item={{ id: `cert-${Date.now()}`, title: "New credential", org: "Organization", meta: "Completed", tagline: "" }}
          />
        </div>
      )}

      <div className="flex flex-col gap-6 rounded-2xl border border-stroke bg-console p-6">
        <div>
          <EditableText
            value={skillsIntro.kicker}
            path="skillsIntro.kicker"
            isAdmin={isAdmin}
            as="span"
            className="font-mono text-xs uppercase text-sky"
          />
          <EditableText
            value={skillsIntro.heading ?? ""}
            path="skillsIntro.heading"
            isAdmin={isAdmin}
            as="h3"
            className="mt-1 font-display text-2xl font-bold text-ink"
          />
        </div>
        <Group first label="Core skills" tone="text-mint" path="skills" items={skills} addLabel="Add skill" isAdmin={isAdmin} />
        <Group label="AI & product skills" tone="text-violet" path="aiSkills" items={aiSkills} addLabel="Add AI skill" isAdmin={isAdmin} />
        <Group label="AI tools I use" tone="text-gold" path="aiTools" items={aiTools} addLabel="Add tool" isAdmin={isAdmin} />
      </div>
    </section>
  );
}
