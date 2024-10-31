import React, { FC, InputHTMLAttributes } from "react"

import styles from "./style.module.scss"
import { Input, InputFactory, InputProps, InputStylesNames } from "@mantine/core"
import { clsx } from "clsx"

type Props = {
	classNames?: {
		wrapper?: string
		input?: string
		section?: string
	}
} & InputProps & InputHTMLAttributes<HTMLInputElement>

export const CustomInput: FC<Props> = ({ classNames,...props }) => {
	return (
		<Input
			{...props}
			classNames={{
				wrapper: clsx(styles.wrapper, classNames?.wrapper),
				input: clsx(styles.input, classNames?.input),
				section	: clsx(styles.section, classNames?.section),
			}}
		/>
	)
}