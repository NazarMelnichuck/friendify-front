import { Block } from "@/shared"
import { SignUpForm } from "@/feature/sign-up"
import Link from "next/link"
import { Metadata } from "next"
import { getTranslations } from "next-intl/server"

export const generateMetadata = async (): Promise<Metadata> => {
	const t = await getTranslations("Auth")

	return {
		title: `Friendify | ${t("Links.signUp")}`,
	}
}


export default async function RegistrationPage() {
	const t = await getTranslations("Auth")

	return (
		<Block
			classNames={{
				root: "!h-auto"
			}}
		>
			<h1 className="text-base font-bold text-center mb-4">
				{ t("Links.signUp") }
			</h1>
			<SignUpForm />
			<div className="text-center">
				<span>{ t("Links.youHaveAccount") }</span>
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