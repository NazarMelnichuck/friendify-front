import React from "react"

import { Profile, ProfileHeader } from "@/widgets/profile"
import { notFound } from "next/navigation"
import { serverAxios } from "@/shared"
import { UserFull } from "@/entities/profile-user-info/model/types"
import { LogoutButton } from "@/feature/logout-button"
import { UpdateProfileModal } from "@/widgets/update-profile-modal"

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
							<UpdateProfileModal />
							<LogoutButton />
						</>
					}
				/>
			}
		/>
	)
};