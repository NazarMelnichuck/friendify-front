import React, { FC } from "react"
import { Carousel, CarouselSlide } from "@mantine/carousel"

type Props = {
	images: string[]
	height?: number
};

export const ImageSlider: FC<Props> = ({ images, height = 300 }) => {
	return (
		images && (
			images.length > 1 ? (
				<Carousel
					withIndicators
					styles={{
						slide: {
							maxHeight: `${height}px`
						}
					}}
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
			) : (
				<img
					src={ images[0] }
					alt="image"
					className="object-contain"
					style={{
						maxHeight: `${height}px`
					}}
				/>
			)
		)
	)
}