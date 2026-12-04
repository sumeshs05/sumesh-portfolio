"use client";

import { useEffect, useState } from "react";

type Item = { label: string; href: string; mgr?: boolean };

/** Sidebar section list with a scroll-spy: the section in view is lit. */
export default function SectionNav({ items, isAdmin }: { items: Item[]; isAdmin: boolean }) {
  const [active, setActive] = useState<string>("");

  useEffect(() => {
    const ids = items.map((i) => i.href.replace("#", ""));
    const els = ids.map((id) => document.getElementById(id)).filter((e): e is HTMLElement => !!e);
    if (!("IntersectionObserver" in window) || els.length === 0) return;
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-20% 0px -65% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [items]);

  return (
    <nav aria-label="Sections" className="flex flex-col gap-1 text-sm">
      {items.map((i) => {
        const on = active === i.href.replace("#", "");
        return (
          <a
            key={i.href}
            href={i.href}
            aria-current={on ? "true" : undefined}
            className={`rounded-lg px-3 py-2 transition-colors hover:bg-panel hover:text-ink ${
              on ? "bg-panel text-ink" : "text-muted"
            } ${i.mgr && !isAdmin ? "mgr-only" : ""}`}
          >
            {on && <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-mint align-middle" />}
            {i.label}
          </a>
        );
      })}
    </nav>
  );
}
