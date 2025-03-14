import { useEffect, useLayoutEffect, useRef } from "react"
import { useNotificationsStore } from "@/shared/stores"
import { useMessagesContext } from "@/widgets/massages/model/messages-provider"
import { useUpdateMessageStatusApi } from "@/widgets/massages/api/use-update-message-status-api"

export const useScrollMessages = (friendName: string) => {
	const {
		chatId,
		isNewMyMessage,
		setIsNewMyMessage,
		messagesContainerRef,
		hasNewMessages,
		containerScrollPos
	} = useMessagesContext()

	const { chat } = useNotificationsStore();

	const newMessageLabelRef = useRef<HTMLDivElement | null>(null)
	const messageItemRef = useRef<IntersectionObserver | null>(null);

	let updateTimeout: NodeJS.Timeout | null = null;

	const { mutate } = useUpdateMessageStatusApi()
	const observedMessages = new Set<number>();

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
		if (!chatId) return;

		const observer = new IntersectionObserver(
			(entries) => {
				entries.forEach((entry) => {
					if (!entry.isIntersecting) return;

					const messageId = Number(entry.target.getAttribute("data-id"));
					const isRead = entry.target.getAttribute("data-is-read") === "true";
					const isOwner = entry.target.getAttribute("data-is-owner") === "false";

					if (isRead || !isOwner || observedMessages.has(messageId)) return;

					observedMessages.add(messageId);
					chat.decrementNewMessage(chatId as number, Array.from(observedMessages));

					if (!updateTimeout) {
						updateTimeout = setTimeout(() => {
							fetchUpdateMessageStatus(Array.from(observedMessages));
							updateTimeout = null;
						}, 500);
					}
				});
			},
			{ threshold: 1.0 }
		);

		messageItemRef.current = observer;

		return () => observer.disconnect();
	}, [ chatId ]);

	useLayoutEffect(() => {
		if (newMessageLabelRef.current) {
			newMessageLabelRef.current.scrollIntoView({ behavior: "auto", block: "center" });
		}
	}, [ hasNewMessages ]);

	const fetchUpdateMessageStatus = (messageIds: number[]) => {
		mutate({
			username: friendName,
			messageIds
		})

		observedMessages.clear();
	}

	return {
		newMessageLabelRef,
		messageItemRef
	}
};