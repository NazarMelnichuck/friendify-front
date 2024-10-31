import React, { FC, useEffect, useState } from "react"
import { Pagination, PaginationRootProps } from "@mantine/core"
import { usePathname, useRouter, useSearchParams } from "next/navigation"
import { Meta } from "../../../../../global"

type Props = {
	meta: Meta
	onChange: (value: number) => void
} & Omit<PaginationRootProps, "total" | "onChange">;

export const CustomPagination: FC<Props> = ({ meta, onChange, ...props }) => {
	const searchParams = useSearchParams()
	const page = searchParams.get("page")

	const [value, setValue] = useState(Number(page) || meta.current_page)

	const pathname = usePathname()
	const { push } = useRouter()

	useEffect(() => {
		if (value > meta.last_page) setValue(meta.last_page)
	}, [value])

	return (
		<Pagination
			{...props}
			onChange={(value) => {
				onChange(value)
				push(`${pathname}/?page=${value}`);
			}}
			total={meta.last_page}
			value={value}
		/>
	)
}