import React, { FC, useEffect, useState } from "react"
import { Meta } from "../../../../../global"
import { Pagination, PaginationRootProps } from "@mantine/core"
import { usePathname, useRouter, useSearchParams } from "next/navigation"
import { useQueryString } from "@/shared/hooks/use-query-string"

import styles from "./styles.module.scss"

type Props = {
	meta: Meta | null | undefined
	onChange?: (value: number) => void
} & Omit<PaginationRootProps, "total" | "onChange">

export const CustomPagination: FC<Props> = ({ meta, onChange, ...props }) => {
	const searchParams = useSearchParams();
	const { createQueryString } = useQueryString()

	const page = searchParams.get("page");
	const qParam = searchParams.get("q");

	const pathname = usePathname();
	const { push } = useRouter();

	const [ currentPage, setCurrentPage ] = useState(Number(page) || meta?.current_page || 1);

	useEffect(() => {
		if (meta) {
			const validPage = currentPage > meta?.last_page ? meta?.last_page : currentPage;
			setCurrentPage(validPage);
		}
	}, [ meta?.current_page ]);


	const setPageHandle = (page: number) => {
		if (page !== currentPage) {
			push(`${pathname}?${createQueryString("page", page)}`, { scroll: true });
			setCurrentPage(page);
			onChange?.(page);
		}
	}

	useEffect(() => {
		if (qParam) {
			setCurrentPage(1)
		}
	}, [ qParam ])

	return (
		meta && meta.total > 0 && (
			<Pagination
				{ ...props }
				onChange={ (value) => setPageHandle(value) }
				total={ meta.last_page }
				value={ currentPage }
				classNames={{
					control: styles.control,
				}}
			/>
		)
	);
};