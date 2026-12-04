import { getContent } from "@/lib/content";
import { isAdmin as checkIsAdmin } from "@/lib/auth";
import AdminBar from "@/components/AdminBar";
import ExperienceTrail from "@/components/ExperienceTrail";
import CaseStudiesGrid from "@/components/CaseStudiesGrid";
import Sidebar from "@/components/operator/Sidebar";
import MobileHeader from "@/components/operator/MobileHeader";
import OperatorHero from "@/components/operator/OperatorHero";
import Snapshot from "@/components/operator/Snapshot";
import ImpactTiles from "@/components/operator/ImpactTiles";
import JourneyStepper from "@/components/operator/JourneyStepper";
import CaseStudyConsole from "@/components/operator/CaseStudyConsole";
import CustomerSuccessCompact from "@/components/operator/CustomerSuccessCompact";
import ProjectsFilter from "@/components/operator/ProjectsFilter";
import FocusAreas from "@/components/operator/FocusAreas";
import PhilosophyBlock from "@/components/operator/PhilosophyBlock";
import LaunchDash from "@/components/operator/LaunchDash";
import Credentials from "@/components/operator/Credentials";
import ContactCard from "@/components/operator/ContactCard";
import SiteFooter from "@/components/operator/SiteFooter";
import { viewClass } from "@/lib/view";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [content, admin] = await Promise.all([getContent(), checkIsAdmin()]);

  const current = content.experience.find((e) => e.current) ?? content.experience[0];
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: content.nav.name,
    url: SITE_URL,
    jobTitle: current?.role,
    worksFor: current
      ? { "@type": "Organization", name: current.company.split(",")[0].trim() }
      : undefined,
    sameAs: [content.contact.linkedin],
  };

  return (
    <div id="top">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      {admin && <AdminBar />}
      <MobileHeader content={content} isAdmin={admin} />

      <div className="mx-auto flex max-w-7xl flex-col lg:flex-row">
        <Sidebar content={content} isAdmin={admin} />

        <main
          id="main"
          className="flex min-w-0 flex-1 flex-col gap-14 px-4 py-8 sm:gap-20 sm:px-8 sm:py-12 lg:px-12"
        >
          <OperatorHero content={content} isAdmin={admin} />
          <Snapshot facts={content.snapshot} isAdmin={admin} />
          <ImpactTiles intro={content.milestonesIntro} milestones={content.milestones} isAdmin={admin} />
          <JourneyStepper intro={content.experienceIntro} experience={content.experience} isAdmin={admin} />
          <CaseStudyConsole intro={content.caseStudiesIntro} caseStudies={content.caseStudies} isAdmin={admin} />

          <section id="operate" className={`${viewClass(admin, "mgr")} flex flex-col gap-6`}>
            <CustomerSuccessCompact cs={content.customerSuccess} isAdmin={admin} />
            <ProjectsFilter intro={content.projectsIntro} projects={content.projects} isAdmin={admin} />
            <FocusAreas intro={content.operatingAreasIntro} areas={content.operatingAreas} isAdmin={admin} />
            <PhilosophyBlock intro={content.philosophyIntro} philosophy={content.philosophy} isAdmin={admin} />
          </section>

          <LaunchDash />
          <Credentials
            certsIntro={content.certificationsIntro}
            certifications={content.certifications}
            skillsIntro={content.skillsIntro}
            skills={content.skills}
            aiSkills={content.aiSkills}
            aiTools={content.aiTools}
            isAdmin={admin}
          />
          <ContactCard contact={content.contact} name={content.nav.name} resumeUrl={content.resumeUrl} isAdmin={admin} />

          {admin && (
            <section className="flex flex-col gap-2 rounded-2xl border border-dashed border-primary/50 p-4">
              <p className="admin-chip text-primary">
                Admin only: full editors for job bullets and case-study cards (visitors never see this block).
              </p>
              <ExperienceTrail intro={content.experienceIntro} experience={content.experience} isAdmin />
              <CaseStudiesGrid intro={content.caseStudiesIntro} caseStudies={content.caseStudies} isAdmin />
            </section>
          )}

          <SiteFooter name={content.nav.name} />
        </main>
      </div>
    </div>
  );
}
