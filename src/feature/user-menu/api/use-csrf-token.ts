import { useEffect } from "react"
import axios from "axios"

export const useCsrfToken = () => {
	useEffect(() => {
		axios.get(`${process.env.NEXT_PUBLIC_API_URL}/sanctum/csrf-cookie`, {
			withCredentials: true,
		}).then();
	}, []);
};