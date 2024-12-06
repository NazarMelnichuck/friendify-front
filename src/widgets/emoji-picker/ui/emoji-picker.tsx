import React, { FC, useRef } from "react"
import { Smile } from "lucide-react"
import { Button } from "@/shared"
import data from "@emoji-mart/data"
import Picker from "@emoji-mart/react"
import { useOpenPicker } from "@/widgets/emoji-picker/model/use-open-picker"

type Props = {
	setEmoji: (emoji: undefined) => void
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
					className="absolute bottom-10 right-[-20px]"
					ref={emojiPickerRef}
				>
					<Picker
						data={data}
						onEmojiSelect={console.log}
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
