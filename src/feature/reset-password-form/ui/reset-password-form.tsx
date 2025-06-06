"use client"

import React, { FC, useEffect } from "react"
import { FormProvider, useForm } from "react-hook-form"

import { Button, ErrorLabel, FormInput } from "@/shared"
import { zodResolver } from "@hookform/resolvers/zod"

import { useTranslations } from "next-intl"
import { useResetPasswordApi } from "@/feature/reset-password-form/api/use-reset-password-api"
import { getResetPasswordSchema, ResetPasswordFormType } from "@/feature/reset-password-form/model/types"

type Props = {
	onSuccess?: (isSuccess: boolean) => void,
}

export const ResetPasswordForm: FC<Props> = ({ onSuccess }) => {
	const t = useTranslations("UpdatePassword")

	const schema = getResetPasswordSchema(t);

	const methods = useForm<ResetPasswordFormType>({
		resolver: zodResolver(schema),
	});

	const { mutate, isLoading, error, isSuccess } = useResetPasswordApi()

	useEffect(() => {
		onSuccess?.(isSuccess);
	}, [ isSuccess ])

	return (
		<FormProvider { ...methods }>
			<form
				className="flex flex-col gap-4 mb-2"
				onSubmit={ methods.handleSubmit((data) => mutate(data)) }
			>
				<FormInput
					name="email"
					placeholder={ t("Form.Placeholder.email") }
				/>
				<Button
					disabled={ isLoading }
					isLoading={ isLoading }
					type="submit"
				>
					{ t("sendEmail") }
				</Button>
			</form>
			{ error && (
				<ErrorLabel error={ error.message } />
			) }
		</FormProvider>
	)
}
