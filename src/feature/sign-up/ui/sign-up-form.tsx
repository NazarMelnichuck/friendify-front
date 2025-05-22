"use client"

import React, { FC, useEffect } from "react"
import { FormProvider, useForm } from "react-hook-form"

import { Button, ErrorLabel, FormInput, useSetFormErrors } from "@/shared"
import { zodResolver } from "@hookform/resolvers/zod"

import { getSignUpSchema } from "@/feature/sign-up/model/types"
import { useSignUpApi } from "@/feature/sign-up/api/use-sign-up-api"
import { useAuth } from "@/app/providers/auth/auth-provider"
import { useTranslations } from "next-intl"
import { z } from "zod"

export const SignUpForm: FC = () => {
	const t = useTranslations("Auth")

	const Schema = getSignUpSchema(t)

	const methods = useForm<z.infer<typeof Schema>>({
		resolver: zodResolver(Schema),
	})

	const { mutate, data, isLoading, status, error } = useSignUpApi()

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
					name="email"
					placeholder={ t("Form.Placeholder.email") }
				/>
				<FormInput
					name="username"
					placeholder={ t("Form.Placeholder.username") }
				/>
				<FormInput
					name="password"
					placeholder={ t("Form.Placeholder.password") }
					type="password"
				/>
				<FormInput
					name="c_password"
					placeholder={ t("Form.Placeholder.confirmPassword") }
					type="password"
				/>
				<Button
					disabled={ isLoading }
					isLoading={ isLoading }
					type="submit"
				>
					{ t("Links.signUp") }
				</Button>
			</form>
			{ error && (
				<ErrorLabel error={ error.message } />
			) }
		</FormProvider>
	)
}
