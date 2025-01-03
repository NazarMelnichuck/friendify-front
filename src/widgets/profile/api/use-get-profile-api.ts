"use client"

import { useQuery } from "react-query"
import { $axios } from "@/shared/api/axios-instance"
import { UserFull } from "@/entities/profile-user-info/model/types"

export const useGetProfileApi = () => {
	return useQuery<{data: UserFull}>({
		queryKey: [ "profile" ],
		queryFn: async () => {
			return await $axios.get("profile")
		}
	})
};