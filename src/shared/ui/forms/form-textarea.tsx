import { FC } from "react";
import { Controller, useFormContext } from "react-hook-form";
import { Textarea } from "@/shared"

type Props = {
    name: string;
    placeholder: string;
	className?: string;
};

export const FormTextarea: FC<Props> = ({ name, placeholder, className }) => {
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
						<Textarea
							placeholder={ placeholder }
							className={ className }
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