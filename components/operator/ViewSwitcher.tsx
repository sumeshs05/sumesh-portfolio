"use client";

import { useEffect, useState } from "react";

type View = "recruiter" | "manager";

function apply(view: View) {
  if (view === "recruiter") document.documentElement.setAttribute("data-view", "recruiter");
  else document.documentElement.removeAttribute("data-view");
  try {
    localStorage.setItem("portfolio-view", view);
  } catch {
    /* storage can be blocked; the switch still works for this visit */
  }
}

/** The "View as" switch. `rail` is the stacked sidebar version, `compact` the
 * small segmented control used in the mobile header. */
export default function ViewSwitcher({ variant }: { variant: "rail" | "compact" }) {
  const [view, setView] = useState<View>("manager");

  useEffect(() => {
    setView(document.documentElement.getAttribute("data-view") === "recruiter" ? "recruiter" : "manager");
  }, []);

  const choose = (v: View) => {
    setView(v);
    apply(v);
  };

  if (variant === "compact") {
    return (
      <div
        role="group"
        aria-label="View mode"
        className="inline-flex items-center rounded-lg border border-stroke bg-panel p-0.5"
      >
        {(["recruiter", "manager"] as const).map((v) => (
          <button
            key={v}
            type="button"
            aria-pressed={view === v}
            onClick={() => choose(v)}
            className={`rounded-md px-2.5 py-1.5 font-mono text-[11px] font-semibold transition-colors ${
              view === v ? "border border-mint bg-console text-mint" : "border border-transparent text-muted"
            }`}
          >
            {v === "recruiter" ? "30s" : "5 min"}
          </button>
        ))}
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-2">
      <span className="font-mono text-[11px] uppercase tracking-wider text-muted">View as</span>
      <div role="group" aria-label="View as" className="flex flex-col gap-1.5">
        {(
          [
            ["recruiter", "Recruiter", "30 sec"],
            ["manager", "Hiring manager", "5 min"],
          ] as const
        ).map(([v, label, time]) => (
          <button
            key={v}
            type="button"
            aria-pressed={view === v}
            onClick={() => choose(v)}
            className={`press flex w-full items-center justify-between rounded-xl border px-3.5 py-2.5 text-xs font-semibold ${
              view === v
                ? "border-mint bg-console text-mint"
                : "border-stroke bg-panel text-ink hover:border-mint"
            }`}
          >
            <span>{label}</span>
            <span className={`font-mono text-[11px] ${view === v ? "text-mint" : "text-muted"}`}>{time}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
