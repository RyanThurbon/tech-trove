import { TechTroveError } from "@/server/errors";

export function toTaggedError(error: TechTroveError) {
  return { _tag: error._tag, message: error.message };
}
