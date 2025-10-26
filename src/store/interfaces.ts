import type {User} from "@/models/User.ts";

export interface AuthState {
    user: User | null,
    token: string | null,
}

export interface ErrorState {
    errors: {
        loginError: string | null,
        users: {
            create: string | null,
            update: string | null,
            'delete': string | null,
            fetch: string | null,
        }
    }
}

export interface LoadingState {
    loading: {
        generalLoading: boolean,
        isLoggingIn: boolean,
        users: {
            create: boolean,
            update: boolean,
            'delete': boolean,
            'fetch': boolean,
        }
    }
}
