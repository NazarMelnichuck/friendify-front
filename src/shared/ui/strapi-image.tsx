import { FC } from "react";
import { getStrapiMedia } from "@/shared/lib/strapi-helpers";

type Props = {
    src: string
    alt: string
    className?: string
};

export const StrapiImage: FC<Props> = ({ src, alt, className }) => {

	const imgUrl = getStrapiMedia(src);

	return (
		<img
			src={imgUrl || ""}
			alt={alt}
			className={className}
		/>
	);
};