import type { Project } from "@/lib/constants";
import Tag from "./Tag";

export default function ProjectCard({
  project,
  liveStars,
}: {
  project: Project;
  liveStars?: number | null;
}) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-[140px_1fr] gap-2 sm:gap-6 py-5">
      <div>
        <p className="font-mono text-sm font-medium text-text">
          {project.name}
        </p>
        <div className="mt-1.5">
          <Tag status={project.status} color={project.statusColor} />
        </div>
      </div>
      <div>
        <p className="font-mono text-xs text-text-muted leading-[1.8] whitespace-pre-line">
          {project.description}
        </p>
        <div className="mt-3 flex flex-wrap items-baseline gap-x-5 gap-y-1">
          {project.metrics.map((m, i) => {
            const displayValue =
              m.live && liveStars != null ? String(liveStars) : m.value;
            return (
              <span key={i} className="inline-flex items-baseline gap-1">
                <span className="font-mono text-[15px] font-medium text-text">
                  {displayValue}
                </span>
                <span className="font-mono text-[10px] text-text-faint uppercase tracking-wider">
                  {m.label}
                </span>
              </span>
            );
          })}
        </div>
        <div className="mt-3 flex flex-wrap gap-3">
          {project.links.map((l) => (
            <a
              key={l.label}
              href={l.url}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-[11px] text-text-muted underline decoration-text-ghost underline-offset-3 hover:text-text hover:decoration-text transition-colors"
            >
              {l.label}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
