import { projects } from "@/lib/constants";
import { getGitHubStars } from "@/lib/github";
import ProjectCard from "./ProjectCard";
import SectionHeader from "./SectionHeader";

export default async function Projects() {
  const liveStarsMap: Record<string, number | null> = {};

  for (const project of projects) {
    for (const metric of project.metrics) {
      if (metric.live && metric.source === "github" && metric.repo) {
        liveStarsMap[metric.repo] = await getGitHubStars(metric.repo);
      }
    }
  }

  return (
    <section id="projects" className="max-w-3xl mx-auto px-6 py-10">
      <SectionHeader label="Projects" />
      <div className="divide-y divide-border">
        {projects.map((project) => {
          const repo = project.metrics.find(
            (m) => m.live && m.source === "github"
          )?.repo;
          return (
            <ProjectCard
              key={project.name}
              project={project}
              liveStars={repo ? liveStarsMap[repo] : undefined}
            />
          );
        })}
      </div>
    </section>
  );
}
