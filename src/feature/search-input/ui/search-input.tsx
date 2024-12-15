import React, { FC, useEffect, useState } from "react"
import { Input } from "@/shared"
import { Search } from "lucide-react"
import { useDebouncedValue } from "@mantine/hooks"
import { usePathname, useRouter } from "next/navigation"

export type SearchInputProps = {
	onChange?: (value: string) => void
	onEnter?: (value: string) => void
	debounce?: number
}

export const SearchInput: FC<SearchInputProps> = ({
	onChange,
	onEnter,
	debounce = 300,
}) => {

	const [value, setValue] = useState<string>("")
	const [debouncedSearchValue] = useDebouncedValue<string>(value, debounce)

	const pathname = usePathname()
	const router = useRouter();

	const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
		if (e.key === "Enter") {
			onEnter?.(e.currentTarget.value)
		}
	}

	useEffect(() => {
		onChange?.(debouncedSearchValue)
		router.replace( pathname + `?q=${debouncedSearchValue}`, { scroll: true })
	}, [debouncedSearchValue])

	return (
		<Input
			placeholder="Search"
			leftSection={<Search />}
			onKeyDown={onKeyDown}
			onChange={(e) => setValue(e.currentTarget.value)}
			classNames={{
				input: "!pl-[40px]",
			}}
		/>
	)
}
