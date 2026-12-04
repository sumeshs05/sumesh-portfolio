import "server-only";
import { Redis } from "@upstash/redis";
import fs from "fs/promises";
import path from "path";
import { SiteContent } from "@/lib/types";
import { seedContent } from "@/content/seed";

const CONTENT_KEY = "sumesh-portfolio:content";
const LOCAL_PATH = path.join(process.cwd(), ".data", "content.json");

const hasUpstash =
  !!process.env.UPSTASH_REDIS_REST_URL && !!process.env.UPSTASH_REDIS_REST_TOKEN;

const redis = hasUpstash ? Redis.fromEnv() : null;

async function readLocal(): Promise<SiteContent> {
  try {
    const raw = await fs.readFile(LOCAL_PATH, "utf-8");
    return JSON.parse(raw) as SiteContent;
  } catch {
    await fs.mkdir(path.dirname(LOCAL_PATH), { recursive: true });
    await fs.writeFile(LOCAL_PATH, JSON.stringify(seedContent, null, 2));
    return seedContent;
  }
}

async function writeLocal(content: SiteContent): Promise<void> {
  await fs.mkdir(path.dirname(LOCAL_PATH), { recursive: true });
  await fs.writeFile(LOCAL_PATH, JSON.stringify(content, null, 2));
}

/** Backfills missing fields onto each item of a list without ever
 * overwriting anything already customized on the item.
 * - Lists whose items have a stable id (idKey) are matched to the seed item
 *   with the same id, so removing/reordering items can never shift content
 *   onto the wrong item.
 * - Lists without ids are matched by position, but only while the list still
 *   has the same number of items as the seed (otherwise position is unreliable
 *   and only the generic fallback is applied). */
function withItemDefaults<T extends object>(
  items: T[] | undefined,
  seedItems: T[],
  fallback: Partial<T>,
  idKey?: keyof T
): T[] {
  const base = items ?? seedItems;
  const sameShape = base.length === seedItems.length;
  return base.map((item, i) => {
    let seedMatch: T | undefined;
    if (idKey) {
      seedMatch = seedItems.find((s) => s[idKey] === item[idKey]);
    } else if (sameShape) {
      seedMatch = seedItems[i];
    }
    return { ...fallback, ...(seedMatch ?? {}), ...item };
  });
}

/** Promotion to General Manager (Sep 2026). Updates the current Swiggy role
 * only while its title still starts with "Sr. Manager", so it never touches
 * a title that has been customised in some other way. */
function applyPromotion<T extends { id: string; role: string }>(item: T): T {
  if (item.id === "exp-swiggy" && /^Sr\.?\s*Manager/i.test(item.role)) {
    return {
      ...item,
      role: item.role.replace(/^Sr\.?\s*Manager/i, "General Manager").replace(/\s{2,}/g, " "),
    };
  }
  return item;
}

/** Case studies added to the seed after the site first went live. They are
 * appended once to existing saved content. Their slugs are then recorded in
 * `seededSlugs`, so deleting one later is respected and never undone. */
const APPENDED_CASE_STUDY_SLUGS = ["irctc-booking-ux", "vitafit-together"];

function caseStudiesWithAppended(content: SiteContent) {
  const existing = content.caseStudies ?? seedContent.caseStudies;
  const handled = new Set(content.seededSlugs ?? []);
  const additions = seedContent.caseStudies.filter(
    (cs) =>
      APPENDED_CASE_STUDY_SLUGS.includes(cs.slug) &&
      !handled.has(cs.slug) &&
      !existing.some((c) => c.slug === cs.slug)
  );
  return [...existing, ...additions];
}

/** One-off update (Dec 2026): Airtribe "AI First — Product Management"
 * certificate earned on 4 Dec 2026, plus the skills taught in the course.
 * - The certificate is switched from "Expected …" to completed only while its
 *   meta still starts with "Expected", so a manual edit is never overwritten.
 * - Skills are appended once; the update id is then recorded in
 *   `appliedUpdates`, so deleting a skill later is respected. */
const UPDATE_AIRTRIBE = "airtribe-2026-12";
const AIRTRIBE_CORE_SKILLS = [
  "Product Strategy & Strategic Thinking",
  "Problem Discovery, Market & User Research",
  "Problem Framing & Prioritization",
  "UX & Design Collaboration",
  "Analytics & Metrics",
  "Product Launch, Growth & Monetization",
  "System Design",
];
const AIRTRIBE_AI_SKILLS = [
  "LLMs, RAGs & AI Foundations",
  "Vibe Coding for PMs",
  "Agentic AI & AI Systems in Production",
];

function applyAirtribeCert<T extends { id: string; meta: string }>(item: T): T {
  if (item.id === "cert-airtribe" && /^\s*expected/i.test(item.meta)) {
    return { ...item, meta: "Completed · 4 Dec 2026" };
  }
  return item;
}

/** If the saved certifications no longer contain the Airtribe card, add it
 * back once (right after "What is Generative AI"). Recorded in
 * `appliedUpdates`, so deleting it afterwards is respected. */
const UPDATE_AIRTRIBE_CARD = "airtribe-cert-card-2026-12";

function ensureAirtribeCard(
  list: SiteContent["certifications"],
  applied: boolean
): SiteContent["certifications"] {
  if (applied || list.some((c) => c.id === "cert-airtribe")) return list;
  const card = seedContent.certifications.find((c) => c.id === "cert-airtribe");
  if (!card) return list;
  const at = list.findIndex((c) => c.id === "cert-genai");
  const out = [...list];
  out.splice(at >= 0 ? at + 1 : 0, 0, card);
  return out;
}

/** One-off update (Dec 2026): the "Operator" redesign. Replaces the old
 * default hero/contact copy with the new, shorter wording, but only while a
 * field still holds the exact old default. Anything customised is untouched.
 * The update id is then recorded in `appliedUpdates`. */
const UPDATE_OPERATOR = "operator-redesign-2026-12";
const OLD_HEADLINE = "Turning ambiguous problems into shipped roadmaps.";
const OLD_INTRO_START = "I'm Sumesh — a General Manager in Product Management";
const OLD_CONTACT_HEADING = "Let's build something worth shipping.";
const OLD_CONTACT_BODY_START = "Open to Senior Product / Program Manager roles";

function applyOperatorCopy(content: SiteContent): Pick<SiteContent, "hero" | "contact"> {
  const hero = { ...seedContent.hero, ...content.hero };
  const contact = { ...seedContent.contact, ...content.contact };
  if ((content.appliedUpdates ?? []).includes(UPDATE_OPERATOR)) return { hero, contact };
  if (hero.headline === OLD_HEADLINE) hero.headline = seedContent.hero.headline;
  if (hero.intro.startsWith(OLD_INTRO_START)) hero.intro = seedContent.hero.intro;
  if (contact.heading === OLD_CONTACT_HEADING) contact.heading = seedContent.contact.heading;
  if (contact.body.startsWith(OLD_CONTACT_BODY_START)) contact.body = seedContent.contact.body;
  return { hero, contact };
}

function appendOnce(
  list: string[],
  additions: string[],
  applied: boolean,
  replace?: [string, string]
): string[] {
  if (applied) return list;
  let out = list;
  if (replace) out = out.map((x) => (x === replace[0] ? replace[1] : x));
  const have = new Set(out.map((x) => x.toLowerCase()));
  return [...out, ...additions.filter((a) => !have.has(a.toLowerCase()))];
}

/**
 * Reads the full site content document.
 * Uses Upstash Redis when configured (production), otherwise falls back
 * to a local JSON file under .data/ for local development.
 */
function withDefaults(content: SiteContent): SiteContent {
  // Backfills any newly-added fields (including newly-added fields *within*
  // an object or list item that already existed) without ever overwriting
  // anything already customized.
  return {
    ...content,
    nav: { ...seedContent.nav, ...content.nav },
    ...applyOperatorCopy(content),
    snapshot: content.snapshot ?? seedContent.snapshot,
    milestonesIntro: { ...seedContent.milestonesIntro, ...content.milestonesIntro },
    milestones: withItemDefaults(content.milestones, seedContent.milestones, {
      tags: [] as string[],
      badge: "",
      context: "",
      verified: "",
      unit: "",
    }),
    operatingAreasIntro: { ...seedContent.operatingAreasIntro, ...content.operatingAreasIntro },
    operatingAreas: withItemDefaults(content.operatingAreas, seedContent.operatingAreas, {
      tags: [] as string[],
    }),
    customerSuccess: {
      ...seedContent.customerSuccess,
      ...content.customerSuccess,
      summary: content.customerSuccess?.summary ?? seedContent.customerSuccess.summary,
      quick: content.customerSuccess?.quick ?? seedContent.customerSuccess.quick,
    },
    philosophyIntro: { ...seedContent.philosophyIntro, ...content.philosophyIntro },
    experienceIntro: { ...seedContent.experienceIntro, ...content.experienceIntro },
    experience: withItemDefaults(
      content.experience,
      seedContent.experience,
      { tags: [] as string[], location: "", summary: "", badge: "", metric: "" },
      "id"
    ).map(applyPromotion),
    projectsIntro: { ...seedContent.projectsIntro, ...content.projectsIntro },
    projects: content.projects ?? seedContent.projects,
    certificationsIntro: { ...seedContent.certificationsIntro, ...content.certificationsIntro },
    certifications: ensureAirtribeCard(
      withItemDefaults(
        content.certifications,
        seedContent.certifications,
        { tagline: "" },
        "id"
      ).map(applyAirtribeCert),
      (content.appliedUpdates ?? []).includes(UPDATE_AIRTRIBE_CARD)
    ),
    caseStudiesIntro: { ...seedContent.caseStudiesIntro, ...content.caseStudiesIntro },
    caseStudies: withItemDefaults(
      caseStudiesWithAppended(content),
      seedContent.caseStudies,
      { domain: "", documents: [], navLabel: "", problem: "", bet: "", result: "" },
      "slug"
    ),
    seededSlugs: Array.from(
      new Set([...(content.seededSlugs ?? []), ...APPENDED_CASE_STUDY_SLUGS])
    ),
    skillsIntro: { ...seedContent.skillsIntro, ...content.skillsIntro },
    skills: appendOnce(
      content.skills ?? seedContent.skills,
      AIRTRIBE_CORE_SKILLS,
      (content.appliedUpdates ?? []).includes(UPDATE_AIRTRIBE),
      ["Effective Communication", "Effective Communication as a PM"]
    ),
    aiSkills: appendOnce(
      content.aiSkills ?? seedContent.aiSkills,
      AIRTRIBE_AI_SKILLS,
      (content.appliedUpdates ?? []).includes(UPDATE_AIRTRIBE)
    ),
    appliedUpdates: Array.from(new Set([...(content.appliedUpdates ?? []), UPDATE_AIRTRIBE, UPDATE_AIRTRIBE_CARD, UPDATE_OPERATOR])),
    aiTools: content.aiTools ?? seedContent.aiTools,
  };
}

export async function getContent(): Promise<SiteContent> {
  if (redis) {
    const existing = await redis.get<SiteContent>(CONTENT_KEY);
    if (existing) return withDefaults(existing);
    await redis.set(CONTENT_KEY, seedContent);
    return seedContent;
  }
  return withDefaults(await readLocal());
}

/** Overwrites the full site content document. */
export async function saveContent(content: SiteContent): Promise<void> {
  if (redis) {
    await redis.set(CONTENT_KEY, content);
    return;
  }
  await writeLocal(content);
}

/** Resets content back to the built-in seed (used by the admin "Reset" action). */
export async function resetContent(): Promise<SiteContent> {
  await saveContent(seedContent);
  return seedContent;
}
