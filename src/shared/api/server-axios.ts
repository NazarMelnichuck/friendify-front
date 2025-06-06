"use server"

import { cookies } from "next/headers"
import { $axiosServer } from "@/shared/api/axios-instance"

export const serverAxios = async <T>(route: string, params?: Record<string, string | number>): Promise<T | undefined> => {
	const cookie = await cookies()

	try {
		return await $axiosServer.get(route, {
			params,
			headers: {
				"Authorization": `Bearer ${cookie.get("token")?.value}`
			},
		})
	} catch (e) {
		console.log(e)
	}
};