import { StoryParams, storyQueriesFactory } from "@/queries/story-factory";
import { StoryItem } from "@/server/types";
import { useSuspenseQueries, useSuspenseQuery } from "@tanstack/react-query";

type UseStoryDetailsOpts = {
  type: StoryParams["type"];
  page: number;
  perPage: number;
};

export function useStoryDetails(opts: UseStoryDetailsOpts) {
  const { type, page, perPage } = opts;

  const { data: storiesQuery } = useSuspenseQuery(
    storyQueriesFactory.getStoryIdsQueryOptions({
      type,
      page,
      perPage,
    }),
  );

  if (!storiesQuery.success) {
    console.error("[STORIES_QUERY]:", storiesQuery.error);

    return {
      error: storiesQuery.error,
    };
  }

  const storyDetailsQuery = useSuspenseQueries({
    queries: storiesQuery.data.ids.map((id) =>
      storyQueriesFactory.getStoryItemByIdQueryOptions(id),
    ),
  });

  const successfullStories: StoryItem[] = [];

  storyDetailsQuery.forEach((query) => {
    if (query.data.success) {
      successfullStories.push(query.data.data);
    } else {
      console.error("[STORY_ITEM_QUERY]:", query.data.error);
    }
  });

  return {
    data: {
      successfullStories,
      count: storiesQuery.data.totalCount,
    },
  };
}
