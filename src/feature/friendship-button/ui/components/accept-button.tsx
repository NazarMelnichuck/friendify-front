"use client";

import { FC, SetStateAction } from "react"
import { Button } from "@/shared"
import { Check, X } from "lucide-react"
import { useAcceptFriendApi } from "@/feature/friendship-button/api/use-accept-friend-api"
import { useDismissFriendApi } from "@/feature/friendship-button/api/use-dismiss-friend-api"
import { FriendStatus } from "../../../../../global"

type Props = {
	userId: number
	friendStatus: FriendStatus
	onChangeFriendStatus?: (friendStatus: SetStateAction<FriendStatus>) => void
}

export const AcceptButton: FC<Props> = ({ userId, friendStatus, onChangeFriendStatus }) => {

	const { mutate: acceptApi } = useAcceptFriendApi((updateStatus) => {
		onChangeFriendStatus?.(updateStatus)
	})
	const { mutate: dismissApi } = useDismissFriendApi((updateStatus) => {
		onChangeFriendStatus?.(updateStatus)
	})

	return (
		<div className="flex gap-2">
			<Button
				onClick={ () => acceptApi({
					friend_request_id: friendStatus?.id as number,
					user_id: userId
				}) }
			>
				<Check />
			</Button>
			<Button
				variant="destructive"
				onClick={ () => dismissApi({
					friend_request_id: friendStatus?.id as number,
					user_id: userId
				}) }
			>
				<X />
			</Button>
		</div>
	)
}
