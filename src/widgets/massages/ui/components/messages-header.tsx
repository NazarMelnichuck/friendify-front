import { FC } from "react"
import { ButtonPreviousPage } from "@/feature/button-previous-page"

type Props = {
	image: string;
	username: string;
};

export const MessagesHeader: FC<Props> = ({ username, image }) => {

	return (
		<div className="flex items-center gap-4 w-full p-3 bg-white">
			<ButtonPreviousPage className="md:hidden" />
			<img
				src={image}
				className="w-10 h-10 rounded-full object-cover"
				alt="avatar"
			/>
			<span className="">{username}</span>
		</div>
	)
}