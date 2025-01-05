import React from "react"

import { Profile, ProfileHeader } from "@/widgets/profile"
import { notFound } from "next/navigation"
import { Button, serverAxios } from "@/shared"
import { UserFull } from "@/entities/profile-user-info/model/types"

export default async function Page() {
	const data = await serverAxios<{data: UserFull}>("profile")

	if (!data) return notFound()

	return (
		<Profile
			profileHeader={
				<ProfileHeader
					data={ data.data }
					profileActions={
						<>
							<Button>Edit</Button>
							<Button>Exit</Button>
						</>
					}
				/>
			}
		/>
	)
};