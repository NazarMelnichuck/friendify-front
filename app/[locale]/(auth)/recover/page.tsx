import { Block } from "@/shared"
import Link from "next/link"
import { Metadata } from "next"
import { getTranslations } from "next-intl/server"
import { RecoverPasswordForm } from "@/feature/recover-password-form"

export const generateMetadata = async (): Promise<Metadata> => {
	const t = await getTranslations("UpdatePassword")

	return {
		title: `Friendify | ${t("Seo.Recover.title")}`,
	}
}

type Params = {
	searchParams: {
		token: string
		email: string
	}
}

export default async function ForgotPage({ searchParams }: Params) {
	const t = await getTranslations("UpdatePassword")

	const token = searchParams.token
	const email = searchParams.email

	return (
		<Block
			classNames={{
				root: "!h-auto"
			}}
		>
			<h1 className="text-base font-bold text-center mb-4">
				{ t("Text.resetPassword") }
			</h1>
			<RecoverPasswordForm
				token={ token }
				email={ email }
			/>
			<div className="text-center">
				<span>{ t("Text.rememberedPassword") }</span>
				{ " " }
				<Link
					href="/sign-in"
					className="text-sm text-blue-500 hover:underline"
				>
					{ t("Links.signIn") }
				</Link>
			</div>
		</Block>
	);
};