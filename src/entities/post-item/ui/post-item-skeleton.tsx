import { FC } from "react"
import { Skeleton } from "@/shared"

type Props = {};

export const PostItemSkeleton: FC<Props> = ({}) => {
	return (
		<>
			<Skeleton
				width="100%"
				height={ 400 }
				borderRadius="rounded-container"
			/>
		</>
	)
}