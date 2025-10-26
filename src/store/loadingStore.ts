import {defineStore} from "pinia";
import type {LoadingState} from "./interfaces";


export const useLoadingStore = defineStore('loading', {
    state: (): LoadingState => {
        return {
            loading: {
                generalLoading: false,
                isLoggingIn: false,
                users: {
                    create: false,
                    update: false,
                    'delete': false,
                    fetch: false,
                }
            },
        }
    },
})
type LoadingStore = ReturnType<typeof useLoadingStore>;
export type {LoadingStore};
