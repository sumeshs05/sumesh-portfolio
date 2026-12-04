import EditableText from "@/components/EditableText";
import DownloadLink from "@/components/DownloadLink";
import ResumeUploader from "@/components/ResumeUploader";
import { SiteContent } from "@/lib/types";

const TONES = [
  { text: "text-gold", bar: "bg-gold" },
  { text: "text-coral", bar: "bg-coral" },
  { text: "text-mint", bar: "bg-mint" },
];

export default function ContactCard({
  contact,
  name,
  resumeUrl,
  isAdmin,
}: {
  contact: SiteContent["contact"];
  name: string;
  resumeUrl: string;
  isAdmin: boolean;
}) {
  return (
    <section
      id="contact"
      className="grid grid-cols-1 items-center gap-6 rounded-2xl border border-stroke bg-panel p-6 sm:rounded-3xl sm:p-8 md:grid-cols-12"
    >
      <div className="flex flex-col gap-3 md:col-span-6">
        <EditableText
          value={contact.heading}
          path="contact.heading"
          isAdmin={isAdmin}
          as="h2"
          className="font-display text-3xl font-extrabold text-ink sm:text-4xl"
        />
        <EditableText
          value={contact.body}
          path="contact.body"
          isAdmin={isAdmin}
          as="p"
          className="text-sm leading-relaxed text-muted sm:text-base"
        />
        <div className="flex flex-wrap gap-2.5 pt-1">
          <a
            href={`mailto:${contact.email}`}
            className="press rounded-full bg-mint px-5 py-2.5 font-display text-sm font-bold text-void hover:opacity-90"
          >
            Say hi
          </a>
          <a
            href={contact.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="press rounded-full border border-stroke bg-console px-5 py-2.5 font-display text-sm font-bold text-ink hover:border-sky"
          >
            LinkedIn ↗
          </a>
          <DownloadLink
            href={resumeUrl}
            className="press rounded-full border border-stroke bg-console px-5 py-2.5 font-display text-sm font-bold text-ink hover:border-mint"
          >
            Résumé ↗
          </DownloadLink>
          {isAdmin && <ResumeUploader />}
        </div>
        <div className="flex items-center gap-2 pt-1 font-mono text-xs text-muted">
          <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-mint" />
          <EditableText value={contact.location} path="contact.location" isAdmin={isAdmin} as="span" />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:col-span-6">
        <div className="flex flex-col justify-between gap-2 rounded-2xl border border-stroke bg-void p-4">
          <span className="font-mono text-xs text-sky">P1 · YOU?</span>
          <EditableText
            value={contact.playerOne}
            path="contact.playerOne"
            isAdmin={isAdmin}
            as="p"
            className="font-display text-base font-bold text-ink"
          />
          <a href={`mailto:${contact.email}`} className="font-mono text-[11px] text-muted hover:text-mint">
            PRESS START →
          </a>
        </div>
        <div className="flex flex-col gap-2.5 rounded-2xl border border-coral bg-console p-4">
          <span className="font-mono text-xs uppercase text-coral">P2 · {name}</span>
          <div className="flex flex-col gap-2 font-mono text-xs">
            {contact.playerTwo.map((r, i) => {
              const t = TONES[i % TONES.length];
              return (
                <div key={i}>
                  <div className="mb-1.5 flex flex-col gap-0.5">
                    <EditableText value={r.label} path={`contact.playerTwo.${i}.label`} isAdmin={isAdmin} as="span" className="text-[11px] uppercase text-muted" />
                    <EditableText value={r.value} path={`contact.playerTwo.${i}.value`} isAdmin={isAdmin} as="span" className={t.text} />
                  </div>
                  <div aria-hidden className="h-1.5 rounded-full bg-void">
                    <div className={`h-1.5 w-full rounded-full ${t.bar}`} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
