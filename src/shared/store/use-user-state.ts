import { create } from "zustand"

export type UserMe = {
	id: number | null
	username: string | null
	email: string | null
	image: string | null
}

type UserState = {
	setUser: (user: UserMe) => void
} & UserMe

export const useUserStore = create<UserState>()((set) => ({
	id: null,
	username: null,
	email: null,
	image: null,
	setUser: (user) =>
		set((state) => ({
			...state,
			...user,
		})),
}))
