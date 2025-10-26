import {ApiClient} from "@/apis/commons.ts";
import AxiosErrorHandler from "@/apis/errorHandler.ts";
import type {ApiResponse} from "@/apis/interfaces.ts";
import {User} from "@/models/User.ts";

export class AuthHandler {
    static async login(phoneNumber: string, password: string): Promise<{ user: User, token: string }> {
        try {
            const response = await ApiClient.instance!.post<ApiResponse<{ user: User, token: string }>>('/login', {phoneNumber, password});
            const {user, token} = response.data.data;
            ApiClient.setBearerInstance(token);
            return {user: User.fromObject(user), token};
        } catch (e) {
            throw AxiosErrorHandler.handleError(e, 'Failed to log in. Please check your credentials and try again.');
        }
    }

    static async register(data: Partial<User>): Promise<{
        user: User,
        token: string
    }> {
        try {
            const response = await ApiClient.instance!.post<ApiResponse<{ user: User, token: string }>>('/register', data);
            const {user, token} = response.data.data;
            return {user: User.fromObject(user), token};
        } catch (e) {
            throw AxiosErrorHandler.handleError(e, 'Failed to register. Please check your information and try again.');
        }
    }

    static async me(): Promise<User> {
        try {
            const response = await ApiClient.bearerInstance!.get<ApiResponse<User>>('/me');
            const user = response.data.data;
            return User.fromObject(user);
        } catch (e) {
            throw AxiosErrorHandler.handleError(e, 'Failed to fetch user information. Please try again.');
        }
    }
}
