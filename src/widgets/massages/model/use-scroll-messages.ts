import { useEffect, useLayoutEffect, useRef } from "react"
import { useNotificationsStore } from "@/shared/stores"
import { useMessagesContext } from "@/widgets/massages/model/messages-provider"
import { useUpdateMessageStatusApi } from "@/widgets/massages/api/use-update-message-status-api"

export const useScrollMessages = (friendName: string) => {
	const {
		isNewMyMessage,
		setIsNewMyMessage,
		messagesContainerRef,
		hasNewMessages
	} = useMessagesContext()

	const { chat } = useNotificationsStore();

	const newMessageLabelRef = useRef<HTMLDivElement | null>(null)
	const messageItemRef = useRef<IntersectionObserver | null>(null);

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
		const observer = new IntersectionObserver(
			(entries) => {
				entries.forEach((entry) => {
					if (entry.isIntersecting) {
						const messageId = Number(entry.target.getAttribute("data-id"));

						if (observedMessages.has(messageId)) return;

						const isRead = entry.target.getAttribute("data-is-read");
						const isOwner = entry.target.getAttribute("data-is-owner");

						if (isRead === "true") return;

						observedMessages.add(messageId);

						if (isOwner === "false") {
							mutate({ username: friendName, messageId });
						}

						chat.decrementNewMessage(messageId);

						observer.unobserve(entry.target);
					}
				});
			},
			{ threshold: 1.0 }
		);

		messageItemRef.current = observer;

		return () => observer.disconnect();
	}, []);

	useLayoutEffect(() => {
		console.log(hasNewMessages)
		if (newMessageLabelRef.current) {
			newMessageLabelRef.current.scrollIntoView({ behavior: "auto", block: "center" });
		}
	}, [ hasNewMessages ]);

	return {
		newMessageLabelRef,
		messageItemRef
	}
};