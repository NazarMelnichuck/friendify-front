import { FC } from "react"
import { Button } from "@/shared"
import { useFollowApi } from "@/feature/follow-button/api/use-follow-api"
import { useUnfollowApi } from "@/feature/follow-button/api/use-unfollow-api"
import { friendStatus } from "@/app/(app)/users/components/users-list/model/types"
import { Check, X } from "lucide-react"
import { useAcceptFriendApi } from "@/feature/follow-button/api/use-accept-friend-api"
import { useDismissFriendApi } from "@/feature/follow-button/api/use-dismiss-friend-api"

type Props = {
	userId: number
	friendStatus: friendStatus | null
}

export const AcceptButton: FC<Props> = ({ userId, friendStatus }) => {
	const { mutate: acceptApi } = useAcceptFriendApi()
	const { mutate: dismissApi } = useDismissFriendApi()

	return (
		<div className="flex gap-2">
			<Button onClick={() => acceptApi(friendStatus?.id)}>
				<Check />
			</Button>
			<Button
				variant="destructive"
				onClick={() => dismissApi(friendStatus?.id)}
			>
				<X />
			</Button>
		</div>
	)
}
