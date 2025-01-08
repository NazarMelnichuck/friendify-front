import { FC } from "react"
import { Skeleton } from "@mantine/core"
import { clsx } from "clsx"

type Props = {
	width: number | string
	height: number | string
	borderRadius?: string
	circle?: boolean
};

export const CustomSkeleton: FC<Props> = ({ borderRadius, ...props }) => {
	return (
		<Skeleton
			{ ...props }
			classNames={{
				root: clsx(borderRadius)
			}}
			animate={ false }
		/>
	)
}