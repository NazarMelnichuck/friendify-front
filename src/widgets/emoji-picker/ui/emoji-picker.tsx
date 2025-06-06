import React, { FC, useRef } from "react"

import Picker from "@emoji-mart/react"
import data from "@emoji-mart/data"

import { Button } from "@/shared"

import { useOpenPicker } from "@/widgets/emoji-picker/model/use-open-picker"

import { Smile } from "lucide-react"

import "./style.scss"
import { useMediaQuery } from "@mantine/hooks"
import { useLocale } from "use-intl"

type Props = {
	setEmoji: (emoji: string) => void
}

export const EmojiPicker: FC<Props> = ({ setEmoji }) => {
	const emojiPickerRef = useRef<HTMLDivElement>(null)
	const emojiRefBtnRef = useRef<HTMLButtonElement>(null)

	const locale = useLocale()

	const xs = useMediaQuery("(max-width: 375px)")
	const sm = useMediaQuery("(min-width: 375px)")
	const md = useMediaQuery("(min-width: 768px)")

	const { toggleEmojiPicker, isOpen } = useOpenPicker({
		emojiPickerRef,
		emojiRefBtnRef,
	})

	const getEmojiPerLineCount = () => {
		if (md) return 10
		if (sm) return 8
		if (xs) return 7
		return 12
	}

	return (
		<div className="relative">
			{ isOpen && (
				<div
					className="absolute bottom-10 right-[-50px] md:right-[-20px]"
					ref={ emojiPickerRef }
				>
					<Picker
						data={ data }
						onEmojiSelect={ (e: { native: string }) =>
							setEmoji(e.native)
						}
						previewPosition="none"
						theme="light"
						perLine={ getEmojiPerLineCount() }
						locale={ locale }
					/>
				</div>
			) }

			<Button
				variant="ghost"
				className="p-2"
				type="button"
				onClick={ toggleEmojiPicker }
				ref={ emojiRefBtnRef }
			>
				<Smile />
			</Button>
		</div>
	)
}
