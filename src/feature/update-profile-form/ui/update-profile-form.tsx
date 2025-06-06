import { FC, useEffect, useState } from "react"
import { FormProvider, useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { Button, ErrorLabel, FormFile, FormInput, FormPhone, useUserStore } from "@/shared"
import { UpdateProfileSchema, UpdateProfileType } from "@/feature/update-profile-form/model/types"
import { useUpdateProfileApi } from "@/feature/update-profile-form/api/use-update-profile-api"
import { FormDate } from "@/shared/ui/forms/form-date"
import { useTranslations } from "next-intl"

type Props = {
	onSuccess?: () => void
};

export const UpdateProfileForm: FC<Props> = ({ onSuccess }) => {
	const [ isAvatarChange, setIsAvatarChange ] = useState(false)

	const t = useTranslations("EditProfile")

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
						placeholder={ t("Form.Placeholder.firstName") }
					/>
					<FormInput
						name="last_name"
						placeholder={ t("Form.Placeholder.lastName") }
					/>
					<FormInput
						name="status"
						placeholder={ t("Form.Placeholder.status") }
					/>
					<FormPhone
						name="phone"
						placeholder={ t("Form.Placeholder.phone") }
					/>
					<FormInput
						name="work"
						placeholder={ t("Form.Placeholder.work") }
					/>
					<FormDate
						name="birthday"
						placeholder={ t("Form.Placeholder.birthDate") }
					/>
					<FormInput
						name="location"
						placeholder={ t("Form.Placeholder.location") }
					/>
					<FormFile
						name="image"
						placeholder={ t("Form.Placeholder.image") }
						onChange={ () => setIsAvatarChange(true) }
						onDelete={ () => setIsAvatarChange(true) }
					/>
					{ error &&
						<ErrorLabel error={ error?.message } />
					}
					<Button
						type="submit"
						isLoading={ isLoading }
					>
						{ t("submit") }
					</Button>
				</form>
			</FormProvider>
		</div>
	)
}