import React, { FC, InputHTMLAttributes } from "react"

import styles from "@/shared/styles/ui/form.module.scss"
import { Input, InputProps } from "@mantine/core"
import { cn } from "@/shared/lib/utils"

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
			{ ...props }
			styles={{
				input: {
					padding: "20px"
				}
			}}
			classNames={{
				wrapper: cn(styles.wrapper, classNames?.wrapper),
				input: cn(styles.input, classNames?.input),
				section	: cn(styles.section, classNames?.section),
			}}
		/>
	)
}