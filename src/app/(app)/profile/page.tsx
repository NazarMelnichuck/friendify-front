import React from "react"

import { Profile, ProfileHeader } from "@/widgets/profile"
import { notFound } from "next/navigation"
import { Button, serverAxios } from "@/shared"
import { UserFull } from "@/entities/profile-user-info/model/types"
import { LogoutButton } from "@/feature/logout-button"

export default async function Page() {
	const data = await serverAxios<{data: UserFull}>("profile")

	if (!data) return notFound()

	return (
		<Profile
			userId={ data.data.id }
			isMyProfile
			profileHeader={
				<ProfileHeader
					data={ data.data }
					profileActions={
						<>
							<LogoutButton />
						</>
					}
				/>
			}
		/>
	)
};