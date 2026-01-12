import { PendingFallback } from "@/components/fallbacks/pending-fallback";
import { SectionHeading } from "@/components/shared/section-heading.tsx";
import { StoryList } from "@/components/shared/story-list";
import { Suspense } from "react";

export function JobStories() {
  return (
    <section id="new-stories">
      <div className="flex flex-col gap-y-6">
        <SectionHeading
          title="Job opportunities"
          description="Discover the latest tech job postings"
        />
        <Suspense fallback={<PendingFallback />}>
          <StoryList type="job" />
        </Suspense>
      </div>
    </section>
  );
}
