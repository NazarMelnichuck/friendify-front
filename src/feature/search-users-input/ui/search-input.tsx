import { FC, useState } from "react"
import { Input } from "@/shared"
import { Search } from "lucide-react"

type Props = {};

export const SearchInput: FC<Props> = ({}) => {
	const [value, setValue] = useState<string>()

	return (
		<Input
			placeholder="Search"
			leftSection={<Search />}
			onChange={(e) => setValue(e.currentTarget.value)}
			classNames={{
				input: "!pl-[40px]"
			}}
		/>
	)
}