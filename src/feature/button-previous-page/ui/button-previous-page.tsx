import { FC } from "react"
import { Button } from "@/shared"
import { ChevronLeft } from "lucide-react"
import { useRouter } from "next/navigation"

type Props = {};

export const ButtonPreviousPage: FC<Props> = ({}) => {
	const { back } = useRouter()

	return (
		<Button
			variant="ghost"
			className="p-2"
			onClick={() => back()}
		>
			<ChevronLeft />
		</Button>
	)
}