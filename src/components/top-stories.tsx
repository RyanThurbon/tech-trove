import { PendingFallback } from "@/components/fallbacks/pending-fallback";
import { SectionHeading } from "@/components/shared/section-heading.tsx";
import { StoryList } from "@/components/shared/story-list";
import { Suspense } from "react";

export function TopStories() {
  return (
    <section id="top-stories">
      <div className="flex flex-col gap-y-6">
        <SectionHeading
          title="Currently trending stories"
          description="Stories that are currently trending in popularity"
        />
        <Suspense fallback={<PendingFallback />}>
          <StoryList type="top" />
        </Suspense>
      </div>
    </section>
  );
}
