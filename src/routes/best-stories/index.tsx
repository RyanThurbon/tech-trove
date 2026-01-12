import { BestStories } from "@/components/best-stories";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/best-stories/")({
  component: BestStoriesPage,
});

function BestStoriesPage() {
  return <BestStories />;
}
