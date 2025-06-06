import axios from "axios"
import { AxiosErrorType } from "@/shared/api/types"
import { userSession } from "@/app/providers/auth/model/user-session"

export const $axios = axios.create({
	baseURL: `${process.env.NEXT_PUBLIC_API_URL}/api/`,
	headers: {
		"Content-Type": "application/json",
	},
})

$axios.interceptors.request.use((config) => {
	if (typeof window !== "undefined") {
		const token = userSession.get()

		if (token) {
			config.headers.set("Authorization", `Bearer ${token}`)
		}
	}
	return config
})

$axios.interceptors.response.use(
	(response) => {
		return response.data
	},
	(error: AxiosErrorType) => {
		return Promise.reject({
			...error.response?.data,
			status: error.response?.status,
		})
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
		return Promise.reject({
			...error.response?.data,
			status: error.response?.status,
		})
	},
)