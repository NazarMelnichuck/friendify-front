import { EmojiClickData } from "emoji-picker-react"

type EmojiHandlersType = {
	click: (emoji: EmojiClickData) => EmojiClickData
}

export const EmojiHandlers: EmojiHandlersType = {
	click(emoji) {
		return emoji
	},
}
