import React, { FC, useEffect } from "react"
import { Meta } from "../../../../global"

type PropsBase = {
	paginationMeta: Meta | null | undefined;
	containerRef: React.RefObject<HTMLDivElement>;
	rootMargin?: number;
	isFetching?: boolean;
	scrollDirection?: "top" | "bottom";
	isColumnReverse?: boolean;
};

type Props = PropsBase &
	(
		{ scrollDirection: "top"; onLoadTopMore: (page: number) => void; onLoadBottomMore?: never } |
		{ scrollDirection: "bottom"; onLoadBottomMore: (page: number) => void; onLoadTopMore?: never } |
		{ scrollDirection?: undefined; onLoadTopMore: (page: number) => never; onLoadBottomMore: (page: number) => void }
	);

export const IntersectionPagination: FC<Props> = ({
	paginationMeta,
	containerRef,
	scrollDirection = "bottom",
	rootMargin = 200,
	isFetching,
	onLoadTopMore,
	onLoadBottomMore,
	isColumnReverse = false,
}) => {
	const handleScroll = () => {
		const container = containerRef.current;
		if (!container || isFetching || !paginationMeta) return;

		const nextPage = paginationMeta.current_page + 1;
		if (paginationMeta.current_page >= paginationMeta.last_page) return;

		const { scrollTop, scrollHeight, clientHeight } = container;

		if (scrollDirection === "top") {
			const distanceFromTop = scrollHeight + scrollTop - clientHeight;

			if (distanceFromTop <= rootMargin) {
				onLoadTopMore?.(nextPage);
			}
		}

		if (scrollDirection === "bottom") {
			if (isColumnReverse) {
				if (Math.abs(scrollTop) <= rootMargin) {
					onLoadBottomMore?.(nextPage);
				}
			} else {
				const distanceFromBottom = scrollHeight - scrollTop - clientHeight;
				if (distanceFromBottom <= rootMargin) {
					onLoadBottomMore?.(nextPage);
				}
			}
		}
	};
	useEffect(() => {
		const container = containerRef.current;

		if (container) {
			container.addEventListener("scroll", handleScroll);
		}

		return () => {
			if (container) {
				container.removeEventListener("scroll", handleScroll);
			}
		};
	}, [ containerRef, paginationMeta, scrollDirection, onLoadTopMore, onLoadBottomMore, rootMargin ]);

	return null
}
