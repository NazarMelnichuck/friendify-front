import React, { FC } from "react"
import { Info } from "@/entities/profile-user-info/ui/components/info"
import { UserFull } from "@/entities/profile-user-info/model/types"
import { UserImage } from "@/shared"

type Props = {
	data: UserFull
}

export const ProfileUserInfo: FC<Props> = ({ data }) => {
	return (
		<div className="flex gap-8">
			<UserImage
				image={ data.image }
				username={ data.username }
				variant="large"
				className="object-cover"
			/>
			<div>
				<h1 className="text-[26px] font-bold">{ data.username }</h1>
				<p className="text-[18px]">{ data.first_name } { data.last_name }</p>
				<p className="text-[16px] text-gray-600">{ data.status }</p>
				<Info
					data={ data.info }
					className="mt-3"
				/>
			</div>
		</div>
	)
}