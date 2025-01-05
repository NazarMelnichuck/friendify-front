import React from "react"

import { Profile, ProfileActions, ProfileHeader } from "@/widgets/profile"
import { notFound } from "next/navigation"
import { serverAxios } from "@/shared"
import { UserFull } from "@/entities/profile-user-info/model/types"

export default async function UserProfilePage({
	params
}: {
	params: Promise<{ id: string }>
}) {
	const { id } = await params
	const data = await serverAxios<{data: UserFull}>(`/users/${id}`);

	if (!data) return notFound()

	return (
		<Profile
			userId={ data.data.id }
			profileHeader={
				<ProfileHeader
					data={ data.data }
					actions={
						<ProfileActions
							id={ data.data.id }
							username={ data.data.username }
							friendStatus={ data.data.friend_status }
						/>
					}
				/>
			}
		/>
	)
};