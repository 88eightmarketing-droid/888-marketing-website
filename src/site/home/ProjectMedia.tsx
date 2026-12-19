"use client";

import { useState } from "react";
import Image from "next/image";
import type { PortfolioProject } from "@/data/portfolio";

export default function ProjectMedia({ project }: { project: PortfolioProject }) {
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  const domain = new URL(project.url).hostname.replace(/^www\./, "");
  const poster = <span className="p-project-browser"><span className="p-project-domain">{domain}</span><Image src={project.image} width={1280} height={800} alt={project.alt} sizes="(max-width: 780px) 75vw, 37vw" /></span>;
  if (!project.film || failed) return (
    <a className="p-project-image" style={{ backgroundColor: project.color }} href={project.url} target="_blank" rel="noreferrer" aria-label={`Visit ${project.name} website`}>
      {poster}<span className="p-project-arrow" aria-hidden="true">↗</span>
    </a>
  );
  return (
    <div className={`p-project-image p-project-film${playing ? " is-playing" : ""}`} style={{ backgroundColor: project.color }}>
      {playing ? <div className="p-project-browser"><div className="p-project-domain">{domain}</div><video src={project.film} poster={project.image} autoPlay muted controls playsInline preload="none" aria-label={`${project.name} website walkthrough`} onError={() => { setFailed(true); setPlaying(false); }} onEnded={() => setPlaying(false)} /></div> :
        <button type="button" className="p-project-play" aria-label={`Play ${project.name} website film`} onClick={() => setPlaying(true)}>
          {poster}<span className="p-film-label"><span aria-hidden="true">▶</span> Play website film</span>
        </button>}
      {playing && <button type="button" className="p-film-close" onClick={() => setPlaying(false)} aria-label={`Close ${project.name} website film`}>×</button>}
    </div>
  );
}
