import axios, { AxiosError } from "axios";

export const $axios = axios.create({
	baseURL: `${process.env.NEXT_PUBLIC_API_URL}/`,
	headers: {
		"Content-Type": "application/json",
	},
});

$axios.interceptors.request.use((config) => {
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
