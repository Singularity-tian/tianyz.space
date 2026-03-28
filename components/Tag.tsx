import type { ProjectStatus } from "@/lib/constants";

const colorMap = {
  green: "text-accent-green",
  blue: "text-accent-blue",
  gray: "text-text-faint",
};

const dotColorMap = {
  green: "bg-accent-green",
  blue: "bg-accent-blue",
  gray: "bg-text-faint",
};

export default function Tag({
  status,
  color,
}: {
  status: ProjectStatus;
  color: "green" | "blue" | "gray";
}) {
  return (
    <span className={`inline-flex items-center gap-1.5 font-mono text-[10px] ${colorMap[color]}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${dotColorMap[color]}`} />
      {status}
    </span>
  );
}
