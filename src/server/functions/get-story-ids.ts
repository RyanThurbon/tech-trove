import { env } from "@/env.ts";
import { betterFetch } from "@/lib/better-fetch.ts";
import { HackerNewsAPIError } from "@/server/errors";
import { toTaggedError } from "@/server/util";
import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const ENDPOINT = env.HACKER_NEWS_BASE_ENDPOINT;

export const storiesSchema = z.object({
  type: z
    .enum(["top", "new", "best", "show", "job", "ask"])
    .optional()
    .default("top"),
  page: z.number().min(1).optional().default(1),
  perPage: z.number().min(1).optional().default(3),
});

export const getStoryIds = createServerFn({ method: "GET" })
  .inputValidator(storiesSchema)
  .handler(async ({ data }) => {
    const { data: storyIds, error } = await betterFetch<number[]>(
      `${ENDPOINT}/${data.type}stories.json?print=pretty`,
    );

    if (error) {
      return {
        success: false,
        error: toTaggedError(
          new HackerNewsAPIError("Unable to retrieve story ids", error),
        ),
      };
    }

    const startIndex = (data.page - 1) * data.perPage;
    const endIndex = startIndex + data.perPage;
    const pageStoryIds = storyIds.slice(startIndex, endIndex);

    return {
      success: true,
      data: {
        ids: pageStoryIds,
        totalCount: storyIds.length,
      },
    };
  });
