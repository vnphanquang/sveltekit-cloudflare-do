import type { PageServerLoad } from "./$types";

export const load: PageServerLoad = async ({ platform }) => {
	return {
		fromDurableObject:
			platform?.env?.WORKER?.sayHelloFromDO("sveltekit") ?? "No response from service binding",
	};
};
