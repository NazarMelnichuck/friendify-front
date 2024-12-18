import React, { FC, useRef } from "react"

import Picker from "@emoji-mart/react"
import data from "@emoji-mart/data"

import { Button } from "@/shared"

import { useOpenPicker } from "@/widgets/emoji-picker/model/use-open-picker"

import { Smile } from "lucide-react"

type Props = {
	setEmoji: (emoji: string) => void
}

export const EmojiPicker: FC<Props> = ({ setEmoji }) => {
	const emojiPickerRef = useRef<HTMLDivElement>(null)
	const emojiRefBtnRef = useRef<HTMLButtonElement>(null)

	const { toggleEmojiPicker, isOpen } = useOpenPicker({
		emojiPickerRef,
		emojiRefBtnRef,
	})

	return (
		<div className="relative">
			{isOpen && (
				<div
					className="absolute bottom-10 right-[-70px] md:right-[-20px]"
					ref={emojiPickerRef}
				>
					<Picker
						data={data}
						onEmojiSelect={(e: { native: string }) =>
							setEmoji(e.native)
						}
						previewPosition="none"
						theme="light"
					/>
				</div>
			)}

			<Button
				variant="ghost"
				className="p-2"
				type="button"
				onClick={toggleEmojiPicker}
				ref={emojiRefBtnRef}
			>
				<Smile />
			</Button>
		</div>
	)
}
