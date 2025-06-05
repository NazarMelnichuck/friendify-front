import React from "react"

import { serverAxios } from "@/shared"
import { UserFull } from "@/entities/profile-user-info/model/types"
import { notFound } from "next/navigation"
import { Profile, ProfileHeader } from "@/widgets/profile"
import { UpdateProfileModal } from "@/widgets/update-profile-modal"
import { Metadata } from "next"
import { UpdatePasswordModal } from "@/widgets/update-password-modal"

export const metadata: Metadata = {
	title: "Friendify | Profile",
}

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
							<UpdatePasswordModal />
						</>
					}
				/>
			}
		/>
	)
};