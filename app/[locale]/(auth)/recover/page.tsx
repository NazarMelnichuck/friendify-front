import { Block } from "@/shared"
import Link from "next/link"
import { Metadata } from "next"
import { getTranslations } from "next-intl/server"
import { RecoverPasswordForm } from "@/feature/recover-password-form"
import { PasswordRecover } from "@/widgets/password-recover/ui/password-recover"

export const generateMetadata = async (): Promise<Metadata> => {
	const t = await getTranslations("UpdatePassword")

	return {
		title: `Friendify | ${t("Seo.Recover.title")}`,
	}
}

type Params = {
	searchParams: Promise<{
		token: string
		email: string
	}>,
}

export default async function ForgotPage({ searchParams }: Params) {
	const t = await getTranslations("UpdatePassword")

	const params = await searchParams
	const token = params.token
	const email = params.email

	return (
		<Block
			classNames={{
				root: "!h-auto"
			}}
		>
			<PasswordRecover
				token={ token }
				email={ email }
			/>
		</Block>
	);
};