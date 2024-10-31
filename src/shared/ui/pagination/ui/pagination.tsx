import React, { FC, memo, useEffect, useState } from "react"
import { Meta } from "../../../../../global"
import { Pagination, PaginationRootProps } from "@mantine/core"
import { usePathname, useRouter, useSearchParams } from "next/navigation"

type Props = {
	meta: Meta | null | undefined
	onChange: (value: number) => void
} & Omit<PaginationRootProps, "total" | "onChange">

export const CustomPagination: FC<Props> = ({ meta, onChange, ...props }) => {
	const searchParams = useSearchParams();
	const page = searchParams.get("page");

	const pathname = usePathname();
	const { push } = useRouter();

	const [currentPage, setCurrentPage] = useState(Number(page) || meta?.current_page);
	const [metaData, setMetaData] = useState<Meta>()

	useEffect(() => {
		const urlPage = Number(page) || meta?.current_page;
		if (urlPage !== currentPage) {
			setCurrentPage(urlPage);
		}
	}, [page, meta?.current_page, currentPage]);

	useEffect(() => {
		if (meta) setMetaData(meta);
	}, [meta])

	const handleChange = (value: number) => {
		setCurrentPage(value);
		onChange(value);
		push(`${pathname}/?page=${value}`, { scroll: true });
	};

	return (
		metaData && metaData.total > 0 && (
			<Pagination
				{...props}
				onChange={handleChange}
				total={metaData.last_page}
				value={currentPage}
			/>
		)
	);
};