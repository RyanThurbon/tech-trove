import { JobStories } from "@/components/job-stories";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/job-stories/")({
  component: JobStoriesPage,
});

function JobStoriesPage() {
  return <JobStories />;
}
