import { Hero } from "@/components/sections/hero";
import { FeaturedProjects } from "@/components/sections/featured-projects";
import { AiWorkflow } from "@/components/sections/ai-workflow";
import { Capabilities } from "@/components/sections/capabilities";
import { Skills } from "@/components/sections/skills";
import { About } from "@/components/sections/about";
import { OtherProjects } from "@/components/sections/other-projects";
import { Contact } from "@/components/sections/contact";

/**
 * Single-page composition.
 *
 * Section order follows the strongest narrative: who I am in one line
 * (hero), proof (live featured projects), process (AI-assisted workflow),
 * breadth (what I build, skills), personality (about), history (other
 * projects), and the ask (contact).
 *
 * The page is a mix of Server and Client Components — interactivity is
 * scoped inside the sections that need it.
 */
export default function Home() {
  return (
    <>
      <Hero />
      <FeaturedProjects />
      <AiWorkflow />
      <Capabilities />
      <Skills />
      <About />
      <OtherProjects />
      <Contact />
    </>
  );
}
