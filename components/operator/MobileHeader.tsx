import EditableText from "@/components/EditableText";
import MobileMenu from "@/components/MobileMenu";
import ViewSwitcher from "@/components/operator/ViewSwitcher";
import { NAV_LINKS } from "@/lib/navLinks";
import { SiteContent } from "@/lib/types";

/** Sticky header for phones and tablets (the side rail takes over at lg). */
export default function MobileHeader({ content, isAdmin }: { content: SiteContent; isAdmin: boolean }) {
  return (
    <header
      className={`sticky z-40 flex items-center justify-between gap-2 border-b border-stroke bg-void/95 px-4 py-2.5 backdrop-blur lg:hidden ${
        isAdmin ? "top-9" : "top-0"
      }`}
    >
      <div className="flex min-w-0 items-center gap-2.5">
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-violet font-display text-sm font-extrabold text-void">
          S
        </span>
        <div className="min-w-0 leading-none">
          <EditableText value={content.nav.name} path="nav.name" isAdmin={isAdmin} as="p" className="font-display text-sm font-bold text-ink" />
          <span className="mt-1 hidden max-w-[11rem] items-center gap-1.5 truncate font-mono text-[11px] text-mint min-[420px]:flex">
            <span aria-hidden className="h-1.5 w-1.5 shrink-0 rounded-full bg-mint" />
            <span className="truncate">{content.hero.eyebrow}</span>
          </span>
        </div>
      </div>
      <div className="flex items-center gap-2">
        {!isAdmin && <ViewSwitcher variant="compact" />}
        <MobileMenu links={NAV_LINKS} resumeUrl={content.resumeUrl} className="" />
      </div>
    </header>
  );
}
