export class TechTroveError extends Error {
  readonly _tag: string;

  constructor(
    tag: string,
    message: string,
    readonly cause?: unknown,
  ) {
    super(message, { cause });

    this._tag = tag;
    this.name = tag;

    Object.setPrototypeOf(this, new.target.prototype);
  }
}

export class HackerNewsAPIError extends TechTroveError {
  constructor(
    message = "An error has occurred while using the Hacker News API",
    cause?: unknown,
  ) {
    super("HackerNewsAPIError", message, cause);
  }
}
