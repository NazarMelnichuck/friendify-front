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
		const observer = new IntersectionObserver(
			(entries) => {
				entries.forEach((entry) => {
					if (!entry.isIntersecting) return;

					const messageId = Number(entry.target.getAttribute("data-id"));
					const isRead = entry.target.getAttribute("data-is-read") === "true";
					const isOwner = entry.target.getAttribute("data-is-owner") === "false";

					if (isRead || !isOwner || observedMessages.has(messageId)) return;

					observedMessages.add(messageId);

					if (window.scrollY === 0) {
						mutate({
							username: friendName,
							messageIds: Array.from(observedMessages),
						});

						observedMessages.clear();
					} else {
						if (!updateTimeout) {
							updateTimeout = setTimeout(() => {
								mutate({
									username: friendName,
									messageIds: Array.from(observedMessages),
								});

								observedMessages.clear();
								updateTimeout = null;
							}, 500);
						}
					}

				});
			},
			{ threshold: 1.0 }
		);

		messageItemRef.current = observer;

		return () => observer.disconnect();
	}, []);

	useLayoutEffect(() => {
		if (newMessageLabelRef.current) {
			newMessageLabelRef.current.scrollIntoView({ behavior: "auto", block: "center" });
		}
	}, [ hasNewMessages ]);

	return {
		newMessageLabelRef,
		messageItemRef
	}
};