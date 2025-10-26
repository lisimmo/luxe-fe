import {ApiClient} from "@/apis/commons.ts";
import AxiosErrorHandler from "@/apis/errorHandler.ts";
import type {ApiResponse} from "@/apis/interfaces.ts";
import {User} from '../models/User';

export class UserHandler {
    static async fetchUsers(data?: {search?: string}): Promise<User[]> {
        try {
            const response = await ApiClient.bearerInstance!.get<ApiResponse<User[]>>('/v1/users', {
                params: data
            });
            return response.data.data.map(user => User.fromObject(user));
        } catch (e) {
            throw AxiosErrorHandler.handleError(e, 'Failed to fetch users. Please try again later.');
        }
    }

    static async updateUser(id: string | number, data: Partial<User>): Promise<User> {
        try {
            const response = await ApiClient.bearerInstance!.patch<ApiResponse<User>>(`/v1/users/${id}`, data);
            return User.fromObject(response.data.data);
        } catch (e) {
            throw AxiosErrorHandler.handleError(e, 'Failed to update user. Please try again.');
        }
    }

    static async fetchUser(id: string | number): Promise<User> {
        try {
            const response = await ApiClient.bearerInstance!.get<ApiResponse<User>>(`/v1/users/${id}`);
            return User.fromObject(response.data.data);
        } catch (e) {
            throw AxiosErrorHandler.handleError(e, 'Failed to fetch user details. Please try again.');
        }
    }
}
