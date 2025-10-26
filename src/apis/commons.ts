import axios, {type AxiosInstance} from 'axios';

export class ApiClient {
    static instance: AxiosInstance | null;
    static bearerInstance: AxiosInstance | null;

    static initialize() {
        if (ApiClient.instance!) {
            return;
        }
        ApiClient.instance! = axios.create({
            baseURL: import.meta.env.VITE_API_URL,
            headers: {
                Authorization: `Basic ${import.meta.env.VITE_BASIC_AUTH}`
            }
        });
    }

    static setBearerInstance(token: string) {
        ApiClient.bearerInstance = axios.create({
            baseURL: import.meta.env.VITE_API_URL,
            headers: {
                Authorization: `Bearer ${token}`
            }
        });
    }
}
