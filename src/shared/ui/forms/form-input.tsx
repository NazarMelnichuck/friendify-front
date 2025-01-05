"use client";

import { FC } from "react";
import { Controller, useFormContext } from "react-hook-form";
import { Input } from "@/shared";

type Props = {
    name: string;
    placeholder: string;
	type?: string;
};

export const FormInput: FC<Props> = ({ name, placeholder, type }) => {
	const {
		control,
		formState: { errors },
	} = useFormContext();

	return (
		<Controller
			defaultValue=""
			name={ name }
			control={ control }
			render={
				({ field }) => (
					<div>
						<Input
							placeholder={ placeholder }
							type={ type ?? "text" }
							{ ...field }
						/>
						{ errors[name] && (
							<span className="text-error">{ errors[name]?.message as string }</span>
						) }
					</div>
				)
			}
		/>
	);
};