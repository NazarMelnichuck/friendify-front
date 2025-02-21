import React, { FC, useEffect } from "react"
import { useIntersection } from "@mantine/hooks"
import { Meta } from "../../../../global"

type Props = {
	paginationMeta: Meta | null | undefined
	containerRef: React.RefObject<HTMLDivElement>
	rootMargin?: number
	isFetching?: boolean
	onLoadMore: (page: number) => void
}

export const IntersectionPagination: FC<Props> = ({
	paginationMeta,
	containerRef,
	rootMargin = 200,
	isFetching,
	onLoadMore
}) => {
	// const { ref, entry } = useIntersection({
	// 	root: containerRef.current,
	// 	threshold: 0.1,
	// 	rootMargin: `${ rootMargin }px`
	// })
	//
	// useEffect(() => {
	// 	if (containerRef.current && paginationMeta) {
	// 		containerRef.current.style.position = "relative"
	// 	}
	// }, [ containerRef ])
	//
	// useEffect(() => {
	// 	if (entry?.isIntersecting && paginationMeta && paginationMeta?.current_page < paginationMeta?.last_page && !isFetching) {
	// 		onLoadMore(Number(paginationMeta?.current_page + 1))
	// 	}
	// }, [ entry?.isIntersecting ])
	//
	// return paginationMeta && <div ref={ ref }></div>

	useEffect(() => {
		const container = containerRef.current;

		const handleScroll = () => {
			if (container && paginationMeta) {
				const { scrollTop, scrollHeight, clientHeight } = container;

				if (scrollHeight - Math.abs(scrollTop) === clientHeight) {
					onLoadMore(Number(paginationMeta?.current_page + 1))
				}
			}
		};

		if (container) {
			container.addEventListener("scroll", handleScroll);
		}

		// Очистка при демонтажі
		return () => {
			if (container) {
				container.removeEventListener("scroll", handleScroll);
			}
		};
	}, [ containerRef, onLoadMore ]);

	return null
}
