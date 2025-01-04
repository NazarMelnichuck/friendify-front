import { FC } from "react"
import { ButtonPreviousPage } from "@/feature/button-previous-page"
import { UserImage } from "@/shared"

type Props = {
	image: string;
	username: string;
};

export const MessagesHeader: FC<Props> = ({ username, image }) => {
	return (
		<div className="flex items-center gap-4 w-full p-3 bg-white">
			<ButtonPreviousPage className="md:hidden" />
			<UserImage
				image={ image }
				username={ username }
			/>
			<span className="">{ username }</span>
		</div>
	)
}