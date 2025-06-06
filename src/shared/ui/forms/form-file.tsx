"use client";

import { FC, useEffect, useState } from "react"
import { Controller, useFormContext } from "react-hook-form";
import { FileInput, FileInputProps } from "@mantine/core"
import { Trash2 } from "lucide-react"
import { Button } from "@/shared"

import styles from "@/shared/styles/ui/form.module.scss"
import { clsx } from "clsx"

type Props = {
    name: string;
	placeholder: string;
	onDelete?: (file: File) => void;
	onChange?: (file: File | null) => void;
};

const ValueComponent: FileInputProps["valueComponent"] = ({ value }) => {
	const [ imageUrl, setImageUrl ] = useState<string | null>(null)

	useEffect(() => {
		if (value instanceof File) {
			setImageUrl(URL.createObjectURL(value));
		} else {
			// @ts-ignore
			setImageUrl(value);
		}

		return () => {
			if (imageUrl) URL.revokeObjectURL(imageUrl);
		}
	}, [ value ]);

	if (!imageUrl || !value) {
		return null
	}

	return (
		<img
			src={ imageUrl }
			alt="Uploaded image"
			className="w-full h-full object-cover rounded-form-input"
		/>
	)
};

export const FormFile: FC<Props> = ({ name, placeholder, onDelete, onChange }) => {
	const {
		control,
		getValues,
		setValue,
		formState: { errors },
	} = useFormContext();

	return (
		<Controller
			name={ name }
			control={ control }
			defaultValue={ null }
			render={
				() => (
					<div>
						<div className="flex flex-row items-center gap-3">
							<FileInput
								placeholder={ placeholder }
								classNames={{
									root: "w-[150px]",
									input: clsx(
										"w-[150px] h-[150px] !p-2",
										[ styles.input ]
									),
									placeholder: "inline-block text-center w-full",
								}}
								value={ getValues(name) }
								valueComponent={ ValueComponent }
								onChange={ (file) => {
									onChange?.(file)
									setValue(name, file)
								} }
							/>
							{ getValues(name) && (
								<Button
									variant="destructive"
									type="button"
									onClick={ () => {
										onDelete?.(getValues(name))
										setValue(name, null)
									} }
								>
									<Trash2 />
								</Button>
							) }
						</div>

						{ errors[name] && (
							<span className="text-error">{ errors[name]?.message as string }</span>
						) }
					</div>
				)
			}
		/>
	);
};