import React, { FC, useEffect } from "react"
import { Meta } from "../../../../global"

type PropsBase = {
	paginationMeta: Meta | null | undefined;
	containerRef: React.RefObject<HTMLDivElement>;
	rootMargin?: number;
	isFetching?: boolean;
	scrollDirection?: "top" | "bottom";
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
	onLoadBottomMore
}) => {
	const handleScroll = () => {
		const container = containerRef.current;

		if (container && paginationMeta && paginationMeta.current_page < paginationMeta.last_page) {
			const { scrollTop, scrollHeight, clientHeight } = container;

			if (scrollDirection === "top") {
				if (scrollHeight - Math.abs(scrollTop) === clientHeight) {
					onLoadTopMore?.(Number(paginationMeta?.current_page + 1))
				}
			}

			if (scrollDirection === "bottom") {
				if (Math.abs(scrollTop) <= rootMargin) {
					console.log("bottom")
					onLoadBottomMore?.(Number(paginationMeta?.current_page + 1))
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
