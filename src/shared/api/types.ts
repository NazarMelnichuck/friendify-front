import { AxiosError } from "axios";

export type ErrorResponse = {
    data: null
    error: {
        details: null
        message: string
        name: string
        status: number
    }
}

export type AxiosErrorType = AxiosError<ErrorResponse>;
