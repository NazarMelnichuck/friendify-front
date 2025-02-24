import { useEffect, useLayoutEffect, useRef } from "react"
import { useNotificationsStore } from "@/shared/stores"
import { useMessagesContext } from "@/widgets/massages/model/messages-provider"
export const useScrollMessages = () => {
	const {
		isNewMyMessage,
		setIsNewMyMessage,
		messagesContainerRef,
		hasNewMessages
	} = useMessagesContext()

	const { chat } = useNotificationsStore();

	const newMessageLabelRef = useRef<HTMLDivElement | null>(null)
	const messageItemRef = useRef<IntersectionObserver | null>(null);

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
		messageItemRef.current = new IntersectionObserver(
			(entries) => {
				entries.forEach((entry) => {
					if (entry.isIntersecting) {
						const messageId = Number(entry.target.getAttribute("data-id"));
						chat.decrementNewMessage(messageId);
						messageItemRef.current?.unobserve(entry.target);
					}
				});
			},
			{ threshold: 1.0 }
		);

		return () => messageItemRef.current?.disconnect();
	}, [ chat.decrementNewMessage ]);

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