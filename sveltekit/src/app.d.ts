import { default as Worker } from "../../worker/src/worker";
declare global {
	namespace App {
		// interface Error {}
		// interface Locals {}
		// interface PageData {}
		// interface PageState {}
		interface Platform {
			env?: {
				WORKER: Worker;
			};
		}
	}
}

export {};
