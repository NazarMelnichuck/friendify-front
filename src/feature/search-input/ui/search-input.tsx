import { FC } from "react"
import { Input } from "@/shared"
import { Search } from "lucide-react"

type Props = {
	onChange: (value: string) => void
};

export const SearchInput: FC<Props> = ({ onChange }) => {
	return (
		<Input
			placeholder="Search"
			leftSection={<Search />}
			onChange={(e) => onChange(e.currentTarget.value)}
			classNames={{
				input: "!pl-[40px]"
			}}
		/>
	)
}