import { FC } from "react"
import { Carousel, CarouselSlide } from "@mantine/carousel"

type Props = {
	images: string[]
};

export const ImageSlider: FC<Props> = ({ images }) => {
	return (
		<Carousel
			withIndicators
			height={ 200 }
		>
			{ images.map((image, index) => (
				<CarouselSlide key={ index }>
					<img
						src={ image }
						alt={ image }
						className="object-contain w-full h-full"
					/>
				</CarouselSlide>
			)) }
		</Carousel>
	)
}