"use client"

import { FC, useState } from "react"
import { Button } from "@/shared"
import { Heart } from "lucide-react"
import { useLikeApi } from "@/feature/like-button/api/use-like-api"
import { useUnlikeApi } from "@/feature/like-button/api/use-unlike-api"
import { clsx } from "clsx"
import styles from "./styles.module.scss"

type Props = {
	id: number,
	count: number
	liked: boolean
};

export const LikeButton: FC<Props> = ({ id, count, liked }) => {
	const [ localCount, setLocalCount ] = useState(count)
	const [ localLiked, setLocalLiked ] = useState(liked)

	const { mutate: likeApi } = useLikeApi({
		onSuccess: () => {
			setLocalCount(localCount + 1)
			setLocalLiked(true)
		}
	})

	const { mutate: unlikeApi } = useUnlikeApi({
		onSuccess: () => {
			setLocalCount(localCount - 1)
			setLocalLiked(false)
		}
	})

	const clickHandle = () => {
		if (!localLiked) {
			likeApi(id)
		} else {
			unlikeApi(id)
		}
	}

	return (
		<Button
			variant="ghost"
			className={ clsx("flex gap-2 p-2", {
				[styles.liked]: localLiked
			}) }
			onClick={ clickHandle }
		>
			<Heart />
			<span className="font-bold">{ localCount }</span>
		</Button>
	)
}