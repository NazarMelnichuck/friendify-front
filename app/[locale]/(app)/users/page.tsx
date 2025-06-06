import { Suspense } from "react"
import { ViewportLimiter } from "@/shared"
import { Metadata } from "next"
import { UsersList } from "./components"

export const metadata: Metadata = {
	title: "Friendify | Users",
}

export default function Users() {
	return (
		<ViewportLimiter>
			<Suspense>
				<UsersList />
			</Suspense>
		</ViewportLimiter>
	)
}
