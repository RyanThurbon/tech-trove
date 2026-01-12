import { NewStories } from "@/components/new-stories";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/new-stories/")({
  component: NewStoriesPage,
});

function NewStoriesPage() {
  return <NewStories />;
}
