"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import EditableText from "@/components/EditableText";
import TagChip from "@/components/TagChip";
import { AddButton, RemoveButton } from "@/components/ListControls";
import { viewClass } from "@/lib/view";
import { ExperienceItem, SectionIntro } from "@/lib/types";

const pad = (n: number) => String(n).padStart(2, "0");

export default function JourneyStepper({
  intro,
  experience,
  isAdmin,
}: {
  intro: SectionIntro;
  experience: ExperienceItem[];
  isAdmin: boolean;
}) {
  const [idx, setIdx] = useState(0);
  const [more, setMore] = useState(false);
  const total = experience.length;
  const i = Math.min(idx, Math.max(total - 1, 0));
  const e = experience[i];
  const go = (n: number) => {
    setIdx((n + total) % total);
    setMore(false);
  };
  if (!e) return null;
  const path = `experience.${i}`;
  const hasMore = e.bullets.length > 0 || e.tags.length > 0;

  return (
    <section
      id="journey"
      className={`${viewClass(isAdmin, "mgr")} flex flex-col gap-5`}
      onKeyDown={(ev) => {
        if (isAdmin || (ev.target as HTMLElement).isContentEditable) return;
        if (ev.key === "ArrowRight") go(i + 1);
        if (ev.key === "ArrowLeft") go(i - 1);
      }}
    >
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <EditableText
            value={intro.kicker}
            path="experienceIntro.kicker"
            isAdmin={isAdmin}
            as="span"
            className="font-mono text-xs uppercase text-sky"
          />
          <EditableText
            value={intro.heading ?? ""}
            path="experienceIntro.heading"
            isAdmin={isAdmin}
            as="h2"
            className="mt-1 font-display text-2xl font-bold text-ink sm:text-3xl"
          />
        </div>
        <div className="flex items-center gap-2.5">
          <span aria-live="polite" className="font-mono text-xs tabular-nums text-gold sm:text-sm">
            {pad(i + 1)} / {pad(total)}
          </span>
          <button
            type="button"
            aria-label="Previous stop"
            onClick={() => go(i - 1)}
            className="press flex h-10 w-10 items-center justify-center rounded-full border border-stroke bg-panel hover:border-sky"
          >
            <ArrowLeft size={16} />
          </button>
          <button
            type="button"
            aria-label="Next stop"
            onClick={() => go(i + 1)}
            className="press flex h-10 w-10 items-center justify-center rounded-full border border-stroke bg-panel hover:border-sky"
          >
            <ArrowRight size={16} />
          </button>
        </div>
      </div>

      <div className="relative rounded-2xl border border-stroke bg-panel p-6 sm:p-8">
        {isAdmin && <RemoveButton path="experience" index={i} />}
        <div className="grid grid-cols-1 items-start gap-6 md:grid-cols-12">
        <div className="flex flex-col gap-3 md:col-span-7">
          <div className="flex flex-wrap items-center gap-2.5">
            <EditableText
              value={e.period}
              path={`${path}.period`}
              isAdmin={isAdmin}
              as="span"
              className="rounded bg-sky px-2.5 py-1 font-mono text-xs font-bold uppercase tabular-nums text-void"
            />
            <EditableText
              value={e.company}
              path={`${path}.company`}
              isAdmin={isAdmin}
              as="span"
              className="font-mono text-xs uppercase text-muted"
            />
          </div>
          <EditableText
            value={e.role}
            path={`${path}.role`}
            isAdmin={isAdmin}
            as="h3"
            className="font-display text-xl font-bold text-ink sm:text-2xl"
          />
          <EditableText
            value={e.summary}
            path={`${path}.summary`}
            isAdmin={isAdmin}
            as="p"
            className="text-sm leading-relaxed text-muted sm:text-base"
          />
          {hasMore && !isAdmin && (
            <button
              type="button"
              aria-expanded={more}
              aria-controls="journey-more"
              onClick={() => setMore((m) => !m)}
              className="w-fit font-mono text-xs text-sky hover:underline"
            >
              {more ? "Hide detail −" : "More detail +"}
            </button>
          )}
        </div>

        <div className="flex flex-col justify-between gap-3 rounded-xl border border-stroke bg-console p-5 md:col-span-5">
          <div className="flex items-center justify-between gap-3">
            <span className="font-mono text-xs text-muted">CORE UNLOCK</span>
            <EditableText
              value={e.badge}
              path={`${path}.badge`}
              isAdmin={isAdmin}
              as="span"
              className="font-mono text-xs text-gold"
            />
          </div>
          <EditableText
            value={e.metric}
            path={`${path}.metric`}
            isAdmin={isAdmin}
            as="p"
            className="font-display text-xl font-bold tabular-nums text-ink sm:text-2xl"
          />
          <div className="flex gap-1 pt-1" role="group" aria-label="Choose a stop">
            {experience.map((x, n) => (
              <button
                key={x.id}
                type="button"
                aria-label={`${x.tag || x.company}, ${x.period}`}
                aria-current={n === i}
                title={`${x.tag || x.company} · ${x.period}`}
                onClick={() => go(n)}
                className="group flex h-5 flex-1 items-center"
              >
                <span
                  className={`h-1.5 w-full rounded-full transition-colors ${
                    n === i ? "bg-sky" : "bg-stroke group-hover:bg-muted"
                  }`}
                />
              </button>
            ))}
          </div>
        </div>

        </div>

        {hasMore && (
          <div id="journey-more" className="reveal" data-open={isAdmin || more}>
            <div inert={!isAdmin && !more}>
              <div className="mt-6 border-t border-stroke pt-4">
                <ul className="list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-muted marker:text-sky">
                  {e.bullets.map((b, bi) => (
                    <li key={bi}>{b}</li>
                  ))}
                </ul>
                {e.tags.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {e.tags.map((t, ti) => (
                      <TagChip key={ti} tag={t} path={`${path}.tags`} index={ti} isAdmin={isAdmin} />
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>

      {isAdmin && (
        <div>
          <AddButton
            path="experience"
            label="Add stop"
            item={{
              id: `exp-${Date.now()}`,
              role: "New role",
              company: "Company",
              tag: "Company",
              period: "Year – Year",
              current: false,
              bullets: [],
              tags: [],
              location: "",
              summary: "One line on what you did.",
              badge: "KEYWORD",
              metric: "One proof point",
            }}
          />
        </div>
      )}
    </section>
  );
}
