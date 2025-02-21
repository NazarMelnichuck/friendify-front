import { FC, Fragment, useEffect, useLayoutEffect, useRef } from "react"
import { Message } from "@/widgets/massages/api/use-get-read-messages-api"
import { compareMessageDate } from "@/widgets/massages/model/compare-message-date"
import { MessageItem, MessageItemSkeleton } from "@/entities/massage-item"
import { IntersectionPagination } from "@/feature/intersection-pagination"
import { Meta } from "../../../../../global"
import { useMessagesContext } from "@/widgets/massages/model/messages-provider"
import { useSkeleton } from "@/shared/ui/skeleton"
import { useNotificationsStore } from "@/shared/stores"

type Props = {
	messages: Message[]
	meta: Meta
	chatId: number
	isFetching: boolean
	onLoadMore: () => void
}

export const MassagesInner: FC<Props> = ({
	messages,
	meta,
	chatId,
	isFetching,
	onLoadMore
}) => {
	const skeletons = useSkeleton({
		component: <MessageItemSkeleton />,
		quantity: 3,
		isLoading: isFetching,
	})

	const {
		isNewMyMessage,
		setIsNewMyMessage,
		newMessageId,
		containerScrollPos,
		messagesContainerRef,
		hasNewMessages
	} = useMessagesContext()

	const { chat } = useNotificationsStore();
	const observerRef = useRef<IntersectionObserver | null>(null);

	const newMessageLabelRef = useRef<HTMLDivElement | null>(null)

	useEffect(() => {
		if (isNewMyMessage) {
			messagesContainerRef.current?.scrollTo({
				top: 0,
				behavior: "instant"
			})
			setIsNewMyMessage?.(false)
		}
	}, [ isNewMyMessage ])

	useEffect(() => {
		observerRef.current = new IntersectionObserver(
			(entries) => {
				entries.forEach((entry) => {
					if (entry.isIntersecting) {
						const messageId = Number(entry.target.getAttribute("data-id"));
						chat.decrementNewMessage(messageId);
						observerRef.current?.unobserve(entry.target);
					}
				});
			},
			{ threshold: 1.0 }
		);

		return () => observerRef.current?.disconnect();
	}, [ chat.decrementNewMessage ]);

	useLayoutEffect(() => {
		if (newMessageLabelRef.current) {
			newMessageLabelRef.current.scrollIntoView({ behavior: "auto", block: "center" });
		}
	}, [ hasNewMessages ]);

	const items = messages.map((item, index) => {
		const date = compareMessageDate(messages[index - 1], item)
		const isNewMessage = messages.findIndex((message) => message.read_status === "unread") === index

		return (
			<Fragment key={ item.id }>
				{ date && (
					<span className="self-center sticky top-0 my-2 py-1 px-4 rounded-2xl bg-green-300 text-[14px] dark:bg-blue-100 scroll-mt-[50px]">
						{ date }
					</span>
				) }
				{ isNewMessage && containerScrollPos >= 0 && (
					<span
						className="top-0 my-2 w-full py-1 px-4 rounded-2xl text-center bg-green-300 text-[14px] dark:bg-blue-100 scroll-mt-[50px]"
						id="new_message_label"
						ref={ newMessageLabelRef }
					>
						New messages
					</span>
				) }
				<MessageItem
					ref={ (el) => {
						if (el) observerRef.current?.observe(el);
					} }
					data={ item }
				/>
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
