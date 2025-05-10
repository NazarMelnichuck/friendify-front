import { Block } from "@/shared"
import { SignUpForm } from "@/feature/sign-up"
import Link from "next/link"
import { Metadata } from "next"

export const metadata: Metadata = {
	title: "Friendify | Sign Up",
}

export default function RegistrationPage() {
	return (
		<Block
			classNames={{
				root: "!h-auto"
			}}
		>
			<h1 className="text-base font-bold text-center mb-4">
				Sign Up
			</h1>
			<SignUpForm />
			<div className="text-center">
				<span>You have account?</span>
				{ " " }
				<Link
					href="/sign-in"
					className="text-sm text-blue-500 hover:underline"
				>
					Sign up
				</Link>
			</div>
		</Block>
	);
};