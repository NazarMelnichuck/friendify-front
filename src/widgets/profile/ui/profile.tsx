import React, { FC } from "react"
import { Title } from "@mantine/core"
import { PostsWidget } from "@/widgets/posts-widget"
import { UserFull } from "@/entities/profile-user-info/model/types"
import { ProfileHeader } from "@/widgets/profile/components/profile-header"
import { useGetProfileApi } from "@/widgets/profile/api/use-get-profile-api"

type Props = {
	data: UserFull
};

export const Profile: FC<Props> = async ({ data }) => {
	return (
		<div className="flex flex-col gap-5">
			<ProfileHeader user={ data } />
			<Title order={ 2 }>My posts</Title>
			{ /*<PostsWidget />*/ }
		</div>
	)
}