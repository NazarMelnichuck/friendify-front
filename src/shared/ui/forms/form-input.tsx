"use client";

import { FC, useState } from "react"
import { Controller, useFormContext } from "react-hook-form";
import { ErrorLabel, Input } from "@/shared"
import { Eye, EyeOff } from "lucide-react";

type Props = {
    name: string;
    placeholder: string;
	type?: string;
};

export const FormInput: FC<Props> = ({ name, placeholder, type = "text" }) => {
	const [ showPassword, setShowPassword ] = useState(false)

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
							type={ type === "password" ? (showPassword ? "text" : "password") : type }
							rightSection={ type === "password" && (
								<button
									type="button"
									onClick={ () => setShowPassword(!showPassword) }
									className="p-1 text-white"
								>
									{ showPassword ? <EyeOff /> : <Eye /> }
								</button>
							) }

							rightSectionPointerEvents="all"
							{ ...field }
						/>
						{ errors[name] && (
							<ErrorLabel error={ errors[name]?.message as string } />
						) }
					</div>
				)
			}
		/>
	);
};