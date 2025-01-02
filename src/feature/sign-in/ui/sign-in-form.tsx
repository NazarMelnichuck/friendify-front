"use client"

import React, { FC, useEffect } from "react"
import { FormProvider, useForm } from "react-hook-form"

import { Button, FormInput, useUserStore } from "@/shared"
import { useSignInApi } from "@/feature/sign-in/api/use-sign-in-api"
import { zodResolver } from "@hookform/resolvers/zod"

import { LoginForm, Schema } from "@/feature/sign-in/model/types"
import { redirect } from "next/navigation"

export const SignInForm: FC = () => {
	const methods = useForm<LoginForm>({
		resolver: zodResolver(Schema),
	})

	const { mutate, data, isLoading, status, error } = useSignInApi()

	const { setUser } = useUserStore()

	useEffect(() => {
		if (status === "success") {
			setUser(data.user)
			redirect("/")
		}
	}, [ status ])

	const singIn = (data: LoginForm) => {
		mutate(data);
	}

	return (
		<FormProvider { ...methods }>
			<form
				className="flex flex-col gap-4 mb-2"
				onSubmit={ methods.handleSubmit(singIn) }
			>
				<FormInput
					name="email"
					placeholder="Email"
				/>
				<FormInput
					name="password"
					placeholder="Password"
					type="password"
				/>
				<Button
					disabled={ isLoading }
					isLoading={ isLoading }
					type="submit"
				>
					Sign In
				</Button>
			</form>
			{ error && (
				<p className="text-error text-sm">
					{ error.message }
				</p>
			) }
		</FormProvider>
	)
}
