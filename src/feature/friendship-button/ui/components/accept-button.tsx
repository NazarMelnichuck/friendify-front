import { FC, useEffect, useState } from "react"
import { Button } from "@/shared"
import { Check, X } from "lucide-react"
import { useAcceptFriendApi } from "@/feature/friendship-button/api/use-accept-friend-api"
import { useDismissFriendApi } from "@/feature/friendship-button/api/use-dismiss-friend-api"
import { FriendStatus } from "../../../../../global"

type Props = {
	friendStatus: FriendStatus | null
	onChangeFriendStatus?: (friendStatus: FriendStatus | null) => void
}

export const AcceptButton: FC<Props> = ({ friendStatus, onChangeFriendStatus }) => {
	const [ friendStatusData, setFriendStatusData ] = useState<FriendStatus | null>(friendStatus)

	const { mutate: acceptApi } = useAcceptFriendApi(setFriendStatusData)
	const { mutate: dismissApi } = useDismissFriendApi(setFriendStatusData)

	useEffect(() => {
		onChangeFriendStatus?.(friendStatusData)
	}, [ friendStatusData ])

	return (
		<div className="flex gap-2">
			<Button onClick={ () => acceptApi(friendStatusData?.id as number) }>
				<Check />
			</Button>
			<Button
				variant="destructive"
				onClick={ () => dismissApi(friendStatusData?.id as number) }
			>
				<X />
			</Button>
		</div>
	)
}
