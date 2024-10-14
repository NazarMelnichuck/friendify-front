import { SignInForm } from "@/feature/sign-in";

export default function LoginPage() {
	return (
		<div className="flex justify-center items-center h-dvh bg-blue-900/90">
			<div className="bg-blue-950 p-6 rounded-2xl text-white">
				<h1 className="mb-7 text-center">Login</h1>
				<SignInForm/>
			</div>
		</div>
	);
};