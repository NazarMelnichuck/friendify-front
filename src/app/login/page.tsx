import { SignInForm } from "@/feature/sign-in";
import { Block } from "@/shared"

export default function LoginPage() {
	return (
		<div className="flex justify-center items-center h-dvh">
			<Block
				classNames={{
					root: "!h-auto"
				}}
			>
				<h1 className="text-base font-bold text-center mb-4">
					Login
				</h1>
				<SignInForm />
			</Block>
		</div>
	);
};