import { FC } from "react";
import { cn } from "@/shared/lib/utils";

type Props = {
	image: string,
	text: string,
	isSelf: boolean
};

export const Item: FC<Props> = ({ image, text, isSelf }) => {
	return (
		<div className="flex flex-col gap-5">
			<div className={cn("flex items-center gap-3", {
				"self-end": isSelf,
				"flex-row-reverse": isSelf,
			})}>
				<img
					src={image}
					className="rounded-full w-10 h-10 object-cover"
					alt="avatar"
				/>
				<div className={cn("bg-blue-950 px-4 py-3 rounded-3xl", {
					"rounded-br-none": isSelf,
					"rounded-bl-none": !isSelf,
				})}>
					<span className="text-white">{text}</span>
				</div>
			</div>
		</div>
	);
};