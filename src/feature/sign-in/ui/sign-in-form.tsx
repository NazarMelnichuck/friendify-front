"use client"

import React, { FC } from "react"
import { FormProvider, useForm } from "react-hook-form"

import { Button, ErrorLabel, FormInput } from "@/shared"
import { useSignInApi } from "@/feature/sign-in/api/use-sign-in-api"
import { zodResolver } from "@hookform/resolvers/zod"

import { useTranslations } from "next-intl"
import { getSignInSchema, LoginForm } from "@/feature/sign-in/model/types"

export const SignInForm: FC = () => {
	const t = useTranslations("Auth")

	const schema = getSignInSchema(t);

	const methods = useForm<LoginForm>({
		resolver: zodResolver(schema),
	});

	const { mutate, isLoading, error, isError } = useSignInApi()

	return (
		<FormProvider { ...methods }>
			<form
				className="flex flex-col gap-4 mb-2"
				onSubmit={ methods.handleSubmit((data) => mutate(data)) }
			>
				<FormInput
					name="email"
					placeholder={ t("Form.Placeholder.email") }
					type="email"
				/>
				<FormInput
					name="password"
					placeholder={ t("Form.Placeholder.password") }
					type="password"
				/>
				<Button
					disabled={ isLoading }
					isLoading={ isLoading }
					type="submit"
				>
					{ t("Links.signIn") }
				</Button>
			</form>
			{ error && (
				<ErrorLabel error={ error.message } />
			) }
		</FormProvider>
	)
}
