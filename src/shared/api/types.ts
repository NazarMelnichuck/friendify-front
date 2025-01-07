import { AxiosError } from "axios";

export type ErrorResponse = {
    data?: null
    message?: string
    errors?: Record<string, string[]>
    status: number
}

export type AxiosErrorType = AxiosError<ErrorResponse>;
