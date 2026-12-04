"use client";

import { useState } from "react";
import EditableText from "@/components/EditableText";
import { AddButton, RemoveButton } from "@/components/ListControls";
import { Project, SectionIntro } from "@/lib/types";

const TONES = ["text-mint", "text-sky", "text-gold", "text-coral", "text-violet"];

export default function ProjectsFilter({
  intro,
  projects,
  isAdmin,
}: {
  intro: SectionIntro;
  projects: Project[];
  isAdmin: boolean;
}) {
  const categories = Array.from(new Set(projects.map((p) => p.category)));
  const [cat, setCat] = useState<string>("all");
  const active = cat === "all" || categories.includes(cat) ? cat : "all";
  const shown = projects.map((p, i) => ({ p, i })).filter(({ p }) => isAdmin || active === "all" || p.category === active);
  const short = (c: string) => c.split(/\s*&\s*/)[0];

  return (
    <div id="projects" className="flex flex-col gap-4 pt-2">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div className="max-w-xl">
          <EditableText
            value={intro.kicker}
            path="projectsIntro.kicker"
            isAdmin={isAdmin}
            as="span"
            className="font-mono text-xs uppercase text-mint"
          />
          <EditableText
            value={intro.heading ?? ""}
            path="projectsIntro.heading"
            isAdmin={isAdmin}
            as="h3"
            className="mt-1 font-display text-2xl font-bold text-ink"
          />
          <EditableText
            value={intro.description ?? ""}
            path="projectsIntro.description"
            isAdmin={isAdmin}
            as="p"
            className="mt-1 text-sm text-muted"
          />
        </div>
        {!isAdmin && (
          <div role="group" aria-label="Filter Swiggy projects" className="flex flex-wrap gap-1.5">
            {[["all", `All (${projects.length})`], ...categories.map((c) => [c, short(c)])].map(([key, label]) => (
              <button
                key={key}
                type="button"
                aria-pressed={active === key}
                onClick={() => setCat(key)}
                className={`rounded-lg border px-3 py-1.5 font-mono text-xs ${
                  active === key
                    ? "border-mint bg-console font-semibold text-mint"
                    : "border-stroke bg-panel text-muted hover:text-ink"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
        {shown.map(({ p, i }) => (
          <div key={i} className="relative flex flex-col gap-1.5 rounded-xl border border-stroke bg-panel p-5">
            {isAdmin && <RemoveButton path="projects" index={i} />}
            <EditableText
              value={p.category}
              path={`projects.${i}.category`}
              isAdmin={isAdmin}
              as="span"
              className={`font-mono text-[11px] uppercase ${TONES[categories.indexOf(p.category) % TONES.length] ?? "text-mint"}`}
            />
            <EditableText
              value={p.title}
              path={`projects.${i}.title`}
              isAdmin={isAdmin}
              as="h4"
              className="font-display text-base font-bold text-ink"
            />
            <EditableText
              value={p.description}
              path={`projects.${i}.description`}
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
            path="projects"
            label="Add project"
            item={{ title: "New project", description: "What you ran and how it was measured.", category: categories[0] ?? "Category" }}
          />
        </div>
      )}
    </div>
  );
}
