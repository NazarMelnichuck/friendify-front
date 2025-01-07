"use client";
import { DateInput, DatesProvider } from "@mantine/dates"
import styles from "@/shared/styles/ui/form.module.scss"

import { FC } from "react";
import { Controller, useFormContext } from "react-hook-form";

type Props = {
    name: string;
    placeholder: string;
};

export const FormDate: FC<Props> = ({ name, placeholder }) => {
	const {
		control,
		getValues,
		formState: { errors },
		setValue
	} = useFormContext();

	return (
		<Controller
			name={ name }
			control={ control }
			render={
				() => (
					<DatesProvider
						settings={{
							locale: "en",
							firstDayOfWeek: 0,
							weekendDays: [ 0 ],
							timezone: "UTC",
						}}
					>
						<DateInput
							value={ getValues(name) }
							onChange={ (newValue) => setValue(name, newValue) }
							placeholder={ placeholder }
							classNames={{
								wrapper: styles.wrapper,
								input: styles.input,
							}}
						/>
						{ errors[name] && (
							<span className="text-error">{ errors[name]?.message as string }</span>
						) }
					</DatesProvider>
				)
			}
		/>
	);
};