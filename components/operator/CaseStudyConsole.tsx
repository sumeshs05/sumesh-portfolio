"use client";

import { useState } from "react";
import Link from "next/link";
import EditableText from "@/components/EditableText";
import { viewClass } from "@/lib/view";
import { CaseStudy, SectionIntro } from "@/lib/types";

const pad = (n: number) => String(n).padStart(2, "0");

/** One case study at a time, picked from a row of "cartridges". */
export default function CaseStudyConsole({
  intro,
  caseStudies,
  isAdmin,
}: {
  intro: SectionIntro;
  caseStudies: CaseStudy[];
  isAdmin: boolean;
}) {
  const [idx, setIdx] = useState(0);
  const total = caseStudies.length;
  const i = Math.min(idx, Math.max(total - 1, 0));
  const c = caseStudies[i];
  if (!c) return null;
  const path = `caseStudies.${i}`;

  return (
    <section id="work" className={`${viewClass(isAdmin, "mgr")} flex flex-col gap-6`}>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-2xl">
          <span className="font-mono text-xs uppercase text-coral">
            {total} cartridges · click to swap
          </span>
          <EditableText
            value={intro.kicker}
            path="caseStudiesIntro.kicker"
            isAdmin={isAdmin}
            as="h2"
            className="mt-1 font-display text-xl font-bold text-ink sm:text-2xl"
          />
          <EditableText
            value={intro.heading ?? ""}
            path="caseStudiesIntro.heading"
            isAdmin={isAdmin}
            as="p"
            className="mt-1.5 text-sm leading-relaxed text-muted"
          />
        </div>
        <span aria-live="polite" className="font-mono text-sm tabular-nums text-coral">
          {pad(i + 1)} / {pad(total)}
        </span>
      </div>

      <div className="grid grid-cols-1 items-center gap-6 rounded-2xl border-2 border-stroke bg-panel p-5 sm:rounded-3xl sm:p-8 md:grid-cols-12">
        <div className="flex flex-col gap-3 md:col-span-5">
          <div className="flex flex-wrap gap-2">
            <EditableText
              value={c.tag}
              path={`${path}.tag`}
              isAdmin={isAdmin}
              as="span"
              className="rounded border border-stroke bg-console px-2.5 py-1 font-mono text-xs text-sky"
            />
            <EditableText
              value={c.domain}
              path={`${path}.domain`}
              isAdmin={isAdmin}
              as="span"
              className="rounded border border-stroke bg-console px-2.5 py-1 font-mono text-xs text-gold"
            />
          </div>
          <EditableText
            value={c.title}
            path={`${path}.title`}
            isAdmin={isAdmin}
            as="h3"
            className="font-display text-2xl font-bold text-ink"
          />
          <EditableText
            value={c.hook}
            path={`${path}.hook`}
            isAdmin={isAdmin}
            as="p"
            className="text-sm leading-relaxed text-muted sm:text-base"
          />
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <EditableText
              value={c.result}
              path={`${path}.result`}
              isAdmin={isAdmin}
              as="span"
              className="inline-flex items-center rounded-lg bg-coral px-3.5 py-1.5 font-mono text-xs font-bold uppercase text-void"
            />
            <Link href={`/case-studies/${c.slug}`} className="font-mono text-xs text-sky hover:underline">
              Read the case study ↗
            </Link>
          </div>
        </div>

        <div className="flex flex-col gap-4 rounded-2xl border-2 border-console bg-void p-5 md:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-x-3 border-b border-stroke pb-2.5">
            <span className="font-mono text-xs text-mint">NOW PLAYING · CASE STUDY</span>
            <span className="font-mono text-xs text-muted">CARTRIDGE #{pad(i + 1)}</span>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-stroke bg-panel p-4">
              <span className="font-mono text-[11px] uppercase text-muted">The bottleneck</span>
              <EditableText
                value={c.problem}
                path={`${path}.problem`}
                isAdmin={isAdmin}
                as="p"
                className="mt-1 text-sm leading-relaxed text-ink"
              />
            </div>
            <div className="rounded-xl border border-stroke bg-panel p-4">
              <span className="font-mono text-[11px] uppercase text-muted">The bet</span>
              <EditableText
                value={c.bet}
                path={`${path}.bet`}
                isAdmin={isAdmin}
                as="p"
                className="mt-1 text-sm leading-relaxed text-ink"
              />
            </div>
          </div>
        </div>
      </div>

      <div role="group" aria-label="Choose a case study" className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6">
        {caseStudies.map((x, n) => {
          const on = n === i;
          return (
            <button
              key={x.slug}
              type="button"
              aria-pressed={on}
              onClick={() => setIdx(n)}
              className={`press flex flex-col gap-0.5 rounded-xl p-3 text-left ${
                on ? "border-2 border-coral bg-console" : "border border-stroke bg-panel hover:border-sky"
              }`}
            >
              <span className={`font-mono text-xs font-bold ${on ? "text-coral" : "text-muted"}`}>{pad(n + 1)}</span>
              <span className="font-display text-sm font-bold text-ink">{x.navLabel || x.title}</span>
            </button>
          );
        })}
      </div>

      {isAdmin && (
        <p className="admin-chip text-primary">
          Picker label for this cartridge:{" "}
          <EditableText
            value={c.navLabel}
            path={`${path}.navLabel`}
            isAdmin
            as="span"
            className="rounded border border-stroke bg-console px-2 py-0.5 text-ink"
          />
        </p>
      )}
    </section>
  );
}
