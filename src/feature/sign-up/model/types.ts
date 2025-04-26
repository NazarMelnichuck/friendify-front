import { z } from "zod"
import { UserState } from "@/shared/stores/use-user-state"

export const Schema = z.object({
	email: z.string().min(1, "Enter email").email("Invalid email address"),
	username: z.string().min(1, "Enter username"),
	password: z.string().min(1, "Enter password"),
	c_password: z.string().min(1, "Enter confirm password"),
}).refine((data) => data.password === data.c_password, {
	message: "Passwords do not match",
	path: [ "c_password" ], // вказуємо на яке поле кидати помилку
});

export type SignUpFormType = z.TypeOf<typeof Schema>

export type SignUpResponse = {
	message: string
	token: string
	user: UserState
}
