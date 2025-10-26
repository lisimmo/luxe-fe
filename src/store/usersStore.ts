import {AuthHandler} from "@/apis/authHandler.ts";
import {UserHandler} from "@/apis/userHandler.ts";
import {User} from '@/models/User';
import {keyBy} from 'lodash';
import {defineStore} from 'pinia';

export const useUsersStore = defineStore('users', {
    state: () => ({
        users: {} as Record<string, User>,
        searchResults: {} as Record<string, User>,
        loading: false,
        error: null,
    }),
    actions: {
        async fetchUsers(data?: {search?: string}) {
            this.loading = true;
            try {
                const response = await UserHandler.fetchUsers(data);
                this.users = keyBy(response, 'id');
                this.loading = false;
            } catch (e: any) {
                this.error = e.message;
                this.loading = false;
                throw e;
            }
        },
        async searchUsers(data?: {search?: string}) {
            this.loading = true;
            try {
                const response = await UserHandler.fetchUsers(data);
                this.searchResults = keyBy(response, 'id');
                this.loading = false;
            } catch (e: any) {
                this.error = e.message;
                this.loading = false;
                throw e;
            }
        },
        async createUser(data: Partial<User>) {
            this.loading = true;
            try {
                const response = await AuthHandler.register(data);
                const user = response.user;
                this.users[user.id] = user;
                this.loading = false;
            } catch (e: any) {
                this.error = e.message;
                this.loading = false;
                throw e;
            }
        },
        async updateUser(data: Partial<User>) {
            this.loading = true;
            try {
                const response = await UserHandler.updateUser(data.id!, data);
                this.users[response.id] = response;
                this.loading = false;
            } catch (e: any) {
                this.error = e.message;
                this.loading = false;
                throw e;
            }
        },
        async fetchUser(id: string | number) {
            this.loading = true;
            try {
                const response = await UserHandler.fetchUser(id);
                this.users[response.id] = response;
                this.loading = false;
            } catch (e: any) {
                this.error = e.message;
                this.loading = false;
                throw e;
            }
        },
    },
    persist: true,
});
