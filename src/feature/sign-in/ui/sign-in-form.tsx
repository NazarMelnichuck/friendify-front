"use client";

import { FC, useEffect } from "react";
import { FormProvider, useForm } from "react-hook-form";

import { Button, FormInput } from "@/shared";
import { useSignInApi } from "@/feature/sign-in/api/use-sign-in-api";
import { zodResolver } from "@hookform/resolvers/zod";

import { LoginForm, Schema } from "@/feature/sign-in/model/types";
import { redirect } from "next/navigation";
import { ErrorResponse } from "@/shared/api/types";

export const SignInForm: FC = ({}) => {
	const methods = useForm<LoginForm>({
		resolver: zodResolver(Schema),
	})

	const { mutate, isLoading, status, isError, error } = useSignInApi()

	useEffect(() => {
		if (status === "success") redirect("/")
	}, [status]);

	const singIn = (data: LoginForm) => {
		console.log(data)
		mutate(data)
	}

	return (
		<FormProvider {...methods}>
			<form
				className="flex flex-col gap-4 mb-2"
				onSubmit={methods.handleSubmit(singIn)}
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
					disabled={isLoading}
					type="submit"
				>
					Sign In
				</Button>
			</form>
			{/*{*/}
			{/*	isError &&*/}
			{/*	<span className="text-error">*/}
			{/*		{(error as ErrorResponse).error.message}*/}
			{/*	</span>*/}
			{/*}*/}
		</FormProvider>
	);
};