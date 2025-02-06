import { FC, Fragment, useEffect } from "react"
import { Message } from "@/widgets/massages/api/use-get-messages-api"
import { compareMessageDate } from "@/widgets/massages/model/compare-message-date"
import { MessageItem, MessageItemSkeleton } from "@/entities/massage-item"
import { IntersectionPagination } from "@/feature/intersection-pagination"
import { Meta } from "../../../../../global"
import { useMessagesContext } from "@/widgets/massages/model/messages-provider"
import { useSkeleton } from "@/shared/ui/skeleton"

type Props = {
	messages: Message[]
	meta: Meta
	isFetching: boolean
	onLoadMore: () => void
}

export const MassagesInner: FC<Props> = ({
	messages,
	meta,
	isFetching,
	onLoadMore
}) => {

	const skeletons = useSkeleton({
		component: <MessageItemSkeleton />,
		quantity: 3,
		isLoading: isFetching,
	})

	const { isNewMyMessage, setIsNewMyMessage, newMessages, messagesContainerRef } = useMessagesContext()

	useEffect(() => {
		if (isNewMyMessage) {
			messagesContainerRef.current?.scrollTo({
				top: 0,
				behavior: "instant"
			})
			setIsNewMyMessage?.(false)
		}
	}, [ isNewMyMessage ])

	const items = messages.map((item, index) => {
		const date = compareMessageDate(messages[index - 1], item)
		const newMessageId = newMessages.length && newMessages[newMessages.length - 1].id.toString()

		return (
			<Fragment key={ item.id }>
				{ date && (
					<span className="self-center sticky top-0 my-2 py-1 px-4 rounded-2xl bg-green-300 text-[14px] dark:bg-blue-100">
						{ date }
					</span>
				) }
				{ newMessageId === item.id.toString() && messagesContainerRef.current?.scrollTop < 0 && (
					<span
						className="self-center sticky top-0 my-2 py-1 px-4 rounded-2xl bg-green-300 text-[14px] dark:bg-blue-100"
						id="new_message_label"
					>
						New message
					</span>
				) }
				<MessageItem data={ item } />
			</Fragment>
		)
	})

	return (
		<div
			className="flex flex-col-reverse p-5 pb-8 h-full flex-grow overflow-y-scroll relative"
			ref={ messagesContainerRef }
		>
			<div className="flex flex-col gap-2">
				<IntersectionPagination
					paginationMeta={ meta }
					containerRef={ messagesContainerRef }
					rootMargin={ 1000 }
					isFetching={ isFetching }
					onLoadMore={ onLoadMore }
				/>
				{ skeletons }
				{ items }
			</div>
		</div>
	)
}
