# SvelteKit - Cloudflare Durable Object

As of 2025 November, developing SvelteKit with [Cloudflare Durable Object](https://developers.cloudflare.com/durable-objects/)
is non-trivial due to several limitations:

1. [@sveltejs/adapter-cloudfare](https://svelte.dev/docs/kit/adapter-cloudflare) does not allow
   exporting anything else other than the default worker entry point (fetch handler).
   See https://github.com/sveltejs/kit/issues/1712 for more details.
2. [Durable Object RPC calls](https://developers.cloudflare.com/durable-objects/best-practices/create-durable-object-stubs-and-send-requests/) do not work cross-worker during development with [getPlatformProxy](https://developers.cloudflare.com/workers/wrangler/api/#getplatformproxy).
   See https://github.com/cloudflare/workers-sdk/issues/9445 for more details.

Thus, our best bet is to have a separate worker that proxies Durable Object methods via Cloudflare's
[Service binding API](https://developers.cloudflare.com/workers/runtime-apis/bindings/service-bindings/).
This repo demonstrates exactly that.

## Prerequisites

[pnpm](https://pnpm.io/). Install via [volta](https://docs.volta.sh/guide/getting-started) is recommended.

## Development

1. Install dependencies (at project root):

   ```bash
   pnpm install
   ```

2. Start worker dev server:

   ```bash
   cd worker
   pnpm dev
   ```

3. Start SvelteKit dev server:

   ```bash
   cd sveltekit
   pnpm dev
   ```

Open SvelteKit at `http://localhost:517X` should yield output from Durable Object. Data flow is as
follows:

1. `src/routes/+page.server.ts`: calls `worker` RPC method via the `WORKER` service binding (see `sveltekit/wrangler.jsonc`).
2. `worker/src/worker.ts`: worker service binding calls RPC method on Durable Object.
