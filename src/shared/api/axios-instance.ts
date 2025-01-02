import axios from "axios"
import { AxiosErrorType, ErrorResponse } from "@/shared/api/types"

export const $axios = axios.create({
	baseURL: `${process.env.NEXT_PUBLIC_API_URL}/api/`,
	headers: {
		"Content-Type": "application/json",
	},
})

$axios.interceptors.request.use((config) => {
	const token = localStorage.getItem("token")

	if (token) {
		config.headers.set("Authorization", `Bearer ${token}`)
	}

	return config
})

$axios.interceptors.response.use(
	(response) => {
		return response.data
	},
	(error: AxiosErrorType) => {
		if (error.response?.status === 401 && window.location.pathname !== "/sign-in") {
			localStorage.removeItem("token")
			window.location.href = "/sign-in"
		}

		return Promise.reject(error.response?.data as ErrorResponse)
	},
)
