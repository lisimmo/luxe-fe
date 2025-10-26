import {AuthHandler} from "@/apis/authHandler.ts";
import {plainToInstance} from "class-transformer";
import {jwtDecode} from "jwt-decode";
import moment from "moment";
import {defineStore, getActivePinia} from "pinia";
import {User} from "../models/User";
import {useErrorStore} from "./errorStore";
import type {AuthState} from "./interfaces";
import {useLoadingStore} from "./loadingStore";

interface IAuthResponse {
    user: User;
    token: string;
}

export const useAuthStore = defineStore('auth', {

    state: (): AuthState => {
        return {
            user: null as User | null,
            token: null as string | null,
        }
    },

    actions: {
        async loginThunkAction(phoneNumber: string, password: string): Promise<IAuthResponse> {
            const loadingStore = useLoadingStore();
            const errorStore = useErrorStore();
            try {
                loadingStore.loading.isLoggingIn = true;
                errorStore.errors.loginError = null;
                const response = await AuthHandler.login(phoneNumber, password);
                const {user, token} = response;
                this.user = user;
                this.token = token;
                loadingStore.loading.isLoggingIn = false;
                return Promise.resolve(response);
            } catch (e: any) {
                errorStore.errors.loginError = e.message;
                loadingStore.loading.isLoggingIn = false;
                this.user = null;
                this.token = null;
                throw e
            }
        },

        logout() {
            const activePinia = getActivePinia();
            if (activePinia) {
                Object.entries(activePinia.state.value).forEach(([storeName, state]) => {
                    const storeDefinition = defineStore(storeName, state);
                    const store = storeDefinition(activePinia);
                    store.$reset();
                });
            }
        },

        async getMeAction() {
            try {
                this.user = await AuthHandler.me();
            } catch (e: any) {
                throw e;
            }
        },
    },

    getters: {
        getUserObject: (state): User | null => {
            if (!!state.user) {
                return plainToInstance(User, state.user);
            }
            return null;
        },
        isLoggedIn: (state): boolean => {
            if (
                !state.token ||
                state.token.length === 0 ||
                !state.user ||
                Object.keys(state.user).length === 0
            ) {
                return false;
            }
            const decodedToken = jwtDecode(state.token);
            if (!decodedToken || !decodedToken.exp) return false;
            if (moment.unix(decodedToken.exp).isBefore(moment.now())) {
                state.token = null;
                state.user = null;
                return false;
            }
            return true;
        },
    },

    persist: true,
})

// Typing for useMyStore
type AuthStore = ReturnType<typeof useAuthStore>;
export type {AuthStore};
