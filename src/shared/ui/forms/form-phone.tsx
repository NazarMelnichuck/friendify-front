"use client"

import { FC } from "react"
import { Controller, useFormContext } from "react-hook-form"
import { Input } from "@/shared"
import { usePhoneInput } from "react-international-phone"

type Props = {
	name: string;
	placeholder: string;
};

export const FormPhone: FC<Props> = ({ name, placeholder }) => {
	const {
		control,
		setValue,
		formState: { errors },
		getValues
	} = useFormContext();

	const {
		inputValue,
		handlePhoneValueChange,
	} = usePhoneInput({
		defaultCountry: "ua",
		onChange: ({ inputValue }) => {
			setValue(name, inputValue);
		},
		value: getValues(name),
	});

	return (
		<Controller
			control={ control }
			defaultValue=""
			name={ name }
			render={
				({ field }) => (
					<div>
						<Input
							{ ...field }
							value={ inputValue }
							placeholder={ placeholder }
							onChange={ (e) => {
								field.onChange(e);
								handlePhoneValueChange(e);
							} }
						/>
						{ errors[name] && (
							<span className="text-error">{ errors[name]?.message as string }</span>
						) }
					</div>
				)
			}
		/>
	);
}