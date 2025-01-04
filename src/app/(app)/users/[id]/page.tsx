import React from "react"

import { Profile } from "@/widgets/profile"
import { notFound } from "next/navigation"
import { serverAxios } from "@/shared"

export default async function UserProfilePage({ params }: { params: { id: number } }) {
	const { id } = await params;
	const data = await serverAxios(`/users/${id}`);

	if (!data) return notFound()

	console.log(data)

	return <Profile data={ data.data } />
};