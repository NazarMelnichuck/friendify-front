import { FC, SetStateAction } from "react"
import { FriendStatusValue } from "@/feature/friendship-button/model/type"
import { AcceptButton } from "@/feature/friendship-button/ui/components/accept-button"
import { FollowButton } from "@/feature/friendship-button/ui/components/follow-button"
import { FriendStatus } from "../../../../global"

type Props = {
	id: number
	friendStatusData: FriendStatus | null
	setFriendStatusData: (friendStatus: SetStateAction<FriendStatus | null>) => void
};

export const FriendshipButton: FC<Props> = ({
	id,
	friendStatusData,
	setFriendStatusData
}) => {
	if (friendStatusData?.status === FriendStatusValue.PENDING && !friendStatusData?.is_sender) {
		return (
			<AcceptButton
				friendStatus={ friendStatusData }
				onChangeFriendStatus={ setFriendStatusData }
			/>
		)
	} else {
		return (
			<FollowButton
				userId={ id }
				friendStatus={ friendStatusData }
				onChangeFriendStatus={ setFriendStatusData }
			/>
		)
	}
}