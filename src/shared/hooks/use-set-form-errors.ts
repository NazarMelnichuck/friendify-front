"use client"

import { useEffect } from "react"
import { FieldPath, FieldValues, UseFormSetError } from "react-hook-form"

type Params<TFieldValues extends FieldValues> = {
	errors?: Record<string, string[]>;
	setError: UseFormSetError<TFieldValues>;
};

export const useSetFormErrors = <TFieldValues extends FieldValues>({ errors, setError }: Params<TFieldValues>) => {
	const setMessages = (messages: string | string[]) => {
		if (Array.isArray(messages)) {
			return messages.join(", ");
		}

		return messages;
	};

	useEffect(() => {
		if (!errors) return;

		Object.entries(errors).forEach(([ field, messages ]) => {
			setError(field as FieldPath<TFieldValues>, {
				type: "server",
				message: setMessages(messages),
			});
		});
	}, [ errors, setError ]);
};