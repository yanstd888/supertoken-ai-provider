import { createOpenAICompatible } from "@ai-sdk/openai-compatible";

/**
 * SuperToken provider for the Vercel AI SDK.
 *
 * SuperToken (https://supertoken.id) is a prepaid AI API service: one API
 * key reaches a hosted model catalog through an OpenAI-compatible endpoint,
 * paid with prepaid quota packages instead of per-token billing or a
 * subscription. It is an API credit service, not a cryptocurrency.
 *
 * The website and signup live at supertoken.id; the API origin is
 * https://api.supertoken.id/v1.
 *
 * @example
 * ```ts
 * import { supertoken } from "supertoken-ai-provider";
 * import { generateText } from "ai";
 *
 * const { text } = await generateText({
 *   model: supertoken("supertoken/glm-5.3-flash"),
 *   prompt: "Hello from SuperToken",
 * });
 * ```
 *
 * Set `SUPERTOKEN_API_KEY` in your environment, or pass `apiKey` to
 * `createSuperToken`.
 */
export interface SuperTokenProviderSettings {
  /** API key. Defaults to the `SUPERTOKEN_API_KEY` environment variable. */
  apiKey?: string;
  /**
   * Base URL. Defaults to `https://api.supertoken.id/v1`, or the
   * `SUPERTOKEN_BASE_URL` environment variable when set.
   */
  baseURL?: string;
  /** Extra headers sent with every request. */
  headers?: Record<string, string>;
  /** Custom fetch implementation. */
  fetch?: typeof fetch;
}

export function createSuperToken(settings: SuperTokenProviderSettings = {}) {
  const apiKey =
    settings.apiKey ??
    (typeof process !== "undefined"
      ? process.env.SUPERTOKEN_API_KEY
      : undefined);
  const baseURL =
    settings.baseURL ??
    (typeof process !== "undefined"
      ? process.env.SUPERTOKEN_BASE_URL
      : undefined) ??
    "https://api.supertoken.id/v1";

  return createOpenAICompatible({
    name: "supertoken",
    apiKey,
    baseURL,
    headers: settings.headers,
    fetch: settings.fetch,
    includeUsage: true,
  });
}

/** Default SuperToken provider instance, reading `SUPERTOKEN_API_KEY`. */
export const supertoken = createSuperToken();
