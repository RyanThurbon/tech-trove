import { PendingFallback } from "@/components/fallbacks/pending-fallback";
import { SectionHeading } from "@/components/shared/section-heading.tsx";
import { StoryList } from "@/components/shared/story-list";
import { Suspense } from "react";

export function ShowStories() {
  return (
    <section id="new-stories">
      <div className="flex flex-col gap-y-6">
        <SectionHeading
          title="Project showcases"
          description="Projects, tools, and creations shared by developers"
        />
        <Suspense fallback={<PendingFallback />}>
          <StoryList type="show" />
        </Suspense>
      </div>
    </section>
  );
}
