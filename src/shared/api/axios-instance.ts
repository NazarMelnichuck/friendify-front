import axios from "axios";
import qs from "qs";
import { AxiosErrorType, ErrorResponse } from "@/shared/api/types";

export const $axios = axios.create({
	baseURL: `${process.env.NEXT_PUBLIC_API_URL}/api/`,
	headers: {
		"Content-Type": "application/json",
	},
});

$axios.interceptors.request.use((config) => {
	const token = localStorage.getItem("token");

	if (token) {
		config.headers.set("Authorization", `Bearer ${token}`)
	}

	return config;
});

$axios.interceptors.response.use(
	(response) => {
		return response;
	},
	(error: AxiosErrorType) => {
		return Promise.reject(error.response?.data as ErrorResponse);
	}
);
