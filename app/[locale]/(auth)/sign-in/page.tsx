import { SignInForm } from "@/feature/sign-in";
import { Block } from "@/shared"
import Link from "next/link"
import { Metadata } from "next"

export const metadata: Metadata = {
	title: "Friendify | Sign In",
}

export default function LoginPage() {
	return (
		<Block
			classNames={{
				root: "!h-auto"
			}}
		>
			<h1 className="text-base font-bold text-center mb-4">
				Sign In
			</h1>
			<SignInForm />
			<div className="text-center">
				<span>Don't have an account?</span>
				{ " " }
				<Link
					href="/sign-up"
					className="text-sm text-blue-500 hover:underline"
				>
					Sign up
				</Link>
			</div>
		</Block>
	);
};