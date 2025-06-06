import React, { FC, ReactNode } from "react"
import { UserFull } from "@/entities/profile-user-info/model/types"
import { UserImage } from "@/shared"
import { Info } from "@/entities/profile-user-info/ui/components/info"
import { clsx } from "clsx"

type Props = {
	data: UserFull
	actions?: ReactNode
	profileActions?: ReactNode
	className?: string;
};

export const ProfileHeader: FC<Props> = ({ data, actions, profileActions, className }) => {
	return (
		<div className={ clsx("flex flex-col gap-5", [ className ]) }>
			<div className="flex flex-col -md:gap-2 gap-8 relative">
				<UserImage
					image={ data.image }
					username={ data.username }
					variant="large"
					classNames={{
						root: "flex -md:justify-center",
						image: "object-cover"
					}}
				/>
				<div>
					<h1 className="text-[26px] font-bold -md:text-center">{ data.username }</h1>
					<p className="text-[18px]">{ data.first_name } { data.last_name }</p>
					<p className="text-[16px] text-gray-600">{ data.status }</p>
					<Info
						data={ data.info }
						className="mt-3"
					/>
				</div>
				{ profileActions && (
					<div className="flex flex-row gap-3 absolute top-0 right-5">
						{ profileActions }
					</div>
				) }
			</div>
			{ actions && (
				<div className="flex items-center gap-3">
					{ actions }
				</div>
			) }
		</div>
	)
}