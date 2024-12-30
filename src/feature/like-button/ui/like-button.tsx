import { FC } from "react"
import { Button } from "@/shared"
import { Heart } from "lucide-react"

type Props = {
	count: number
};

export const LikeButton: FC<Props> = ({ count }) => {
	return (
		<Button
			variant="ghost"
			className="flex gap-2 p-2"
		>
			<Heart />
			<span className="font-bold">{ count }</span>
		</Button>
	)
}