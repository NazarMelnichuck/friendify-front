import { Block } from "@/shared"
import Link from "next/link"
import { Metadata } from "next"
import { getTranslations } from "next-intl/server"
import { PasswordReset } from "@/widgets/password-reset"

export const generateMetadata = async (): Promise<Metadata> => {
	const t = await getTranslations("UpdatePassword")

	return {
		title: `Friendify | ${t("Seo.Reset.title")}`,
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
			<PasswordReset />
			<div className="text-center mt-3">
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