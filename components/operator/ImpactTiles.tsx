"use client";

import { useState } from "react";
import EditableText from "@/components/EditableText";
import TagChip from "@/components/TagChip";
import { AddButton, RemoveButton } from "@/components/ListControls";
import { Milestone, SectionIntro } from "@/lib/types";

const ACCENTS = [
  { text: "text-mint", border: "border-mint" },
  { text: "text-sky", border: "border-sky" },
  { text: "text-coral", border: "border-coral" },
  { text: "text-gold", border: "border-gold" },
];

export default function ImpactTiles({
  intro,
  milestones,
  isAdmin,
}: {
  intro: SectionIntro;
  milestones: Milestone[];
  isAdmin: boolean;
}) {
  const [open, setOpen] = useState<Set<number>>(() => new Set([0]));
  const toggle = (n: number) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(n)) next.delete(n);
      else next.add(n);
      return next;
    });

  return (
    <section id="impact" className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <EditableText
          value={intro.heading ?? ""}
          path="milestonesIntro.heading"
          isAdmin={isAdmin}
          as="h2"
          className="font-display text-2xl font-bold text-ink sm:text-3xl"
        />
        <span className="font-mono text-xs text-muted">Tap a tile for the detail.</span>
      </div>

      <div className="grid grid-cols-1 items-start gap-3 sm:grid-cols-2">
        {milestones.map((m, i) => {
          const a = ACCENTS[i % ACCENTS.length];
          const isOpen = isAdmin || open.has(i);
          const body = (
            <>
              <div className="flex w-full items-center justify-between gap-3">
                <EditableText
                  value={m.value}
                  path={`milestones.${i}.value`}
                  isAdmin={isAdmin}
                  as="span"
                  className={`font-display text-3xl font-extrabold tabular-nums ${a.text}`}
                />
                {!isAdmin && (
                  <span aria-hidden className="font-mono text-base text-muted">
                    {isOpen ? "−" : "+"}
                  </span>
                )}
              </div>
              <EditableText
                value={m.label}
                path={`milestones.${i}.label`}
                isAdmin={isAdmin}
                as="span"
                className="text-sm font-semibold text-ink"
              />
            </>
          );
          return (
            <div
              key={i}
              className={`relative flex flex-col rounded-2xl border bg-panel p-5 transition-colors ${
                isOpen ? a.border : "border-stroke hover:border-mint"
              }`}
            >
              {isAdmin && <RemoveButton path="milestones" index={i} />}
              {isAdmin ? (
                <div className="flex flex-col gap-2">{body}</div>
              ) : (
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`impact-${i}`}
                  onClick={() => toggle(i)}
                  className="flex flex-col gap-2 text-left"
                >
                  {body}
                </button>
              )}
              <div id={`impact-${i}`} className="reveal" data-open={isOpen}>
                <div inert={!isOpen}>
                  <div className="mt-3 border-t border-stroke pt-3">
                    <EditableText
                      value={m.description}
                      path={`milestones.${i}.description`}
                      isAdmin={isAdmin}
                      as="p"
                      className="text-sm leading-relaxed text-muted"
                    />
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {m.tags.map((t, ti) => (
                        <TagChip key={ti} tag={t} path={`milestones.${i}.tags`} index={ti} isAdmin={isAdmin} />
                      ))}
                      {isAdmin && <AddButton path={`milestones.${i}.tags`} label="Tag" item="New tag" />}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {isAdmin && (
        <div>
          <AddButton
            path="milestones"
            label="Add impact tile"
            item={{
              value: "New",
              label: "Tile label",
              description: "What happened and why it mattered.",
              tags: [],
              badge: "",
              context: "",
              verified: "",
              unit: "",
            }}
          />
        </div>
      )}
    </section>
  );
}
