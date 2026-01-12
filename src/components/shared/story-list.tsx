import { NoPostsFallback } from "@/components/fallbacks/no-posts-fallback";
import PaginationNavigation from "@/components/shared/pagination.tsx";
import { StoryCard } from "@/components/shared/story-card";
import { Card, CardContent } from "@/components/ui/card";
import { useStoryDetails } from "@/hooks/use-story-details.ts";
import { StoryParams } from "@/queries/story-factory";
import { useRouterState } from "@tanstack/react-router";

type StoryListProps = {
  type: StoryParams["type"];
};

export function StoryList(props: StoryListProps) {
  const { type } = props;

  const location = useRouterState({
    select: (state) => state.location,
  });

  const currentSearch = location.search;

  const { data: stories, error } = useStoryDetails({
    type,
    page: currentSearch?.page ?? 1,
    perPage: currentSearch?.perPage ?? 3,
  });

  if (error) {
    return (
      <Card>
        <CardContent>{error.message}</CardContent>
      </Card>
    );
  }

  const maxPages = Math.ceil(stories.count / (currentSearch?.perPage ?? 3));

  if (stories.successfullStories.length === 0) {
    return <NoPostsFallback />;
  }

  return (
    <div className="flex flex-col gap-y-4">
      {stories.successfullStories.map((story) => (
        <StoryCard key={story.id} story={story} isJob={story.type === "job"} />
      ))}
      <PaginationNavigation
        currentPage={currentSearch?.page ?? 1}
        totalPages={maxPages}
        route={location.pathname}
      />
    </div>
  );
}
