import { Block } from "@/shared"
import { SignUpForm } from "@/feature/sign-up"

export default function RegistrationPage() {
	return (
		<div className="flex justify-center items-center h-dvh">
			<Block
				classNames={{
					root: "!h-auto"
				}}
			>
				<h1 className="text-base font-bold text-center mb-4">
					Sign Up
				</h1>
				<SignUpForm />
			</Block>
		</div>
	);
};