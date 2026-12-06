import profile from "@/content/profile.json";
import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { Metrics } from "@/components/Metrics";
import { Experience } from "@/components/Experience";
import { Projects } from "@/components/Projects";
import { Skills } from "@/components/Skills";
import { CvSection } from "@/components/CvSection";
import { Education } from "@/components/Education";
import { Contact } from "@/components/Contact";
import { BackToTop } from "@/components/BackToTop";
import { PointerGlow } from "@/components/PointerGlow";

const initials = `${profile.identity.first_name[0]}${profile.identity.last_name[0]}`.toLowerCase();

export default function Home() {
  return (
    <>
      <Nav initials={initials} />
      <main>
        <Hero />
        <Metrics />
        <Experience />
        <Projects />
        <Skills />
        <CvSection />
        <Education />
        <Contact />
      </main>
      <BackToTop />
      <PointerGlow />
    </>
  );
}
