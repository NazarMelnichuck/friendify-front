import { FC } from "react"
import { Skeleton } from "@/shared"

export const UserItemSkeleton: FC = () => {
	return (
		<>
			<Skeleton
				width="100%"
				height={ 72 }
				borderRadius="rounded-container"
			/>
		</>
	)
}