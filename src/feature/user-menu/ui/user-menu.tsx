import { FC } from "react"
import { NavLink, UserImage, useUserStore } from "@/shared"

export const UserMenu: FC = () => {
	const { user } = useUserStore()

	if (!user) {
		return null
	}

	return (
		<NavLink
			href="/profile"
			className="!flex items-center gap-3 -md:!p-0 -md:!rounded-full"
			variant="primary"
		>
			<UserImage
				image={ user.image }
				username={ user.username }
				classNames={{
					root: "md:w-[46px] md:h-[46px]",
					image: "w-full h-full",
				}}
			/>
			<span className="text-base font-medium text-gray-900 truncate -md:hidden">{ user.username }</span>
		</NavLink>
	)
}
