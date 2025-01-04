import React from "react"

import { Profile, ProfileActions, ProfileHeader } from "@/widgets/profile"
import { notFound } from "next/navigation"
import { NavLink, serverAxios } from "@/shared"
import { FriendshipButton } from "@/feature/friendship-button"

import { Send } from "lucide-react"

import { UserFull } from "@/entities/profile-user-info/model/types"
import { FriendStatusValue } from "@/feature/friendship-button/model/type"

export default async function UserProfilePage({ params }: { params: { id: number } }) {
	const { id } = await params;
	const data = await serverAxios<{data: UserFull}>(`/users/${id}`);

	if (!data) return notFound()

	return (
		<Profile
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