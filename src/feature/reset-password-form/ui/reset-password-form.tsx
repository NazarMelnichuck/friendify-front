"use client"

import React, { FC } from "react"
import { FormProvider, useForm } from "react-hook-form"

import { Button, ErrorLabel, FormInput } from "@/shared"
import { zodResolver } from "@hookform/resolvers/zod"

import { useTranslations } from "next-intl"
import { getRecoverPasswordSchema, RecoverPasswordFormType } from "@/feature/reset-password-form/model/types"
import { useRecoverPasswordApi } from "@/feature/reset-password-form/api/use-recover-password-api"

export const ResetPasswordForm: FC = () => {
	const t = useTranslations("UpdatePassword")

	const schema = getRecoverPasswordSchema(t);

	const methods = useForm<RecoverPasswordFormType>({
		resolver: zodResolver(schema),
	});

	const { mutate, isLoading, error } = useRecoverPasswordApi()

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
