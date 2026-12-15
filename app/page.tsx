import { StoryStage } from "@/components/story/StoryStage";
import { HeroChapter } from "@/components/story/chapters/HeroChapter";
import { AboutChapter } from "@/components/story/chapters/AboutChapter";
import { ExpertiseChapter } from "@/components/story/chapters/ExpertiseChapter";
import { WorkChapter } from "@/components/story/chapters/WorkChapter";
import { ClientsChapter } from "@/components/story/chapters/ClientsChapter";
import { PlayChapter } from "@/components/story/chapters/PlayChapter";
import { ExperienceChapter } from "@/components/story/chapters/ExperienceChapter";
import { ServicesChapter } from "@/components/story/chapters/ServicesChapter";
import { ContactChapter } from "@/components/story/chapters/ContactChapter";
import { OutroChapter } from "@/components/story/chapters/OutroChapter";
import { contact, identity, skillCategories } from "@/lib/content";

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: identity.name,
  jobTitle: identity.role,
  description: identity.positioning,
  email: `mailto:${contact.email}`,
  telephone: contact.phone,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Karachi",
    addressCountry: "PK",
  },
  sameAs: [contact.linkedin],
  knowsAbout: skillCategories.flatMap((category) => category.skills),
  alumniOf: [
    { "@type": "EducationalOrganization", name: "Aptech Learning" },
    { "@type": "EducationalOrganization", name: "Shah Abdul Latif University" },
  ],
};

export default function HomePage() {
  return (
    <>
      <StoryStage />
      <main id="main">
        <HeroChapter />
        <AboutChapter />
        <ExpertiseChapter />
        <WorkChapter />
        <ClientsChapter />
        <PlayChapter />
        <ExperienceChapter />
        <ServicesChapter />
        <ContactChapter />
        <OutroChapter />
      </main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />
    </>
  );
}
