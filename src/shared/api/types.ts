import { AxiosError } from "axios";

export type ErrorResponse = {
    data?: null
    message?: string
    errors?: Record<string, string[]>
}

export type AxiosErrorType = AxiosError<ErrorResponse>;
