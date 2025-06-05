import { FC, useEffect } from "react"
import { FormProvider, useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { Button, ErrorLabel, FormInput } from "@/shared"
import { useTranslations } from "next-intl"
import { getUpdatePasswordSchema, UpdatePasswordFormType } from "@/feature/update-password-form/model/types"
import { useUpdatePasswordApi } from "@/feature/update-password-form/api/use-update-password-api"

type Props = {
	onSuccess?: () => void
};

export const UpdatePasswordForm: FC<Props> = ({ onSuccess }) => {
	const t = useTranslations("UpdatePassword")

	const Schema = getUpdatePasswordSchema(t)
	const methods = useForm<UpdatePasswordFormType>({
		resolver: zodResolver(Schema),
	})

	const { mutate, isLoading, error, isSuccess } = useUpdatePasswordApi()

	useEffect(() => {
		if (isSuccess) onSuccess?.()
	}, [ isSuccess ])

	return (
		<div className="flex flex-col items-end gap-2">
			<FormProvider { ...methods }>
				<form
					className="flex flex-col gap-2 w-full"
					onSubmit={ methods.handleSubmit((data) => mutate(data)) }
				>
					<FormInput
						name="old_password"
						placeholder={ t("Form.Placeholder.oldPassword") }
						type="password"
					/>
					<FormInput
						name="new_password"
						placeholder={ t("Form.Placeholder.newPassword") }
						type="password"
					/>
					<FormInput
						name="new_password_confirmation"
						placeholder={ t("Form.Placeholder.confirmNewPassword") }
						type="password"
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