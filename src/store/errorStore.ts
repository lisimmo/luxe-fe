import {defineStore} from "pinia";
import type {ErrorState} from "./interfaces";


export const useErrorStore = defineStore('errors', {
	state: (): ErrorState => {
		return {
			errors: {
				loginError: null,
				users: {
					create: null,
					update: null,
					'delete': null,
					fetch: null,
				}
			},
		}
	}
})
type ErrorStore = ReturnType<typeof useErrorStore>;
export type {ErrorStore};
