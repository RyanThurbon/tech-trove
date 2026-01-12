import z from "zod";

const storyItemSchema = z.object({
  id: z.number(),
  type: z.enum(["job", "story", "poll", "comment", "pollopt"]),
  by: z.string(),
  time: z.number(),
  text: z.string(),
  url: z.url(),
  score: z.number(),
  title: z.string(),
});

const storySchema = z.object({
  id: z.number(),
  type: z.enum(["job", "story", "poll", "comment", "pollopt"]),
  by: z.string(),
  time: z.number(),
  url: z.url(),
  score: z.number(),
  title: z.string(),
});

export type StoryItem = z.infer<typeof storyItemSchema>;
export type Story = z.infer<typeof storySchema>;
