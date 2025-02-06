import { FC } from "react"
import { ChevronDown } from "lucide-react"
import { Button } from "@/shared"

type Props = {
	onClick: () => void
};

export const ScrollButton: FC<Props> = ({ onClick }) => {
	return (
		<Button
			className="absolute bottom-3 left-[50%] text-white !p-[2px] h-auto rounded-full"
			onClick={ onClick }
		>
			<ChevronDown />
		</Button>
	)
}