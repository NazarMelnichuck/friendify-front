import { FC } from "react"
import { Input } from "@/shared"

type Props = {};

export const SearchInput: FC<Props> = ({}) => {
	return (
		<div>
			<Input placeholder="Search users" />
		</div>
	)
}