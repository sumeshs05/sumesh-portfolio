import Image from "next/image";
import EditableText from "@/components/EditableText";
import PhotoUploader from "@/components/PhotoUploader";
import DownloadLink from "@/components/DownloadLink";
import TagChip from "@/components/TagChip";
import { AddButton, RemoveButton } from "@/components/ListControls";
import { SiteContent } from "@/lib/types";

const STAT_COLORS = ["text-text-primary", "text-primary", "text-tertiary"];

export default function Hero({
  hero,
  stats,
  resumeUrl,
  isAdmin,
}: {
  hero: SiteContent["hero"];
  stats: SiteContent["stats"];
  resumeUrl: string;
  isAdmin: boolean;
}) {
  return (
    <header className="mx-auto max-w-[1160px] px-5 pb-8 pt-16 md:px-8 md:pb-10 md:pt-20">
      <div className="grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
        <div>
          <span style={{ "--i": 0 } as React.CSSProperties} className="hero-rise mb-6 inline-flex items-center gap-2 rounded-full border border-border-card bg-surface-card px-3.5 py-1.5 text-[13px] font-medium text-text-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-tertiary" />
            <EditableText
              value={hero.eyebrow}
              path="hero.eyebrow"
              isAdmin={isAdmin}
              as="span"
            />
          </span>

          <EditableText
            value={hero.headline}
            path="hero.headline"
            isAdmin={isAdmin}
            as="h1"
            className="hero-rise text-[2.4rem] font-semibold leading-[1.08] tracking-[-0.03em] text-text-primary sm:text-[3rem] lg:text-[3.4rem] [--i:1]"
          />

          <EditableText
            value={hero.intro}
            path="hero.intro"
            isAdmin={isAdmin}
            as="p"
            className="hero-rise mt-6 max-w-[52ch] text-[1.05rem] leading-relaxed text-text-muted [--i:2]"
          />

          <div className="hero-rise mt-8 flex flex-wrap gap-3 [--i:3]">
            <a
              href="/#work"
              className="press rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-on-primary hover:bg-primary-container"
            >
              <EditableText
                value={hero.ctaPrimaryLabel}
                path="hero.ctaPrimaryLabel"
                isAdmin={isAdmin}
                as="span"
              />
            </a>
            <DownloadLink
              href={resumeUrl}
              className="pill-secondary press rounded-full px-6 py-3.5 text-sm font-semibold"
            >
              <EditableText
                value={hero.ctaSecondaryLabel}
                path="hero.ctaSecondaryLabel"
                isAdmin={isAdmin}
                as="span"
              />
            </DownloadLink>
          </div>

          <ul className="hero-rise mt-10 flex flex-wrap gap-x-8 gap-y-4 border-t border-border-subtle pt-8 [--i:4]">
            {stats.map((s, i) => (
              <li key={i} className="relative list-none">
                {isAdmin && <RemoveButton path="stats" index={i} />}
                <EditableText
                  value={s.value}
                  path={`stats.${i}.value`}
                  isAdmin={isAdmin}
                  as="div"
                  className={`tabular text-2xl font-semibold ${STAT_COLORS[i % STAT_COLORS.length]}`}
                />
                <EditableText
                  value={s.label}
                  path={`stats.${i}.label`}
                  isAdmin={isAdmin}
                  as="div"
                  className="text-[13px] text-text-muted"
                />
              </li>
            ))}
          </ul>
          {isAdmin && (
            <div className="mt-3">
              <AddButton
                path="stats"
                label="Add stat"
                item={{ value: "New", label: "Stat label" }}
              />
            </div>
          )}
        </div>

        <div className="hero-rise [--i:2]">
          <div className="relative mx-auto w-full max-w-[340px]">
            {/* Breathing glow — the photo itself never moves */}
            <div
              className="glow-pulse pointer-events-none absolute -inset-8 -z-20 rounded-full blur-[28px]"
              style={{ background: "radial-gradient(circle, rgba(167,139,250,0.4), transparent 70%)" }}
              aria-hidden
            />
            {/* Outer frame — photo sits inset inside with a visible gap */}
            <div className="relative rounded-[34px] border border-primary/25 bg-surface-container-high/60 p-2.5 shadow-[0_40px_100px_-30px_rgba(0,0,0,0.7)]">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[26px] border border-border-card bg-surface-card">
              {hero.photoUrl ? (
                <Image
                  src={hero.photoUrl}
                  alt="Portrait of Sumesh S"
                  fill
                  sizes="340px"
                  priority
                  className="object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-surface-container-high to-surface">
                  <span
                    className="flex h-28 w-28 items-center justify-center rounded-full text-4xl font-semibold text-on-primary"
                    style={{
                      background:
                        "radial-gradient(circle at 30% 30%, var(--primary), var(--primary-container))",
                    }}
                  >
                    S
                  </span>
                </div>
              )}
              {isAdmin && <PhotoUploader hasPhoto={!!hero.photoUrl} />}

              {/* Caption bar */}
              <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-center justify-between gap-x-3 gap-y-1.5 bg-background/80 px-3.5 py-2.5 backdrop-blur-sm">
                <EditableText
                  /* non-breaking space before each "·" so a line never starts with the dot */
                  value={isAdmin ? hero.captionLine : hero.captionLine.replace(/ · /g, "\u00A0· ")}
                  path="hero.captionLine"
                  isAdmin={isAdmin}
                  as="span"
                  className="min-w-[11rem] flex-1 text-[12px] font-medium text-text-muted"
                />
                <EditableText
                  value={hero.captionBadge}
                  path="hero.captionBadge"
                  isAdmin={isAdmin}
                  as="span"
                  className="shrink-0 whitespace-nowrap rounded-full bg-tertiary/15 px-2 py-0.5 text-[12px] font-semibold text-tertiary"
                />
              </div>
            </div>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap justify-center gap-2">
            {hero.tags.map((t, i) => (
              <TagChip key={i} tag={t} path="hero.tags" index={i} isAdmin={isAdmin} />
            ))}
            {isAdmin && <AddButton path="hero.tags" label="Add tag" item="New tag" />}
          </div>
        </div>
      </div>
    </header>
  );
}
