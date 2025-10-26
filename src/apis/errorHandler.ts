import { AxiosError, type AxiosResponse } from 'axios';

export class AxiosErrorHandler {
    /**
     * Handles Axios errors and returns a user-friendly error message
     * @param error The error object from Axios catch block
     * @param defaultMessage Default message if error can't be determined
     * @returns A user-friendly error message
     */
    static handleError(error: unknown, defaultMessage: string = 'An error occurred'): string {
        const axiosError = error as AxiosError;
        
        // Handle network errors (no response from server)
        if (!axiosError.response) {
            return 'Unable to connect to the server. Please check your internet connection and try again.';
        }

        const response = axiosError.response as AxiosResponse<{
            message?: string;
            error?: string;
            errors?: Record<string, string[]>;
        }>;

        // Handle HTTP status codes
        switch (response.status) {
            case 400:
                return this.handleBadRequest(response);
            case 401:
                return 'Your session has expired. Please log in again.';
            case 403:
                return 'You do not have permission to perform this action.';
            case 404:
                return 'The requested resource was not found.';
            case 422:
                return this.handleValidationError(response);
            case 429:
                return 'Too many requests. Please try again later.';
            case 500:
                return 'An unexpected server error occurred. Please try again later.';
            case 503:
                return 'The service is currently unavailable. Please try again later.';
            default:
                return defaultMessage;
        }
    }

    /**
     * Handles 400 Bad Request errors
     */
    private static handleBadRequest(response: AxiosResponse): string {
        const { data } = response;
        
        if (data?.message) {
            return data.message;
        }
        
        if (data?.error) {
            return data.error;
        }

        return 'Invalid request. Please check your input and try again.';
    }

    /**
     * Handles 422 Validation errors
     */
    private static handleValidationError(response: AxiosResponse): string {
        const { data } = response;
        
        if (data?.errors) {
            // Get the first error message from the validation errors
            const firstErrorKey = Object.keys(data.errors)[0];
            if (firstErrorKey) {
                const errorMessages = data.errors[firstErrorKey];
                if (errorMessages && errorMessages.length > 0) {
                    return `${this.formatFieldName(firstErrorKey)} ${errorMessages[0]}`;
                }
            }
        }
        
        return data?.message || 'Validation failed. Please check your input and try again.';
    }

    /**
     * Formats field names from snake_case to human-readable format
     */
    private static formatFieldName(field: string): string {
        return field
            .split('_')
            .map(word => word.charAt(0).toUpperCase() + word.slice(1))
            .join(' ');
    }

    /**
     * Extracts the error message from an Axios error
     */
    static getErrorMessage(error: unknown): string {
        if (error instanceof Error) {
            return error.message;
        }
        
        if (typeof error === 'string') {
            return error;
        }
        
        return 'An unknown error occurred';
    }

    /**
     * Checks if an error is an Axios error
     */
    static isAxiosError(error: unknown): error is AxiosError {
        return (error as AxiosError).isAxiosError === true;
    }

    /**
     * Handles API errors with a default message
     */
    static handleApiError(error: unknown, defaultMessage: string = 'An error occurred'): never {
        if (this.isAxiosError(error)) {
            throw new Error(this.handleError(error, defaultMessage));
        }
        throw new Error(this.getErrorMessage(error) || defaultMessage);
    }
}

export default AxiosErrorHandler;
