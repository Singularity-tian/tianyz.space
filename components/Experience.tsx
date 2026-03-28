import { experience } from "@/lib/constants";
import ExperienceRow from "./ExperienceRow";
import SectionHeader from "./SectionHeader";

export default function Experience() {
  return (
    <section id="about" className="max-w-3xl mx-auto px-6 py-10">
      <SectionHeader label="Experience" />
      <div className="divide-y divide-border">
        {experience.map((exp) => (
          <ExperienceRow key={exp.title} experience={exp} />
        ))}
      </div>
    </section>
  );
}
