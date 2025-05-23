"use client"

import React, { FC, useEffect, useState } from "react"
import { Input } from "@/shared"
import { Search } from "lucide-react"
import { useDebouncedValue } from "@mantine/hooks"
import { usePathname, useRouter, useSearchParams } from "next/navigation"
import { useQueryString } from "@/shared/hooks/use-query-string"

export type SearchInputProps = {
	placeholder: string
	onChange?: (value: string) => void
	onEnter?: (value: string) => void
	debounce?: number
	isUrlSync?: boolean
}

export const SearchInput: FC<SearchInputProps> = ({
	placeholder,
	onChange,
	onEnter,
	debounce = 300,
	isUrlSync,
}) => {
	const pathname = usePathname()
	const router = useRouter();
	const searchParams = useSearchParams()
	const qParam = searchParams.get("q")

	const [ value, setValue ] = useState(qParam || "")
	const [ debouncedSearchValue ] = useDebouncedValue(value, debounce)

	const { createQueryString } = useQueryString()

	useEffect(() => {
		onChange?.(debouncedSearchValue)

		if (isUrlSync) {
			router.push(`${pathname}?${createQueryString("q", debouncedSearchValue)}`);
		}
	}, [ debouncedSearchValue ])

	const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
		if (e.key === "Enter") {
			onEnter?.(e.currentTarget.value)

			if (!isUrlSync) {
				router.push(`${pathname}?${createQueryString("q", e.currentTarget.value)}`);
			}
		}
	}

	return (
		<Input
			placeholder={ placeholder }
			leftSection={ <Search /> }
			onKeyDown={ onKeyDown }
			onChange={ (e) => setValue(e.currentTarget.value) }
			value={ value }
			classNames={{
				input: "!pl-[40px]",
			}}
		/>
	)
}