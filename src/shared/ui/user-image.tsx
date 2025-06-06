import { FC } from "react"
import { OnlineIndicator } from "@/shared"
import { clsx } from "clsx"

type Props = {
	image: string | null
	username: string | null
	onlineIndicator?: {
		isActive: boolean
		isOnline: boolean
	}
	variant?: "small" | "medium" | "large"
	className?: string
	classNames?: {
		root?: string
		image?: string
	}
};

const DEFAULT_IMAGE = "https://static.vecteezy.com/ti/gratis-vektor/t2/22014184-benutzer-symbol-mitglied-anmeldung-isoliert-vektor.jpg"

export const UserImage: FC<Props> = ({ username, image, onlineIndicator, variant = "small", className, classNames }) => {
	return (
		<div className={ clsx("relative flex-shrink-0", [ classNames?.root ]) }>
			<img
				className={ clsx("rounded-full", {
					"size-12": variant === "small",
					"size-16": variant === "medium",
					"w-[230px] h-[230px]": variant === "large"
				}, [ className, classNames?.root ]) }
				src={ image || DEFAULT_IMAGE }
				alt={ username || "User image" }
			/>
			{ onlineIndicator?.isActive && <OnlineIndicator isOnline={ onlineIndicator.isOnline } /> }
		</div>
	)
}