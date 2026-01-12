import { env } from "@/env.ts";
import { betterFetch } from "@/lib/better-fetch.ts";
import { HackerNewsAPIError } from "@/server/errors";
import { StoryItem } from "@/server/types.ts";
import { toTaggedError } from "@/server/util";
import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const ENDPOINT = env.HACKER_NEWS_ITEMS_ENDPOINT;

const storyItemSchema = z.object({
  id: z.number(),
});

export const getStoryItemById = createServerFn({ method: "GET" })
  .inputValidator(storyItemSchema)
  .handler(async ({ data }) => {
    const { data: storyItemData, error } = await betterFetch<StoryItem>(
      `${ENDPOINT}/${data.id}.json?print=pretty`,
    );

    if (error) {
      return {
        success: false,
        error: toTaggedError(
          new HackerNewsAPIError(
            `Unable to retrieve story with id: ${data.id}`,
            error,
          ),
        ),
      };
    }

    return {
      success: true,
      data: storyItemData,
    };
  });
