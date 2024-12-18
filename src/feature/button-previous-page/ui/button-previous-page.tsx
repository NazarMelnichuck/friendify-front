import { FC } from "react"
import { Button } from "@/shared"
import { ChevronLeft } from "lucide-react"
import { useRouter } from "next/navigation"
import { clsx } from "clsx"

type Props = {
	className?: string;
};

export const ButtonPreviousPage: FC<Props> = ({ className }) => {
	const { back } = useRouter()

	return (
		<Button
			variant="ghost"
			className={clsx("p-2", {}, className)}
			onClick={() => back()}
		>
			<ChevronLeft />
		</Button>
	)
}