import { useEffect } from "react"
import axios from "axios"

export const useCsrfToken = () => {
	useEffect(() => {
		axios.get("http://localhost:8000/sanctum/csrf-cookie", {
			withCredentials: true,
		}).then(response => {});
	}, []);
};