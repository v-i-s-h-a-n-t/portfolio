import { EducationTimeline } from "@/components/shared/education-timeline";
import { SectionHeading } from "@/components/shared/section-heading";
import { education } from "@/data/journey";

export function MyJourney() {
  return (
    <section aria-label="My journey" className="space-y-6">
      <SectionHeading
        eyebrow="03 / My journey"
        title="A foundation in engineering."
      />
      <EducationTimeline entries={education} />
    </section>
  );
}
