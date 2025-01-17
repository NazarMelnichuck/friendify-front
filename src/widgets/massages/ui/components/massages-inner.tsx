import { FC, Fragment } from "react"
import { Message } from "@/widgets/massages/api/use-get-messages-api"
import { compareMessageDate } from "@/widgets/massages/model/compare-message-date"
import { MessageItem } from "@/entities/massage-item"

type Props = {
	messages: Message[]
}

export const MassagesInner: FC<Props> = ({ messages }) => {
	return messages?.map((item, index) => {
		const date = compareMessageDate(index === 0 ? null : messages[index - 1], item)

		return (
			<Fragment key={ item.id }>
				{ date && (
					<span className="self-center sticky top-0 my-2 py-1 px-4 rounded-2xl bg-green-300 text-[14px] dark:bg-blue-100/30">
						{ date }
					</span>
				) }
				<MessageItem data={ item } />
			</Fragment>
		)
	})
}
