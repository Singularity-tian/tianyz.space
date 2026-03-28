import type { Experience } from "@/lib/constants";

export default function ExperienceRow({
  experience,
}: {
  experience: Experience;
}) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-[140px_1fr] gap-1 sm:gap-6 py-4">
      <span className="font-mono text-xs text-text-faint pt-0.5">
        {experience.period}
      </span>
      <div>
        <p className="font-mono text-[13px] font-medium text-text">
          {experience.title}
        </p>
        <p className="mt-1 font-mono text-xs text-text-muted leading-[1.8]">
          {experience.description}
        </p>
      </div>
    </div>
  );
}
