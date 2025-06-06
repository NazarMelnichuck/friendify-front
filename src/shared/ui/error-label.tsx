"use client"

import React, { FC } from "react"
import { useTranslations } from "next-intl"
import { clsx } from "clsx"

type Props = {
	error: string | undefined
	className?: string
};

export const ErrorLabel: FC<Props> = ({ error, className }) => {
	const t = useTranslations()
	const isIntlKey = typeof error === "string" && error.includes(".");

	return (
		<p className={ clsx("text-error text-sm", className) }>
			{ isIntlKey ? t(error as never) : error }
		</p>
	)
}