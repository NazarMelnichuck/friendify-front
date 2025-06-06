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

export default async function ForgotPage() {
	const t = await getTranslations("UpdatePassword")

	return (
		<Block
			classNames={{
				root: "!h-auto"
			}}
		>
			<h1 className="text-base font-bold text-center mb-4">
				{ t("Text.resetPassword") }
			</h1>
			<RecoverPasswordForm />
			<div className="text-center">
				<span>{ t("Text.rememberedPassword") }</span>
				{ " " }
				<Link
					href="/sign-up"
					className="text-sm text-blue-500 hover:underline"
				>
					{ t("Links.signIn") }
				</Link>
			</div>
		</Block>
	);
};