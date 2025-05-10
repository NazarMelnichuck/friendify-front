import { EmptyMessage } from "@/shared"
import { Metadata } from "next"

export const metadata: Metadata = {
	title: "Messages",
}

export default function Page() {
	return (
		<div className="hidden justify-center items-center md:flex">
			<EmptyMessage>Select chat</EmptyMessage>
		</div>
	)
}
