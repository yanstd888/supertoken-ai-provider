# supertoken-ai-provider

[SuperToken](https://supertoken.id) provider for the [Vercel AI SDK](https://sdk.vercel.ai).

SuperToken is a prepaid AI API service: one API key reaches a hosted model catalog through an OpenAI-compatible endpoint, paid with prepaid quota packages instead of per-token billing or a subscription. It is an API credit service, not a cryptocurrency.

## Installation

```bash
npm install supertoken-ai-provider ai
```

## Setup

Sign in at [supertoken.id](https://supertoken.id), buy a quota package, create an API key from the dashboard, and set it in your environment:

```bash
export SUPERTOKEN_API_KEY="st-..."
```

The website and signup live at supertoken.id; the API origin is `https://api.supertoken.id/v1`.

## Usage

```ts
import { supertoken } from "supertoken-ai-provider";
import { generateText } from "ai";

const { text } = await generateText({
  model: supertoken("supertoken/glm-5.3-flash"),
  prompt: "Hello from SuperToken",
});
```

Streaming, tool calling, and structured output work through the AI SDK as with any OpenAI-compatible provider, subject to each model's capabilities.

## Models

Use model IDs exactly as the catalog lists them, usually with the `supertoken/` prefix. Availability depends on your package; see the [models page](https://supertoken.id/models) for the current catalog. Examples available on every paid plan:

- `supertoken/glm-5.3-flash`
- `supertoken/deepseek-v4.1-flash-1017`
- `supertoken/deepseek-v4.1-flash-1214`
- `supertoken/gpt-6-luna`

## Custom configuration

```ts
import { createSuperToken } from "supertoken-ai-provider";

const supertoken = createSuperToken({
  apiKey: process.env.SUPERTOKEN_API_KEY,
  // baseURL: "https://api.supertoken.id/v1", // default; or SUPERTOKEN_BASE_URL
});
```

## Pricing

SuperToken does not bill per token. Usage deducts prepaid quota as (uncached prompt + completion tokens) x a per-model multiplier, and time-based packages are unlimited within their window. See [supertoken.id/pricing](https://supertoken.id/pricing).

## License

MIT
