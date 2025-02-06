import { FC } from "react"
import { ChevronDown } from "lucide-react"
import { Button } from "@/shared"

type Props = {
	newMessagesCount: number | null
	onClick: () => void
};

export const ScrollButton: FC<Props> = ({ newMessagesCount, onClick }) => {
	return (
		<div className="flex flex-col items-center absolute bottom-3 right-6">
			{ !!newMessagesCount && (
				<div className="text-white text-center leading-none bg-blue-600 p-2 min-w-[32px] rounded-full translate-y-[10px]">
					{ newMessagesCount }
				</div>
			) }
			<Button
				className="text-zinc-50 !p-3 h-auto rounded-full"
				onClick={ onClick }
			>
				<ChevronDown />
			</Button>
		</div>
	)
}