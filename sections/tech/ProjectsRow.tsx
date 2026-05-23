import { GithubProject } from "@/types/github";
import ProjectCard from "@/components/tech/ProjectCard";
import Container from "@/components/layout/Container";

interface Props {
  projects: GithubProject[];
}

export default function ProjectsRow({
  projects,
}: Props) {
  return (
   <section className="relative z-10 pb-40">

      <div className="max-w-[1600px] mx-auto"> </div>
     <Container>
      {/* Heading */}
      <div className="mb-16">

        <h2 className="
          text-5xl
          md:text-6xl
          font-black
          text-white
        ">
          DEVELOPED
          <span className="text-red-600">
            {" "}PROJECTS
          </span>
        </h2>

      </div>

      {/* GRID */}
      <div className="
        grid
        grid-cols-1
        md:grid-cols-2
        xl:grid-cols-3
        gap-10
      ">
        {projects.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
          />
        ))}
      </div>
       </Container>
    </section>
  );
}