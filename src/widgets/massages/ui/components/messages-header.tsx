import { FC } from "react"
import { ButtonPreviousPage } from "@/feature/button-previous-page"
import { UserImage } from "@/shared"
import Link from "next/link"

type Props = {
	userId: number;
	image: string;
	username: string;
};

export const MessagesHeader: FC<Props> = ({ userId, username, image }) => {
	return (
		<div className="flex items-center gap-4 w-full p-3 bg-white">
			<ButtonPreviousPage className="md:hidden" />
			<Link
				href={ `/users/${userId}` }
				className="flex items-center gap-4"
			>
				<UserImage
					image={ image }
					username={ username }
				/>
				<span className="text-base">{ username }</span>
			</Link>
		</div>
	)
}