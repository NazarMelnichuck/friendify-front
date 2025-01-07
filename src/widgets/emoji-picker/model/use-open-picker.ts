import React, { useEffect, useState } from "react"

type Params = {
	emojiRefBtnRef: React.RefObject<HTMLButtonElement>
	emojiPickerRef: React.RefObject<HTMLDivElement>
}

export const useOpenPicker = ({ emojiPickerRef, emojiRefBtnRef }: Params) => {
	const [isOpen, setIsOpen] = useState(false)

	const toggleEmojiPicker = () => {
		setIsOpen((prev) => !prev)
	}

	useEffect(() => {
		const handleClickOutside = (event: MouseEvent) => {
			if (
				emojiPickerRef.current &&
				!emojiPickerRef.current.contains(event.target as Node) &&
				emojiRefBtnRef.current &&
				!emojiRefBtnRef.current.contains(event.target as Node)
			) {
				setIsOpen(false)
			}
		}

		document.addEventListener("mousedown", handleClickOutside)

		return () => {
			document.removeEventListener("mousedown", handleClickOutside)
		}
	}, [])

	return { isOpen, toggleEmojiPicker }
}
