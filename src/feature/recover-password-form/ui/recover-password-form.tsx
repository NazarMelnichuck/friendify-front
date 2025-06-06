"use client"

import React, { FC } from "react"
import { FormProvider, useForm } from "react-hook-form"

import { Button, ErrorLabel, FormInput, useSetFormErrors } from "@/shared"
import { zodResolver } from "@hookform/resolvers/zod"

import { useTranslations } from "next-intl"
import { useRecoverPasswordApi } from "@/feature/recover-password-form/api/use-recover-password-api"
import { getRecoverPasswordSchema, RecoverPasswordFormType } from "@/feature/recover-password-form/model/types"

type Props = {
	token: string
	email: string
}

export const RecoverPasswordForm: FC<Props> = ({ token, email }) => {
	const t = useTranslations("UpdatePassword")

	const Schema = getRecoverPasswordSchema(t)

	const methods = useForm<RecoverPasswordFormType>({
		resolver: zodResolver(Schema),
	})

	const { mutate, isLoading, error } = useRecoverPasswordApi(token, email)

	useSetFormErrors({
		errors: error?.errors,
		setError: methods.setError
	})

	return (
		<FormProvider { ...methods }>
			<form
				className="flex flex-col gap-4 mb-2"
				onSubmit={ methods.handleSubmit((data) => mutate(data)) }
			>
				<FormInput
					name="password"
					placeholder={ t("Form.Placeholder.newPassword") }
					type="password"
				/>
				<FormInput
					name="password_confirmation"
					placeholder={ t("Form.Placeholder.confirmNewPassword") }
					type="password"
				/>
				<Button
					disabled={ isLoading }
					isLoading={ isLoading }
					type="submit"
				>
					{ t("submit") }
				</Button>
			</form>
			{ error && (
				<ErrorLabel error={ error.message } />
			) }
		</FormProvider>
	)
}
