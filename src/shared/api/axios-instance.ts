import axios from "axios"
import { AxiosErrorType, ErrorResponse } from "@/shared/api/types"
import { withStatement } from "@babel/types"

export const $axios = axios.create({
	baseURL: `${process.env.NEXT_PUBLIC_API_URL}/api/`,
	headers: {
		"Content-Type": "application/json",
	},
	withCredentials: true,
})

$axios.interceptors.request.use((config) => {
	// if (typeof window !== "undefined") {
	// 	const token = localStorage.getItem("token")
	// 	if (token) {
	// 		config.headers.set("Authorization", `Bearer ${token}`)
	// 	}
	// }
	return config
})

$axios.interceptors.response.use(
	(response) => {
		return response.data
	},
	(error: AxiosErrorType) => {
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