import Image from "next/image";
import EditableText from "@/components/EditableText";
import DownloadLink from "@/components/DownloadLink";
import ViewSwitcher from "@/components/operator/ViewSwitcher";
import SectionNav from "@/components/operator/SectionNav";
import { SiteContent } from "@/lib/types";

const ITEMS = [
  { label: "Impact", href: "#impact" },
  { label: "Where I operate", href: "#focus", mgr: true },
  { label: "Journey", href: "#journey", mgr: true },
  { label: "Case studies", href: "#work", mgr: true },
  { label: "Customer success", href: "#operate", mgr: true },
  { label: "Launch Dash", href: "#play" },
  { label: "Credentials & toolkit", href: "#credentials" },
  { label: "Contact", href: "#contact" },
];

export default function Sidebar({ content, isAdmin }: { content: SiteContent; isAdmin: boolean }) {
  const { hero, nav, resumeUrl } = content;
  return (
    <aside
      className={`sticky hidden shrink-0 flex-col gap-6 overflow-y-auto border-r border-stroke p-7 lg:flex lg:w-72 ${
        isAdmin ? "top-9 h-[calc(100vh-2.25rem)]" : "top-0 h-screen"
      }`}
    >
      <div className="flex items-center gap-3.5">
        <span className="relative flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-full border border-stroke bg-console font-display text-lg font-extrabold text-sky">
          {hero.photoUrl ? (
            <Image src={hero.photoUrl} alt="" fill sizes="48px" className="object-cover" />
          ) : (
            "S"
          )}
        </span>
        <div className="min-w-0">
          <EditableText value={nav.name} path="nav.name" isAdmin={isAdmin} as="p" className="font-display text-base font-bold text-ink" />
          <EditableText value={nav.subtitle} path="nav.subtitle" isAdmin={isAdmin} as="p" className="text-xs text-muted" />
        </div>
      </div>

      <div className="flex items-center gap-2 font-mono text-xs text-mint">
        <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-mint" />
        <EditableText value={hero.eyebrow} path="hero.eyebrow" isAdmin={isAdmin} as="span" />
      </div>

      {!isAdmin && <ViewSwitcher variant="rail" />}

      <SectionNav items={ITEMS} isAdmin={isAdmin} />

      <DownloadLink
        href={resumeUrl}
        className="press mt-auto rounded-xl bg-mint py-3 text-center font-display text-sm font-bold text-void hover:opacity-90"
      >
        Download résumé ↗
      </DownloadLink>
    </aside>
  );
}
