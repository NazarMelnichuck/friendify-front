import { FC, useEffect, useState } from "react"
import { FormProvider, useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { Button, FormFile, FormInput, FormPhone, useUserStore } from "@/shared"
import { UpdateProfileSchema, UpdateProfileType } from "@/feature/update-profile-form/model/types"
import { useUpdateProfileApi } from "@/feature/update-profile-form/api/use-update-profile-api"
import { FormDate } from "@/shared/ui/forms/form-date"

type Props = {
	onSuccess?: () => void
};

export const UpdateProfileForm: FC<Props> = ({ onSuccess }) => {
	const [ isAvatarChange, setIsAvatarChange ] = useState(false)

	const methods = useForm<UpdateProfileType>({
		resolver: zodResolver(UpdateProfileSchema),
	})

	const { mutate, isLoading, error, isSuccess } = useUpdateProfileApi()
	const { user } = useUserStore()

	useEffect(() => {
		if (isSuccess) onSuccess?.()
	}, [ isSuccess ])

	useEffect(() => {
		Object.entries(user).forEach(([ key, value ]) => {

			if (value && key === "info") {
				Object.entries(value).forEach(([ infoKey, infoValue ]) => {
					if (infoKey === "birthday") {
						methods.setValue(infoKey as keyof UpdateProfileType, new Date(infoValue));
						return
					}
					methods.setValue(infoKey as keyof UpdateProfileType, infoValue);
				});
			}

			methods.setValue(key as keyof UpdateProfileType, value as string);
		});
	}, [ user ])

	const updateProfile = (data: UpdateProfileType) => {
		console.log(data)
		const formData = new FormData()

		Object.entries(data).forEach(([ key, value ]) => {
			if (value instanceof Date) {
				formData.append(key, value.toISOString())
			} else {
				formData.append(key, value ?? "")
			}
		})

		formData.append("is_avatar_change", isAvatarChange ? "1" : "0")

		mutate(formData)
	}

	return (
		<div className="flex flex-col items-end gap-2">
			<FormProvider { ...methods }>
				<form
					className="flex flex-col gap-2 w-full"
					onSubmit={ methods.handleSubmit(updateProfile) }
				>
					<FormInput
						name="first_name"
						placeholder="First name"
					/>
					<FormInput
						name="last_name"
						placeholder="Last name"
					/>
					<FormInput
						name="status"
						placeholder="Status"
					/>
					<FormPhone
						name="phone"
						placeholder="Phone"
					/>
					<FormInput
						name="work"
						placeholder="Work"
					/>
					<FormDate
						name="birthday"
						placeholder="Birthday"
					/>
					<FormInput
						name="location"
						placeholder="Location"
					/>
					<FormFile
						name="image"
						placeholder="Add image"
						onChange={ () => setIsAvatarChange(true) }
						onDelete={ () => setIsAvatarChange(true) }
					/>
					{ error &&
						<p className="text-error">{ error?.message }</p>
					}
					<Button
						type="submit"
						isLoading={ isLoading }
					>
						Save
					</Button>
				</form>
			</FormProvider>
		</div>
	)
}