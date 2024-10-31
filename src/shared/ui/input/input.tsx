import React, { FC, InputHTMLAttributes } from "react"

import styles from "./style.module.scss"

type Props = {
	placeholder?: string
} & InputHTMLAttributes<HTMLInputElement>

export const Input: FC<Props> = ({ ...props }) => {
	return (
		<input
			className={styles.input}
			{...props}
		/>
	)
}