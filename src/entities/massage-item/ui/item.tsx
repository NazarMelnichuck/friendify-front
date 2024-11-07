import { FC } from "react"
import { cn } from "@/shared/lib/utils"
import { User } from "../../../../global"
import { MassageItem } from "@/widgets/massages/api/useGetMessagesApi"

type Props = MassageItem

export const Item: FC<Props> = ({
	id,
	chat_id,
	content,
	user,
	is_owner,
	created_at,
	updated_at,
}) => {
	return (
		<div className="flex flex-col gap-5">
			<div
				className={cn("flex items-center gap-3", {
					"self-end": is_owner,
					"flex-row-reverse": is_owner,
				})}
			>
				<img
					src={user.image}
					className="rounded-full w-10 h-10 object-cover"
					alt="avatar"
				/>
				<div
					className={cn("bg-blue-950 px-4 py-3 rounded-3xl", {
						"rounded-br-none": is_owner,
						"rounded-bl-none": !is_owner,
					})}
				>
					<span className="text-white">{content}</span>
				</div>
			</div>
		</div>
	)
}
