"use client"

import React, { FC, useEffect } from "react"
import { FormProvider, useForm } from "react-hook-form"

import { Button, ErrorLabel, FormInput } from "@/shared"
import { useSignInApi } from "@/feature/sign-in/api/use-sign-in-api"
import { zodResolver } from "@hookform/resolvers/zod"

import { useTranslations } from "next-intl"
import { getSignInSchema, LoginForm } from "@/feature/sign-in/model/types"
import { Google } from "@/shared/assets/images"
import { useGoogleSignInApi } from "@/feature/sign-in/api/use-google-sign-in-api"
import { clsx } from "clsx"

type Props = {
	googleCode?: string | null;
}

export const SignInForm: FC<Props> = ({ googleCode }) => {
	const t = useTranslations("Auth")

	const schema = getSignInSchema(t);

	const methods = useForm<LoginForm>({
		resolver: zodResolver(schema),
	});

	const { mutate, isLoading, error } = useSignInApi()
	const { mutate: googleApi, isLoading: isGoogleApiLoading } = useGoogleSignInApi()

	useEffect(() => {
		if (googleCode) googleApi({ code: googleCode });
	}, [ googleCode ])

	const onGoogleAuth = () => {
		window.location.href = `${process.env.NEXT_PUBLIC_API_URL}/api/auth/google/login`;
	}

	return (
		<div
			className={ clsx({
				"pointer-events-none opacity-60": isGoogleApiLoading
			}) }
		>
			<FormProvider { ...methods }>
				<form
					className="flex flex-col gap-4 mb-4"
					onSubmit={ methods.handleSubmit((data) => mutate(data)) }
				>
					<FormInput
						name="email"
						placeholder={ t("Form.Placeholder.email") }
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
				<div className="mb-2">
					<Button
						className="w-full"
						onClick={ onGoogleAuth }
					>
						<img
							src={ Google.src }
							className="w-5 h-5 mr-2"
							alt="google"
						/>
						{ t("Links.googleSignIn") }
					</Button>
				</div>
				{ error && (
					<ErrorLabel error={ error.message } />
				) }
			</FormProvider>
		</div>
	)
}
