import { FC } from "react"
import { Block, ImageSlider } from "@/shared"

type Props = {
	actions: React.ReactNode
};

const images = [
	"https://picsum.photos/200/700",
	"https://picsum.photos/500/700",
	"https://picsum.photos/500/500",
	"https://picsum.photos/500/400",
]

export const PostItem: FC<Props> = ({ actions }) => {
	return (
		<Block
			classNames={{
				container: "flex flex-col gap-4"
			}}
		>
			<ImageSlider images={ images } />
			<p>
				Lorem ipsum dolor sit amet, consectetur adipiscing elit,
				sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
				Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip
				ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate
				velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat
				non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
			</p>
			<div>
				{ actions }
			</div>
		</Block>
	)
}