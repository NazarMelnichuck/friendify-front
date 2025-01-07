"use server"

import { cookies } from "next/headers"
import { $axios } from "@/shared/api/axios-instance"

export const serverAxios = async <T>(route: string, params?: Record<string, string>): Promise<T | undefined> => {
	const cookie = await cookies()
	try {
		return await $axios.get(route, {
			params,
			headers: {
				"Cookie": cookie.toString()
			}
		})
	} catch (e) {
		console.error(e)
	}
};