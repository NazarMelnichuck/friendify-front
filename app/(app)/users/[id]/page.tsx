import React from "react"

import { Profile, ProfileActions, ProfileHeader } from "@/widgets/profile"
import { notFound } from "next/navigation"
import { serverAxios } from "@/shared"
import { UserFull } from "@/entities/profile-user-info/model/types"
import { Metadata } from "next"

type Props = {
	params: Promise<{ id: string }>
}

export const generateMetadata = async ({ params }: Props): Promise<Metadata> => {
	const { id } = await params
	const data = await serverAxios<{data: UserFull}>(`/users/${id}`);


	return {
		title: `Friendify | ${data?.data.username}`,
	}
}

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