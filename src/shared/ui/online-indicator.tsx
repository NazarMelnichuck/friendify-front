import { FC } from "react"
import { clsx } from "clsx"

type Props = {
	isOnline: boolean
}

export const OnlineIndicator: FC<Props> = ({ isOnline }) => {
	return (
		<span
			className={clsx("absolute bottom-[-3px] right-[-3px] w-4 h-4 rounded-full", {
				"bg-green-500": isOnline,
				"bg-red-500": !isOnline,
			})}
		></span>
	)
}
