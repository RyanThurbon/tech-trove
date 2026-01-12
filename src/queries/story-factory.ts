import { getStoryItemById } from "@/server/functions/get-story-by-id";
import { getStoryIds, storiesSchema } from "@/server/functions/get-story-ids";
import { keepPreviousData, queryOptions } from "@tanstack/react-query";
import z from "zod";

export type StoryParams = z.infer<typeof storiesSchema>;

export const storyQueriesFactory = {
  getStoryIdsQueryOptions: (params: StoryParams) =>
    queryOptions({
      queryKey: ["stories", params],
      queryFn: () => getStoryIds({ data: params }),
      placeholderData: keepPreviousData,
    }),
  getStoryItemByIdQueryOptions: (id: number) =>
    queryOptions({
      queryKey: ["story-item", id],
      queryFn: () => getStoryItemById({ data: { id } }),
      placeholderData: keepPreviousData,
    }),
};
