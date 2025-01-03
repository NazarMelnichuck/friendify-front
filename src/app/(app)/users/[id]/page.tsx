import React from "react"

import { Profile } from "@/widgets/profile"
import { $axiosServer } from "@/shared/api/axios-instance"
import { notFound } from "next/navigation"
import { UserFull } from "@/entities/profile-user-info/model/types"

async function getProfile(id: number): Promise<{ data: UserFull } | null>  {
	try {
		return await $axiosServer.get(`users/${id}`)
	} catch {
		return null
	}
}

export default async function UserProfilePage({ params }: { params: { id: number } }) {
	const { id } = await params;
	const data = await getProfile(id);

	if (!data) return notFound()

	return <Profile data={ data.data } />
};