import axios, { AxiosError } from "axios";

export const $axios = axios.create({
	baseURL: `${process.env.NEXT_PUBLIC_API_URL}/`,
	headers: {
		"Content-Type": "application/json",
		"API-KEY": process.env.NEXT_PUBLIC_API_KEY,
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
	(error: AxiosError) => {
		return Promise.reject(error);
	}
);
