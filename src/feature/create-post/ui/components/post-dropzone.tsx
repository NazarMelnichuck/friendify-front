"use client"

import { FC, SyntheticEvent, useEffect, useState } from "react"
import { Image, Text } from "@mantine/core"
import {
	Dropzone,
	DropzoneIdle,
	FileRejection,
	FileWithPath,
	IMAGE_MIME_TYPE
} from "@mantine/dropzone"
import { Plus, Upload, X } from "lucide-react"
import { Controller, useFormContext } from "react-hook-form"

import styles from "@/shared/styles/ui/form.module.scss"
import { clsx } from "clsx"

type Props = {
	name: string;
	label?: string
};

export const PostDropzone: FC<Props> = ({ name, label, ...props }) => {
	const [ files, setFiles ] = useState<FileWithPath[]>([]);

	const {
		control,
		setValue,
	} = useFormContext();

	useEffect(() => {
		setValue(name, files);
	}, [ files ])

	const handleAddFile = (uploadedFiles: FileWithPath[]) => {
		uploadedFiles.forEach((file) => {
			const isFileExistInArray = files.find((el) => el.path == file.path);

			if (!isFileExistInArray) {
				setFiles((prevFiles) => {
					return [ ...prevFiles, file ];
				});
			}
		});
	};

	const removeFile = (e: SyntheticEvent, indexToRemove: number) => {
		e.stopPropagation();

		const updatedFiles = files.filter((_, index) => index !== indexToRemove);

		setFiles(updatedFiles);
		setValue(name, updatedFiles);
	}

	const previews = files.map((file, index) => {
		const imageUrl = URL.createObjectURL(file);

		return (
			<div
				className="relative z-10 w-[100px] h-[100px]"
				key={ index }
			>
				<button
					type="button"
					onClick={ (e) => removeFile(e, index) }
					className="absolute top-[-10px] right-[-10px] z-10 bg-red-600 text-white rounded-full p-1"
				>
					<X className="w-3 h-3" />
				</button>
				<Image
					className="object-cover w-full h-full"
					src={ imageUrl }
					onLoad={ () => URL.revokeObjectURL(imageUrl) }
					key={ index }
				/>
			</div>
		);
	});

	return (
		<Controller
			defaultValue={ [] }
			name={ name }
			control={ control }
			render={
				() => (
					<>
						{ label &&
							<span className="text-[12px] text-gray-700">{ label }</span>
						}
						<Dropzone
							onDrop={ handleAddFile }
							onReject={ (files: FileRejection[]) => console.log("rejected files", files) }
							accept={ IMAGE_MIME_TYPE }
							classNames={{
								root: clsx(styles.input)
							}}
							enablePointerEvents
							{ ...props }
						>
							{ !files.length ? (
								<div className="flex flex-col items-center gap-3">
									<DropzoneIdle>
										<Upload />
									</DropzoneIdle>
									<div>
										<Text
											size="xl"
											inline
											className="text-center"
										>
											Drag images here or click to select files
										</Text>
										<Text
											size="sm"
											c="dimmed"
											inline
											mt={ 7 }
											className="text-center"
										>
											Attach as many files as you like, each file should not exceed 5mb
										</Text>
									</div>
								</div>
							) : (
								<div className="grid grid-cols-[repeat(auto-fill,_100px)] grid-rows-[repeat(auto-fill,_100px)] gap-4">
									{ previews }
									<div
										className="flex justify-center items-center text-gray-500
									border border-gray-500 border-dashed min-w-[100px] min-h-[100px]"
									>
										<Plus />
									</div>
								</div>
							) }
						</Dropzone>
					</>
				)
			}
		/>
	)
}