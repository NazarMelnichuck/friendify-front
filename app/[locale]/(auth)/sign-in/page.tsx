import { SignInForm } from "@/feature/sign-in";
import { Block } from "@/shared"
import Link from "next/link"
import { Metadata } from "next"
import { getTranslations } from "next-intl/server"

export const generateMetadata = async (): Promise<Metadata> => {
	const t = await getTranslations("Auth")

	return {
		title: `Friendify | ${t("Links.signIn")}`,
	}
}

type Props = {
	searchParams: Promise<{
		code?: string | null;
	}>
}

export default async function LoginPage({ searchParams }: Props) {
	const t = await getTranslations("Auth")

	const googleCode = (await searchParams).code || null;

	return (
		<Block
			classNames={{
				root: "!h-auto"
			}}
		>
			<h1 className="text-base font-bold text-center mb-4">
				{ t("Links.signIn") }
			</h1>
			<SignInForm googleCode={ googleCode } />
			<div className="text-center">
				<span>{ t("Links.noAccount") }</span>
				{ " " }
				<Link
					href="/sign-up"
					className="text-sm text-blue-500 hover:underline"
				>
					{ t("Links.signUp") }
				</Link>
			</div>
			<div className="text-center">
				<span>{ t("Text.forgotPassword") }</span>
				{ " " }
				<Link
					href="/reset"
					className="text-sm text-blue-500 hover:underline"
				>
					{ t("Links.forgotPassword") }
				</Link>
			</div>
		</Block>
	);
};