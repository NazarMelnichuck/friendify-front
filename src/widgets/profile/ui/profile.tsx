import React, { FC, ReactNode } from "react"
import { Title } from "@mantine/core"
import { PostsWidget } from "@/widgets/posts-widget"
import { UserFull } from "@/entities/profile-user-info/model/types"
import { ProfileHeader } from "@/widgets/profile/components/profile-header"

type Props = {
	profileHeader: ReactNode
	isMyProfile?: boolean
};

export const Profile: FC<Props> = ({
	profileHeader,
	isMyProfile = false
}) => {
	const postText = isMyProfile ? "My posts" : "Posts"

	return (
		<div className="flex flex-col gap-5">
			{ profileHeader }
			<Title order={ 2 }>{ postText }</Title>
			<PostsWidget />
		</div>
	)
}