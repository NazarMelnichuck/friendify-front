import { z } from "zod";

export const Schema = z.object({
	email: z.string().min(1, "Enter email").email("Invalid email address"),
	password: z.string(),
});

export type LoginForm = z.TypeOf<typeof Schema>

export type SignInResponse = {
	message: string;
	token: string;
	user: {
		name: string;
		email: string;
		image: string | null;
	}
}

