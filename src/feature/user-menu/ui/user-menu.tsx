import { FC } from "react"
import { NavLink, UserImage, useUserStore } from "@/shared"

type Props = {
	is_current_page?: boolean
}

export const UserMenu: FC<Props> = ({ is_current_page }) => {
	const { user } = useUserStore()

	if (!user) {
		return null
	}

	return (
		<NavLink
			href="/profile"
			className="!flex items-center gap-3 -md:!p-0 -md:!rounded-full"
			variant="primary"
			isCurrentPage={ is_current_page }
		>
			<UserImage
				image={ user.image }
				username={ user.username }
				classNames={{
					root: "md:w-[46px] md:h-[46px]",
					image: "w-full h-full",
				}}
			/>
			<span className="text-base font-medium truncate -md:hidden">{ user.username }</span>
		</NavLink>
	)
}
