import type { PortfolioProject } from "@/data/portfolio";
import { canDo } from "@/data/proof";
import { Arrow } from "./Frame";
import ProjectMedia from "./home/ProjectMedia";

/** One client site: a picture, what a customer can do there, and the way in. */
export default function WorkCard({ project, level = "h3" }: { project: PortfolioProject; level?: "h2" | "h3" }) {
  const Title = level;
  const list = canDo[project.key];
  return (
    <article className="p-project" id={`project-${project.key}`}>
      <ProjectMedia project={project} />
      <div className="p-project-meta"><div><Title>{project.name}</Title><p>{project.kind}</p></div><a href={project.url} target="_blank" rel="noreferrer" aria-label={`Visit ${project.name} website`}>Visit site <Arrow diagonal /></a></div>
      {list && <ul className="s-can">{list.map((item) => <li key={item}>{item}</li>)}</ul>}
    </article>
  );
}
