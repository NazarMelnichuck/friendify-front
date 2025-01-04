"use server"

import { $axiosServer } from "@/shared/api/axios-instance"
import { cookies } from "next/headers"

export const serverAxios = async <T>(route: string, params?: Record<string, string>): Promise<T | undefined> => {
	const cookie = await cookies()
	try {
		return await $axiosServer.get(route, {
			params,
			headers: {
				"Cookie": cookie.toString()
			}
		})
	} catch (e) {
		console.error(e)
	}
};