import { FC, ReactNode } from "react"
import { User } from "../../../../../global"
import { UserImage } from "@/shared"


interface Props {
	user: User
	message: string
	actions?: ReactNode
}

export const FriendToast: FC<Props> = ({ user, message, actions }) => {
	return (
		<div className="flex gap-8 items-center">
			<div className="flex gap-3 items-center">
				<UserImage
					image={ user.image }
					username={ user.username }
				/>
				<div className="flex flex-col gap-1">
					<span>{ user.username }</span>
					<p>{ message }</p>
				</div>
			</div>
			{ actions }
		</div>
	)
}