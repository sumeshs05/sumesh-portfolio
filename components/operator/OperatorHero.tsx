import Image from "next/image";
import EditableText from "@/components/EditableText";
import PhotoUploader from "@/components/PhotoUploader";
import DownloadLink from "@/components/DownloadLink";
import { viewClass } from "@/lib/view";
import { SiteContent } from "@/lib/types";

const WORD_COLORS = ["text-sky", "text-coral", "text-gold"];

export default function OperatorHero({ content, isAdmin }: { content: SiteContent; isAdmin: boolean }) {
  const { hero, nav, contact, resumeUrl } = content;
  const words = hero.headline.split(/\s+/).filter(Boolean);

  return (
    <section className="grid grid-cols-1 items-center gap-8 md:grid-cols-12">
      <div className="flex flex-col gap-5 md:col-span-8">
        <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
          <span className={`${viewClass(isAdmin, "mgr")} text-mint`}>// 5-minute deep dive</span>
          <span className={`${viewClass(isAdmin, "rec")} text-mint`}>// 30-second read</span>
          <span className="text-muted">BLR · IST · GLOBAL</span>
        </div>

        <h1 className="font-display text-4xl font-extrabold leading-[1.02] tracking-tight text-ink sm:text-6xl lg:text-7xl">
          <EditableText value={nav.name} path="nav.name" isAdmin={isAdmin} as="span" />
          {!isAdmin && "."}
          <br />
          {isAdmin ? (
            <EditableText value={hero.headline} path="hero.headline" isAdmin as="span" className="text-sky" />
          ) : (
            words.map((w, i) => (
              <span key={i} className={WORD_COLORS[i % WORD_COLORS.length]}>
                {w}{" "}
              </span>
            ))
          )}
        </h1>

        <EditableText
          value={hero.intro}
          path="hero.intro"
          isAdmin={isAdmin}
          as="p"
          className={`${viewClass(isAdmin, "mgr")} max-w-2xl text-base leading-relaxed text-muted sm:text-lg`}
        />
        <EditableText
          value={hero.introRecruiter}
          path="hero.introRecruiter"
          isAdmin={isAdmin}
          as="p"
          className={`${viewClass(isAdmin, "rec")} max-w-2xl text-base leading-relaxed text-muted sm:text-lg`}
        />

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <a href="#work" className="press rounded-full bg-sky px-5 py-2.5 font-display text-sm font-bold text-void hover:opacity-90">
            <EditableText value={hero.ctaPrimaryLabel} path="hero.ctaPrimaryLabel" isAdmin={isAdmin} as="span" />
          </a>
          <DownloadLink
            href={resumeUrl}
            className="press rounded-full border border-stroke bg-panel px-5 py-2.5 font-display text-sm font-bold text-ink hover:border-mint"
          >
            <EditableText value={hero.ctaSecondaryLabel} path="hero.ctaSecondaryLabel" isAdmin={isAdmin} as="span" />
          </DownloadLink>
        </div>
      </div>

      <div className="mx-auto w-full max-w-[250px] md:col-span-4 md:max-w-none">
        <figure className="flex flex-col gap-2.5 rounded-2xl border border-stroke bg-panel p-3">
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-console">
            {hero.photoUrl ? (
              <Image
                src={hero.photoUrl}
                alt="Portrait of Sumesh S"
                fill
                sizes="(min-width: 768px) 320px, 90vw"
                priority
                className="object-cover"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center">
                <span className="flex h-24 w-24 items-center justify-center rounded-full bg-violet font-display text-4xl font-extrabold text-void">
                  S
                </span>
              </div>
            )}
            <EditableText
              value={hero.captionBadge}
              path="hero.captionBadge"
              isAdmin={isAdmin}
              as="span"
              className="absolute left-2.5 top-2.5 rounded-md border border-stroke bg-void/85 px-2.5 py-1 font-mono text-[11px] text-mint"
            />
            {isAdmin && <PhotoUploader hasPhoto={!!hero.photoUrl} />}
          </div>
          <figcaption className="flex items-center justify-between gap-3 px-1">
            <EditableText
              value={hero.captionLine}
              path="hero.captionLine"
              isAdmin={isAdmin}
              as="span"
              className="font-mono text-[11px] leading-snug text-muted"
            />
          </figcaption>
        </figure>
        <p className="sr-only">{contact.location}</p>
      </div>
    </section>
  );
}
