import { GraduationCap } from "lucide-react";
import type { EducationRecord } from "@/types/journey";

export function EducationTimeline({ entries }: { entries: EducationRecord[] }) {
  return (
    <ol aria-label="Education timeline" className="space-y-6">
      {entries.map((entry) => (
        <li
          className="flex items-start gap-4 rounded-lg border border-border bg-card p-5 sm:p-7"
          key={entry.id}
        >
          <GraduationCap
            aria-hidden="true"
            className="mt-0.5 size-9 shrink-0 text-primary sm:size-10"
            strokeWidth={2}
          />
          <div className="min-w-0 flex-1 space-y-3">
            <h3 className="font-heading text-lg font-semibold tracking-tight sm:text-xl">
              {entry.institution}
            </h3>
            <p className="text-base sm:text-lg">{entry.degree}</p>
            <ul
              aria-label="Yearly GPA"
              className="grid gap-3 pt-3 text-muted-foreground sm:grid-cols-3"
            >
              {entry.yearlyGpa.map(({ year, studyYear, score }) => (
                <li key={year} className="border-l-2 border-primary/40 pl-3">
                  <span className="block font-mono text-xs">
                    {year} · Year {studyYear}
                  </span>
                  <span className="mt-1 block text-lg font-semibold text-foreground">
                    {score}
                    <span className="text-sm font-normal text-muted-foreground">
                      {" "}
                      / 4.5
                    </span>
                  </span>
                  <span className="text-xs">GPA</span>
                </li>
              ))}
            </ul>
          </div>
        </li>
      ))}
    </ol>
  );
}
