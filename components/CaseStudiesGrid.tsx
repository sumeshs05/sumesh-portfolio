import Link from "next/link";
import EditableText from "@/components/EditableText";
import { AddButton, RemoveButton } from "@/components/ListControls";
import { CaseStudy, SectionIntro } from "@/lib/types";

const COLOR_STYLES: Record<CaseStudy["color"], { bg: string; text: string; border: string }> = {
  violet: { bg: "rgba(167,139,250,0.12)", text: "#c4b5fd", border: "rgba(167,139,250,0.4)" },
  emerald: { bg: "rgba(52,211,153,0.12)", text: "#6ee7b7", border: "rgba(52,211,153,0.4)" },
  amber: { bg: "rgba(245,158,11,0.12)", text: "#fcd34d", border: "rgba(245,158,11,0.4)" },
  sky: { bg: "rgba(56,189,248,0.12)", text: "#7dd3fc", border: "rgba(56,189,248,0.4)" },
};

export default function CaseStudiesGrid({
  intro,
  caseStudies,
  isAdmin,
}: {
  intro: SectionIntro;
  caseStudies: CaseStudy[];
  isAdmin: boolean;
}) {
  return (
    <section id="admin-work" className="mx-auto max-w-[1160px] px-5 pt-12 pb-8 md:px-8 md:pt-16 md:pb-10">
      <EditableText
        value={intro.kicker}
        path="caseStudiesIntro.kicker"
        isAdmin={isAdmin}
        as="p"
        className="mb-4 inline-block rounded-full border border-primary/40 bg-primary/10 px-3.5 py-1.5 text-[12px] font-semibold uppercase tracking-wide text-primary"
      />
      <EditableText
        value={intro.heading ?? ""}
        path="caseStudiesIntro.heading"
        isAdmin={isAdmin}
        as="h2"
        className="max-w-[36ch] text-2xl font-semibold text-text-primary sm:text-3xl"
      />
      <EditableText
        value={intro.description ?? ""}
        path="caseStudiesIntro.description"
        isAdmin={isAdmin}
        as="p"
        className="mt-2 max-w-[60ch] text-sm text-text-muted"
      />

      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        {caseStudies.map((cs, i) => {
          const c = COLOR_STYLES[cs.color];
          return (
            <div
              key={cs.slug}
              className="relative rounded-[20px] border p-6"
              style={{ borderColor: "var(--border-card)", background: "var(--surface-card)" }}
            >
              {isAdmin && <RemoveButton path="caseStudies" index={i} />}
              <div className="flex items-center justify-between gap-3">
                <span
                  className="rounded-full px-3 py-1 text-[12px] font-semibold"
                  style={{ background: c.bg, color: c.text }}
                >
                  <EditableText value={cs.tag} path={`caseStudies.${i}.tag`} isAdmin={isAdmin} as="span" />
                </span>
                <EditableText
                  value={cs.domain}
                  path={`caseStudies.${i}.domain`}
                  isAdmin={isAdmin}
                  as="span"
                  className="text-[12px] text-text-tertiary"
                />
              </div>

              <EditableText
                value={cs.title}
                path={`caseStudies.${i}.title`}
                isAdmin={isAdmin}
                as="h3"
                className="mt-4 text-[1.2rem] font-semibold text-text-primary"
              />
              <EditableText
                value={cs.hook}
                path={`caseStudies.${i}.hook`}
                isAdmin={isAdmin}
                as="p"
                className="mt-2 text-[13.5px] leading-relaxed text-text-muted"
              />

              {cs.stats.length > 0 && (
                <div className="mt-4 flex gap-8 rounded-xl border border-border-card bg-background/40 p-4">
                  {cs.stats.map((s, si) => (
                    <div key={si}>
                      <div className={`text-xl font-bold ${si === 0 ? "text-tertiary" : "text-text-primary"}`}>
                        {s.value}
                      </div>
                      <div className="mt-0.5 text-[12px] text-text-muted">{s.label}</div>
                    </div>
                  ))}
                </div>
              )}

              <Link
                href={`/case-studies/${cs.slug}`}
                className="mt-5 inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-primary hover:underline"
              >
                Read the case study <span aria-hidden>→</span>
              </Link>
            </div>
          );
        })}
      </div>

      {isAdmin && (
        <div className="mt-5">
          <AddButton
            path="caseStudies"
            label="Add case study"
            item={{
              slug: `new-study-${Date.now()}`,
              tag: "New category",
              domain: "New domain",
              documents: [],
              color: "violet",
              title: "New case study",
              hook: "One line on what this explores.",
              stats: [],
              scope: "",
              methods: "",
              output: "",
              note: "Independent, self-directed case study.",
              sections: [],
            }}
          />
        </div>
      )}
    </section>
  );
}
