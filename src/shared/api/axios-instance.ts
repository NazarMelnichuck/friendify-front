import axios from "axios"
import { AxiosErrorType, ErrorResponse } from "@/shared/api/types"

export const $axios = axios.create({
	baseURL: `${process.env.NEXT_PUBLIC_API_URL}/api/`,
	headers: {
		"Content-Type": "application/json",
	},
	withCredentials: true,
})

$axios.interceptors.request.use((config) => {
	return config
})

$axios.interceptors.response.use(
	(response) => {
		return response.data
	},
	(error: AxiosErrorType) => {
		if (error.response?.status === 401) {
			window.location.href = "/sign-in"
		}
		
		return Promise.reject(error.response?.data as ErrorResponse)
	},
)


// For SSR

export const $axiosServer = axios.create({
	baseURL: `${process.env.NEXT_PUBLIC_API_URL}/api/`,
	headers: {
		"Content-Type": "application/json",
	},
})

$axiosServer.interceptors.request.use((config) => {
	return config
})

$axiosServer.interceptors.response.use(
	(response) => {
		return response.data
	},
	(error: AxiosErrorType) => {
		return Promise.reject(error.response?.data as ErrorResponse)
	},
)