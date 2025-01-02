import { AxiosError } from "axios";

export type ErrorResponse = {
    data?: null
    message?: string
    error: {
        details: null
        message: string
        name: string
        status: number
    }
}

export type AxiosErrorType = AxiosError<ErrorResponse>;
