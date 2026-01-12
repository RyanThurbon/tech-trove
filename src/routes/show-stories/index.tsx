import { ShowStories } from "@/components/show-stories";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/show-stories/")({
  component: ShowStoriesPage,
});

function ShowStoriesPage() {
  return <ShowStories />;
}
