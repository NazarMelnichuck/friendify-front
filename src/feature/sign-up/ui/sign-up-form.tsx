"use client"

import React, { FC, useEffect } from "react"
import { FormProvider, useForm } from "react-hook-form"

import { Button, FormInput, useSetFormErrors, useUserStore } from "@/shared"
import { zodResolver } from "@hookform/resolvers/zod"

import { redirect } from "next/navigation"
import { Schema, SignUpFormType } from "@/feature/sign-up/model/types"
import { useSignUpApi } from "@/feature/sign-up/api/use-sign-up-api"

export const SignUpForm: FC = () => {
	const methods = useForm<SignUpFormType>({
		resolver: zodResolver(Schema),
	})

	const { mutate, data, isLoading, status, error } = useSignUpApi()

	useSetFormErrors({
		errors: error?.errors,
		setError: methods.setError
	})

	const { setUser } = useUserStore()

	useEffect(() => {
		if (status === "success") {
			setUser(data.user)
			redirect("/")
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
					placeholder="Email"
				/>
				<FormInput
					name="username"
					placeholder="Username"
				/>
				<FormInput
					name="password"
					placeholder="Password"
					type="password"
				/>
				<FormInput
					name="c_password"
					placeholder="Confirm Password"
					type="password"
				/>
				<Button
					disabled={ isLoading }
					isLoading={ isLoading }
					type="submit"
				>
					Sign Up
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
