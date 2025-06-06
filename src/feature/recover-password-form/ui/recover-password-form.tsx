"use client"

import React, { FC, useEffect } from "react"
import { FormProvider, useForm } from "react-hook-form"

import { Button, ErrorLabel, FormInput, useSetFormErrors } from "@/shared"
import { zodResolver } from "@hookform/resolvers/zod"

import { useAuth } from "@/app/providers/auth/auth-provider"
import { useTranslations } from "next-intl"
import { useRecoverPasswordApi } from "@/feature/recover-password-form/api/use-recover-password-api"
import { getRecoverPasswordSchema, RecoverPasswordFormType } from "@/feature/recover-password-form/model/types"

export const RecoverPasswordForm: FC = () => {
	const t = useTranslations("UpdatePassword")

	const Schema = getRecoverPasswordSchema(t)

	const methods = useForm<RecoverPasswordFormType>({
		resolver: zodResolver(Schema),
	})

	const { mutate, data, isLoading, status, error } = useRecoverPasswordApi()

	useSetFormErrors({
		errors: error?.errors,
		setError: methods.setError
	})

	const { login } = useAuth()

	useEffect(() => {
		if (status === "success") {
			login(data.token, data.user)
		}
	}, [ status ])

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
					name="c_password"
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
