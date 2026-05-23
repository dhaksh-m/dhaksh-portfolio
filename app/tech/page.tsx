import TechHero from "@/sections/tech/TechHero";
import ProjectsRow from "@/sections/tech/ProjectsRow";

import { getGithubProjects } from "@/lib/github";

import FeaturedProject from "@/sections/tech/FeaturedProject";

export default async function TechPage() {

  const projects = await getGithubProjects();

  return (
    <main className="relative overflow-hidden bg-black text-white">

      {/* Background */}
      <div className="absolute inset-0 cinematic-bg" />

      {/* Hero */}
      <TechHero />

      {/* Featured */}
      <FeaturedProject />

      {/* Projects */}
      <ProjectsRow projects={projects} />

    </main>
  );
}