import { useEffect } from "react"

import axios from "axios"

export const useCsrfToken = (isAuth: boolean) => {
	useEffect(() => {
		if (isAuth) {
			axios.get(`${process.env.NEXT_PUBLIC_API_URL}/api/sanctum/csrf-cookie`, {
				withCredentials: true,
			}).then(response => {});
		}
	}, [ isAuth ]);
};