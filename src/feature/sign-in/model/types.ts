import { z } from "zod"
import { UserState } from "@/shared/stores/use-user-state"

export const Schema = z.object({
	email: z.string().min(1, "Enter email").email("Invalid email address"),
	password: z.string(),
})

export type LoginForm = z.TypeOf<typeof Schema>

export type SignInResponse = {
	message: string
	token: string
	user: UserState
}
