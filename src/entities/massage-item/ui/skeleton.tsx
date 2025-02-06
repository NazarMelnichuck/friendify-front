import { FC } from "react"
import { CustomSkeleton } from "@/shared/ui/skeleton"

export const Skeleton: FC = () => {
	const randomWidth = 70 + Math.random() * 200 | 0; // 70 - 200

	return (
		<>
			<CustomSkeleton
				width={ randomWidth }
				height={ 110 }
				borderRadius="rounded-[15px] rounded-br-none"
			/>
		</>
	)
}