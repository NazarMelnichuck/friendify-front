import React from "react"

import { Profile } from "@/widgets/profile"
import { notFound } from "next/navigation"
import { serverAxios } from "@/shared"

export default async function Page() {
	const data = await serverAxios("profile")

	if (!data) return notFound()
	
	return (
		<Profile
			data={ data.data }
			isMyProfile
		/>
	)
};