import { PendingFallback } from "@/components/fallbacks/pending-fallback";
import { SectionHeading } from "@/components/shared/section-heading.tsx";
import { StoryList } from "@/components/shared/story-list";
import { Suspense } from "react";

export function NewStories() {
  return (
    <section id="new-stories">
      <div className="flex flex-col gap-y-6">
        <SectionHeading
          title="Recently created stories"
          description="Stories that have been posted recently"
        />
        <Suspense fallback={<PendingFallback />}>
          <StoryList type="new" />
        </Suspense>
      </div>
    </section>
  );
}
