"use client";

import { FC, SetStateAction } from "react"
import { Button } from "@/shared"
import { Check, X } from "lucide-react"
import { useAcceptFriendApi } from "@/feature/friendship-button/api/use-accept-friend-api"
import { useDismissFriendApi } from "@/feature/friendship-button/api/use-dismiss-friend-api"
import { FriendStatus } from "../../../../../global"

type Props = {
	friendStatus: FriendStatus | null
	onChangeFriendStatus?: (friendStatus: SetStateAction<FriendStatus | null>) => void
}

export const AcceptButton: FC<Props> = ({ friendStatus, onChangeFriendStatus }) => {

	const { mutate: acceptApi } = useAcceptFriendApi((updateStatus) => {
		onChangeFriendStatus?.(updateStatus)
	})
	const { mutate: dismissApi } = useDismissFriendApi((updateStatus) => {
		onChangeFriendStatus?.(updateStatus)
	})

	return (
		<div className="flex gap-2">
			<Button onClick={ () => acceptApi(friendStatus?.id as number) }>
				<Check />
			</Button>
			<Button
				variant="destructive"
				onClick={ () => dismissApi(friendStatus?.id as number) }
			>
				<X />
			</Button>
		</div>
	)
}
