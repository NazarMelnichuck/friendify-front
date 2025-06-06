import { FC, Fragment } from "react"
import { compareMessageDate } from "@/widgets/massages/lib/compare-message-date"
import { MessageItem, MessageItemSkeleton } from "@/entities/massage-item"
import { IntersectionPagination } from "@/feature/intersection-pagination"
import { Meta, User } from "../../../../../global"
import { useMessagesContext } from "@/widgets/massages/model/messages-provider"
import { useSkeleton } from "@/shared/ui/skeleton"
import { Message } from "@/widgets/massages/model/types"
import { useScrollMessages } from "@/widgets/massages/model/use-scroll-messages"
import { useTranslations } from "next-intl"
import { AnimatePresence, motion } from "framer-motion"

type Props = {
	messages: Message[]
	friend: User
	readMeta: Meta
	unreadMeta: Meta
	chatId: number
	isFetching: boolean
	onLoadTopMore: (page: number) => void
	onLoadBottomMore: (page: number) => void
}

export const MassagesInner: FC<Props> = ({
	messages,
	friend,
	readMeta,
	unreadMeta,
	isFetching,
	onLoadTopMore,
	onLoadBottomMore
}) => {
	const skeletons = useSkeleton({
		component: <MessageItemSkeleton />,
		quantity: 3,
		isLoading: isFetching,
	})

	const t = useTranslations("Messages")

	const {
		messagesContainerRef,
		firstUnreadId,
		newMessagesCount,
	} = useMessagesContext()

	const { newMessageLabelRef, messageItemRef } = useScrollMessages(friend.username)

	const items = messages.map((item, index) => {
		const date = compareMessageDate(messages[index - 1], item)
		const isNewMessage = item.id === firstUnreadId;

		return (
			<Fragment key={ item.id }>
				{ date && (
					<span className="self-center sticky top-0 my-2 py-1 px-4 rounded-2xl bg-green-300 text-[14px] dark:bg-blue-100 scroll-mt-[50px]">
						{ date }
					</span>
				) }
				{ isNewMessage && (
					<span
						className="top-0 my-2 w-full py-1 px-4 rounded-2xl text-center bg-green-300 text-[14px] dark:bg-blue-100 scroll-mt-[50px]"
						id="new_message_label"
						ref={ newMessageLabelRef }
					>
						{ t("Messages.newMessage", {
							"count": newMessagesCount,
						}) }
					</span>
				) }
				<motion.div
					key={ item.id }
					initial={{ opacity: 0, y: 80 }}
					animate={{ opacity: 1, y: 0 }}
					exit={{ opacity: 0, y: -20 }}
					transition={{
						layout: { duration: 0.3 }
					}}
					layout
				>
					<MessageItem
						ref={ (el) => {
							if (el) messageItemRef.current?.observe(el);
						} }
						data={ item }
					/>
				</motion.div>
			</Fragment>
		)
	})

	return (
		<div
			className="flex flex-col-reverse p-5 pb-8 h-full flex-grow overflow-y-scroll relative"
			ref={ messagesContainerRef }
		>
			<div className="flex flex-col gap-2">
				{ !!items.length && (
					<IntersectionPagination
						paginationMeta={ readMeta }
						containerRef={ messagesContainerRef }
						scrollDirection="top"
						rootMargin={ 1000 }
						isFetching={ isFetching }
						onLoadTopMore={ onLoadTopMore }
					/>
				) }
				{ skeletons }
				<AnimatePresence mode="sync">
					{ items }
				</AnimatePresence>
				{ !!items.length && (
					<IntersectionPagination
						paginationMeta={ unreadMeta }
						containerRef={ messagesContainerRef }
						scrollDirection="bottom"
						rootMargin={ 1000 }
						isFetching={ isFetching }
						onLoadBottomMore={ onLoadBottomMore }
						isColumnReverse
					/>
				) }
			</div>
		</div>
	)
}
