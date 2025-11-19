import { DurableObject, WorkerEntrypoint } from "cloudflare:workers";

export class MyDurableObject extends DurableObject<Env> {
	constructor(ctx: DurableObjectState, env: Env) {
		super(ctx, env);
	}

	// RPC, can't call this directly from other workers / sveltekit
	// see:
	// - https://github.com/cloudflare/workers-sdk/issues/9445
	//  -https://github.com/cloudflare/workers-sdk/issues/5918
	async sayHello(): Promise<string> {
		const result = this.ctx.storage.sql
			.exec<{ greeting: string }>("SELECT 'Hello world from Durable Object' as greeting")
			.one();
		return result.greeting;
	}
}

export default class extends WorkerEntrypoint {
	constructor(ctx: ExecutionContext, env: Env) {
		super(ctx, env);
	}

	override async fetch(request: Request): Promise<Response> {
		const stub = this.env.MY_DURABLE_OBJECT.getByName(new URL(request.url).pathname);

		// can call sayHello here, but not in other worker / sveltekit
		const greeting = await stub.sayHello();

		return new Response(greeting);
	}

	// proxy call from durable object using Service binding
	async sayHelloFromDO(name: string): Promise<string> {
		const stub = this.env.MY_DURABLE_OBJECT.getByName(name);
		return stub.sayHello();
	}
}
