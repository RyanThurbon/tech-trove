import { PendingFallback } from "@/components/fallbacks/pending-fallback";
import { SectionHeading } from "@/components/shared/section-heading.tsx";
import { StoryList } from "@/components/shared/story-list";
import { Suspense } from "react";

export function BestStories() {
  return (
    <section id="new-stories">
      <div className="flex flex-col gap-y-6">
        <SectionHeading
          title="Highly rated stories"
          description="The most upvoted and highly regarded posts"
        />
        <Suspense fallback={<PendingFallback />}>
          <StoryList type="best" />
        </Suspense>
      </div>
    </section>
  );
}
